import { useMutationApi } from '@/shared/lib/react-query/use-mutation-api';
import { logger } from '@/shared/utils/logger';

import type { LoginRequestPayload, LoginResponse, PostLoginProps } from './use-login.type';

export const useLogin = ({ onErrorAction, onSuccessAction }: PostLoginProps) => {
	return useMutationApi<LoginResponse, LoginRequestPayload>({
		api: {
			type: 'post',
			url: '/auth/login',
		},
		options: {
			onSuccess: (res) => {
				logger.log(res);
				onSuccessAction(res);
			},
			onError: (res) => {
				logger.log(res);
				onErrorAction(res.response?.data.detail ?? ''); // 서버에서 보내주는 error message 맵핑
			},
		},
	});
};
