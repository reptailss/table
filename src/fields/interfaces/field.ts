import {IFieldRender} from "@fields/render/interfaces/render";

export interface IField<
	Value = any,
	Render extends IFieldRender<Value> = IFieldRender<Value>,
> {
	type: 'array' | 'boolean' | 'booleanNum' | 'literal' | 'number' | 'object' | 'record' | 'string' | 'union' | 'date' | 'enum'
	name: string
	initialValue: Value | null
	isOptional: boolean
	isNullable: boolean
	
	readonly _value: Value;
	
	render: Render
	
	setOptional(): IField<Value | undefined>
	
	setNullable(): IField<Value | null>
	
	setInitialValue(value: Value): this
	
	setName(name: string): this
	
	configureRender(cb: (render: Render) => void): this
}


