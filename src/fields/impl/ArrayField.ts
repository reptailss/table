import {AbstractField} from '@fields/abstract/AbstractField';
import {IArrayField} from '@fields/interfaces/array'
import {IField} from '@fields/interfaces/field'
import {ArrayFieldRender} from "@fields/render/impl/ArrayFieldRender";
import {IArrayRender} from "@fields/render/interfaces/array";


export class ArrayField<
	Shape extends IField,
> extends AbstractField<
	Shape['_value'][],
	IArrayRender<Shape['_value'][]>
> implements IArrayField<Shape> {
	public readonly type = 'array' as const
	public readonly _value!: Shape['_value'][]
	public readonly render = new ArrayFieldRender<Shape['_value'][]>() as IArrayRender<Shape['_value'][]>
	
	public max: number | null = null
	public min: number | null = null
	
	constructor(
		public readonly shape: Shape,
	) {
		super()
		this.setInitialValue([shape.initialValue])
	}
	
	
	public setMin(minValue: number): this {
		this.min = minValue
		return this
	}
	
	
	public setMax(maxValue: number): this {
		this.max = maxValue
		return this
	}
}

