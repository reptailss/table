import {IObjectValueRenderConfig} from "@fields/render/interfaces/object";

export class ObjectRenderValueRenderConfig<Value> implements IObjectValueRenderConfig<Value> {
	public showInPopover: boolean = false
	
	public setShowInPopover(): this {
		this.showInPopover = true
		return this
	}
}