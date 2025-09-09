import {IScreen} from '@screens/interfaces/screen'
import {IScreenRender} from "@screens/render/interfaces/screenRender";
import {ReactNode} from "react";

export abstract class AbstractScreen<Row, ActionsContext, TableContext, AppContext> implements IScreen<Row, ActionsContext, TableContext, AppContext> {
	public hide: boolean = false
	
	abstract key: string
	
	abstract name: string
	
	abstract render: IScreenRender<Row, ActionsContext, TableContext, AppContext>
	abstract ScreenOnMount: () => ReactNode
	
	setHide(hide?: boolean): this {
		this.hide = typeof hide !== 'undefined' ? hide : true
		return this
	}
	
}