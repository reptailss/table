import {IRowsManager} from '@row/interfaces/rowsManager'
import {IColumnsManager} from '@columns/interfaces/columnsManager'
import {IScreensManager} from '@screens/interfaces/screenManager'
import {ISortableManager} from "@sortable/interfaces/sortableManager";
import {ISearchManager} from "@searcher/interfaces/searchManager";
import {IPageableManager} from "@pageable/interfaces/pageableManager";
import {ITranslationsProvider} from '@translations/interfaces';
import {IGroupsManager} from '@groupsManager/interfaces/groupsManager';
import {ITemplateManager} from '@templates/interfaces/templatesManager';
import {ISelectedRowsManager} from "@selectedRows/interfaces/selectedRowsManager";
import {ISelectedGroupsManager} from "@selectedGroups/interfaces/selectedGroupsManager";
import {ITemplatesProvider} from "@templates/interfaces/templatesProvider";
import {IExportManager} from "@exports/interfaces/exportManager";
import {ICustomColumnProvider} from "@customColumns/interfaces/customColumnsProvider";
import { IDocsProvider } from '@docs/interfaces/docsProvider';

export interface ITable<Row, ActionsContext, TableContext, AppContext, Template> {
	
	rowsManager: IRowsManager<Row>
	
	columnsManager: IColumnsManager<Row, ActionsContext, TableContext, AppContext>
	
	screensManager: IScreensManager<Row, ActionsContext, TableContext, AppContext>
	
	sortableManager: ISortableManager<Row>
	
	searchManager: ISearchManager<Row>
	
	pageableManager: IPageableManager
	
	groupsManager: IGroupsManager<Row>
	
	translationsProvider: ITranslationsProvider<Row, ActionsContext, TableContext, AppContext> | null
	
	templateManager: ITemplateManager<Row, TableContext, AppContext>
	
	templatesProvider: ITemplatesProvider<Template, TableContext, AppContext> | null
	
	customColumnsProvider: ICustomColumnProvider<unknown, TableContext, AppContext> | null
	
	selectedRowsManager: ISelectedRowsManager<Row>
	
	selectedGroupsManager: ISelectedGroupsManager
	
	exportManager: IExportManager<Template, TableContext, AppContext>
	
	docsProvider: IDocsProvider<unknown, Template, TableContext, AppContext> | null
	
	setTemplatesProvider(templatesProvider: ITemplatesProvider<Template, TableContext, AppContext> | null): this
	
	setTranslationsProvider(translationsProvider: ITranslationsProvider<Row, ActionsContext, TableContext, AppContext>): this
	
	setCustomColumnsProvider<Settings>(customColumnsProvider: ICustomColumnProvider<Settings, TableContext, AppContext>): this
	
	setDocsProvider(docsProvider: IDocsProvider<unknown, Template, TableContext, AppContext>): this
}


