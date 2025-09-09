import {AbstractValueRenderConfig} from "@fields/render/valueRenderConfig/AbstractValueRenderConfig";
import {INumberValueRenderConfig} from "@fields/render/interfaces/number";

export class NumberRenderValueRenderConfig<Value extends number> extends AbstractValueRenderConfig implements INumberValueRenderConfig<Value> {
	public transformValueCb: ((value: Value,translate:(key:string)=>string) => string) | null = null
	
	public setTransformValue(cb: (value: Value,translate:(key:string)=>string) => string): this {
		this.transformValueCb = cb;
		return this
	}
	
	
}