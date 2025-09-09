import {AbstractValueRenderConfig} from "@fields/render/valueRenderConfig/AbstractValueRenderConfig";
import {IBooleanValueRenderConfig} from "@fields/render/interfaces/boolean";

export class BooleanRenderValueRenderConfig<Value extends boolean> extends AbstractValueRenderConfig implements IBooleanValueRenderConfig<Value> {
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