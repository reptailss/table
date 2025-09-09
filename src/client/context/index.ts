import {createContext, ReactNode} from 'react'
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {IHeadColumn} from "@columns/interfaces/headColumn";
import {ISortableValue} from "@sortable/interfaces/sortableValue";
import {IRowActionColumn} from "@columns/interfaces/rowActionColumn";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {ITemplatesProvider} from "@templates/interfaces/templatesProvider";
import {ITemplateManager} from "@templates/interfaces/templatesManager";
import {IExportProvider} from "@exports/interfaces/exportProvider";
import {IGroupRow} from "@groupsManager/interfaces/groupRow";
import {OperationValues} from "@operations/types/operationValues";
import {ISearchField} from "@searcher/interfaces/searchField";
import {IScreenRender} from "@screens/render/interfaces/screenRender";
import {IScreen} from '@screens/interfaces/screen';
import {IField} from "@fields/interfaces/field";
import {ITemplateRow} from "@client/templates/types/templateRow";
import {ICustomColumnProvider} from "@customColumns/interfaces/customColumnsProvider";
import {CustomColumnRow} from "@client/customColumns/types";
import {SnackBarState} from "@client/snackBar/types";
import {IDocsProvider} from "../../docs/interfaces/docsProvider";


export const ShowSidebarContextValue = createContext<boolean>(true)
export const ShowSidebarContextSetter = createContext<(showSidebar: boolean) => void>(() => {
})


export const TargetScreenKeyContextValue = createContext<string>('')
export const TargetScreenKeyContextValueSetterValue = createContext<(screenKey: string) => void>(() => {
})

export const RowColumnsContextValue = createContext<IRowColumn<any, any>[]>([])
export const RowColumnsContextSetter = createContext<
	(rowsColumns: IRowColumn<any, any>[]) => void>(() => {
})


export const RowsActionColumnsContextValue = createContext<IRowActionColumn<any, any, any, any>[]>([])
export const RowsActionColumnsContextSetter = createContext<
	(rowsActionColumns: IRowActionColumn<any, any, any, any>[]) => void>(() => {
})


export const HeadColumnsContextValue = createContext<IHeadColumn<any>[]>([])
export const HeadColumnsContextSetter = createContext<
	(headColumns: IHeadColumn<any>[]) => void>(() => {
})


export const SortableContextValue = createContext<{
	direction: 'ASC' | 'DESC'
	sortableValue: ISortableValue<any> | null
}>({
	direction: 'ASC',
	sortableValue: null
})
export const SortableContextSetter = createContext<
	(sortable: {
		direction: 'ASC' | 'DESC'
		sortableValue: ISortableValue<any> | null
	}) => void>(() => {
})


export const AllRowsContextValue = createContext<any[]>([])
export const SearchFieldsContextValue = createContext<ISearchField<any>[]>([])

export const SearchValueContextValue = createContext<string>('')
export const SetSearchValueContextSetter = createContext<
	(searchValue: string) => void>(() => {
})


export const PageContextValue = createContext<number>(1)
export const SetPageContextSetter = createContext<
	(page: number) => void>(() => {
})


export const PerPageContextValue = createContext<number>(20)
export const SetPerPageContextSetter = createContext<
	(perPage: number) => void>(() => {
})

export const PerPageOptionsContextValue = createContext<number[]>([])
export const SetPerPageOptionsContextSetter = createContext<
	(perPageOptions: number[]) => void>(() => {
})


export const IsLoadingTableContextValue = createContext<boolean>(false)
export const SetIsLoadingTableContextSetter = createContext<
	(isLoading: boolean) => void>(() => {
})


export const GroupColumnsContextValue = createContext<IGroupColumn<any>[]>([])
export const SetGroupColumnsContextSetter = createContext<
	(groupColumns: IGroupColumn<any>[]) => void>(() => {
})


export const TargetGroupColumnsContextValue = createContext<IGroupColumn<any>[]>([])
export const SetTargetGroupColumnsContextSetter = createContext<
	(groupColumns: IGroupColumn<any>[]) => void>(() => {
})


export const TemplatesProviderContextContextValue = createContext<ITemplatesProvider<any, any, any> | null>(null)
export const TemplateManagerProviderContextValue = createContext<ITemplateManager<any, any, any> | null>(null)

export const SlotSidebarContextValue = createContext<ReactNode | undefined>(undefined)

export const ExportProvidersContextValue = createContext<IExportProvider<any, any, any>[]>([])
export const DocsProviderContextValue = createContext<IDocsProvider<any, any, any, any> | null>(null)
export const GetRowKeyCbContextValue = createContext<(row: any) => string | number>(() => '')

export const FilteredRowsContextValue = createContext<any[]>([])
export const PageableRowsContextValue = createContext<{
	pageableRows: any[]
	totalPage: number
}>({
	pageableRows: [],
	totalPage: 1
})

export const GroupRowsContextValue = createContext<IGroupRow<any>[]>([])
export const RerenderTableContextValue = createContext<() => void>(() => {
})

export const SelectedRowsContextValue = createContext<{
	isSelectRow: (row: any) => boolean
	selectRow: (row: any) => void
	unselectRow: (row: any) => void
	selectAllRows: () => void
	deselectAllRows: () => void
}>({
	isSelectRow: (row: any) => false,
	selectRow: (row: any) => {
	},
	unselectRow: (row: any) => {
	},
	selectAllRows: () => {
	},
	deselectAllRows: () => {
	},
})


export const SelectedGroupsContextValue = createContext<{
	isSelectGroup: (groupKey: string) => boolean
	selectGroup: (groupKey: string) => void
	unselectGroup: (groupKey: string) => void
	selectAllGroups: () => void
	deselectAllGroups: () => void
}>({
	isSelectGroup: (groupKey: string) => false,
	selectGroup: (groupKey: string) => {
	},
	unselectGroup: (groupKey: string) => {
	},
	selectAllGroups: () => {
	},
	deselectAllGroups: () => {
	},
})


export const FilteredRowsOperationValuesContextValue = createContext<OperationValues>({
	sum: {},
	max: {},
	min: {},
	average: {},
})


export const TranslateProviderContextValue = createContext<(key: string) => string>((key: string) => key)

export const RowFieldProviderContextValue = createContext<IField>(null as unknown as IField)
export const AppContextProviderContextValue = createContext<any>(null)
export const TableContextProviderContextValue = createContext<any>(null)
export const ActionsContextProviderContextValue = createContext<any>(null)
export const TableKeyContextProviderContextValue = createContext<string>('')
export const ScreensContextValue = createContext<IScreen<any, any, any, any>[]>([])
export const ScreenRenderContextValue = createContext<IScreenRender<any, any, any, any>>(null as any)
export const AllTemplatesRowsContextValue = createContext<ITemplateRow<any>[]>([])
export const GetAllTemplatesRowsContextValue = createContext<
	() => Promise<ITemplateRow<any>[]>
>(async () => [])

export const TargetRowTemplateContextValue = createContext<ITemplateRow<any> | null>(null)
export const TargetRowTemplateContextSetter = createContext<
	(templateRow: ITemplateRow<any> | null) => void>(() => {
})


export const TargetRowsTemplateContextValue = createContext<ITemplateRow<any> | null>(null)
export const TargetRowsTemplateContextSetter = createContext<
	(templateRow: ITemplateRow<any> | null) => void>(() => {
})

export const CustomRowColumnsContextValue = createContext<IRowColumn<any, any>[]>([])
export const CustomRowColumnsContextSetter = createContext<
	(customColumns: IRowColumn<any, any>[]) => void>(() => {
})

export const CustomGroupColumnsContextValue = createContext<IGroupColumn<any>[]>([])
export const CustomGroupColumnsContextSetter = createContext<
	(customColumns: IGroupColumn<any>[]) => void>(() => {
})


export const HeadCustomRowColumnsContextValue = createContext<IHeadColumn<any>[]>([])
export const HeadCustomRowColumnsContextSetter = createContext<
	(customColumns: IHeadColumn<any>[]) => void>(() => {
})


export const CustomColumnsProviderContextValue = createContext<ICustomColumnProvider<any, any, any> | null>(null)
export const CustomColumnsRowContextValue = createContext<CustomColumnRow<any>[]>([])

export const CustomColumnsRowContextValueSetter = createContext<((row: CustomColumnRow<any>[]) => void)>(() => {
})


export const SnackBarContextValue = createContext<SnackBarState>({
	message: null,
	variant: 'success',
	open: false,
})
export const SnackBarContextValueSetter = createContext<((state: SnackBarState) => void)>(() => {
})


export const EditCustomColumnStaticValueStateContextValue = createContext<{
	state: {
		openModal: boolean
		rowKey: string | number
		columnKey: string
	}
	setState(state: {
		openModal: boolean
		rowKey: string | number
		columnKey: string
	}): void
}>({
	setState(state: {
		openModal: boolean
		rowKey: string | number
		columnKey: string
	}) {
	},
	state: {
		openModal: false,
		columnKey: '',
		rowKey: ''
	}
})


export const DocsCountsContextValue = createContext<(rowKey: string | number) => number | null>(() => null)

export const DocsCountsContextValueSetter = createContext<((counts: Record<string, number>) => void)>(() => {
})


export const DocsListStateContextValue = createContext<{
	state: {
		openModal: boolean
		key: string | null
	}
	setState(state: {
		openModal: boolean
		key: string | null
	}): void
}>({
	setState(state: { openModal: boolean; key: string | null }) {
	},
	state: {
		openModal: false,
		key: null,
	}
})
