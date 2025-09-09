import {ISortableValue} from "@sortable/interfaces/sortableValue";

export interface ISortableManager<Row> {
	direction: 'ASC' | 'DESC'
	sortableValue: ISortableValue<Row> | null
	
	setDirection(direction: 'ASC' | 'DESC'): this
	
	setSortableValue(sortable: ISortableValue<Row>): this
	
}