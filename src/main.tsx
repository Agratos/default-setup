import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import Providers from './app/providers';

import '@ant-design/v5-patch-for-react-19';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<Providers />
	</StrictMode>
);
