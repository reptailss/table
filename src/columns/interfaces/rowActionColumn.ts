import {
	ActionRowButtonCellScreenRenderView,
	ActionRowButtonsCellRenderView,
	ActionRowCellRenderView
} from "@screens/render/interfaces/rowCellRender";
import {IField} from "@fields/interfaces/field";
import {ActionHeadCellRenderView} from "@screens/render/interfaces/actionHeadCellRender";


export interface IRowActionColumn<Row, ActionsContext, TableContext, AppContext> {
	
	actionButtons: IActionRowButton<Row, ActionsContext, TableContext, AppContext>[]
	
	ActionRowCellRender: ActionRowCellRenderView<Row, ActionsContext, TableContext, AppContext> | null
	
	ActionHeadCellRender: ActionHeadCellRenderView<Row, ActionsContext, TableContext, AppContext> | null
	
	ActionRowButtonsCellRender: ActionRowButtonsCellRenderView<Row, ActionsContext, TableContext, AppContext> | null
	
	hiddenInUI: boolean
	
	setHiddenInUI(): this
	
	setActionRowCellRender(ActionRowCellRender: ActionRowCellRenderView<Row, ActionsContext, TableContext, AppContext>): this
	
	setActionHeadCellRender(ActionHeadCellRender: ActionHeadCellRenderView<Row, ActionsContext, TableContext, AppContext>): this
	
	setActionRowButtonsCellRender(ActionRowButtonsCellRender: ActionRowButtonsCellRenderView<Row, ActionsContext, TableContext, AppContext>): this
	
	setActionButtons(actionButtons: IActionRowButton<Row, ActionsContext, TableContext, AppContext>[]): this
	
	
}

export interface IActionRowButton<Row, ActionsContext, TableContext, AppContext> {
	
	icon: 'edit' | 'delete' | 'history' | 'info' | null
	tooltip: string | null
	isConfirmationRequired: boolean
	
	ActionButtonRender: ActionRowButtonCellScreenRenderView<Row, ActionsContext, TableContext, AppContext> | null
	
	setActionButtonRender(ActionButtonRender: ActionRowButtonCellScreenRenderView<Row, ActionsContext, TableContext, AppContext>): this
	
	setIcon(icon: 'edit' | 'delete' | 'history' | 'info'): this
	
	setTooltip(tooltip: string): this
	
	setRequiresConfirmation(): this
	
	run(props: {
		row: Row
		rowIndex: number
		rowField: IField<Row>
		actionsContext: ActionsContext
		tableContext: TableContext
		appContext: AppContext
	}): Promise<void>
}