import {IScreensRender} from '@screens/render/interfaces/screensRender'
import {ScreensTableRenderView} from "@screens/render/interfaces/screenTableRender";
import {ScreensTableRender} from "@client/screensRender/screensTable/ScreensTableRender";

export class ScreensRender<Row,ActionsContext, TableContext,AppContext> implements IScreensRender<Row,ActionsContext, TableContext,AppContext> {
    
    public ScreensRender: ScreensTableRenderView<Row,ActionsContext, TableContext,AppContext> = ScreensTableRender
    
    
    public setScreensRender(ScreenRender: ScreensTableRenderView<Row,ActionsContext, TableContext,AppContext>): this {
        this.ScreensRender = ScreenRender
        return this
    }
}