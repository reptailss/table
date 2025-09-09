import {IScreenRender} from "@screens/render/interfaces/screenRender";
import {ListScreenRender} from "@screens/defaultScreens/listScreen/ListScreenRender";
import {ContainerTableRenderView} from "@screens/render/interfaces/containerTableRender";
import {WorkspaceTableRenderView} from "@screens/render/interfaces/workspaceTableRender";
import {
	ContainerCustomColumnsScreenRender
} from "@client/screensRender/customColumns/container/ContainerCustomColumnsScreenRender";
import {
	WorkspaceCustomColumnsScreenRender
} from "@client/screensRender/customColumns/workspace/WorkspaceCustomColumnsScreenRender";

export class CustomColumnsScreenRender<Row, ActionsContext, TableContext, AppContext> extends ListScreenRender<Row, ActionsContext, TableContext, AppContext> implements IScreenRender<Row, ActionsContext, TableContext, AppContext> {
	public ContainerRender: ContainerTableRenderView = ContainerCustomColumnsScreenRender
	public WorkspaceRender: WorkspaceTableRenderView = WorkspaceCustomColumnsScreenRender
	
	
}