import {IFieldRender} from "@fields/render/interfaces/render";

export interface IArrayRender<Value> extends IFieldRender<
	Value,
	IArrayValueRenderConfig<Value>
> {
}

export interface IArrayValueRenderConfig<Value> {
	showInPopover: boolean
	
	setShowInPopover(): this
}