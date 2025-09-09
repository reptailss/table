import {IScreen} from "@screens/interfaces/screen";

export interface IDefaultScreens<Row,ActionsContext, TableContext,AppContext> {
	listScreen: IScreen<Row,ActionsContext, TableContext,AppContext>
	
	exportScreen: IScreen<Row,ActionsContext, TableContext,AppContext>
	
	templatesScreen: IScreen<Row,ActionsContext, TableContext,AppContext>
	
	customColumnsScreen: IScreen<Row,ActionsContext, TableContext,AppContext>
	
	docsScreen: IScreen<Row,ActionsContext, TableContext,AppContext>
}