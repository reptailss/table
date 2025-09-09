export interface IGroupColumn<Row> {
	
	name:string
	
	key:string
	
	getGroupValue(row: Row): string | number
	
	setName(name: string): this
}