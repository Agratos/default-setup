import {
  type MutationFunction,
  useMutation,
  type UseMutationOptions,
} from "@tanstack/react-query";
import { AxiosError } from "axios";

import { axiosApi } from "./axios-api";

type ErrorData = {
  status: number;
  detail: string;
};

type RequestConfig = {
  type: "post" | "put" | "patch" | "delete";
  url: string;
  useAuth?: boolean;
  forceNoCache?: boolean;
  sendType?: "body" | "query";
  headers?: Record<string, string>;
  useLine?: boolean;
};

type UseMutationApiParams<ResponseData, InputParams> = {
  api: RequestConfig;
  options?: Omit<
    UseMutationOptions<ResponseData, AxiosError<ErrorData>, InputParams>,
    "mutationFn"
  >;
};

export const useMutationApi = <ResponseData, InputParams>({
  api,
  options,
}: UseMutationApiParams<ResponseData, InputParams>) => {
  const mutationFn: MutationFunction<ResponseData, InputParams> = async (
    params: InputParams,
  ) => {
    const {
      type,
      url,
      useAuth = true,
      useLine = true,
      forceNoCache = false,
      sendType = "body",
      headers = {},
    } = api;

    return axiosApi<ResponseData>({
      method: type,
      url,
      ...(sendType === "query" ? { params } : { data: params }),
      useAuth,
      forceNoCache,
      headers,
      useLine,
    });
  };

  return useMutation<ResponseData, AxiosError<ErrorData>, InputParams>({
    mutationFn,
    ...options,
  });
};
