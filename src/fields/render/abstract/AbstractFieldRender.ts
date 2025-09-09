import {IPrimitiveField} from "@fields/interfaces/primitiveField";
import {FieldRenderView, FieldValueRenderView, IFieldRender} from "@fields/render/interfaces/render";

export abstract class AbstractFieldRender<
	Value,
	ValueRenderConfig = any,
	Field extends IPrimitiveField = IPrimitiveField<Value | undefined | null>
> implements IFieldRender<
	Value, ValueRenderConfig, Field
> {
	abstract valueRenderConfig: ValueRenderConfig
	
	abstract getStringValue(value: Value, translate: (key: string) => string): string
	
	abstract FieldRender: FieldRenderView<Value, Field>
	
	abstract ValueRender: FieldValueRenderView<Value, ValueRenderConfig, Field>
	
	public setFieldRender(FieldRender: FieldRenderView<Value, Field>): this {
		this.FieldRender = FieldRender
		return this
	}
	
	public setValueRender(ValueRender: FieldValueRenderView<Value, ValueRenderConfig, Field>): this {
		this.ValueRender = ValueRender
		return this
	}
}