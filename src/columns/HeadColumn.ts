import {IHeadColumn} from "@columns/interfaces/headColumn";
import {ViewHeadCellConfig} from "@columns/ViewHeadCellConfig";
import {IViewHeadColumnCellConfig} from "@columns/interfaces/viewHeadColumnCellConfig";
import {ISortableValue} from "@sortable/interfaces/sortableValue";


export class HeadColumn<Row> implements IHeadColumn<Row> {
	
	public viewHeadCellConfig = new ViewHeadCellConfig()
	public sortableValue: ISortableValue<Row> | null = null
	
	public name: string = ''
	
	public setName(name: string): this {
		this.name = name
		return this
	}
	
	public configureViewHeadCell(cb: (viewHeadCellConfig: IViewHeadColumnCellConfig) => void): this {
		cb(this.viewHeadCellConfig)
		return this
	}
	
	public setSortableValue(sortableValue: ISortableValue<Row>): this {
		this.sortableValue = sortableValue
		return this
	}
	
}