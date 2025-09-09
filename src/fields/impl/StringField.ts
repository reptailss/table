import {IStringField} from '@fields/interfaces/string'
import {AbstractField} from '@fields/abstract/AbstractField';
import {StringFieldRender} from "@fields/render/impl/StringFieldRender";
import {IStringRender} from "@fields/render/interfaces/string";


export class StringField extends AbstractField<
	string,
	IStringRender
> implements IStringField {
	public readonly type = 'string' as const
	public readonly _value!: string
	public readonly render = new StringFieldRender()
	public initialValue = ''
	public isId: boolean = false
	
	public setIsId(): this {
		this.isId = true
		return this
	}
	
}

