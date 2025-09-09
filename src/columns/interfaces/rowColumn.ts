import {IField} from "@fields/interfaces/field";
import {RowCellRenderView} from "@screens/render/interfaces/rowCellRender";
import {SxStyle, SxStyles} from "@sx";


export interface IRowColumn<
	Row,
	CellValue,
	CellField extends IField<CellValue> = IField<CellValue>
> {
	meta: Record<string, unknown>
	
	key: string
	
	name: string
	
	hiddenInUI: boolean
	
	RowCellRender: RowCellRenderView<Row> | null
	
	rowCellField: CellField
	
	showInTemplates: boolean
	
	showInCustomColumns: boolean
	
	rowCellRenderDynamicStyleCb: ((row: Row) => SxStyle) | null
	
	getRowCellValue(row: Row): CellValue
	
	setName(name: string): this
	
	setHiddenInUI(): this
	
	setRowCellRender(RowCellRenderView: RowCellRenderView<Row>): this
	
	setShowInTemplates(): this
	
	setShowInCustomColumns(): this
	
	addMeta(key: string, value: unknown): this
	
	setRowCellRenderDynamicStyleCb(cb: (row: Row) => SxStyle): this
	
}
