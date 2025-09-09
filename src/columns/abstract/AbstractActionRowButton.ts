import {IActionRowButton, IRowActionColumn} from "@columns/interfaces/rowActionColumn";
import {ActionRowButtonCellScreenRenderView} from "@screens/render/interfaces/rowCellRender";
import {IField} from "@fields/interfaces/field";

export abstract class AbstractActionRowButton<Row, ActionsContext, TableContext,AppContext> implements IActionRowButton<Row, ActionsContext, TableContext,AppContext> {
	public icon: 'edit' | 'delete' | 'history' | 'info' | null = null
	public tooltip: string | null = null
	public ActionButtonRender: ActionRowButtonCellScreenRenderView<Row, ActionsContext, TableContext,AppContext> | null = null
	public isConfirmationRequired: boolean = false
	
	abstract run(props: {
		row: Row
		rowIndex: number
		rowActionColumn: IRowActionColumn<Row, ActionsContext, TableContext,AppContext>
		rowField: IField<Row>
		actionsContext: ActionsContext
		tableContext: TableContext
		appContext:AppContext
	}): Promise<void>
	
	public setActionButtonRender(ActionButtonRender: ActionRowButtonCellScreenRenderView<Row, ActionsContext, TableContext,AppContext>): this {
		this.ActionButtonRender = ActionButtonRender
		return this
	}
	
	public setIcon(icon: "edit" | "delete" | "history" | "info"): this {
		this.icon = icon
		return this
	}
	
	public setTooltip(tooltip: string): this {
		this.tooltip = tooltip
		return this
	}
	
	public setRequiresConfirmation(): this {
		return this
	}
}