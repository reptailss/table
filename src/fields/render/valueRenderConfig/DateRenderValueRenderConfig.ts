import {AbstractValueRenderConfig} from "@fields/render/valueRenderConfig/AbstractValueRenderConfig";
import {IDateValueRenderConfig} from "@fields/render/interfaces/date";

type Format =
	| 'DD.MM.YYYY'
	| 'DD.MM.YYYY HH:mm'

export class DateRenderValueRenderConfig extends AbstractValueRenderConfig implements IDateValueRenderConfig {
	
	public format: Format | null = null
	public transformValueCb: ((value: Date, translate: (key: string) => string) => string) | null = null
	
	public setTransformValue(cb: (value: Date, translate: (key: string) => string) => string): this {
		this.transformValueCb = cb;
		return this
	}
	
	
	public setFormat(format: Format): this {
		this.format = format
		return this
	}
}