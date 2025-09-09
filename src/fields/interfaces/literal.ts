import {IField} from '@fields/interfaces/field'
import {ILiteralRender} from "@fields/render/interfaces/literal";


export interface ILiteralField<Value extends string> extends IField<Value, ILiteralRender<Value>> {
	type: 'literal'
	
	literalValue: Value
}
