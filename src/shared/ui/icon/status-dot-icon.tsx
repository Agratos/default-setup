import { Center } from "@mantine/core";
import { IconCircleFilled, type IconProps } from "@tabler/icons-react";

export function StatusDotIcon(props: IconProps) {
  return (
    <Center>
      <IconCircleFilled size={14} {...props} />
    </Center>
  );
}
