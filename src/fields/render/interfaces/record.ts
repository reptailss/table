import {IFieldRender} from "@fields/render/interfaces/render";

export interface IRecordRender<Value extends Record<string, any>, > extends IFieldRender<
	Value,
	null
> {
}

