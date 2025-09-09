export interface IPrimitiveField<
	Value = any,
> {
	type: string
	name: string
	initialValue: Value | null
	isOptional: boolean
	isNullable: boolean
	
	render:{
		getStringValue(value: Value, translate: (key: string) => string): string
	}
	readonly _value: Value;
}

