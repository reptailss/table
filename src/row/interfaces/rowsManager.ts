import {IField} from "@fields/interfaces/field";


export interface IRowsManager<Row> {
	
	defaultGetRowKeyCb(row: Row): string | number
	
	getRowKeyCb:((row: Row)=> string | number) | null
	
	setRowKeyCb(cb: (row: Row) => string | number): this
	
	rowField: IField<Row>
	
}

