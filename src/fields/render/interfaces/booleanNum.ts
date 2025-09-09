import {IFieldRender} from "@fields/render/interfaces/render";
import {RenderStyleValue} from "@fields/render/types";

export interface IBooleanNumRender<Value extends 0 | 1 = 0 | 1> extends IFieldRender<
	Value,
	IBooleanNumValueRenderConfig<Value>
> {
}


export interface IBooleanNumValueRenderConfig<Value extends 0 | 1> {
	fontSize: RenderStyleValue | null
	margin: RenderStyleValue | null
	padding: RenderStyleValue | null
	color: RenderStyleValue | null
	
	hasToText: boolean
	
	setFontSize(fontSize: RenderStyleValue): this
	
	setMargin(margin: RenderStyleValue): this
	
	setPadding(fontSize: RenderStyleValue): this
	
	setColor(color: RenderStyleValue): this
	
	transformValueCb: ((value: Value, translate: (key: string) => string) => string) | null
	
	setTransformValue(cb: (value: Value, translate: (key: string) => string) => string): this
	
	toText(): this
	
	
}