import {IScreenRender} from '@screens/render/interfaces/screenRender'
import {ReactNode} from "react";

export type ScreenOnMount = () => ReactNode

export interface IScreen<Row, ActionsContext, TableContext, AppContext> {
	render: IScreenRender<Row, ActionsContext, TableContext, AppContext>
	
	ScreenOnMount: ScreenOnMount
	
	hide: boolean
	
	key: string
	
	name: string
	
	setHide(hide?: boolean): this
	
}
