import {IFieldRender} from "@fields/render/interfaces/render";
import {IField} from "@fields/interfaces/field";

export abstract class AbstractField<Value, Render extends IFieldRender<Value> = IFieldRender<Value>> implements IField<Value, Render> {
	public isOptional: boolean = false
	public isNullable: boolean = false
	public initialValue: Value | null = null
	public name: string = ''
	
	abstract render: Render
	abstract type: 'array' | 'boolean' | 'booleanNum' | 'literal' | 'number' | 'object' | 'record' | 'string' | 'union' | 'date' | 'enum'
	abstract _value:Value
	
	public setOptional(): IField<Value | undefined> {
		this.isOptional = true
		return this as unknown as IField<Value | undefined>
	}
	
	public setNullable(): IField<Value | null> {
		this.isNullable = true
		return this as unknown as IField<Value | null>
	}
	
	public setInitialValue(value: Value): this {
		this.initialValue = value
		return this
	}
	
	public setName(name: string): this {
		this.name = name
		return this
	}
	
	
	public configureRender(cb: (render: Render) => void): this {
		cb(this.render)
		return this
	}
	
}