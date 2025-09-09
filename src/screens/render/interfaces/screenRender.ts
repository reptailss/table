import {WorkspaceTableRenderView} from '@screens/render/interfaces/workspaceTableRender'
import {SidebarTableRenderView} from '@screens/render/interfaces/sidebarTableRender'
import {ContainerTableRenderView} from "@screens/render/interfaces/containerTableRender";
import {RowRenderView} from "@screens/render/interfaces/rowRender";
import {RowsRenderView} from "@screens/render/interfaces/rowsRender";
import {
	ActionRowButtonsCellRenderView,
	ActionRowCellRenderView,
	RowCellRenderView,
	RowCustomCellRenderView
} from "@screens/render/interfaces/rowCellRender";
import {HeadRenderView} from "@screens/render/interfaces/headRender";
import {HeadRowCellRenderView} from "@screens/render/interfaces/headRowCellRender";
import {HeadRowRenderView} from "@screens/render/interfaces/headRowRender";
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
import {RowsMaxValuesRenderView} from "@screens/render/interfaces/rowsMaxValuesRender";
import {RowsAverageValuesRenderView} from "@screens/render/interfaces/rowsAverageValuesRender";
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
import {RowExportBtnRenderView} from "@screens/render/interfaces/rowExportRender";
import {RowCellEditStaticValueRenderView} from "@screens/render/interfaces/rowCellEditStaticValueRender";
import {RowDocsBtnRenderView} from "@screens/render/interfaces/rowDocRender";


export interface IScreenRender<Row, ActionsContext, TableContext, AppContext> {
	ContainerRender: ContainerTableRenderView
	WorkspaceRender: WorkspaceTableRenderView
	
	SidebarRender: SidebarTableRenderView
	
	SearchInputRender: SearchInputRenderView<Row>
	SelectPerPageRender: SelectPerPageRenderView
	SelectTargetGroupColumnRender: SelectTargetGroupColumnRenderView
	SidebarSelectedRowsRender: SidebarSelectedRowsRenderView
	SidebarSelectedGroupsRender: SidebarSelectedGroupsRenderView
	
	HeadRender: HeadRenderView
	HeadRowRender: HeadRowRenderView
	HeadRowCellRender: HeadRowCellRenderView<Row>
	HeadCellSelectedRowRender: HeadCellSelectedRowRenderView
	OperationCellSelectedRowRender: OperationCellSelectedRowRenderView
	ActionHeadCellRender: ActionHeadCellRenderView<Row, ActionsContext, TableContext, AppContext>
	HeadSortableValueRender: HeadSortableValueRenderView<Row>
	GroupsRender: GroupsRenderView
	GroupRender: GroupRenderView<Row>
	GroupHeadRender: GroupHeadRenderView<Row>
	GroupRowsRender: GroupRowsRenderView<Row>
	CheckboxSelectedGroupRender: CheckboxSelectedGroupRenderView<Row>
	
	RowsOperationsValuesRender: RowsOperationsValuesRenderView
	RowsSumValuesRender: RowsSumValuesRenderView
	RowsMinValuesRender: RowsMinValuesRenderView
	RowsMaxValuesRender: RowsMaxValuesRenderView
	RowsAverageValuesRender: RowsAverageValuesRenderView
	RowsRender: RowsRenderView
	RowRender: RowRenderView<Row>
	RowCellRender: RowCellRenderView<Row>
	RowCustomCellRender: RowCustomCellRenderView<Row>
	RowCellEditStaticValueRender: RowCellEditStaticValueRenderView<Row>
	RowCellSelectedRowRender: RowCellSelectedRowRenderView<Row>
	RowExportBtnRender: RowExportBtnRenderView<Row>
	RowDocsBtnRender: RowDocsBtnRenderView<Row>
	CheckboxSelectedRowRender: CheckboxSelectedRowRenderView<Row>
	ActionRowCellRender: ActionRowCellRenderView<Row, ActionsContext, TableContext, AppContext>
	ActionRowButtonsCellRender: ActionRowButtonsCellRenderView<Row, ActionsContext, TableContext, AppContext>
	PaginationRender: PaginationRenderView
	
	setContainerRender(container: ContainerTableRenderView): this
	
	setWorkspaceRender(workspaceRender: WorkspaceTableRenderView): this
	
	setSidebarRender(sidebarRender: SidebarTableRenderView): this
	
	setSearchInputRender(SearchInputRender: SearchInputRenderView<Row>): this
	
	setSelectPerPageRender(SelectPerPageRender: SelectPerPageRenderView): this
	
	setSelectTargetGroupColumnRender(SelectTargetGroupColumnRender: SelectTargetGroupColumnRenderView): this
	
	setSidebarSelectedRowsRender(SidebarSelectedRowsRender: SidebarSelectedRowsRenderView): this
	
	setSidebarSelectedGroupsRender(SidebarSelectedGroupsRender: SidebarSelectedGroupsRenderView): this
	
	setHeadRender(HeadRender: HeadRenderView): this
	
	setHeadRowRender(HeadRowRender: HeadRowRenderView): this
	
	setHeadRowCellRender(HeadRowCellRender: HeadRowCellRenderView<Row>): this
	
	
	setHeadCellSelectedRowRender(HeadCellSelectedRowRender: HeadCellSelectedRowRenderView): this
	
	setOperationCellSelectedRowRender<Row>(OperationCellSelectedRowRender: OperationCellSelectedRowRenderView): this
	
	setActionHeadCellRender(ActionHeadCellRender: ActionHeadCellRenderView<Row, ActionsContext, TableContext, AppContext>): this
	
	setHeadSortableValueRender(HeadSortableValueRender: HeadSortableValueRenderView<Row>): this
	
	
	setGroupsRender(GroupsRender: GroupsRenderView): this
	
	setGroupRender(GroupRender: GroupsRenderView): this
	
	setGroupHeadRender(GroupHeadRender: GroupHeadRenderView<Row>): this
	
	setGroupRowsRender(GroupRowsRender: GroupRowsRenderView<Row>): this
	
	setCheckboxSelectedGroupRender(CheckboxSelectedGroupRender: CheckboxSelectedGroupRenderView<Row>): this
	
	setRowsSumValuesRender(RowsSumValuesRender: RowsSumValuesRenderView): this
	
	setRowsMinValuesRender(RowsMinValuesRender: RowsMinValuesRenderView): this
	
	setRowsMaxValuesRender(RowsMaxValuesRender: RowsMaxValuesRenderView): this
	
	setRowsAverageValuesRender(RowsAverageValuesRender: RowsAverageValuesRenderView): this
	
	setRowsOperationsValuesRender(RowsOperationsValuesRender: RowsOperationsValuesRenderView): this
	
	setRowsRender(rowsRender: RowsRenderView): this
	
	setRowRender(rowRender: RowRenderView<Row>): this
	
	setRowCellRender(RowCellRender: RowCellRenderView<Row>): this
	
	setRowCustomCellRender(RowCustomCellRender: RowCustomCellRenderView<Row>): this
	
	setRowCellEditStaticValueRender(RowCellEditStaticValueRender: RowCellEditStaticValueRenderView<Row>): this
	
	setRowCellSelectedRowRender(RowCellSelectedRowRender: RowCellSelectedRowRenderView<Row>): this
	
	setRowExportBtnRender(rowExportBtnRender: RowExportBtnRenderView<Row>): this
	
	setDocExportBtnRender(rowDocBtnRender: RowDocsBtnRenderView<Row>): this
	
	setCheckboxSelectedRowRender(CheckboxSelectedRowRender: CheckboxSelectedRowRenderView<Row>): this
	
	setActionRowCellRender(ActionRowCellRender: ActionRowCellRenderView<Row, ActionsContext, TableContext, AppContext>): this
	
	setActionRowButtonsCellRender(ActionRowButtonsCellRender: ActionRowButtonsCellRenderView<Row, ActionsContext, TableContext, AppContext>): this
	
	setPaginationRender(PaginationRender: PaginationRenderView): this
}