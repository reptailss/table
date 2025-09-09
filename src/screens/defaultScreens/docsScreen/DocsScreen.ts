import {AbstractScreen} from '@screens/abstract/AbstractScreen'
import {IScreen} from "@screens/interfaces/screen";
import {DocsScreenRender} from "@screens/defaultScreens/docsScreen/DocsScreenRender";
import {useInitDocsScreen} from "@client/screensInit/useInitDocsScreen";

const ScreenOnMount = () => {
	useInitDocsScreen()
	return null
}


export class DocsScreen<Row, ActionsContext, TableContext, AppContext> extends AbstractScreen<Row, ActionsContext, TableContext, AppContext> implements IScreen<Row, ActionsContext, TableContext, AppContext> {
	
	public render = new DocsScreenRender<Row, ActionsContext, TableContext, AppContext>()
	public key: string = 'docsScreen'
	public name: string = 'docs'
	public ScreenOnMount = ScreenOnMount
	
}