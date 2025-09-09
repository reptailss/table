import {AbstractValueRenderConfig} from "@fields/render/valueRenderConfig/AbstractValueRenderConfig";
import {IStringValueRenderConfig} from "@fields/render/interfaces/string";

export class StringRenderValueRenderConfig<Value extends string> extends AbstractValueRenderConfig implements IStringValueRenderConfig<Value> {
	public transformValueCb: ((value: Value,translate:(key:string)=>string) => string) | null = null
	
	public setTransformValue(cb: (value: Value,translate:(key:string)=>string) => string): this {
		this.transformValueCb = cb;
		return this
	}
}