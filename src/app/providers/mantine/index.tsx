import type { ReactNode } from 'react';
import { MantineProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';

import { darkColors } from './theme/dark';
import { baseTheme, resolver } from './theme';

import '@shared/assets/fonts/index.css';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/notifications/styles.css';
import 'mantine-react-table/styles.css';
import './css/global.css';
import classes from './css/notifications.module.css';

interface Props {
	children: ReactNode;
}

export default function MantineProviderWrapper({ children }: Props) {
	const theme = {
		...baseTheme,
		...darkColors,
	};

	return (
		<MantineProvider theme={theme} cssVariablesResolver={resolver} defaultColorScheme={'light'}>
			<ModalsProvider
				modalProps={{
					withCloseButton: false,
					closeOnClickOutside: false,
					centered: true,
					title: null,
					padding: '24px',
					radius: '6px',
					style: {
						// fontSize: 'var(--other-font-h1-font-size)',
						// fontWeight: 'var(--other-font-h1-font-weight)',
						// lineHeight: 'var(--other-font-h1-line-height)',
						// color: 'var(--other-font-h1-color)',
					},
				}}
			>
				<Notifications position='bottom-center' classNames={classes} zIndex={500} />
				{children}
			</ModalsProvider>
		</MantineProvider>
	);
}
