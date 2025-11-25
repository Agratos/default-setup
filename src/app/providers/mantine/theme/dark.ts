import type { MantineThemeOverride } from '@mantine/core';

export const darkColors: Partial<MantineThemeOverride> = {
	other: {
		font: {
			h1: {
				fontSize: '45px',
				fontWeight: 700, // Bold
			},
		},

		fontColor: {
			red: '#FF0000',
			green: '#1CFD9E',
		},

		color: {
			black: '#000000',
		},
	},
};
