import {AbstractField} from '@fields/abstract/AbstractField';
import {IField} from '@fields/interfaces/field'
import {IRecordField, ValueRecordTypeField} from '@fields/interfaces/record'


export class RecordField<
	Value extends IField = IField
> extends AbstractField<
	ValueRecordTypeField<string, Value['_value']>,
	any
> implements IRecordField<Value> {
	public readonly type = 'record' as const
	public readonly _value!: ValueRecordTypeField<string, Value['_value']>
	public readonly render = null as any
	public initialValue = {}
	
	public showInPopover: boolean = false
	
	constructor(public readonly shape: Value) {
		super()
	}
	
	public setShowInPopover(hasShowInPopover?: boolean): this {
		this.showInPopover = typeof hasShowInPopover !== 'undefined' ? hasShowInPopover : true
		return this
	}
}

