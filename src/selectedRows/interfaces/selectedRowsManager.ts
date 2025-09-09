export interface ISelectedRowsManager<Row> {
	isSelectRow(row: Row): boolean
	
	selectRow(row: Row): this
	
	unselectRow(row: Row): this
	
	selectAllRows(rows: Row[]): this
	
	deselectAllRows(rows: Row[]): this
	
	setGetRowCb(cb: (row: Row) => string | number): this
	
	rerenderRows():this
}