import {AbstractField} from '@fields/abstract/AbstractField';
import {ILiteralField} from "@fields/interfaces/literal";
import {LiteralFieldRender} from "@fields/render/impl/LiteralFieldRender";
import {ILiteralRender} from "@fields/render/interfaces/literal";


export class LiteralField<Value extends string> extends AbstractField<
	Value,
	ILiteralRender<Value>
> implements ILiteralField<Value> {
	public readonly type = 'literal' as const
	public readonly _value!: Value
	public readonly render = new LiteralFieldRender<Value>()
	
	constructor(public readonly literalValue: Value) {
		super();
		this.initialValue = literalValue;
	}
	
}

