import {IViewHeadColumnCellConfig} from "@columns/interfaces/viewHeadColumnCellConfig";
import {ISortableValue} from "@sortable/interfaces/sortableValue";


export interface IHeadColumn<Row> {
	
	viewHeadCellConfig: IViewHeadColumnCellConfig
	
	sortableValue: ISortableValue<Row> | null
	
	name: string
	
	setName(name: string): this
	
	configureViewHeadCell(cb: (viewHeadCellConfig: IViewHeadColumnCellConfig) => void): this
	
	setSortableValue(sortableValue: ISortableValue<Row>): this
	
	
}