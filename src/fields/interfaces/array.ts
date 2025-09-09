import {IField} from '@fields/interfaces/field'
import {IArrayRender} from "@fields/render/interfaces/array";

export interface IArrayField<
	Shape extends IField,
> extends IField<
	Shape['_value'][],
	IArrayRender<Shape['_value'][]>
> {
	type: 'array'
	min: number | null
	max: number | null
	shape: Shape
	
	setMax(max: number): this
	
	setMin(min: number): this
	
}
