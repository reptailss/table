import {IScreen} from "@screens/interfaces/screen";
import {AbstractScreen} from "@screens/abstract/AbstractScreen";
import {CustomColumnsScreenRender} from "@screens/defaultScreens/customColumnScreen/CustomColumnsScreenRender";


const ScreenOnMount = () => {
	return null
}

export class CustomColumnScreen<Row, ActionsContext, TableContext, AppContext> extends AbstractScreen<Row, ActionsContext, TableContext, AppContext> implements IScreen<Row, ActionsContext, TableContext, AppContext> {
	
	public render = new CustomColumnsScreenRender<Row, ActionsContext, TableContext, AppContext>()
	public key: string = 'customColumnsScreen'
	public name: string = 'customColumns'
	public ScreenOnMount = ScreenOnMount
	
}