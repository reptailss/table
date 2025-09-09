import {AbstractField} from '@fields/abstract/AbstractField';
import {ExtendObjectFieldResult, ObjectFieldResult, ObjectValueField} from "@fields/interfaces/objectFields";
import {IObjectField} from "@fields/interfaces/object";
import {ObjectFieldRender} from "@fields/render/impl/ObjectFieldRender";
import {IFieldRender} from "@fields/render/interfaces/render";


export class ObjectField<
	Shape extends ObjectValueField,
> extends AbstractField<
	ObjectFieldResult<Shape>,
	IFieldRender<ObjectFieldResult<Shape>>
> implements IObjectField<Shape, ObjectFieldResult<Shape>> {
	public readonly type = 'object' as const
	public readonly _value!: ObjectFieldResult<Shape>
	public readonly render = new ObjectFieldRender<any>()
	
	public shape: Shape = {} as Shape
	public showInPopover: boolean = false
	
	constructor(
		private readonly initialShape: Shape,
	) {
		super()
		this.shape = initialShape
		const shapeInitialValue: Record<string, any> = {}
		for (const key in this.shape) {
			shapeInitialValue[key] = this.shape[key].initialValue
		}
		this.setInitialValue(shapeInitialValue as ObjectFieldResult<Shape>)
	}
	
	public partial(): IObjectField<Shape, Partial<
		ObjectFieldResult<Shape>
	>> {
		const newShape: ObjectValueField = {}
		for (const key in this.shape) {
			newShape[key as any] = this.shape[key].setOptional()
		}
		return new ObjectField(newShape) as unknown as IObjectField<Shape, Partial<
			ObjectFieldResult<Shape>
		>>
	}
	
	public merge<R extends ObjectValueField>(
		schema: IObjectField<R>,
	): IObjectField<
		ExtendObjectFieldResult<
			ObjectFieldResult<Shape>,
			ObjectFieldResult<R>
		>
	> {
		return new ObjectField({
			...this.shape,
			...schema.shape,
		}) as unknown as IObjectField<
			ExtendObjectFieldResult<
				ObjectFieldResult<Shape>,
				ObjectFieldResult<R>
			>
		>
	}
	
	
	public setShowInPopover(hasShowInPopover?: boolean): this {
		this.showInPopover = typeof hasShowInPopover !== 'undefined' ? hasShowInPopover : true
		return this
	}
	
	public clone(): IObjectField<Shape, ObjectFieldResult<Shape>> {
		const newObject = new ObjectField(this.initialShape) as any
		newObject
			.setName(this.name)
		
		if (this.render.valueRenderConfig.showInPopover) {
			newObject.render.valueRenderConfig.setShowInPopover()
		}
		
		if (this.isOptional) {
			newObject.setOptional()
		}
		if (this.isNullable) {
			newObject.setNullable()
		}
		if (this.render) {
			newObject.render = this.render as any
		}
		if (this.initialValue) {
			newObject.setInitialValue(this.initialValue as ObjectFieldResult<Shape>)
		}
		
		return newObject
	}
}

