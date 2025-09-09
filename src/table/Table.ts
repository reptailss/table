import {IRowsManager} from '@row/interfaces/rowsManager'
import {IColumnsManager} from '@columns/interfaces/columnsManager'
import {ColumnsManager} from '@columns/ColumnsManager'
import {ITable} from '@table/interfaces'
import {ScreensManager} from '@screens/ScreensManager'
import {IScreensManager} from '@screens/interfaces/screenManager'
import {ISortableManager} from "@sortable/interfaces/sortableManager";
import {SortableManager} from "@sortable/SortableManager";
import {ISearchManager} from "@searcher/interfaces/searchManager";
import {SearchManager} from "@searcher/SearchManager";
import {IPageableManager} from "@pageable/interfaces/pageableManager";
import {PageableManager} from "@pageable/PageableManager";
import {ITranslationsProvider} from "@translations/interfaces";
import {GroupsManager} from "@groupsManager/GroupsManager";
import {IGroupsManager} from "@groupsManager/interfaces/groupsManager";
import {ITemplateManager} from "@templates/interfaces/templatesManager";
import {TemplateManager} from '@templates/TemplateManager'
import {ISelectedRowsManager} from "@selectedRows/interfaces/selectedRowsManager";
import {SelectedRowsManager} from "@selectedRows/SelectedRowsManager";
import {ISelectedGroupsManager} from "@selectedGroups/interfaces/selectedGroupsManager";
import {SelectedGroupsManager} from "@selectedGroups/SelectedGroupsManager";
import {ITemplatesProvider} from "@templates/interfaces/templatesProvider";

import {IExportManager} from "@exports/interfaces/exportManager";
import {ExportManager} from "@exports/ExportManager";
import {ICustomColumnProvider} from "@customColumns/interfaces/customColumnsProvider";
import {IDocsProvider} from "@docs/interfaces/docsProvider";


export class Table<Row, ActionsContext, TableContext, AppContext, Template> implements ITable<Row, ActionsContext, TableContext, AppContext, Template> {
	
	
	public readonly rowsManager: IRowsManager<Row>
	
	public readonly columnsManager: IColumnsManager<Row, ActionsContext, TableContext, AppContext>
	
	public readonly screensManager: IScreensManager<Row, ActionsContext, TableContext, AppContext>
	
	public readonly sortableManager: ISortableManager<Row>
	
	public readonly searchManager: ISearchManager<Row>
	
	public readonly pageableManager: IPageableManager
	
	public readonly groupsManager: IGroupsManager<Row>
	
	public readonly templateManager: ITemplateManager<Row, TableContext, AppContext>
	
	public readonly selectedRowsManager: ISelectedRowsManager<Row>
	
	public readonly selectedGroupsManager: ISelectedGroupsManager
	
	public translationsProvider: ITranslationsProvider<Row, ActionsContext, TableContext, AppContext> | null = null
	public customColumnsProvider: ICustomColumnProvider<unknown, TableContext, AppContext> | null = null
	
	public templatesProvider: ITemplatesProvider<Template, TableContext, AppContext> | null = null
	public exportManager: IExportManager<Template, TableContext, AppContext>
	
	public docsProvider: IDocsProvider<unknown, Template, TableContext, AppContext> | null = null
	
	constructor(
		rowsManager: IRowsManager<Row>,
		columnsManager: IColumnsManager<Row, ActionsContext, TableContext, AppContext> = new ColumnsManager<Row, ActionsContext, TableContext, AppContext>(),
		screensManager: IScreensManager<Row, ActionsContext, TableContext, AppContext> = new ScreensManager<Row, ActionsContext, TableContext, AppContext>(),
		sortableManager: ISortableManager<Row> = new SortableManager<Row>(),
		searchManager: ISearchManager<Row> = new SearchManager<Row>(),
		pageableManager: IPageableManager = new PageableManager(),
		groupsManager: IGroupsManager<Row> = new GroupsManager<Row>(),
		templateManager: ITemplateManager<Row, TableContext, AppContext> = new TemplateManager<Row, TableContext, AppContext>(),
		selectedGroupsManager: ISelectedGroupsManager = new SelectedGroupsManager(),
		exportManager: IExportManager<Template, TableContext, AppContext> = new ExportManager(),
		selectedRowsManager?: ISelectedRowsManager<Row>,
	) {
		this.rowsManager = rowsManager
		this.columnsManager = columnsManager
		this.screensManager = screensManager
		this.sortableManager = sortableManager
		this.searchManager = searchManager
		this.pageableManager = pageableManager
		this.groupsManager = groupsManager
		this.templateManager = templateManager
		this.selectedGroupsManager = selectedGroupsManager
		this.exportManager = exportManager
		if (selectedRowsManager) {
			this.selectedRowsManager = selectedRowsManager
		} else {
			this.selectedRowsManager = new SelectedRowsManager(rowsManager.rowField)
		}
	}
	
	public setTranslationsProvider(translationsProvider: ITranslationsProvider<Row, ActionsContext, TableContext, AppContext>): this {
		this.translationsProvider = translationsProvider
		return this
	}
	
	public setTemplatesProvider(templatesProvider: ITemplatesProvider<Template, TableContext, AppContext>): this {
		this.templatesProvider = templatesProvider
		return this
	}
	
	public setCustomColumnsProvider<Settings>(customColumnsProvider: ICustomColumnProvider<Settings, TableContext, AppContext>): this {
		this.customColumnsProvider = customColumnsProvider
		return this
	}
	
	public setDocsProvider<Doc>(docsProvider: IDocsProvider<Doc, Template, TableContext, AppContext>): this {
		this.docsProvider = docsProvider
		return this
	}
	
}