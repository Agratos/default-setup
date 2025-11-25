import { z } from 'zod';

import { createFormModel } from '@/shared/lib/form/create-form-model';

const loginSchema = z.object({
	id: z.string().min(1, '아이디를 입력해 주세요').min(4, '아이디는 4자 이상 입력해 주세요'),
	password: z.string().min(1, '비밀번호를 입력해 주세요'),
});

const loginFormModel = createFormModel({
	schema: loginSchema,
	getInitialValues: () => ({
		id: '',
		password: '',
	}),
	defaultOptions: {
		validateInputOnBlur: true,
		clearInputErrorOnChange: true,
	},
	fields: {
		id: {
			label: '아이디',
			placeholder: '아이디를 입력해 주세요',
			component: 'text',
		},
		password: {
			label: '비밀번호',
			placeholder: '비밀번호를 입력해 주세요',
			component: 'password',
		},
	},

	toPayload: (values) => ({
		email: values.id,
		password: values.password,
	}),
});

export type LoginValues = typeof loginFormModel.Values;
export const loginSchemaExport = loginFormModel.schema;
export const getInitialLoginValues = loginFormModel.getInitialValues;
export const useLoginForm = loginFormModel.useForm;
export const buildLoginPayload = loginFormModel.buildPayload;
export const pickLoginDirtyValues = loginFormModel.pickDirtyValues;
