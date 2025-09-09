import {TemplatesScreenRender} from "@screens/defaultScreens/templatesScreen/TemplatesScreenRender";
import {IScreen} from "@screens/interfaces/screen";
import {AbstractScreen} from "@screens/abstract/AbstractScreen";
import {useInitTemplatesScreen} from "@client/screensInit/useInitTemplatesScreen";


const ScreenOnMount = () => {
	useInitTemplatesScreen()
	return null
}

export class TemplatesScreen<Row, ActionsContext, TableContext, AppContext> extends AbstractScreen<Row, ActionsContext, TableContext, AppContext> implements IScreen<Row, ActionsContext, TableContext, AppContext> {
	
	public render = new TemplatesScreenRender<Row, ActionsContext, TableContext, AppContext>()
	public key: string = 'templatesScreen'
	public name: string = 'templates'
	public ScreenOnMount = ScreenOnMount
	
}