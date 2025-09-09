import {IField} from '@fields/interfaces/field'
import {IEnumRender} from "@fields/render/interfaces/enum";


export interface IEnumField<Value extends readonly string[]> extends IField<
	Value[number],
	IEnumRender<Value>
> {
	type: 'enum'
	
	getValues(): Value
	
	setLabels(labels: Record<Value[number], string>): this
	
	getLabels(): Record<Value[number], string> | null
}


