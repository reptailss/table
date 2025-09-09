import React, {memo, ReactNode} from 'react'
import {ITable} from '@table/interfaces'
import {TableProvider} from "@client/context/TableProvider";
import {AllRowsProvider} from "@client/context/providers/AllRowsProvider";
import {RowsColumnsProvider} from "@client/context/providers/RowColumnsProvider";
import {HeadsColumnsProvider} from "@client/context/providers/HeadColumnsProvider";
import {SortableProvider} from "@client/context/providers/SortableProvider";
import {SearchValueProvider} from "@client/context/providers/SearchValueSidebarProvider";
import {PerPageProvider} from "@client/context/providers/PerPageProvider";
import {PageProvider} from "@client/context/providers/PageProvider";
import {TargetGroupColumnsProvider} from "@client/context/providers/TargetGroupColumnsProvider";
import {GroupColumnsProvider} from "@client/context/providers/GroupColumnsProvider";
import {SlotSidebarContextProvider} from "@client/context/providers/SlotSidebarContextProvider";
import {TargetScreenKeyProvider} from "@client/context/providers/TargetScreenKeyProvider";
import {IDefaultScreens} from "@screens/interfaces/defaultScreens";
import {TemplatesContextProvider} from "@client/context/providers/TemplatesContextProvider";
import {TemplateManagerContextProvider} from "@client/context/providers/TemplateManagerContextProvider";
import {ExportProvidersProvider} from "@client/context/providers/ExportProvidersProvider";
import {FilteredRowsProvider} from "@client/context/providers/FilteredRowsProvider";
import {PageableRowsProvider} from "@client/context/providers/PageableRowsProvider";
import {GetRowKeyCbProvider} from "@client/context/providers/GetRowKeyCbProvider";
import {GroupsRowsProvider} from "@client/context/providers/GroupsRowsProvider";
import {RerenderTableProvider} from "@client/context/providers/RerenderTableProvider";
import {FilteredRowsOperationValuesProvider} from "@client/context/providers/FilteredRowsOperationValuesProvider";
import {TranslateProvider} from "@client/context/providers/TranslateProvider";
import {
	ActionsContextProviderContextValue,
	AppContextProviderContextValue,
	TableContextProviderContextValue,
	TableKeyContextProviderContextValue
} from "@client/context";
import {SearchFieldsProvider} from "@client/context/providers/SearchFieldsProvider";
import {ScreensProvider} from "@client/context/providers/ScreensProvider";
import {RowFieldProvider} from "@client/context/providers/RowFieldProvider";
import {RowsActionColumnsProvider} from "@client/context/providers/RowsActionColumnsProvider";
import {SelectedGroupsProvider} from "@client/context/providers/SelectedGroupsProvider";
import {PerPageOptionsProvider} from "@client/context/providers/PerPageOptionsProvider";
import {SelectedRowsProvider} from "@client/context/providers/SelectedRowsProvider";
import {AllTemplatesRowsProvider} from "@client/context/providers/AllTemplatesRowsProvider";
import {TargetRowsTemplateProvider} from "@client/context/providers/TargetRowsTemplateProvider";
import {TargetRowTemplateProvider} from "@client/context/providers/TargetRowTemplateProvider";
import {CustomRowColumnsProvider} from "@client/context/providers/CustomRowColumnsProvider";
import {ProviderCustomColumnsProvider} from "@client/context/providers/ProviderCustomColumnsProvider";
import {CustomHeadColumnsProvider} from "@client/context/providers/CustomHeadColumnsProvider";
import {CustomColumnsRowProvider} from "@client/context/providers/CustomColumnsRowProvider";
import {CustomGroupColumnsProvider} from "@client/context/providers/CustomGroupColumnsProvider";
import {SnackBar} from "@client/snackBar/SnackBar";

import {DocsProvidersProvider} from "@client/context/providers/DocsProvidersProvider";
import {DocsCountsProvider} from "@client/context/providers/DocsCountsProvider";
import {
	EditCustomColumnStaticValueStateProvider
} from "@client/context/providers/EditCustomColumnStaticValueStateProvider";
import {DocsListStateProvider} from "@client/context/providers/DocsListStateProvider";

const INITIAL_SCREEN: keyof IDefaultScreens<any, any, any, any> = 'listScreen'


const Providers = memo(({
							table,
							rows,
							actionsContext,
							tableContext,
							slotSidebar,
							tableKey,
							appContext,
						}: {
	table: ITable<any, any, any, any, any>
	rows: any[]
	actionsContext: any
	tableContext: any
	slotSidebar?: ReactNode
	tableKey: string
	appContext: any
}) => {
	return (
		<TableProvider>
			<ProviderCustomColumnsProvider
				customColumnsProvider={table.customColumnsProvider}
			>
				<AppContextProviderContextValue.Provider
					value={appContext}
				>
					<ActionsContextProviderContextValue.Provider
						value={actionsContext}
					>
						<TableContextProviderContextValue.Provider
							value={tableContext}
						>
							<TableKeyContextProviderContextValue.Provider
								value={tableKey}
							>
								<PerPageOptionsProvider
									pageableManager={table.pageableManager}
								>
									<TranslateProvider
										translationsProvider={table.translationsProvider}
										groupColumns={table.columnsManager.groupColumns}
										rowsColumns={table.columnsManager.rowsColumns}
										headColumns={table.columnsManager.headColumns}
										rowActionColumns={table.columnsManager.rowActionColumns}
									>
										
										<TargetScreenKeyProvider
											screensManager={table.screensManager}
											initial={table.screensManager.targetScreenKey || INITIAL_SCREEN}
										>
											<TemplatesContextProvider
												templatesProvider={table.templatesProvider}
											>
												<RowsColumnsProvider
													columnsManager={table.columnsManager}
												>
													<CustomRowColumnsProvider>
														<CustomHeadColumnsProvider>
															<CustomGroupColumnsProvider>
																<CustomColumnsRowProvider>
																	<RowFieldProvider
																		rowField={table.rowsManager.rowField}
																	>
																		<HeadsColumnsProvider
																			columnsManager={table.columnsManager}
																		>
																			<RowsActionColumnsProvider
																				columnsManager={table.columnsManager}
																			>
																				<GroupColumnsProvider
																					columnsManager={table.columnsManager}
																				>
																					<TargetGroupColumnsProvider
																						groupsManager={table.groupsManager}
																					>
																						<AllRowsProvider
																							allRows={rows}
																						>
																							<SortableProvider
																								sortableManager={table.sortableManager}
																							>
																								<SearchValueProvider
																									searchManager={table.searchManager}
																								>
																									<PerPageProvider
																										pageableManager={table.pageableManager}
																									>
																										<PageProvider
																											pageableManager={table.pageableManager}
																										>
																											<SlotSidebarContextProvider
																												slotSidebar={slotSidebar}
																											>
																												<TemplateManagerContextProvider
																													templateManager={table.templateManager}
																												>
																													<DocsProvidersProvider
																														docsProviders={table.docsProvider}
																													>
																														<DocsCountsProvider>
																															<ExportProvidersProvider
																																exportProviders={table.exportManager.providers}
																															>
																																<TargetRowsTemplateProvider>
																																	<TargetRowTemplateProvider>
																																		<GetRowKeyCbProvider
																																			rowsManager={table.rowsManager}
																																		>
																																			<SearchFieldsProvider
																																				searchFields={table.searchManager.searchFields}
																																			>
																																				<FilteredRowsProvider>
																																					<PageableRowsProvider>
																																						<GroupsRowsProvider>
																																							<FilteredRowsOperationValuesProvider>
																																								<ScreensProvider
																																									screens={table.screensManager.screens}
																																								>
																																									<AllTemplatesRowsProvider>
																																										<RerenderTableProvider>
																																											<SelectedGroupsProvider
																																												selectedGroupsManager={table.selectedGroupsManager}
																																											>
																																												<SelectedRowsProvider
																																													selectedRowsManager={table.selectedRowsManager}
																																												>
																																													<EditCustomColumnStaticValueStateProvider>
																																														<DocsListStateProvider>
																																															<SnackBar/>
																																															<table.screensManager.screensRender.ScreensRender/>
																																														</DocsListStateProvider>
																																													</EditCustomColumnStaticValueStateProvider>
																																												</SelectedRowsProvider>
																																											</SelectedGroupsProvider>
																																										</RerenderTableProvider>
																																									</AllTemplatesRowsProvider>
																																								</ScreensProvider>
																																							</FilteredRowsOperationValuesProvider>
																																						</GroupsRowsProvider>
																																					</PageableRowsProvider>
																																				</FilteredRowsProvider>
																																			</SearchFieldsProvider>
																																		</GetRowKeyCbProvider>
																																	</TargetRowTemplateProvider>
																																</TargetRowsTemplateProvider>
																															</ExportProvidersProvider>
																														</DocsCountsProvider>
																													</DocsProvidersProvider>
																												</TemplateManagerContextProvider>
																											</SlotSidebarContextProvider>
																										</PageProvider>
																									</PerPageProvider>
																								</SearchValueProvider>
																							</SortableProvider>
																						</AllRowsProvider>
																					</TargetGroupColumnsProvider>
																				</GroupColumnsProvider>
																			</RowsActionColumnsProvider>
																		</HeadsColumnsProvider>
																	</RowFieldProvider>
																</CustomColumnsRowProvider>
															</CustomGroupColumnsProvider>
														</CustomHeadColumnsProvider>
													</CustomRowColumnsProvider>
												</RowsColumnsProvider>
											</TemplatesContextProvider>
										</TargetScreenKeyProvider>
									</TranslateProvider>
								</PerPageOptionsProvider>
							</TableKeyContextProviderContextValue.Provider>
						</TableContextProviderContextValue.Provider>
					</ActionsContextProviderContextValue.Provider>
				</AppContextProviderContextValue.Provider>
			</ProviderCustomColumnsProvider>
		
		</TableProvider>
	)
})


export function TableView<Row, ActionsContext, TableContext, AppContext, Template>({
																					   table,
																					   rows,
																					   actionsContext,
																					   tableContext,
																					   slotSidebar,
																					   tableKey,
																					   appContext,
																				   }: {
	table: ITable<Row, ActionsContext, TableContext, AppContext, Template>
	rows: Row[]
	actionsContext: ActionsContext
	tableContext: TableContext
	slotSidebar?: ReactNode
	tableKey: string
	appContext: AppContext
}) {
	return (
		<Providers
			rows={rows}
			table={table}
			actionsContext={actionsContext}
			tableContext={tableContext}
			slotSidebar={slotSidebar}
			tableKey={tableKey}
			appContext={appContext}
		/>
	)
}