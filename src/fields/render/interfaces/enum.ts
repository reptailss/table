import {IFieldRender} from "@fields/render/interfaces/render";
import {RenderStyleValue} from "@fields/render/types";

export interface IEnumRender<Value extends readonly string[]> extends IFieldRender<
	Value[number],
	IEnumValueRenderConfig
> {
}


export interface IEnumValueRenderConfig {
	fontSize: RenderStyleValue | null
	margin: RenderStyleValue | null
	padding: RenderStyleValue | null
	color: RenderStyleValue | null
	
	setFontSize(fontSize: RenderStyleValue): this
	
	setMargin(margin: RenderStyleValue): this
	
	setPadding(fontSize: RenderStyleValue): this
	
	setColor(color: RenderStyleValue): this
}