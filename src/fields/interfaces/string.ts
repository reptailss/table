import {IField} from '@fields/interfaces/field'
import {IStringRender} from "@fields/render/interfaces/string";


export interface IStringField extends IField<string, IStringRender> {
	type: 'string'
	
	isId: boolean
	
	setIsId(): this
}