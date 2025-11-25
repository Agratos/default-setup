/* eslint-disable @typescript-eslint/no-explicit-any */
import { ensureWebAuthnSupported, randomChallenge } from '@/shared/utils/base64url';

// - 개발: localhost / 127.0.0.1 그대로 사용 (http://localhost 허용 예외 활용)
// - 운영: cbm-kiosk.local 고정
const PROD_RP_ID = import.meta.env.VITE_WEBAUTHN_RP_ID ?? 'default-setup.local';
const isDevOrigin = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
const rpId = isDevOrigin ? location.hostname : PROD_RP_ID;

const LOCAL_FLAG = 'hello_registered_v1'; // 로컬 장치 기준 1회 등록 플래그
const CRED_ID_KEY = 'hello_cred_id_v1'; // 등록된 credentialId 저장 키

function b64urlToArrayBuffer(b64url: string): ArrayBuffer {
	const pad = '===='.slice(b64url.length % 4 || 4);
	const b64 = (b64url + pad).replace(/-/g, '+').replace(/_/g, '/');
	const raw = atob(b64);
	const bytes = new Uint8Array(raw.length);
	for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
	return bytes.buffer;
}

function saveCredId(id: string) {
	localStorage.setItem(CRED_ID_KEY, id);
}
function loadCredId(): string | null {
	return localStorage.getItem(CRED_ID_KEY);
}
function clearCredId() {
	localStorage.removeItem(CRED_ID_KEY);
}

const newUserId = (): ArrayBuffer => {
	const bytes = new Uint8Array(16);
	crypto.getRandomValues(bytes);
	return bytes.buffer;
};

async function ensurePlatformAvailable() {
	const ok = await (window as any).PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable?.();
	if (!ok) throw new Error('이 장치에서 Windows Hello를 사용할 수 없습니다.');
}

/** 이미 등록되어 있다면 Hello 인증만 수행 (성공 시 true) */
async function tryAssert(): Promise<boolean> {
	const storedId = loadCredId();

	let allowCredentials: PublicKeyCredentialDescriptor[] | undefined;

	if (storedId) {
		allowCredentials = [
			{
				id: b64urlToArrayBuffer(storedId),
				type: 'public-key',
				transports: ['internal'],
			},
		];
	}

	const opts: PublicKeyCredentialRequestOptions = {
		challenge: randomChallenge(),
		userVerification: 'required',
		timeout: 60_000,
		rpId,
		...(allowCredentials && { allowCredentials }),
	};

	let cred: PublicKeyCredential | null = null;
	try {
		cred = (await navigator.credentials.get({ publicKey: opts })) as PublicKeyCredential | null;
	} catch (e: any) {
		if (e?.name === 'NotAllowedError') return false;
		if (e?.name === 'SecurityError') {
			console.error('RP ID / 오리진 불일치 가능성:', e);
			return false;
		}
		console.error('credentials.get 실패:', e);
		return false;
	}
	if (!cred) return false;

	const r = cred.response as AuthenticatorAssertionResponse;
	const flags = new Uint8Array(r.authenticatorData)[32];
	const userVerified = !!(flags & 0x04);
	return userVerified;
}

/** 최초 1회 등록만 수행 (등록 성공 시 true 반환; 별도 인증 재시도 없음) */
async function createOnce(): Promise<boolean> {
	const existing = loadCredId();

	let excludeCredentials: PublicKeyCredentialDescriptor[] | undefined;
	if (existing) {
		excludeCredentials = [
			{
				id: b64urlToArrayBuffer(existing),
				type: 'public-key',
				transports: ['internal'],
			},
		];
	}

	const pubKey: PublicKeyCredentialCreationOptions = {
		challenge: randomChallenge(),
		rp: { name: 'CBM Kiosk', id: rpId }, // 프로젝트에 맞게 설정
		user: {
			id: newUserId(),
			name: 'cbm-user',
			displayName: 'CBM User',
		},
		pubKeyCredParams: [
			{ type: 'public-key', alg: -7 },
			{ type: 'public-key', alg: -257 },
		],
		authenticatorSelection: {
			authenticatorAttachment: 'platform',
			userVerification: 'required',
			residentKey: 'preferred',
		},
		attestation: 'none',
		timeout: 120_000,
		...(excludeCredentials && { excludeCredentials }),
	};

	let cred: PublicKeyCredential | null = null;
	try {
		cred = (await navigator.credentials.create({ publicKey: pubKey })) as PublicKeyCredential | null;
	} catch (e: any) {
		if (e?.name === 'NotAllowedError') return false;
		if (e?.name === 'InvalidStateError') {
			return true;
		}
		console.error('credentials.create 실패:', e);
		return false;
	}

	if (!cred) return false;

	saveCredId(cred.id);

	return true;
}

/**
 * - 로컬에 등록 플래그가 없으면: 등록(create)만 1회 수행 → 성공 시 true 반환
 * - 플래그가 있으면: Hello 인증(get)만 수행 → 성공 시 true 반환
 */
export async function ensureHello(): Promise<boolean> {
	ensureWebAuthnSupported();
	await ensurePlatformAvailable();

	const registered = localStorage.getItem(LOCAL_FLAG) === '1';

	if (!registered) {
		const ok = await createOnce();
		if (ok) {
			localStorage.setItem(LOCAL_FLAG, '1');
			return true;
		}
		return false;
	}

	try {
		return await tryAssert();
	} catch (e) {
		console.error(e);
		return false;
	}
}

export function resetHelloLocalFlag() {
	localStorage.removeItem(LOCAL_FLAG);
	clearCredId();
}

/**
 * IP로 접속했는지 / HTTPS가 아닌지 감지해서 UI에서 안내/비활성화에 활용
 * - dev: http://localhost, http://127.0.0.1 허용
 * - prod: https + 도메인만 허용
 */
export function isInvalidOriginForWebAuthn(): boolean {
	const isIPv4 = /^\d{1,3}(\.\d{1,3}){3}$/.test(location.hostname);

	if (isDevOrigin) {
		return false;
	}

	return location.protocol !== 'https:' || isIPv4;
}
