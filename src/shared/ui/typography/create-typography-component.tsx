import { Box, type BoxComponentProps, useMantineTheme } from '@mantine/core';

type TypographyKey = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'body3' | 'body4' | 'body5';

interface TypographyProps extends BoxComponentProps {
	children: React.ReactNode;
}

export const createTypographyComponent = (key: TypographyKey) => {
	const Component = ({ children, ...rest }: TypographyProps) => {
		const theme = useMantineTheme();
		const style = theme.other.font[key];

		return (
			<Box fz={style?.fontSize} fw={rest.fw ?? style?.fontWeight} c={style?.color} {...rest}>
				{children}
			</Box>
		);
	};

	Component.displayName = `Typography.${key}`;

	return Component;
};
