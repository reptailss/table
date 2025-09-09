import {IExportManager} from "@exports/interfaces/exportManager";
import {IExportProvider} from "@exports/interfaces/exportProvider";

export class ExportManager<Template, TableContext, AppContext> implements IExportManager<Template, TableContext, AppContext> {
	public providers: IExportProvider<Template, TableContext, AppContext>[] = []
	
	public addProvider(provider: IExportProvider<Template, TableContext, AppContext>): this {
		this.providers.push(provider)
		return this
	}
}