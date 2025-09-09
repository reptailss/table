import {IFieldRender} from "@fields/render/interfaces/render";

export interface IObjectRender<Value> extends IFieldRender<
	Value,
	IObjectValueRenderConfig<Value>
> {
}


export interface IObjectValueRenderConfig<Value> {
	showInPopover:boolean
	setShowInPopover():this
}