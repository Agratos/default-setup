import { useMutationApi } from "@/shared/lib/react-query/use-mutation-api";
import { logger } from "@/shared/utils/logger";

import type { PostLogoutProps } from "./use-logout.type";

export const useLogout = ({
  onErrorAction,
  onSuccessAction,
}: PostLogoutProps) => {
  return useMutationApi<null, void>({
    api: {
      type: "post",
      url: "/auth/logout",
    },
    options: {
      onSuccess: (res) => {
        logger.log(res);
        onSuccessAction();
      },
      onError: (res) => {
        logger.log(res);
        onErrorAction(res.response?.data.detail ?? "");
      },
    },
  });
};
