import {IFieldRender} from "@fields/render/interfaces/render";
import {RenderStyleValue} from "@fields/render/types";

export interface IStringRender<Value extends string = string> extends IFieldRender<
	Value,
	IStringValueRenderConfig<Value>
> {
}


export interface IStringValueRenderConfig<Value extends string> {
	fontSize: RenderStyleValue | null
	margin: RenderStyleValue | null
	padding: RenderStyleValue | null
	color: RenderStyleValue | null
	
	setFontSize(fontSize: RenderStyleValue): this
	
	setMargin(margin: RenderStyleValue): this
	
	setPadding(fontSize: RenderStyleValue): this
	
	setColor(color: RenderStyleValue): this
	
	transformValueCb: ((value: Value, translate: (key: string) => string) => string) | null
	
	setTransformValue(cb: (value: Value,translate: (key: string) => string) => string): this
}