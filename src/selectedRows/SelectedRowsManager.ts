import {ISelectedRowsManager} from "@selectedRows/interfaces/selectedRowsManager";
import {FieldsMatcher} from "@fields/helper/FieldsMatcher";
import {IField} from "@fields/interfaces/field";

export class SelectedRowsManager<Row> implements ISelectedRowsManager<Row> {
	
	private hideRowsKeys: Record<string, boolean> = {}
	private rowIdKey: string | null = null
	private getRowCb: ((row: Row) => (string | number)) | null = null
	
	constructor(public readonly rowField: IField<Row>) {
		this.rowIdKey = this.findRowIdKey(rowField)
	}
	
	public isSelectRow(row: Row): boolean {
		const key = this.findRowKeyCb(row)
		return !(key in this.hideRowsKeys)
	}
	
	public unselectRow(row: Row): this {
		const key = this.findRowKeyCb(row)
		this.hideRowsKeys[key] = true
		return this
	}
	
	public selectRow(row: Row): this {
		const key = this.findRowKeyCb(row)
		if (key in this.hideRowsKeys) {
			delete this.hideRowsKeys[key]
		}
		return this
	}
	
	public selectAllRows(rows: Row[]): this {
		this.hideRowsKeys = {}
		return this
	}
	
	public deselectAllRows(rows: Row[]): this {
		if(rows.length){
			for(const row of rows){
				this.unselectRow(row)
			}
		}
		return this
	}
	
	public setGetRowCb(getRowCb: (row: Row) => (string | number)): this {
		this.getRowCb = getRowCb
		return this
	}
	
	public rerenderRows(): this {
		return this
	}
	
	private findRowKeyCb(row: Row): string | number {
		if (this.getRowCb) {
			return this.getRowCb(row)
		}
		if (this.rowIdKey === null) {
			throw new Error('Not found row id key')
		}
		if (this.rowIdKey === '') {
			return row as string
		}
		const keys = this.rowIdKey.split('.');
		if (keys.length === 1) {
			return row[this.rowIdKey] as unknown as string | number
		}
		let value: any = row;
		
		for (const key of keys) {
			if (!value) {
				break;
			}
			value = value[key];
		}
		return value as string | number
	}
	
	private findRowIdKey(field: IField, path?: string): string | null {
		if (
			FieldsMatcher.isString(field) && field.isId
		) {
			if (path) {
				return path
			}
			return ''
		}
		if (
			FieldsMatcher.isNumber(field) && field.isId
		) {
			if (path) {
				return path
			}
			return ''
		}
		if (FieldsMatcher.isObject(field)) {
			const shape = field.shape
			for (const key in shape) {
				const childField = shape[key]
				const res = this.findRowIdKey(childField, path ? `${path}.${key}` : key)
				if (res !== null) {
					return res
				}
				
			}
		}
		return null
	}
}