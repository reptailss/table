import {IExportProvider} from "@exports/interfaces/exportProvider";

export interface IExportManager<Template, TableContext, AppContext> {
	providers: IExportProvider<Template, TableContext, AppContext>[]
	
	addProvider(provider: IExportProvider<Template, TableContext, AppContext>): this
}