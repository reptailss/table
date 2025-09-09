import {ITemplatesProvider} from "../../../templates/interfaces/templatesProvider";
import {TemplateContent} from "../../../templates/types/templateContent";
import {TemplateDocName} from "../../../templates/types/templateDocName";
import {TemplateOrientation} from "../../../templates/types/templateOrientation";
import {TemplateType} from "../../../templates/types/templateType";
import {BmsTableTemplateImportProvider} from "./BmsTableImportTemplateProvider";
import {BmsTableTemplate} from "../types/templates";
import {BmsTableAppContext} from "../types/appContext";
import {BmsTableExportTemplateProvider} from "./BmsTableExportTemplateProvider";

export class BmsTableTemplateProvider<TableContext> implements ITemplatesProvider<
	BmsTableTemplate,
	TableContext,
	BmsTableAppContext
> {
	
	
	public exportProvider = new BmsTableExportTemplateProvider()
	public importProvider = new BmsTableTemplateImportProvider()
	
	public enabledDescriptionField: boolean = false
	public enabledDynamicDocName: boolean = true
	public enabledOrientation: boolean = true
	
	private apiUrl: string = 'http://localhost:3017'
	
	public async getTemplates({
								  appContext,
								  tableKey,
								  templateType,
								  targetGroupKeys,
								  
							  }: {
		templateType: string | null
		tableKey: string
		appContext: BmsTableAppContext
		targetGroupKeys: string[]
	}): Promise<BmsTableTemplate[]> {
		const groupKeys = targetGroupKeys.length >= 1 ? `&where[group_keys]=${this.buildGroupKey(targetGroupKeys)}` : ''
		const temp = templateType ? `where[template_type]=${templateType}&` : ''
		const response = await fetch(`${this.apiUrl}/template-settings/list?page=1&per_page=0&legal_entity_id=${appContext.legalEntityId}&locale${groupKeys}${temp}$where[type]=${tableKey}`, {
			method: 'GET',
			headers: {
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			}
		})
		const res: {
			rows: BmsTableTemplate[]
		} = await response.json()
		if (!response.ok) {
			return Promise.reject(res)
		}
		return res.rows
	}
	
	public getTemplateTypeFromTemplate({
										   template,
									   }: {
		template: BmsTableTemplate
		appContext: BmsTableAppContext
	}): TemplateType {
		return template.template_type as TemplateType
	}
	
	public getTemplateContentFromTemplate({
											  template
										  }: {
		template: BmsTableTemplate
	}): TemplateContent {
		return template.template_nodes
	}
	
	public getNameFromTemplate({
								   template
							   }: {
		template: BmsTableTemplate
	}): string {
		return template.name
	}
	
	public getKeyFromTemplate({
								  template
							  }: {
		template: BmsTableTemplate
	}): number {
		return template.id
	}
	
	public getDescriptionFromTemplate(): null {
		return null
	}
	
	
	public getTemplateDocNameFromTemplate({
											  template
										  }: {
		template: BmsTableTemplate
	}): TemplateDocName {
		return template.template_doc_name as TemplateDocName
	}
	
	public getOrientationFromTemplate({
										  template
									  }: {
		template: BmsTableTemplate
	}): TemplateOrientation {
		return template.orientation
	}
	
	public getGroupKeysFromTemplate({
										template
									}: {
		template: BmsTableTemplate
	}): string[] {
		return template.group_keys ? template.group_keys.split('-') : []
	}
	
	public async addTemplate({
								 name,
								 appContext,
								 tableKey,
								 templateContent,
								 templateOrientation,
								 templateType,
								 templateDocName,
								 targetGroupKeys,
							 }: {
		templateContent: TemplateContent
		tableKey: string
		templateType: string
		appContext: BmsTableAppContext
		name: string
		templateDocName: TemplateDocName
		templateOrientation: TemplateOrientation
		targetGroupKeys: string[]
	}): Promise<void> {
		const response = await fetch(`${this.apiUrl}/template-settings/add`, {
			method: 'POST',
			body: JSON.stringify({
				template_nodes: templateContent,
				template_doc_name: templateDocName,
				name: name,
				type: tableKey,
				group_keys: this.buildGroupKey(targetGroupKeys),
				legal_entity_id: appContext.legalEntityId,
				orientation: templateOrientation,
				template_type: templateType,
			}),
			headers: {
				'Content-type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			}
		})
		
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
	}
	
	public async updateTemplate({
									template,
									name,
									appContext,
									tableKey,
									templateContent,
									templateOrientation,
									description,
									templateDocName,
								}: {
		template: BmsTableTemplate
		templateContent: TemplateContent
		tableKey: string
		appContext: BmsTableAppContext
		name: string
		description: string | null
		templateDocName: TemplateDocName
		templateOrientation: TemplateOrientation
	}): Promise<void> {
		const response = await fetch(`${this.apiUrl}/template-settings/update/${template.id}`, {
			method: 'PUT',
			body: JSON.stringify({
				template_nodes: templateContent,
				template_doc_name: templateDocName,
				name: name,
				legal_entity_id: appContext.legalEntityId,
				orientation: templateOrientation,
			}),
			headers: {
				'Content-type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			}
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
	}
	
	public async deleteTemplate({
									template,
									appContext,
								}: {
		template: BmsTableTemplate
		appContext: BmsTableAppContext
	}): Promise<void> {
		const response = await fetch(`${this.apiUrl}/template-settings/delete/${template.id}?legal_entity_id=${appContext.legalEntityId}`, {
			method: 'DELETE',
			headers: {
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			}
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
	}
	
	private getTemplateKey(props: {
		tableKey: string
		templateType: string
	}): string {
		return `${props.tableKey}_${props.templateType}`
	}
	
	private buildGroupKey(targetGroupKey: string[]): string {
		if (!targetGroupKey.length) {
			return ''
		}
		return targetGroupKey.sort((a, b) => a.localeCompare(b)).join('-')
	}
	
}