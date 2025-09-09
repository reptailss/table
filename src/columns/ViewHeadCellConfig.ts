import {IViewHeadColumnCellConfig} from "@columns/interfaces/viewHeadColumnCellConfig";

export class ViewHeadCellConfig implements IViewHeadColumnCellConfig{
	public colSpan:number = 1
	public rowSpan:number = 1
	
	public setColSpan(colSpan: number): this {
		this.colSpan = colSpan
		return  this
	}
	
	public setRowSpan(rowSpan: number): this {
		this.rowSpan = rowSpan
		return  this
	}
}