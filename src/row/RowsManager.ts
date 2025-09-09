import {IRowsManager} from '@row/interfaces/rowsManager'
import {IField} from "@fields/interfaces/field";
import {FieldsMatcher} from "@fields/helper/FieldsMatcher";

export class RowsManager<Row> implements IRowsManager<Row> {
	
	public getRowKeyCb: ((row: Row) => string | number) | null = null
	private rowIdKey: string | null = null
	
	constructor(public readonly rowField: IField<Row>) {
		this.findRowIdKey()
	}
	
	public defaultGetRowKeyCb(row: Row): string | number {
		if (this.rowIdKey) {
			return row[this.rowIdKey] as unknown as string | number
		}
		throw new Error('Not found row id key')
		
	}
	
	public setRowKeyCb(cb: (row: Row) => (string | number)): this {
		this.getRowKeyCb = cb
		return this
	}
	
	private findRowIdKey() {
		if (FieldsMatcher.isObject(this.rowField)) {
			const shape = this.rowField.shape
			for (const key in shape) {
				const field = shape[key]
				if (FieldsMatcher.isNumber(field)) {
					if (field.isId) {
						this.rowIdKey = key
						return
					}
				}
				if (FieldsMatcher.isString(field)) {
					if (field.isId) {
						this.rowIdKey = key
						return;
					}
				}
				
			}
		}
	}
}