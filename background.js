// =========================================================================
// MÃ HÓA DANH SÁCH KEY BẰNG MẬT KHẨU (AES-GCM + PBKDF2-SHA256)
// - Chỉ lưu chuỗi đã mã hóa trong `ENCRYPTED_KEYS` (không lưu key thô trong file).
// - Khi mở Alt+X lần đầu trong phiên, nhập mật khẩu ngắn gọn của bạn để tự giải mã
//   và giữ key trong RAM của service worker cho các lần Alt+X sau.
// - Không ghi mật khẩu hay key ra chrome.storage hay ổ đĩa.
// =========================================================================

const ENCRYPTED_KEYS = [
    "v1:xi/RiJS3OH2qqjUHy63ETQ==:tYY2cnJ41o4DtILN:X+gfkK/40SxIngfuT0ExeRP9jzQwBOgo/xgusa3AGuRywO1Bu/eMpQw0xP8XadfIoO2ty5GdEy9oo4Q6nbrwKOCVDBGI",
  "v1:tML/aFImJ2cRrha9CkIL4g==:8Okqe+a+7mJn/+5q:+Lsh5wsuC1Uiqlbnqxe8BDoqNjNgMTrl2+9ovI+7dEkbUQHI+lZhAy27VQycDPB7VNVMw0HDqFgsHKoMl12V82Kt0A8g",
  "v1:CGVum/fZKi+F19lhjYd5CQ==:UTa2JYnieQqZPuYP:87pHPD4V5Pj6YAi+5OGEIJslJOteRX1+zjny18dNGxJp8IKLzQOAfYc/xDpkkLTdeCjm3YTst8g1J2IWsxeS1uosHa1z",
  "v1:YCoe3jsyN6khQJC7OmdMKw==:iaVyEQttKnqr8xix:Hu3E0Cio4RFjzkhgb1fBEGLieIFQtMve48EjhGvvgzkU+DnHdH8TRQaOKNygZIv3W7GGkrBQTcjvL/8SnItCwWpm+THj"
    // Dán chuỗi dạng "v1:<saltBase64>:<ivBase64>:<cipherBase64>" vào đây
];

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
let rrIndex = 0;
let unlockedKeys = []; // Chỉ giữ trong RAM của service worker trong phiên chạy

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function bytesToBase64(bytes) {
    let bin = "";
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    for (let i = 0; i < arr.length; i++) {
        bin += String.fromCharCode(arr[i]);
    }
    return btoa(bin);
}

function base64ToBytes(b64) {
    const bin = atob(String(b64 || "").trim());
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
        out[i] = bin.charCodeAt(i);
    }
    return out;
}

async function deriveAesKey(password, saltBytes, iterations = 150000) {
    const keyMaterial = await crypto.subtle.importKey(
        "raw",
        textEncoder.encode(String(password)),
        { name: "PBKDF2" },
        false,
        ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: saltBytes,
            iterations,
            hash: "SHA-256"
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
    );
}

// Hàm tiện ích: gọi trong DevTools của background service worker để sinh mảng ENCRYPTED_KEYS
// Ví dụ: await encryptKeysWithPassword(["key1", "key2", "key3", "key4"], "matkhau_cua_ban")
async function encryptSingleKey(plainKey, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const aesKey = await deriveAesKey(password, salt);
    const cipherBuf = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        aesKey,
        textEncoder.encode(String(plainKey).trim())
    );
    return `v1:${bytesToBase64(salt)}:${bytesToBase64(iv)}:${bytesToBase64(cipherBuf)}`;
}

async function encryptKeysWithPassword(plainKeys, password) {
    const list = (Array.isArray(plainKeys) ? plainKeys : [])
        .map(k => String(k || "").trim())
        .filter(Boolean);
    const out = [];
    for (const k of list) {
        out.push(await encryptSingleKey(k, password));
    }
    console.log(JSON.stringify(out, null, 2));
    return out;
}

async function decryptSingleKey(bundle, password) {
    const raw = String(bundle || "").trim();
    const parts = raw.split(":");
    if (parts.length !== 4 || parts[0] !== "v1") {
        throw new Error("Định dạng chuỗi mã hóa không hợp lệ.");
    }
    const salt = base64ToBytes(parts[1]);
    const iv = base64ToBytes(parts[2]);
    const cipherBytes = base64ToBytes(parts[3]);
    const aesKey = await deriveAesKey(password, salt);
    const plainBuf = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv },
        aesKey,
        cipherBytes
    );
    return textDecoder.decode(plainBuf).trim();
}

async function unlockWithPassword(password) {
    const pwd = String(password || "");
    if (!pwd) {
        throw new Error("Vui lòng nhập mật khẩu.");
    }
    const validBundles = (ENCRYPTED_KEYS || [])
        .map(x => String(x || "").trim())
        .filter(Boolean);
    if (!validBundles.length) {
        throw new Error("Chưa có dữ liệu key mã hóa trong ENCRYPTED_KEYS.");
    }

    const decrypted = [];
    for (let i = 0; i < validBundles.length; i++) {
        try {
            const plain = await decryptSingleKey(validBundles[i], pwd);
            if (plain) decrypted.push(plain);
        } catch (_err) {
            // Mật khẩu sai hoặc dữ liệu hỏng sẽ không giải mã được
        }
    }

    if (!decrypted.length) {
        throw new Error("Sai mật khẩu hoặc không giải mã được key.");
    }

    unlockedKeys = decrypted;
    return decrypted.length;
}

function collectTexts(node, out = []) {
    if (!node) return out;
    if (typeof node === "string") {
        if (node.trim()) out.push(node.trim());
        return out;
    }
    if (Array.isArray(node)) {
        for (const item of node) collectTexts(item, out);
        return out;
    }
    if (typeof node === "object") {
        const t = String(node.type || "").toLowerCase();
        if (t === "thought" || t === "reasoning") return out;
        if (typeof node.text === "string" && node.text.trim()) out.push(node.text.trim());
        if (typeof node.output_text === "string" && node.output_text.trim()) out.push(node.output_text.trim());
        for (const key of ["outputs", "output", "content", "parts", "candidates", "message"]) {
            if (node[key] !== undefined) collectTexts(node[key], out);
        }
    }
    return out;
}

function extractAnswerAnyShape(json) {
    if (!json || typeof json !== "object") return "";
    if (typeof json.output_text === "string" && json.output_text.trim()) {
        return json.output_text.trim();
    }
    const candidates = Array.isArray(json.candidates) ? json.candidates : [];
    for (const cand of candidates) {
        const parts = cand?.content?.parts;
        if (Array.isArray(parts)) {
            const txt = parts
                .filter(p => p && !p.thought && typeof p.text === "string")
                .map(p => p.text)
                .join("\n")
                .trim();
            if (txt) return txt;
        }
    }
    return [...new Set(collectTexts(json))].join("\n").trim();
}

async function callSingleGeminiKey(apiKey, model, prompt) {
    const interRes = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey
        },
        body: JSON.stringify({ model, input: prompt, store: false })
    });
    const interJson = await interRes.json().catch(() => ({}));
    if (interRes.ok) {
        const txt = extractAnswerAnyShape(interJson);
        if (txt) return txt;
    }

    const genUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const genRes = await fetch(genUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.1 }
        })
    });
    const genJson = await genRes.json().catch(() => ({}));
    if (!genRes.ok) {
        throw new Error(genJson?.error?.message || interJson?.error?.message || `HTTP ${genRes.status}`);
    }
    const genTxt = extractAnswerAnyShape(genJson);
    if (!genTxt) throw new Error("Gemini không trả về nội dung văn bản.");
    return genTxt;
}

async function askGemini(question) {
    if (!unlockedKeys.length) {
        throw new Error("NEED_KEY_PART");
    }
    const prompt = [
        "Chỉ trả lời đúng đáp án ngắn gọn nhất.",
        "Tuyệt đối không giải thích, không thêm lời dẫn, không thêm dấu câu thừa.",
        "Câu hỏi:\n" + question
    ].join("\n\n");

    const total = unlockedKeys.length;
    const startIdx = rrIndex % total;
    rrIndex = (rrIndex + 1) % total;

    const errors = [];
    for (let offset = 0; offset < total; offset++) {
        const idx = (startIdx + offset) % total;
        try {
            return await callSingleGeminiKey(unlockedKeys[idx], DEFAULT_MODEL, prompt);
        } catch (err) {
            errors.push(`Key #${idx + 1}: ${err.message}`);
        }
    }
    throw new Error(errors.join(" | "));
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type === "CHECK_KEY_STATUS") {
        sendResponse({
            ok: true,
            unlocked: unlockedKeys.length > 0,
            count: unlockedKeys.length,
            hintLen: 0
        });
        return true;
    }
    if (message?.type === "UNLOCK_KEYS") {
        unlockWithPassword(message.secretPart)
            .then(count => sendResponse({ ok: true, count }))
            .catch(err => sendResponse({ ok: false, error: err.message || String(err) }));
        return true;
    }
    if (message?.type === "ASK_GEMINI") {
        askGemini(message.question)
            .then(answer => sendResponse({ ok: true, answer }))
            .catch(err => sendResponse({ ok: false, error: err.message || String(err) }));
        return true;
    }
});
