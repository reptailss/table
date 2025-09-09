import {ContainerTableRenderView} from "@screens/render/interfaces/containerTableRender";
import {WorkspaceTableRenderView} from "@screens/render/interfaces/workspaceTableRender";
import {SidebarTableRenderView} from "@screens/render/interfaces/sidebarTableRender";
import {RowRenderView} from "@screens/render/interfaces/rowRender";
import {RowsRenderView} from "@screens/render/interfaces/rowsRender";
import {
	ActionRowButtonsCellRenderView,
	ActionRowCellRenderView,
	RowCellRenderView,
	RowCustomCellRenderView
} from "@screens/render/interfaces/rowCellRender";
import {HeadRenderView} from "@screens/render/interfaces/headRender";
import {HeadRowRenderView} from "@screens/render/interfaces/headRowRender";
import {HeadRowCellRenderView} from "@screens/render/interfaces/headRowCellRender";
import {HeadSortableValueRenderView} from "@screens/render/interfaces/headSortableRender";
import {SearchInputRenderView} from "@screens/render/interfaces/searchInputRender";
import {PaginationRenderView} from "@screens/render/interfaces/paginationRender";
import {SelectPerPageRenderView} from "@screens/render/interfaces/selectPerPageRender";
import {ActionHeadCellRenderView} from "@screens/render/interfaces/actionHeadCellRender";
import {SelectTargetGroupColumnRenderView} from "@screens/render/interfaces/selectTargetGroupColumnRender";
import {GroupsRenderView} from "@screens/render/interfaces/groupsRender";
import {GroupRenderView} from "@screens/render/interfaces/groupRender";
import {GroupHeadRenderView} from "@screens/render/interfaces/groupHeadRender";
import {GroupRowsRenderView} from "@screens/render/interfaces/groupRowsRender";
import {RowsSumValuesRenderView} from "@screens/render/interfaces/rowsSumValuesRender";
import {RowsMinValuesRenderView} from "@screens/render/interfaces/rowsMinValuesRender";
import {RowsAverageValuesRenderView} from "@screens/render/interfaces/rowsAverageValuesRender";
import {RowsMaxValuesRenderView} from '@screens/render/interfaces/rowsMaxValuesRender';
import {RowsOperationsValuesRenderView} from "@screens/render/interfaces/rowsOperationsValues";
import {
	HeadCellSelectedRowRenderView,
	OperationCellSelectedRowRenderView,
	RowCellSelectedRowRenderView
} from "@screens/render/interfaces/rowCellSelectedRowRender";
import {CheckboxSelectedRowRenderView} from "@screens/render/interfaces/checkboxSelectedRowRender";
import {CheckboxSelectedGroupRenderView} from "@screens/render/interfaces/checkboxSelectedGroupRender";
import {SidebarSelectedRowsRenderView} from "@screens/render/interfaces/sidebarSelectedRowsRender";
import {SidebarSelectedGroupsRenderView} from "@screens/render/interfaces/sidebarSelectedGroupsRender";
import {IScreenRender} from "@screens/render/interfaces/screenRender";
import {RowExportBtnRenderView} from "@screens/render/interfaces/rowExportRender";
import {RowCellEditStaticValueRenderView} from "@screens/render/interfaces/rowCellEditStaticValueRender";
import {RowDocsBtnRenderView} from "@screens/render/interfaces/rowDocRender";

export abstract class AbstractScreenRender<Row, ActionsContext, TableContext, AppContext> implements IScreenRender<Row, ActionsContext, TableContext, AppContext> {
	abstract ContainerRender: ContainerTableRenderView
	abstract WorkspaceRender: WorkspaceTableRenderView
	abstract SidebarRender: SidebarTableRenderView
	abstract SearchInputRender: SearchInputRenderView<Row>
	abstract SelectPerPageRender: SelectPerPageRenderView
	abstract SidebarSelectedRowsRender: SidebarSelectedRowsRenderView
	abstract SidebarSelectedGroupsRender: SidebarSelectedGroupsRenderView
	
	abstract SelectTargetGroupColumnRender: SelectTargetGroupColumnRenderView
	
	abstract HeadRender: HeadRenderView
	abstract HeadRowRender: HeadRowRenderView
	abstract HeadRowCellRender: HeadRowCellRenderView<Row>
	abstract HeadCellSelectedRowRender: HeadCellSelectedRowRenderView
	abstract OperationCellSelectedRowRender: OperationCellSelectedRowRenderView
	abstract HeadSortableValueRender: HeadSortableValueRenderView<Row>
	abstract GroupsRender: GroupsRenderView
	abstract GroupRender: GroupRenderView<Row>
	abstract GroupHeadRender: GroupHeadRenderView<Row>
	abstract GroupRowsRender: GroupRowsRenderView<Row>
	abstract RowExportBtnRender: RowExportBtnRenderView<Row>
	abstract RowDocsBtnRender: RowDocsBtnRenderView<Row>
	abstract CheckboxSelectedGroupRender: CheckboxSelectedGroupRenderView<Row>
	
	abstract RowsOperationsValuesRender: RowsOperationsValuesRenderView
	abstract RowsSumValuesRender: RowsSumValuesRenderView
	abstract RowsMinValuesRender: RowsMinValuesRenderView
	abstract RowsMaxValuesRender: RowsMaxValuesRenderView
	abstract RowsAverageValuesRender: RowsAverageValuesRenderView
	abstract RowsRender: RowsRenderView
	abstract RowRender: RowRenderView<Row>
	abstract RowCellRender: RowCellRenderView<Row>
	abstract RowCustomCellRender: RowCustomCellRenderView<Row>
	abstract RowCellEditStaticValueRender: RowCellEditStaticValueRenderView<Row>
	abstract RowCellSelectedRowRender: RowCellSelectedRowRenderView<Row>
	abstract CheckboxSelectedRowRender: CheckboxSelectedRowRenderView<Row>
	abstract ActionRowCellRender: ActionRowCellRenderView<Row, ActionsContext, TableContext, AppContext>
	abstract ActionHeadCellRender: ActionHeadCellRenderView<Row, ActionsContext, TableContext, AppContext>
	abstract ActionRowButtonsCellRender: ActionRowButtonsCellRenderView<Row, ActionsContext, TableContext, AppContext>
	abstract PaginationRender: PaginationRenderView
	
	
	public setContainerRender(): this {
		return this
	}
	
	public setWorkspaceRender(WorkspaceRender: WorkspaceTableRenderView): this {
		this.WorkspaceRender = WorkspaceRender
		return this
	}
	
	public setSidebarRender(SidebarRender: SidebarTableRenderView): this {
		this.SidebarRender = SidebarRender
		return this
	}
	
	public setSearchInputRender(SearchInputRender: SearchInputRenderView<Row>): this {
		this.SearchInputRender = SearchInputRender
		return this
	}
	
	public setSelectPerPageRender(SelectPerPageRender: SelectPerPageRenderView): this {
		this.SelectPerPageRender = SelectPerPageRender
		return this
	}
	
	public setSidebarSelectedRowsRender(SidebarSelectedRowsRender: SidebarSelectedRowsRenderView): this {
		this.SidebarSelectedRowsRender = SidebarSelectedRowsRender
		return this
	}
	
	public setSidebarSelectedGroupsRender(SidebarSelectedGroupsRender: SidebarSelectedGroupsRenderView): this {
		this.SidebarSelectedGroupsRender = SidebarSelectedGroupsRender
		return this
	}
	
	public setSelectTargetGroupColumnRender(SelectTargetGroupColumnRender: SelectTargetGroupColumnRenderView): this {
		this.SelectTargetGroupColumnRender = SelectTargetGroupColumnRender
		return this
	}
	
	public setHeadRowCellRender(HeadRowCellRender: HeadRowCellRenderView<Row>): this {
		this.HeadRowCellRender = HeadRowCellRender
		return this
	}
	
	
	public setHeadCellSelectedRowRender(HeadCellSelectedRowRender: HeadCellSelectedRowRenderView): this {
		this.HeadCellSelectedRowRender = HeadCellSelectedRowRender
		return this
	}
	
	public setOperationCellSelectedRowRender<Row>(OperationCellSelectedRowRender: OperationCellSelectedRowRenderView): this {
		this.OperationCellSelectedRowRender = OperationCellSelectedRowRender
		return this
	}
	
	public setHeadRender(HeadRender: HeadRenderView): this {
		this.HeadRender = HeadRender
		return this
	}
	
	public setHeadRowRender(HeadRowRender: HeadRowRenderView): this {
		this.HeadRowRender = HeadRowRender
		return this
	}
	
	public setActionHeadCellRender(ActionHeadCellRender: ActionHeadCellRenderView<Row, ActionsContext, TableContext, AppContext>): this {
		this.ActionHeadCellRender = ActionHeadCellRender
		return this
	}
	
	public setHeadSortableValueRender(HeadSortableValueRender: HeadSortableValueRenderView<Row>): this {
		this.HeadSortableValueRender = HeadSortableValueRender
		return this
	}
	
	
	public setGroupsRender(GroupsRender: GroupsRenderView): this {
		this.GroupsRender = GroupsRender
		return this
	}
	
	public setGroupRender(GroupRender: GroupsRenderView): this {
		this.GroupsRender = GroupRender
		return this
	}
	
	public setGroupHeadRender(GroupHeadRender: GroupHeadRenderView<Row>): this {
		this.GroupHeadRender = GroupHeadRender
		return this
	}
	
	public setGroupRowsRender(GroupRowsRender: GroupRowsRenderView<Row>): this {
		this.GroupRowsRender = GroupRowsRender
		return this
	}
	
	public setRowExportBtnRender(RowExportBtnRender: RowExportBtnRenderView<Row>): this {
		this.RowExportBtnRender = RowExportBtnRender
		return this
	}
	
	public setDocExportBtnRender(RowDocsBtnRender: RowDocsBtnRenderView<Row>): this {
		this.RowDocsBtnRender = RowDocsBtnRender
		return this
	}
	
	public setCheckboxSelectedGroupRender(CheckboxSelectedGroupRender: CheckboxSelectedGroupRenderView<Row>): this {
		this.CheckboxSelectedGroupRender = CheckboxSelectedGroupRender
		return this
	}
	
	public setRowsOperationsValuesRender(RowsOperationsValuesRender: RowsOperationsValuesRenderView): this {
		this.RowsOperationsValuesRender = RowsOperationsValuesRender
		return this
	}
	
	public setRowsSumValuesRender(RowsSumValuesRender: RowsSumValuesRenderView): this {
		this.RowsSumValuesRender = RowsSumValuesRender
		return this
	}
	
	public setRowsMinValuesRender(RowsMinValuesRender: RowsMinValuesRenderView): this {
		this.RowsMinValuesRender = RowsMinValuesRender
		return this
	}
	
	public setRowsMaxValuesRender(RowsMaxValuesRender: RowsMaxValuesRenderView): this {
		this.RowsMaxValuesRender = RowsMaxValuesRender
		return this
	}
	
	public setRowsAverageValuesRender(RowsAverageValuesRender: RowsAverageValuesRenderView): this {
		this.RowsAverageValuesRender = RowsAverageValuesRender
		return this
	}
	
	public setRowsRender(RowsRender: RowsRenderView): this {
		this.RowsRender = RowsRender
		return this
	}
	
	public setRowRender(RowRender: RowRenderView<Row>): this {
		this.RowRender = RowRender
		return this
	}
	
	public setRowCellRender(RowCellRender: RowCellRenderView<Row>): this {
		this.RowCellRender = RowCellRender
		return this
	}
	
	public setRowCustomCellRender(RowCustomCellRender: RowCustomCellRenderView<Row>): this {
		this.RowCustomCellRender = RowCustomCellRender
		return this
	}
	
	public setRowCellSelectedRowRender(RowCellSelectedRowRender: RowCellSelectedRowRenderView<Row>): this {
		this.RowCellSelectedRowRender = RowCellSelectedRowRender
		return this
	}
	
	public setRowCellEditStaticValueRender(RowCellEditStaticValueRender: RowCellEditStaticValueRenderView<Row>): this {
		this.RowCellEditStaticValueRender = RowCellEditStaticValueRender
		return this
	}
	
	public setCheckboxSelectedRowRender(CheckboxSelectedRowRender: CheckboxSelectedRowRenderView<Row>): this {
		this.CheckboxSelectedRowRender = CheckboxSelectedRowRender
		return this
	}
	
	public setActionRowCellRender(ActionRowCellRender: ActionRowCellRenderView<Row, ActionsContext, TableContext, AppContext>): this {
		this.ActionRowCellRender = ActionRowCellRender
		return this
	}
	
	public setActionRowButtonsCellRender(ActionRowButtonsCellRender: ActionRowButtonsCellRenderView<Row, ActionsContext, TableContext, AppContext>): this {
		this.ActionRowButtonsCellRender = ActionRowButtonsCellRender
		return this
	}
	
	public setPaginationRender(PaginationRender: PaginationRenderView): this {
		this.PaginationRender = PaginationRender
		return this
	}
	
	
}