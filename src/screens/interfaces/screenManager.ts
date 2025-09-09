import {IDefaultScreens} from '@screens/interfaces/defaultScreens'
import {IScreensRender} from '@screens/render/interfaces/screensRender'
import {IScreen} from "@screens/interfaces/screen";
import {IScreenRender} from "@screens/render/interfaces/screenRender";

export interface IScreensManager<Row, ActionsContext, TableContext, AppContext> {
	
	targetScreenKey: string
	
	screens: IScreen<Row, ActionsContext, TableContext, AppContext>[]
	
	screensRender: IScreensRender<Row, ActionsContext, TableContext, AppContext>
	
	defaultScreens: IDefaultScreens<Row, ActionsContext, TableContext, AppContext>
	
	appendScreen(screen: IScreen<Row, ActionsContext, TableContext, AppContext>): this
	
	prependScreen(screen: IScreen<Row, ActionsContext, TableContext, AppContext>): this
	
	setTargetScreenKey(key: keyof IDefaultScreens<Row, ActionsContext, TableContext, AppContext> | string): this
	
	configureAllScreensRender(cb: (screenRender: IScreenRender<Row, ActionsContext, TableContext, AppContext>) => void): this
	
	
	
}