import {Table} from "../../table/Table";
import {IBmsTable} from "./types/bmsTable";
import {BmsTableAppContext} from "./types/appContext";
import {BmsTableTemplate} from "./types/templates";
import {BmsTableTranslationsProvider} from "./providers/BmsTranslationsProvider";
import {BmsTableTemplateProvider} from "./providers/BmsTableTemplateProvider";
import {BmsTableExcelExportProvider, BmsTablePdfExportProvider} from "./providers/BmsTableExportProvider";
import {BmsTableCustomColumnsProvider} from "./providers/BmsTableCustomColumnsProvider";
import {BmsDocsProvider} from "./providers/BmsDocsProvider";

export class BmsTable<
	Row,
	TableContext = null,
	ActionsContext = null
> extends Table<
	Row,
	TableContext,
	ActionsContext,
	BmsTableAppContext,
	BmsTableTemplate
> implements IBmsTable<
	Row,
	TableContext,
	ActionsContext
> {
	constructor(...args: ConstructorParameters<typeof Table<
		Row,
		TableContext,
		ActionsContext,
		BmsTableAppContext,
		BmsTableTemplate
	>>) {
		super(...args);
		this.setTranslationsProvider(new BmsTableTranslationsProvider())
		this.setTemplatesProvider(new BmsTableTemplateProvider<TableContext>())
		this.setCustomColumnsProvider(new BmsTableCustomColumnsProvider<TableContext>())
		this.setDocsProvider(new BmsDocsProvider())
		
		this.exportManager
			.addProvider(new BmsTablePdfExportProvider())
			.addProvider(new BmsTableExcelExportProvider())
		
		
		this.templateManager.rowManager.saveTemplateFieldByCb({
			key: 'nowDate',
			label: 'nowDate',
			getValueCb(props: {
				row: Row;
				tableContext: TableContext;
				appContext: BmsTableAppContext
			}): string {
				return new Date().toLocaleDateString()
			}
		}).saveTemplateFieldByCb({
			key: 'legalEntityName',
			label: 'legalEntityName',
			getValueCb(props: {
				row: Row;
				tableContext: TableContext;
				appContext: BmsTableAppContext
			}): Promise<string> | string {
				return props.appContext.legalEntityId.toString()
			}
		})
		
	}
}