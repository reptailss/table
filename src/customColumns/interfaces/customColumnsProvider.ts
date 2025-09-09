import {CustomColumn} from "@customColumns/types/customColumn";

export interface ICustomColumnProvider<Column, TableContext, AppContext> {
	
	getColumns(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): Promise<Column[]>
	
	getCustomColumnFromColumn(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		column: Column
	}): CustomColumn
	
	addCustomColumn(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		name: string
		key: string
		customColumn: CustomColumn
	}): Promise<void>
	
	updateCustomColumn(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		name: string
		key: string
		customColumn: CustomColumn
		column: Column
	}): Promise<void>
	
	deleteCustomColumn(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		column: Column
		key: string
		name: string
		customColumn: CustomColumn
	}): Promise<void>
	
	buildCustomColumnKey(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): string
	
	
	getCustomColumnKeyFromColumn(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		column: Column
	}):string
	
	getCustomColumnNameFromColumn(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		column: Column
	}):string
}