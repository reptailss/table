import {IPrimitiveField} from "@fields/interfaces/primitiveField";
import {ReactNode} from "react";


export type FieldRenderView<
	Value,
	Field extends IPrimitiveField = IPrimitiveField<Value | undefined | null>
> = (props: {
	field: Field
	initialValue: Value | null | undefined
	onChange: (value: Value) => void
}) => ReactNode

export type FieldValueRenderView<
	Value,
	ValueRenderConfig = any,
	Field extends IPrimitiveField = IPrimitiveField<Value | undefined | null>
> = (props: {
	field: Field
	value: Value | null | undefined
	renderConfig: ValueRenderConfig
	translate: (key: string) => string
}) => ReactNode

export interface IFieldRender<
	Value,
	ValueRenderConfig = any,
	Field extends IPrimitiveField = IPrimitiveField<Value | undefined | null>
> {
	valueRenderConfig: ValueRenderConfig
	
	FieldRender: FieldRenderView<Value, Field>
	
	ValueRender: FieldValueRenderView<Value, ValueRenderConfig, Field>
	
	setFieldRender(FieldRender: FieldRenderView<Value, Field>): this
	
	setValueRender(ValueRender: FieldValueRenderView<Value, ValueRenderConfig, Field>): this
	
	getStringValue(value: Value, translate: (key: string) => string): string
}
