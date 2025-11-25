import { useNavigate } from "react-router-dom";
import { Button } from "@mantine/core";

import { throttledShowNotification } from "@/shared/ui/notifications";
import { H6 } from "@/shared/ui/typography";

import { useAuthActions } from "@/entities/auth";
import { useLogout } from "@/entities/auth/api/use-logout";

import classes from "./logout-button.module.css";

export function LogoutButton() {
  const navigate = useNavigate();
  const clearSession = useAuthActions().clearSession;
  const { mutate: logout } = useLogout({
    onSuccessAction: () => {
      clearSession();
      navigate("/login");
    },
    onErrorAction: (error) => {
      throttledShowNotification(error, "", false);
    },
  });

  return (
    <Button className={classes.logout} onClick={() => logout()}>
      <H6>Logout</H6>
    </Button>
  );
}
