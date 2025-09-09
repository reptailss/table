import {IFieldRender} from "@fields/render/interfaces/render";
import {RenderStyleValue} from "@fields/render/types";

export interface ILiteralRender<Value extends string> extends IFieldRender<
	Value,
	ILiteralValueRenderConfig
> {
}


export interface ILiteralValueRenderConfig {
	fontSize: RenderStyleValue | null
	margin: RenderStyleValue | null
	padding: RenderStyleValue | null
	color: RenderStyleValue | null
	
	setFontSize(fontSize: RenderStyleValue): this
	
	setMargin(margin: RenderStyleValue): this
	
	setPadding(fontSize: RenderStyleValue): this
	
	setColor(color: RenderStyleValue): this
	
}