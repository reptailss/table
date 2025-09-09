import { AbstractField } from '@fields/abstract/AbstractField';
import {IDateField} from '@fields/interfaces/date'
import {DateFieldRender} from "@fields/render/impl/DateFieldRender";
import {IDateRender} from "@fields/render/interfaces/date";


export class DateField extends AbstractField<Date, IDateRender> implements IDateField {
	public readonly type = 'date' as const
	public readonly _value!: Date
	public readonly render = new DateFieldRender()
	
	
}

