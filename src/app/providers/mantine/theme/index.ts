import type { CSSVariablesResolver, MantineThemeOverride } from "@mantine/core";

import { flattenToCSSVariables } from "./helpers";

export const baseTheme: MantineThemeOverride = {
  cursorType: "pointer",
  autoContrast: true,
  fontFamily: "Pretendard Variable, sans-serif",
};

export const resolver: CSSVariablesResolver = (theme) => ({
  variables: {
    // '--mantine-color-container-border': theme.mantine.input.border,
    ...flattenToCSSVariables(theme.other),
  },
  light: {},
  dark: {},
});
