import { type QueryFunctionContext, type QueryKey, useQuery, type UseQueryOptions } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { axiosApi } from './axios-api';

type TErrorData = {
	status: number;
	message: string;
};

type RequestType = 'get' | 'post';

type TRequestConfig<InputParams> = {
	url: string;
	params?: InputParams;
	useAuth?: boolean;
	forceNoCache?: boolean;
	type?: RequestType; // 기본은 'get'
	headers?: Record<string, string>;
	useLine?: boolean;
};

type TUseQueryApiParams<ResponseData, InputParams, TransformedData = ResponseData> = {
	key: QueryKey;
	api: TRequestConfig<InputParams>;
	options?: Omit<UseQueryOptions<ResponseData, AxiosError<TErrorData>, TransformedData>, 'queryKey' | 'queryFn'>;
};

export const useQueryApi = <ResponseData, InputParams, TransformedData = ResponseData>({
	key,
	api,
	options,
}: TUseQueryApiParams<ResponseData, InputParams, TransformedData>) => {
	const queryFn = async ({ signal }: QueryFunctionContext): Promise<ResponseData> => {
		const { url, params, useAuth = true, useLine = true, forceNoCache = false, type = 'get', headers = {} } = api;

		return axiosApi<ResponseData>({
			method: type,
			url,
			...(type === 'get' ? { params } : { data: params }),
			useAuth,
			forceNoCache,
			signal,
			headers,
			useLine,
		});
	};

	return useQuery<ResponseData, AxiosError<TErrorData>, TransformedData>({
		queryKey: key,
		queryFn,
		staleTime: Infinity,
		retry: false,
		...options,
	});
};
