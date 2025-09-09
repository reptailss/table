import {ContextGroupMapperData, ContextMapperData, ContextRootData} from "@contextData/types";
import {TemplateContent} from "@templates/types/templateContent";

export interface IExportProvider<Template, TableContext, AppContext> {
	name: string
	
	runExportFromTemplate(props: {
		template: Template
		rootContextData: ContextRootData
		mapperContextData: ContextMapperData
		groupContextMapperData: ContextGroupMapperData
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): Promise<void>
	
	runExportFromContent(props: {
		content: TemplateContent
		rootContextData: ContextRootData
		mapperContextData: ContextMapperData
		groupContextMapperData: ContextGroupMapperData
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): Promise<void>
	
	
}