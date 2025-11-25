import { Flex } from "@mantine/core";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

import { B2 } from "../typography";

import classes from "./button-pagination.module.css";

export interface ButtonPaginationProps {
  current: number;
  total: number;
  onChange: (v: number) => void;
}

export default function ButtonPagination({
  current,
  total,
  onChange,
}: ButtonPaginationProps) {
  return (
    <Flex className={classes.root}>
      <B2 className={classes.pageCounter}>{`${current} / ${total}`}</B2>
      <Flex className={classes.buttonContainer}>
        <IconChevronLeft
          className={classes.button}
          data-disabled={current === 1}
          onClick={() => current !== 1 && onChange(current - 1)}
        />
        <IconChevronRight
          className={classes.button}
          data-disabled={current === total}
          onClick={() => current !== total && onChange(current + 1)}
        />
      </Flex>
    </Flex>
  );
}
