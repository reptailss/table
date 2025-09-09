import {TemplateContent} from "@templates/types/templateContent";
import {TemplateDocName} from "@templates/types/templateDocName";
import {TemplateOrientation} from "@templates/types/templateOrientation";
import {TemplateType} from "@templates/types/templateType";


export interface ITemplatesProvider<
	Template,
	TableContext,
	AppContext,
> {
	
	importProvider: IImportTemplateProvider<any, any, TableContext, AppContext> | null
	
	exportProvider: IExportTemplateProvider<any, any, TableContext, AppContext> | null
	
	enabledDescriptionField: boolean
	enabledDynamicDocName: boolean
	enabledOrientation: boolean
	
	getTemplates(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		templateType: TemplateType | null
		targetGroupKeys: string[]
	}): Promise<Template[]>
	
	getTemplateTypeFromTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): TemplateType
	
	getTemplateContentFromTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): TemplateContent
	
	getTemplateDocNameFromTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): TemplateDocName
	
	getNameFromTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): string
	
	getDescriptionFromTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): string | null
	
	getKeyFromTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): string | number
	
	getGroupKeysFromTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): string[]
	
	getOrientationFromTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): TemplateOrientation
	
	addTemplate(props: {
		templateContent: TemplateContent
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		name: string
		description: string | null
		templateDocName: TemplateDocName
		templateType: TemplateType
		templateOrientation: TemplateOrientation
		targetGroupKeys: string[]
	}): Promise<void>
	
	updateTemplate(props: {
		template: Template
		templateContent: TemplateContent
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		name: string
		description: string | null
		templateDocName: TemplateDocName
		templateOrientation: TemplateOrientation
	}): Promise<void>
	
	deleteTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): Promise<void>
	
}


export interface IImportTemplateProvider<
	ExportedTemplate,
	ImportTarget,
	TableContext,
	AppContext
> {
	import(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		exportedTemplate: ExportedTemplate
		importTarget: ImportTarget
	}): Promise<void>
	
	getExportedTemplates(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): Promise<ExportedTemplate[]>
	
	getNameFromExportedTemplate(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		exportedTemplate: ExportedTemplate
	}): string
	
	getKeyFromExportedTemplate(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		exportedTemplate: ExportedTemplate
	}): string | number
	
	getImportTargets(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): Promise<ImportTarget[]>
	
	getNameFromImportTarget(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		importTarget: ImportTarget
	}): string
	
	getKeyFromImportTarget(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		importTarget: ImportTarget
	}): string | number
}

export interface IExportTemplateProvider<
	ExportedTemplate,
	Template,
	TableContext,
	AppContext
> {
	
	enabledDescriptionField: boolean
	
	getTemplatesForExport(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): Promise<Template[]>
	
	getNameFromTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): string
	
	getKeyFromTemplate(props: {
		template: Template
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): string | number
	
	
	getExportedTemplates(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): Promise<ExportedTemplate[]>
	
	getNameFromExportedTemplate(props: {
		exportedTemplate: ExportedTemplate
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): string
	
	getDescriptionFromExportedTemplate(props: {
		exportedTemplate: ExportedTemplate
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): string | null
	
	
	getKeyFromExportedTemplate(props: {
		exportedTemplate: ExportedTemplate
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): string | number
	
	getTemplatesFromExportedTemplate(props: {
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		exportedTemplate: ExportedTemplate
	}): Promise<Template[]>
	
	addExportedTemplate(props: {
		templates: Template[]
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		name: string
		description: string | null
	}): Promise<void>
	
	updateExportedTemplate(props: {
		exportedTemplate: ExportedTemplate
		templates: Template[]
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
		name: string
		description: string | null
	}): Promise<void>
	
	deleteExportedTemplate(props: {
		exportedTemplate: ExportedTemplate
		tableKey: string
		tableContext: TableContext
		appContext: AppContext
	}): Promise<void>
	
}