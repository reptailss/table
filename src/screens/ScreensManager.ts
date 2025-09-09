import {IScreensManager} from '@screens/interfaces/screenManager'
import {DefaultScreens} from '@screens/defaultScreens/DefaultScreens'
import {IDefaultScreens} from '@screens/interfaces/defaultScreens'
import {IScreensRender} from '@screens/render/interfaces/screensRender'
import {ScreensRender} from '@screens/render/ScreensRender'
import {IScreen} from "@screens/interfaces/screen";
import {IScreenRender} from "@screens/render/interfaces/screenRender";

export class ScreensManager<Row, ActionsContext, TableContext, AppContext> implements IScreensManager<Row, ActionsContext, TableContext, AppContext> {
	public defaultScreens: IDefaultScreens<Row, ActionsContext, TableContext, AppContext> = new DefaultScreens()
	public screensRender: IScreensRender<Row, ActionsContext, TableContext, AppContext> = new ScreensRender()
	
	public targetScreenKey: string = this.defaultScreens.listScreen.key
	public screens: IScreen<Row, ActionsContext, TableContext, AppContext>[] = [
		this.defaultScreens.listScreen,
		this.defaultScreens.exportScreen,
		this.defaultScreens.docsScreen,
		this.defaultScreens.templatesScreen,
		this.defaultScreens.customColumnsScreen,

	]
	
	public appendScreen(screen: IScreen<Row, ActionsContext, TableContext, AppContext>) {
		this.screens.push(screen)
		return this
	}
	
	public prependScreen(screen: IScreen<Row, ActionsContext, TableContext, AppContext>) {
		this.screens.push(screen)
		return this
	}
	
	public setTargetScreenKey(key: keyof IDefaultScreens<Row, ActionsContext, TableContext, AppContext> | string): this {
		this.targetScreenKey = key
		return this
	}
	
	public configureAllScreensRender(cb: (screenRender: IScreenRender<Row, ActionsContext, TableContext, AppContext>) => void): this {
		this.screens.forEach(screen => {
			cb(screen.render as IScreenRender<Row, ActionsContext, TableContext, AppContext>)
		})
		return this
	}
	
}