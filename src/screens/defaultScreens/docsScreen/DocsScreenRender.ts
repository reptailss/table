import {
	HeadCellSelectedRowRenderView,
	OperationCellSelectedRowRenderView,
	RowCellSelectedRowRenderView
} from "@screens/render/interfaces/rowCellSelectedRowRender";
import {
	HeadCellSelectedRowRenderScreenRender
} from "@client/screensRender/defaultScreen/selectedRow/HeadSelectedRowCellScreenRender";
import {
	OperationSelectedRowCellScreenRender
} from "@client/screensRender/defaultScreen/selectedRow/OperationSelectedRowCellScreenRender";
import {CheckboxSelectedGroupRenderView} from "@screens/render/interfaces/checkboxSelectedGroupRender";
import {
	CheckboxSelectedGroupScreenRender
} from "@client/screensRender/defaultScreen/selectedGroup/CheckboxSelectedGroupScreenRender";
import {SidebarSelectedRowsRenderView} from "@screens/render/interfaces/sidebarSelectedRowsRender";
import {
	SidebarSelectedRowsScreenRender
} from "@client/screensRender/defaultScreen/selectedRow/SidebarSelectedRowsScreenRender";
import {SidebarSelectedGroupsRenderView} from "@screens/render/interfaces/sidebarSelectedGroupsRender";
import {
	SidebarSelectedGroupsScreenRender
} from "@client/screensRender/defaultScreen/selectedGroup/SidebarSelectedGroupsScreenRender";
import {SidebarTableRenderView} from "@screens/render/interfaces/sidebarTableRender";
import {SidebarExportScreenRender} from "@client/screensRender/exportScreen/sidebar/SidebarExportScreenRender";
import {ListScreenRender} from "@screens/defaultScreens/listScreen/ListScreenRender";
import {IScreenRender} from "@screens/render/interfaces/screenRender";
import {
	RowCellSelectedRowExportScreenRender
} from "@client/screensRender/exportScreen/selectedRow/RowCellSelectedRowExportScreenRender";
import {
	RowCellSelectedRowDocsScreenRender
} from "@client/screensRender/docsScreen/selectedRow/RowCellSelectedRowDocsScreenRender";
import { SidebarDocsScreenRender } from "@client/screensRender/docsScreen/sidebar/SidebarDocsScreenRender";

export class DocsScreenRender<Row, ActionsContext, TableContext, AppContext> extends ListScreenRender<Row, ActionsContext, TableContext, AppContext> implements IScreenRender<Row, ActionsContext, TableContext, AppContext> {
	public HeadCellSelectedRowRender: HeadCellSelectedRowRenderView = HeadCellSelectedRowRenderScreenRender
	public OperationCellSelectedRowRender: OperationCellSelectedRowRenderView = OperationSelectedRowCellScreenRender
	public RowCellSelectedRowRender: RowCellSelectedRowRenderView<Row> = RowCellSelectedRowDocsScreenRender
	public CheckboxSelectedGroupRender: CheckboxSelectedGroupRenderView<Row> = CheckboxSelectedGroupScreenRender
	public SidebarRender: SidebarTableRenderView = SidebarDocsScreenRender
	public SidebarSelectedRowsRender: SidebarSelectedRowsRenderView = SidebarSelectedRowsScreenRender
	public SidebarSelectedGroupsRender: SidebarSelectedGroupsRenderView = SidebarSelectedGroupsScreenRender
	
}