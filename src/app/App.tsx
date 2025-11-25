import { Outlet } from 'react-router-dom';
import { AppShell } from '@mantine/core';

export default function App() {
	return (
		<AppShell header={{ height: 40 }} padding='md'>
			<AppShell.Header bg='inherit' bd='none'>
				{/* header */}
			</AppShell.Header>

			<AppShell.Main style={{ display: 'flex', flexDirection: 'column' }}>
				{/* layout 코드에 Outlet 을 놓고 여기에는 layout 배치 용도 */}
				<Outlet />
			</AppShell.Main>
		</AppShell>
	);
}
