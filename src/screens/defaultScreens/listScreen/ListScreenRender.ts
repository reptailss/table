import {AbstractScreenRender} from '@screens/abstract/AbstractScreenRender'
import {WorkspaceScreenRender} from '@client/screensRender/defaultScreen/workspace/WorkspaceScreenRender'
import {SidebarScreenRender} from '@client/screensRender/defaultScreen/sidebar/SidebarScreenRender'
import {WorkspaceTableRenderView} from "@screens/render/interfaces/workspaceTableRender";
import {SidebarTableRenderView} from "@screens/render/interfaces/sidebarTableRender";
import {ContainerTableRenderView} from "@screens/render/interfaces/containerTableRender";

import {RowRenderView} from "@screens/render/interfaces/rowRender";
import {RowScreenRender} from "@client/screensRender/defaultScreen/row/RowScreenRender";
import {RowsRenderView} from "@screens/render/interfaces/rowsRender";
import {RowsScreenRender} from "@client/screensRender/defaultScreen/rows/RowsScreenRender";
import {
	ActionRowButtonsCellRenderView,
	ActionRowCellRenderView,
	RowCellRenderView,
    RowCustomCellRenderView
} from "@screens/render/interfaces/rowCellRender";
import {RowCellScreenRender} from "@client/screensRender/defaultScreen/rowCell/RowCellScreenRender";
import {HeadRenderView} from "@screens/render/interfaces/headRender";
import {HeadRowRenderView} from "@screens/render/interfaces/headRowRender";
import {HeadRowCellRenderView} from "@screens/render/interfaces/headRowCellRender";
import {HeadRowCellScreenRender} from "@client/screensRender/defaultScreen/headRowCell/HeadRowCellScreenRender";
import {HeadRowScreenRender} from "@client/screensRender/defaultScreen/headRow/HeadRowScreenRender";
import {HeadScreenRender} from "@client/screensRender/defaultScreen/head/HeadScreenRender";
import {
	HeadSortableValueScreenRender
} from "@client/screensRender/defaultScreen/headSortableValue/HeadSortableValueScreenRender";
import {HeadSortableValueRenderView} from "@screens/render/interfaces/headSortableRender";
import {SearchInputScreenRender} from "@client/screensRender/defaultScreen/searchInput/SearchInputScreenRender";
import {SearchInputRenderView} from "@screens/render/interfaces/searchInputRender";
import {PaginationScreenRender} from "@client/screensRender/defaultScreen/pagination/PaginationScreenRender";
import {PaginationRenderView} from "@screens/render/interfaces/paginationRender";
import {SelectPerPageRenderView} from "@screens/render/interfaces/selectPerPageRender";
import {SelectPerPageScreenRender} from "@client/screensRender/defaultScreen/selectPerPage/SelectPerPageScreenRender";
import {ActionRowCellScreenRender} from "@client/screensRender/defaultScreen/actionRowCell/ActionRowCellScreenRender";
import {ActionHeadCellRenderView} from "@screens/render/interfaces/actionHeadCellRender";
import {
	ActionRowButtonsCellScreenRender
} from "@client/screensRender/defaultScreen/actionRowCell/ActionRowButtonsCellScreenRender";
import {SelectTargetGroupColumnRenderView} from "@screens/render/interfaces/selectTargetGroupColumnRender";
import {
	SelectTargetGroupColumnsScreenRender
} from "@client/screensRender/defaultScreen/selectTargetGroupColumns/SelectTargetGroupColumnsScreenRender";
import {GroupsRenderView} from "@screens/render/interfaces/groupsRender";
import {GroupsScreenRender} from "@client/screensRender/defaultScreen/groupsRender/GroupsScreenRender";
import {GroupRenderView} from "@screens/render/interfaces/groupRender";
import {GroupListScreenRender} from "@client/screensRender/defaultScreen/groupRender/GroupListScreenRender";
import {GroupHeadRenderView} from "@screens/render/interfaces/groupHeadRender";
import {GroupRowsRenderView} from "@screens/render/interfaces/groupRowsRender";
import {GroupHeadScreenRender} from "@client/screensRender/defaultScreen/groupRender/GroupHeadScreenRender";
import {GroupRowsScreenRender} from "@client/screensRender/defaultScreen/groupRender/GroupRowsScreenRender";
import {RowsSumValuesRenderView} from "@screens/render/interfaces/rowsSumValuesRender";
import {RowsSumValuesScreenRender} from "@client/screensRender/defaultScreen/rowsSumValues/RowsSumValuesScreenRender";
import {RowsAverageValuesRenderView} from "@screens/render/interfaces/rowsAverageValuesRender";
import {RowsMaxValuesRenderView} from "@screens/render/interfaces/rowsMaxValuesRender";
import {RowsMinValuesRenderView} from "@screens/render/interfaces/rowsMinValuesRender";
import {RowsMinValuesScreenRender} from "@client/screensRender/defaultScreen/rowsMinValues/RowsMinValuesScreenRender";
import {RowsMaxValuesScreenRender} from "@client/screensRender/defaultScreen/rowsMaxValues/RowsMaxValuesScreenRender";
import {
	RowsAverageValuesScreenRender
} from "@client/screensRender/defaultScreen/rowsAverageValues/RowsAverageValuesScreenRender";
import {RowsOperationsValuesRenderView} from "@screens/render/interfaces/rowsOperationsValues";
import {
	RowsOperationValuesScreenRender
} from "@client/screensRender/defaultScreen/rowsOperationValues/RowsOperationValuesScreenRender";
import {
	HeadCellSelectedRowRenderView,
	OperationCellSelectedRowRenderView,
	RowCellSelectedRowRenderView
} from "@screens/render/interfaces/rowCellSelectedRowRender";
import {CheckboxSelectedRowRenderView} from "@screens/render/interfaces/checkboxSelectedRowRender";
import {
	CheckboxSelectedRowScreenRender
} from "@client/screensRender/defaultScreen/selectedRow/CheckboxSelectedRowScreenRender";
import {CheckboxSelectedGroupRenderView} from "@screens/render/interfaces/checkboxSelectedGroupRender";
import {EmptyRenderScreen} from "@client/screensRender/defaultScreen/emptyRender/EmptyRenderScreen";
import {
	ActionHeadRowCellScreenRender
} from "@client/screensRender/defaultScreen/actionHeadRowCell/ActionHeadRowCellScreenRender";
import {SidebarSelectedRowsRenderView} from "@screens/render/interfaces/sidebarSelectedRowsRender";
import {SidebarSelectedGroupsRenderView} from "@screens/render/interfaces/sidebarSelectedGroupsRender";
import {
	ContainerScreenRenderViewComponent
} from '@client/screensRender/defaultScreen/container/ContainerScreenRenderViewComponent';
import {IScreenRender} from "@screens/render/interfaces/screenRender";
import {RowExportBtnRenderView} from "@screens/render/interfaces/rowExportRender";
import {RowExportBtnScreenRender} from "@client/screensRender/defaultScreen/rowExport/RowExportBtnScreenRender";
import {
	RowCellEditStaticValueRender
} from "@client/screensRender/defaultScreen/rowCellEditStaticValue/RowCellEditStaticValueRender";
import {RowCellEditStaticValueRenderView} from "@screens/render/interfaces/rowCellEditStaticValueRender";
import {RowCustomCellScreenRender} from "@client/screensRender/defaultScreen/rowCell/RowCustomCellScreenRender";
import {RowDocBtnScreenRender} from "@client/screensRender/defaultScreen/rowDoc/RowDocBtnScreenRender";
import {RowDocsBtnRenderView} from "@screens/render/interfaces/rowDocRender";


export class ListScreenRender<Row, ActionsContext, TableContext, AppContext> extends AbstractScreenRender<Row, ActionsContext, TableContext, AppContext> implements IScreenRender<Row, ActionsContext, TableContext, AppContext> {
	public ContainerRender: ContainerTableRenderView = ContainerScreenRenderViewComponent
	public WorkspaceRender: WorkspaceTableRenderView = WorkspaceScreenRender
	
	public SidebarRender: SidebarTableRenderView = SidebarScreenRender
	public SearchInputRender: SearchInputRenderView<Row> = SearchInputScreenRender
	public SelectPerPageRender: SelectPerPageRenderView = SelectPerPageScreenRender
	public SidebarSelectedRowsRender: SidebarSelectedRowsRenderView = EmptyRenderScreen
	public SidebarSelectedGroupsRender: SidebarSelectedGroupsRenderView = EmptyRenderScreen
	
	public SelectTargetGroupColumnRender: SelectTargetGroupColumnRenderView = SelectTargetGroupColumnsScreenRender
	public GroupsRender: GroupsRenderView = GroupsScreenRender
	public GroupRender: GroupRenderView<Row> = GroupListScreenRender
	public GroupHeadRender: GroupHeadRenderView<Row> = GroupHeadScreenRender
	public GroupRowsRender: GroupRowsRenderView<Row> = GroupRowsScreenRender
	public RowExportBtnRender: RowExportBtnRenderView<Row> = RowExportBtnScreenRender
	public RowDocsBtnRender: RowDocsBtnRenderView<Row> = RowDocBtnScreenRender
	public CheckboxSelectedGroupRender: CheckboxSelectedGroupRenderView<Row> = EmptyRenderScreen
	
	public HeadRender: HeadRenderView = HeadScreenRender
	public HeadRowRender: HeadRowRenderView = HeadRowScreenRender
	public HeadRowCellRender: HeadRowCellRenderView<Row> = HeadRowCellScreenRender
	public HeadCellSelectedRowRender: HeadCellSelectedRowRenderView = EmptyRenderScreen
	public OperationCellSelectedRowRender: OperationCellSelectedRowRenderView = EmptyRenderScreen
	public ActionHeadCellRender: ActionHeadCellRenderView<Row, ActionsContext, TableContext, AppContext> = ActionHeadRowCellScreenRender
	public HeadSortableValueRender: HeadSortableValueRenderView<Row> = HeadSortableValueScreenRender
	
	
	public RowsOperationsValuesRender: RowsOperationsValuesRenderView = RowsOperationValuesScreenRender
	public RowsSumValuesRender: RowsSumValuesRenderView = RowsSumValuesScreenRender
	public RowsMinValuesRender: RowsMinValuesRenderView = RowsMinValuesScreenRender
	public RowsMaxValuesRender: RowsMaxValuesRenderView = RowsMaxValuesScreenRender
	public RowsAverageValuesRender: RowsAverageValuesRenderView = RowsAverageValuesScreenRender
	public RowsRender: RowsRenderView = RowsScreenRender
	public RowRender: RowRenderView<Row> = RowScreenRender
	public RowCellRender: RowCellRenderView<Row> = RowCellScreenRender
	public RowCustomCellRender: RowCustomCellRenderView<Row> = RowCustomCellScreenRender
	public RowCellEditStaticValueRender:RowCellEditStaticValueRenderView<Row> = RowCellEditStaticValueRender
	public RowCellSelectedRowRender: RowCellSelectedRowRenderView<Row> = EmptyRenderScreen
	public CheckboxSelectedRowRender: CheckboxSelectedRowRenderView<Row> = CheckboxSelectedRowScreenRender
	public ActionRowCellRender: ActionRowCellRenderView<Row, ActionsContext, TableContext, AppContext> = ActionRowCellScreenRender
	public ActionRowButtonsCellRender: ActionRowButtonsCellRenderView<Row, ActionsContext, TableContext, AppContext> = ActionRowButtonsCellScreenRender
	public PaginationRender: PaginationRenderView = PaginationScreenRender
	
}