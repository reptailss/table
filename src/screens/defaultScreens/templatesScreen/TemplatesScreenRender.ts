import {
	ContainerTemplatesScreenRender
} from "@client/screensRender/templatesScreen/container/ContainerTemplatesScreenRender";
import {
	WorkspaceTemplatesScreenRender
} from "@client/screensRender/templatesScreen/workspace/WorkspaceTemplatesScreenRender";
import {IScreenRender} from "@screens/render/interfaces/screenRender";
import {ListScreenRender} from "@screens/defaultScreens/listScreen/ListScreenRender";
import {ContainerTableRenderView} from "@screens/render/interfaces/containerTableRender";
import {WorkspaceTableRenderView} from "@screens/render/interfaces/workspaceTableRender";

export class TemplatesScreenRender<Row, ActionsContext, TableContext, AppContext> extends ListScreenRender<Row, ActionsContext, TableContext, AppContext> implements IScreenRender<Row, ActionsContext, TableContext, AppContext> {
	public ContainerRender: ContainerTableRenderView = ContainerTemplatesScreenRender
	public WorkspaceRender: WorkspaceTableRenderView = WorkspaceTemplatesScreenRender
	
}