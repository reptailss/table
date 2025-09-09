import {AbstractField} from '@fields/abstract/AbstractField';
import {IUnionField, UnionFieldValueInput,} from '@fields/interfaces/union'


export class UnionField<
	Value extends UnionFieldValueInput,
> extends AbstractField<Value[number]['field']['_value'], any> implements IUnionField<Value> {
	public readonly type = 'union' as const
	public readonly _value!: Value[number]['field']['_value']
	public readonly render = null as any
	public showInPopover: boolean = false
	
	constructor(
		public readonly shape: Value
	) {
		super()
		if (!this.isNullable) {
			this.setInitialValue(this.shape[0].field.initialValue)
		}
		return
	}
	
	public setShowInPopover(hasShowInPopover?: boolean): this {
		this.showInPopover = typeof hasShowInPopover !== 'undefined' ? hasShowInPopover : true
		return this
	}
}
