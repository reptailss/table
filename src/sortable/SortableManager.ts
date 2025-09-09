import {ISortableValue} from "@sortable/interfaces/sortableValue";
import {ISortableManager} from "@sortable/interfaces/sortableManager";

export class SortableManager<Row> implements ISortableManager<Row> {
	public direction: 'ASC' | 'DESC' = 'ASC'
	public sortableValue:ISortableValue<Row> | null = null
	
	
	public setDirection(direction: "ASC" | "DESC"): this {
		this.direction = direction
		return this
	}
	
	
	public setSortableValue(sortable: ISortableValue<Row>): this {
		this.sortableValue = sortable
		return this
	}
	
	
}