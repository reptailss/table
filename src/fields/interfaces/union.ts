import {IField} from '@fields/interfaces/field'
import {IUnionRender} from "@fields/render/interfaces/union";


export type UnionFieldValueInput = Readonly<[IUnionFieldValue, ...IUnionFieldValue[]]>;

export interface IUnionField<
	Value extends UnionFieldValueInput,
> extends IField<
	Value[number]['field']['_value'],
	IUnionRender<Value[number]['field']['_value']>
> {
	type: 'union'
	
	showInPopover: boolean
	
	shape: Value
	
	setShowInPopover(hasShowInPopover?: boolean): this
}


export interface IUnionFieldValue<Value = any> {
	field: IField<Value>
	
	math(value: unknown): value is Value
	
}