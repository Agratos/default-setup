import { notifications } from '@mantine/notifications';

import { throttle } from '@/shared/utils/throttle';

export function showNotification(
	title: string | React.ReactNode,
	message: string | React.ReactNode,
	isSuccess: boolean
) {
	notifications.show({
		title,
		message,
		styles: {
			root: {
				backgroundColor: isSuccess ? '#A6E88D' : '#EB7E7D',
			},
			title: {
				color: '#000000',
			},
			description: {
				color: '#000000',
			},
		},
	});
}

export const throttledShowNotification = throttle(showNotification, 2000);
