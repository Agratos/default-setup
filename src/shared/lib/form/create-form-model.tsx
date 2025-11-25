/* eslint-disable @typescript-eslint/no-explicit-any */
// shared/lib/form/create-form-model.ts

import { useForm, type UseFormInput, type UseFormReturnType } from '@mantine/form';
import type { z } from 'zod';

import { throttledShowNotification } from '@/shared/ui/notifications';

type AnyZodObject = z.ZodType<Record<string, any>, any, any>;
type ValuesOf<TSchema extends AnyZodObject> = z.infer<TSchema>;

export type FormFieldMeta<TValues extends Record<string, any>> = {
	[K in keyof TValues]?: {
		label?: string;
		placeholder?: string;
		description?: string;
		component?: 'text' | 'password' | 'select' | 'date' | 'checkbox' | 'number';
		toPayload?: (value: TValues[K]) => any;
		fromServer?: (value: any) => TValues[K];
	};
};

type BaseFormOptions<TValues extends Record<string, any>> = Omit<UseFormInput<TValues>, 'initialValues' | 'validate'>;

export type CreateFormModelParams<TSchema extends AnyZodObject> = {
	schema: TSchema;
	getInitialValues: () => ValuesOf<TSchema>;
	defaultOptions?: BaseFormOptions<ValuesOf<TSchema>>;
	fields?: FormFieldMeta<ValuesOf<TSchema>>;
	toPayload?: (values: ValuesOf<TSchema>) => any;
	fromServer?: (data: any) => Partial<ValuesOf<TSchema>>;
};

export function createFormModel<TSchema extends AnyZodObject>(params: CreateFormModelParams<TSchema>) {
	const { schema, getInitialValues, defaultOptions, fields, toPayload, fromServer } = params;

	type Values = ValuesOf<TSchema>;

	type UseFormArgs = {
		initialOverride?: Partial<Values>;
		options?: BaseFormOptions<Values>;
	};

	function useModelForm({ initialOverride, options }: UseFormArgs = {}): UseFormReturnType<Values> {
		const baseInitial = getInitialValues();
		const initialValues: Values = {
			...baseInitial,
			...(initialOverride ?? {}),
		};

		// ✅ zod 기반 순수 검증 함수
		const internalValidate = (values: Values) => {
			const parsed = schema.safeParse(values);

			if (parsed.success) return {};

			const { fieldErrors } = parsed.error.flatten();
			return fieldErrors as Record<string, string | string[]>;
		};

		const baseForm = useForm<Values>({
			initialValues,
			validate: internalValidate,
			...defaultOptions,
			...options,
		});

		// ✅ onSubmit을 래핑해서, 에러 있을 때 공통 토스트만 추가
		const onSubmitWithNotify: typeof baseForm.onSubmit = (handleSubmit: any, handleErrors?: any) => {
			return baseForm.onSubmit(
				handleSubmit,
				(validationErrors: typeof baseForm.errors, values: Values, event: any) => {
					const firstErrorMessage = Object.values(validationErrors)
						.flat()
						.find((msg) => typeof msg === 'string') as string | undefined;

					if (firstErrorMessage) {
						throttledShowNotification(firstErrorMessage ?? '필수 값을 입력해 주세요.', '', false);
					}

					// 폼 별로 추가 에러 처리 하고 싶으면 그대로 전달
					if (handleErrors) {
						handleErrors(validationErrors, values, event);
					}
				}
			);
		};

		const formWithHelpers: UseFormReturnType<Values> = {
			...baseForm,
			onSubmit: onSubmitWithNotify,
		};

		return formWithHelpers;
	}

	function pickDirtyValues(form: UseFormReturnType<Values>): Partial<Values> {
		const dirty = form.getDirty() as Record<string, boolean>;
		const all = form.getValues();
		const result: Partial<Values> = {};

		(Object.keys(dirty) as (keyof Values)[]).forEach((key) => {
			if (dirty[key as string]) {
				result[key] = all[key];
			}
		});

		return result;
	}

	function buildPayload(values: Values) {
		if (toPayload) return toPayload(values);
		if (!fields) return values;

		const result: any = {};
		const plain = values as Record<string, unknown>;

		(Object.keys(plain) as (keyof Values)[]).forEach((key) => {
			const meta = fields?.[key];
			const raw = values[key];

			if (meta?.toPayload) {
				result[key as string] = meta.toPayload(raw);
			} else {
				result[key as string] = raw;
			}
		});

		return result;
	}

	return {
		schema,
		getInitialValues,
		useForm: useModelForm,
		fields,
		pickDirtyValues,
		buildPayload,
		fromServer,
		Values: {} as Values,
	};
}
