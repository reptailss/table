import {IFieldRender} from "@fields/render/interfaces/render";
import {RenderStyleValue} from "@fields/render/types";

export interface IDateRender<Value extends Date = Date> extends IFieldRender<
	Value,
	IDateValueRenderConfig
> {
}


type Format =
	| 'DD.MM.YYYY'
	| 'DD.MM.YYYY HH:mm'

export interface IDateValueRenderConfig {
	setFontSize(fontSize: RenderStyleValue): this
	
	fontSize: RenderStyleValue | null
	
	setMargin(margin: RenderStyleValue): this
	
	margin: RenderStyleValue | null
	
	setPadding(fontSize: RenderStyleValue): this
	
	padding: RenderStyleValue | null
	
	setColor(color: RenderStyleValue): this
	
	color: RenderStyleValue | null
	
	format: Format | null
	
	setFormat(format: Format): this
	
	transformValueCb: ((value: Date, translate: (key: string) => string) => string) | null
	
	setTransformValue(cb: (value: Date, translate: (key: string) => string) => string): this
}