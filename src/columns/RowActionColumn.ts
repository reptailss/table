import {
	ActionRowButtonsCellRenderView,
	ActionRowCellRenderView
} from "@screens/render/interfaces/rowCellRender";
import {IActionRowButton, IRowActionColumn} from "@columns/interfaces/rowActionColumn";
import {ActionHeadCellRenderView} from "@screens/render/interfaces/actionHeadCellRender";



export class RowActionColumn<Row, ActionsContext, TableContext, AppContext> implements IRowActionColumn<Row, ActionsContext, TableContext, AppContext> {
	
	public hiddenInUI: boolean = false
	public actionButtons: IActionRowButton<Row, ActionsContext, TableContext, AppContext>[] = []
	
	public ActionRowCellRender: ActionRowCellRenderView<Row, ActionsContext, TableContext, AppContext> | null = null
	public ActionHeadCellRender: ActionHeadCellRenderView<Row, ActionsContext, TableContext, AppContext> | null = null
	public ActionRowButtonsCellRender: ActionRowButtonsCellRenderView<Row, ActionsContext, TableContext, AppContext> | null = null
	
	public setHiddenInUI(): this {
		this.hiddenInUI = true
		return this
	}
	
	public setActionRowCellRender(ActionRowCellRender: ActionRowCellRenderView<Row, ActionsContext, TableContext, AppContext>) {
		this.ActionRowCellRender = ActionRowCellRender
		return this
	}
	
	public setActionHeadCellRender(ActionHeadCellRender: ActionHeadCellRenderView<Row, ActionsContext, TableContext, AppContext>) {
		this.ActionHeadCellRender = ActionHeadCellRender
		return this
	}
	
	public setActionButtons(actionButtons: IActionRowButton<Row, ActionsContext, TableContext, AppContext>[]): this {
		this.actionButtons = actionButtons
		return this
	}
	
	public setActionRowButtonsCellRender(ActionRowButtonsCellRender: ActionRowButtonsCellRenderView<Row, ActionsContext, TableContext, AppContext>): this {
		this.ActionRowButtonsCellRender = ActionRowButtonsCellRender
		return this
	}
	
}