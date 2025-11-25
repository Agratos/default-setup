// features/auth/ui/login-form.tsx (기존 파일 위치 그대로)
import { useNavigate } from 'react-router-dom';
import { Button, Flex, Input, Stack } from '@mantine/core';
import { IconLock, IconUser } from '@tabler/icons-react';

import { ensureHello } from '@/shared/lib/hello';
import { throttledShowNotification } from '@/shared/ui/notifications';
import { B1 } from '@/shared/ui/typography';

import { useAuthActions } from '@/entities/auth';
import { useLogin } from '@/entities/auth/api/use-login';

import { buildLoginPayload, type LoginValues, useLoginForm } from './form';

import classes from './login-form.module.css';

export function LoginForm() {
	const navigate = useNavigate();
	const form = useLoginForm(); // ✅ 폼 훅

	const { setSession } = useAuthActions();
	const { mutate: login } = useLogin({
		onSuccessAction: (res) => {
			setSession({
				token: res.access_token,
				user: res.user,
			});
			throttledShowNotification(<B1>로그인 성공</B1>, '', true);
			navigate('/home');
		},
		onErrorAction: (error) => {
			throttledShowNotification(<B1>{error}</B1>, '', false);
			form.setFieldValue('password', '');
		},
	});

	const handleSubmit = form.onSubmit(async (values: LoginValues) => {
		const hello = await ensureHello();
		if (!hello) return;

		const payload = buildLoginPayload(values);
		login(payload);
	});

	return (
		<form onSubmit={handleSubmit}>
			<Stack className={classes.container}>
				<Flex className={classes.inputContainer}>
					<IconUser color={'#aaa'} strokeWidth={3} size={26} />
					<Input
						{...form.getInputProps('id')}
						classNames={{
							input: classes.input,
						}}
						placeholder='아이디'
						autoComplete='off'
						autoCorrect='off'
						autoCapitalize='none'
					/>
				</Flex>

				<Flex className={classes.inputContainer}>
					<IconLock color={'#aaa'} strokeWidth={3} size={24} />
					<Input
						{...form.getInputProps('password')}
						type='password'
						classNames={{
							input: classes.input,
						}}
						placeholder='비밀번호'
						autoComplete='new-password'
					/>
				</Flex>

				<Button className={classes.button} type='submit'>
					로그인
				</Button>
			</Stack>
		</form>
	);
}
