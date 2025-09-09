import {AbstractField} from '@fields/abstract/AbstractField';
import {IEnumField} from '@fields/interfaces/enum'
import {EnumFieldRender} from "@fields/render/impl/EnumFieldRender";
import {IEnumRender} from "@fields/render/interfaces/enum";


export class EnumField<Value extends readonly string[]> extends AbstractField<
	Value[number],
	IEnumRender<Value>
> implements IEnumField<Value> {
	public readonly type = 'enum' as const
	public readonly _value!: Value[number]
	public readonly render = new EnumFieldRender()
	
	private labels: Record<Value[number], string> | null = null
	
	constructor(
		private readonly values: Value,
	) {
		super()
		if (values.length) {
			this.setInitialValue(values[0])
		}
	}
	
	public getValues(): Value {
		return this.values
	}
	
	public setLabels(labels: Record<Value[number], string>): this {
		this.labels = labels
		return this
	}
	
	public getLabels(): Record<Value[number], string> | null {
		return this.labels
	}
	
}



