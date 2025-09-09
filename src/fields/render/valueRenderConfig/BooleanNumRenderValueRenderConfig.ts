import {AbstractValueRenderConfig} from "@fields/render/valueRenderConfig/AbstractValueRenderConfig";
import {IBooleanNumValueRenderConfig} from "@fields/render/interfaces/booleanNum";

export class BooleanNumRenderValueRenderConfig<Value extends 0 | 1> extends AbstractValueRenderConfig implements IBooleanNumValueRenderConfig<Value> {
	public transformValueCb: ((value: Value, translate: (key: string) => string) => string) | null = null
	public hasToText: boolean = false
	
	public setTransformValue(cb: (value: Value, translate: (key: string) => string) => string): this {
		this.transformValueCb = cb;
		return this
	}
	
	public toText(): this {
		this.hasToText = true
		return this
	}
}