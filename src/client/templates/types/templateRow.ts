import {TemplateType} from "@templates/types/templateType";

export interface ITemplateRow<Template> {
	template: Template
	name: string
	description: string | null
	key: string | number
	templateType: TemplateType
	groupKeys:string[]
}

export interface ITemplateForExportRow<Template> {
	template: Template
	name: string
	key: string | number
}

export interface IExportTemplateRow<ExportTemplate> {
	exportTemplate: ExportTemplate
	name: string
	description: string | null
	key: string | number
}

export interface IExportedTemplateRow<ExportedTemplate> {
	exportedTemplate: ExportedTemplate
	name: string
	key: string | number
}

export interface ITemplateImportTargetRow<ImportTarget> {
	importTarget: ImportTarget
	name: string
	key: string | number
}