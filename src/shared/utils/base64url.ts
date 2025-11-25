export const toBase64Url = (buf: ArrayBuffer) => {
  const bin = String.fromCharCode(...new Uint8Array(buf));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

export const fromBase64Url = (b64url: string) => {
  const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
};

export const randomChallenge = (len = 32) => {
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  return bytes.buffer;
};

export const ensureWebAuthnSupported = () => {
  if (!("PublicKeyCredential" in window) || !("credentials" in navigator)) {
    throw new Error(
      "이 환경에서는 WebAuthn(Windows Hello)을 사용할 수 없습니다.",
    );
  }
  // localhost/127.0.0.1이면 true
  if (!window.isSecureContext) {
    throw new Error(
      "이 페이지가 보안 문맥이 아닙니다. 반드시 http://localhost 또는 127.0.0.1 에서 열어주세요.",
    );
  }
};
