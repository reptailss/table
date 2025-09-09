import {AbstractScreen} from '@screens/abstract/AbstractScreen'
import {ListScreenRender} from "@screens/defaultScreens/listScreen/ListScreenRender";
import {IScreen} from "@screens/interfaces/screen";


const ScreenOnMount = () => {
	return null
}

export class ListScreen<Row,ActionsContext, TableContext,AppContext> extends AbstractScreen<Row,ActionsContext, TableContext,AppContext> implements IScreen<Row,ActionsContext, TableContext,AppContext> {
	
	public render = new ListScreenRender<Row,ActionsContext, TableContext,AppContext>()
	public key: string = 'listScreen'
	public name: string = 'list'
	public ScreenOnMount = ScreenOnMount
	
}