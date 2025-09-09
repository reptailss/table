import {IField} from '@fields/interfaces/field'
import {INumberRender} from "@fields/render/interfaces/number";
import {INumberFieldOperations} from "@fields/operations/interfaces/numberFieldOperations";

export interface INumberField extends IField<number, INumberRender> {
	type: 'number'
	
	max: number | null
	
	min: number | null
	
	isId: boolean
	
	operations: INumberFieldOperations
	
	setMax(max: number): this
	
	setMin(min: number): this
	
	setIsId(): this
	
	configureOperations(cb: (operations: INumberFieldOperations) => void): this
	
}

