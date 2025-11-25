import { Box, Stack } from '@mantine/core';
import LogoImg from '@shared/assets/svg/pointi-logo.svg?react';

import { LoginForm } from '@/features/auth/login';

import classes from './login.module.css';

export default function LoginPage() {
	// 로그인 되어 있으면 원래 페이지로 or dashboard로

	return (
		<Stack className={classes.background}>
			<Stack className={classes.wrapper}>
				<Box
					style={{
						width: 'fit-content',
						display: 'flex',
						flexDirection: 'column',
					}}
				>
					<LogoImg width={270} />
				</Box>
				<LoginForm />
				<Box className={classes.loginInstructionText}>{'아이디와 비밀번호를 입력해주세요.'}</Box>
				<Box className={classes.loginHelpMessage}>
					{`로그인이 안될 경우 관리자에게 문의하세요.\n부여받은 아이디가 없으면 로그인 할 수 없습니다.`}
				</Box>
			</Stack>
		</Stack>
	);
}
