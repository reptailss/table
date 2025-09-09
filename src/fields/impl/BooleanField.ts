import {AbstractField} from '@fields/abstract/AbstractField';
import {IBooleanField} from '@fields/interfaces/boolean'
import {BooleanFieldRender} from "@fields/render/impl/BooleanFieldRender";
import {IBooleanRender} from "@fields/render/interfaces/boolean";


export class BooleanField extends AbstractField<boolean, IBooleanRender> implements IBooleanField {
	public readonly type = 'boolean' as const
	public readonly _value!: boolean
	public readonly render = new BooleanFieldRender()
	public initialValue: boolean = false
}

