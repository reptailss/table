import {RenderStyleValue} from "@fields/render/types";


export class AbstractValueRenderConfig {
	public fontSize: RenderStyleValue | null = null
	public margin: RenderStyleValue | null = null
	public padding: RenderStyleValue | null = null
	public color: RenderStyleValue | null = null
	
	public setFontSize(fontSize: RenderStyleValue): this {
		this.fontSize = fontSize
		return this
	}
	
	
	public setMargin(margin: RenderStyleValue): this {
		this.margin = margin
		return this
	}
	
	
	public setPadding(padding: RenderStyleValue): this {
		this.padding = padding
		return this
	}
	
	
	public setColor(color: RenderStyleValue): this {
		this.color = color
		return this
	}
}