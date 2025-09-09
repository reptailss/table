import {IField} from "@fields/interfaces/field";
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {RowCellRenderView} from "@screens/render/interfaces/rowCellRender";
import {SxStyle, SxStyles} from "@sx";


export class RowColumn<
	Row,
	CellValue,
	CellField extends IField<CellValue> = IField<CellValue>,
> implements IRowColumn<Row, CellValue> {
	public rowCellField: CellField
	public hiddenInUI: boolean = false
	public RowCellRender: RowCellRenderView<Row> | null = null
	public showInCustomColumns: boolean = false
	public showInTemplates: boolean = false
	public name: string = ''
	public meta: Record<string, unknown> = {}
	public rowCellRenderDynamicStyleCb: ((row: Row) => SxStyle) | null = null
	public getValueCb: (row: Row) => CellField['_value']
	
	constructor(
		public readonly key: string,
		rowCellField: CellField,
		getValueCb: (row: Row) => CellField['_value']
	) {
		this.rowCellField = rowCellField
		this.getValueCb = getValueCb
	}
	
	public setName(name: string): this {
		this.name = name
		return this
	}
	
	public getRowCellValue(row: Row): CellValue {
		return this.getValueCb(row)
	}
	
	public setHiddenInUI(): this {
		this.hiddenInUI = true
		return this
	}
	
	public setRowCellRender(RowCellRenderView: RowCellRenderView<Row>) {
		this.RowCellRender = RowCellRenderView
		return this
	}
	
	public setShowInTemplates(): this {
		this.showInTemplates = true
		return this
	}
	
	public setShowInCustomColumns(): this {
		this.showInCustomColumns = true
		return this
	}
	
	public addMeta(key: string, value: unknown): this {
		this.meta[key] = value
		return this
	}
	
	public setRowCellRenderDynamicStyleCb(cb: (
		row: Row
	) => SxStyle): this {
		this.rowCellRenderDynamicStyleCb = cb
		return this
	}
}