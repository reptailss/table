export interface IViewHeadColumnCellConfig {
	colSpan: number
	rowSpan: number
	
	setColSpan(colSpan: number): this
	
	setRowSpan(rowSpan: number): this
}
