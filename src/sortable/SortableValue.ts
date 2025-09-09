import {ISortableValue} from "@sortable/interfaces/sortableValue";

export class SortableValue<Row> implements ISortableValue<Row> {
	
	constructor(
		public readonly key: string,
		public readonly cb: (row: Row) => string | number
	) {
	}
	
}