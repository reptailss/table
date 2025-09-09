import {IArrayValueRenderConfig} from "@fields/render/interfaces/array";

export class ArrayRenderValueRenderConfig<Value> implements IArrayValueRenderConfig<Value> {
	public showInPopover: boolean = false
	
	public setShowInPopover(): this {
		this.showInPopover = true
		return this
	}
}