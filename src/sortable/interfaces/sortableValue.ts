export interface ISortableValue<Row> {
	key: string
	cb: ((row: Row) => string | number)
}