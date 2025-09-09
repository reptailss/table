import {IFieldRender} from "@fields/render/interfaces/render";
import {RenderStyleValue} from "@fields/render/types";

export interface INumberRender<Value extends number = number> extends IFieldRender<
	Value,
	INumberValueRenderConfig<Value>
> {

}


export interface INumberValueRenderConfig<Value extends number = number> {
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