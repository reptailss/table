import {IDefaultScreens} from '@screens/interfaces/defaultScreens'
import {ListScreen} from '@screens/defaultScreens/listScreen/ListScreen'
import {ExportScreen} from "@screens/defaultScreens/exportScreen/ExportScreen";
import {TemplatesScreen} from "@screens/defaultScreens/templatesScreen/TemplatesScreen";
import {IScreen} from "@screens/interfaces/screen";
import {CustomColumnScreen} from "@screens/defaultScreens/customColumnScreen/CustomColumnScreen";
import {DocsScreen} from "@screens/defaultScreens/docsScreen/DocsScreen";

export class DefaultScreens<Row, ActionsContext, TableContext, AppContext> implements IDefaultScreens<Row, ActionsContext, TableContext, AppContext> {
	public listScreen: IScreen<Row, ActionsContext, TableContext, AppContext> = new ListScreen<Row, ActionsContext, TableContext, AppContext>()
	public exportScreen: IScreen<Row, ActionsContext, TableContext, AppContext> = new ExportScreen<Row, ActionsContext, TableContext, AppContext>()
	public templatesScreen: IScreen<Row, ActionsContext, TableContext, AppContext> = new TemplatesScreen<Row, ActionsContext, TableContext, AppContext>()
	public customColumnsScreen: IScreen<Row, ActionsContext, TableContext, AppContext> = new CustomColumnScreen<Row, ActionsContext, TableContext, AppContext>()
	public docsScreen: IScreen<Row, ActionsContext, TableContext, AppContext> = new DocsScreen<Row, ActionsContext, TableContext, AppContext>()
	
}