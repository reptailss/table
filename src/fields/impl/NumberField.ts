import {INumberField} from '@fields/interfaces/number'
import {NumberFieldRender} from "@fields/render/impl/NumberFieldRender";
import {INumberRender} from "@fields/render/interfaces/number";
import {AbstractField} from "@fields/abstract/AbstractField";
import {INumberFieldOperations} from "@fields/operations/interfaces/numberFieldOperations";
import {NumberFieldOperations} from "@fields/operations/NumberFieldOperations";


export class NumberField extends AbstractField<number, INumberRender> implements INumberField {
	public readonly type = 'number' as const
	public readonly _value!: number
	public initialValue = 0
	public readonly render = new NumberFieldRender()
	public operations: INumberFieldOperations = new NumberFieldOperations()
	
	public max: number | null = null
	public min: number | null = null
	public isId: boolean = false
	
	public setMin(minValue: number): this {
		this.min = minValue
		return this
	}
	
	public setMax(maxValue: number): this {
		this.max = maxValue
		return this
	}
	
	public setIsId(): this {
		this.isId = true
		return this
	}
	
	public configureOperations(cb: (operations: INumberFieldOperations) => void): this {
		cb(this.operations)
		return this
	}
}

