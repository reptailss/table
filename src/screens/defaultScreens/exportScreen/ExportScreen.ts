import {AbstractScreen} from '@screens/abstract/AbstractScreen'
import {ExportScreenRender} from "@screens/defaultScreens/exportScreen/ExportScreenRender";
import {IScreen} from "@screens/interfaces/screen";
import {useInitExportScreen} from "@client/screensInit/useInitExportScreen";

const ScreenOnMount = () => {
	useInitExportScreen()
	return null
}


export class ExportScreen<Row, ActionsContext, TableContext, AppContext> extends AbstractScreen<Row, ActionsContext, TableContext, AppContext> implements IScreen<Row, ActionsContext, TableContext, AppContext> {
	
	public render = new ExportScreenRender<Row, ActionsContext, TableContext, AppContext>()
	public key: string = 'exportScreen'
	public name: string = 'export'
	public ScreenOnMount = ScreenOnMount
	
}