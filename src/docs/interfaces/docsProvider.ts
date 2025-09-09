import {ContextGroupMapperData, ContextMapperData, ContextRootData} from "@contextData/types";

export interface IDocsProvider<Doc, Template, TableContext, AppContext> {
	
	docTypes: string[]
	
	getDocs(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		key: string | null
	}): Promise<Doc[]>
	
	
	getDocsCounts(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): Promise<{
		[rowKey: string]: number
	}>
	
	
	getNameFromDoc(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		doc: Doc
	}): string
	
	getFilePathFromDoc(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		doc: Doc
	}): string
	
	getDateAddFromDoc(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		doc: Doc
	}): Date
	
	
	downloadZipDocs(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		key: string
		template: Template | null
	}): Promise<void>
	
	downloadDoc(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		doc: Doc
	}): Promise<void>
	
	deleteDoc(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		doc: Doc
	}): Promise<void>
	
	generateDoc(props: {
		template: Template
		rootContextData: ContextRootData
		mapperContextData: ContextMapperData
		groupContextMapperData: ContextGroupMapperData
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		hasDeleteOldDoc: boolean
		key: string
		docType: string
	}): Promise<void>
	
	generateMultipleDocs(props: {
		template: Template
		data: {
			key: string
			rootContextData: ContextRootData
			mapperContextData: ContextMapperData
			groupContextMapperData: ContextGroupMapperData
		}[]
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		hasDeleteOldDoc: boolean
		docType: string
	}): Promise<void>
	
	
}