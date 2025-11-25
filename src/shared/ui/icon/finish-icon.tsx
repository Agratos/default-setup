import { Center } from "@mantine/core";
import { IconCircleCheckFilled, type IconProps } from "@tabler/icons-react";

export function FinishIcon(props: IconProps) {
  return (
    <Center>
      <IconCircleCheckFilled
        size={14}
        color="var(--other-color-green)"
        {...props}
      />
    </Center>
  );
}
