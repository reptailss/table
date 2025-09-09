import {AbstractField} from '@fields/abstract/AbstractField';
import {IBooleanNumField} from '@fields/interfaces/booleanNum'
import {BooleanNumRender} from "@fields/render/impl/BooleanNumRender";
import {IBooleanNumRender} from "@fields/render/interfaces/booleanNum";


export class BooleanNumField extends AbstractField<0 | 1, IBooleanNumRender> implements IBooleanNumField {
	public readonly type = 'booleanNum' as const
	public readonly _value!: 0 | 1
	public readonly render = new BooleanNumRender()
	public initialValue: 0 | 1 = 0
	
}

