import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios';

import { logger } from '@/shared/utils/logger';

import { useAuthStore } from '@/entities/auth';

const baseURL = import.meta.env.VITE_URL_PATH;
const line = import.meta.env.VITE_LINE;

let token = useAuthStore.getState().session?.token;

useAuthStore.subscribe((state) => {
	token = state.session?.token;
});

export const createAxiosInstance = (useAuth: boolean): AxiosInstance => {
	const instance = axios.create({ baseURL });

	// 요청 시 토큰 삽입
	instance.interceptors.request.use((config) => {
		if (useAuth && token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	});
	return instance;
};

// 공통 요청 함수
export const axiosApi = async <T,>(
	config: AxiosRequestConfig & {
		useAuth?: boolean;
		forceNoCache?: boolean;
		signal?: AbortSignal;
		useLine?: boolean;
	}
): Promise<T> => {
	const { method, url, params, data, useAuth = true, forceNoCache = false, signal, useLine, ...rest } = config;

	const instance = createAxiosInstance(useAuth);

	const mergedParams = useLine ? { ...(params || {}), line } : params;

	const finalParams = method === 'get' && forceNoCache ? { ...mergedParams, _cb: Date.now() } : mergedParams;

	const axiosConfig: AxiosRequestConfig = {
		method,
		url,
		params: finalParams,
		data,
		signal,
		...rest,
	};

	const start = performance.now();

	try {
		const response: AxiosResponse<T> = await instance(axiosConfig);

		if (import.meta.env.DEV) {
			const duration = (performance.now() - start).toFixed(2);
			logger.log(`[${method?.toUpperCase()}] ${url} - ${duration}ms`);
		}

		return response.data;
	} catch (error) {
		if (import.meta.env.DEV) {
			logger.error(`[API ERROR] ${method?.toUpperCase()} ${url}`, error);
		}

		if (axios.isCancel(error)) {
			throw null;
		}

		if (axios.isAxiosError(error)) {
			if (!error.response) {
				// modals.open({
				//   children: (
				//     <AlertModalContent
				//       description={'서버와 통신할 수 없습니다'}
				//       confirmText="확인"
				//     />
				//   ),
				// });
			} else {
				// const alertModal = (description: string, onConfirm?: () => void) => {
				//   modals.open({
				//     children: (
				//       <AlertModalContent
				//         description={description}
				//         confirmText="확인"
				//         onConfirm={onConfirm}
				//       />
				//     ),
				//   });
				// };

				const status = error.response?.status;
				switch (status) {
					case 401:
						// alertModal('로그인을 다시 해주세요', () => {
						//   sessionStorage.clear();
						//   window.location.assign('/login');
						// });
						break;
					case 409:
						// alertModal('시스템에 의해 로그아웃 되었습니다', () => {
						//   sessionStorage.clear();
						//   window.location.assign('/login');
						// });
						break;
					case 500:
						// alertModal('서버에서 에러가 발생했습니다');
						break;
				}
			}
		}

		throw error;
	}
};

export default axiosApi;
