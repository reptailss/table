import {ScreensTableRenderView} from "@screens/render/interfaces/screenTableRender";


export interface IScreensRender<Row,ActionsContext, TableContext,AppContext> {
	
	ScreensRender: ScreensTableRenderView<Row,ActionsContext, TableContext,AppContext>
	
	setScreensRender(render: ScreensTableRenderView<Row,ActionsContext, TableContext,AppContext>): this
	
}