import {IField} from '@fields/interfaces/field'
import {ExtendObjectFieldResult, ObjectFieldResult, ObjectValueField} from "@fields/interfaces/objectFields";
import {IObjectRender} from "@fields/render/interfaces/object";


export interface IObjectField<
	Shape extends ObjectValueField,
	Value = ObjectFieldResult<Shape>
> extends IField<
	Value, IObjectRender<Value>
> {
	type: 'object'
	shape: Shape
	
	partial(): IObjectField<Shape, Partial<Value>>
	
	merge<R extends ObjectValueField>(
		schema: IObjectField<R>,
	): IObjectField<
		ExtendObjectFieldResult<
			Value,
			ObjectFieldResult<R>
		>
	>
	clone(): IObjectField<Shape, Value>
}




