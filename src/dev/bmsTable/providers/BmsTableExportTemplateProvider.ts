import {IExportTemplateProvider} from "../../../templates/interfaces/templatesProvider";
import {BmsTableAppContext} from "../types/appContext";
import {BmsTableExportedTemplate, BmsTableTemplate} from "../types/templates";

export class BmsTableExportTemplateProvider implements IExportTemplateProvider<
	BmsTableExportedTemplate,
	BmsTableTemplate,
	unknown,
	BmsTableAppContext
> {
	public enabledDescriptionField: boolean = true
	private apiUrl: string = 'http://localhost:3017'
	
	public async getTemplatesForExport({
										   tableKey,
										   appContext,
									   }: {
		tableKey: string
		appContext: BmsTableAppContext
	}): Promise<BmsTableTemplate[]> {
		const response = await fetch(`${this.apiUrl}/template-settings/list?page=1&per_page=0&legal_entity_id=${appContext.legalEntityId}&locale$`, {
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
	
	
	public async getExportedTemplates({
										  tableKey,
										  appContext,
									  }: {
		tableKey: string
		appContext: BmsTableAppContext
	}): Promise<BmsTableExportedTemplate[]> {
		const response = await fetch(`${this.apiUrl}/exported-template-settings/list?page=1&per_page=0&legal_entity_id=${appContext.legalEntityId}&where[template_settings_type]=${tableKey}`, {
			method: 'GET',
			headers: {
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			}
		})
		
		const res: {
			rows: BmsTableExportedTemplate[]
		} = await response.json()
		if (!response.ok) {
			return Promise.reject(res)
		}
		return res.rows
		
		
	}
	
	public async addExportedTemplate({
										tableKey,
										appContext,
										templates,
										name,
										description,
										
									}: {
		templates: BmsTableTemplate[]
		tableKey: string
		appContext: BmsTableAppContext
		name: string
		description: string | null
	}): Promise<void> {
		const response = await fetch(`${this.apiUrl}/exported-template-settings/add`, {
			method: 'POST',
			body: JSON.stringify({
				name: name,
				description: description || '',
				legal_entity_id: appContext.legalEntityId,
				template_settings_ids: templates.map((template) => template.id),
				template_settings_type: tableKey,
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
	
	public async updateExportedTemplate({
										   templates,
										   description,
										   appContext,
										   name,
										   exportedTemplate,
									   }: {
		exportedTemplate: BmsTableExportedTemplate
		templates: BmsTableTemplate[]
		appContext: BmsTableAppContext
		name: string
		description: string | null
	}): Promise<void> {
		const response = await fetch(`${this.apiUrl}/exported-template-settings/update/${exportedTemplate.id}`, {
			method: 'PUT',
			body: JSON.stringify({
				name: name,
				description: description || '',
				template_settings_type: exportedTemplate.template_settings_type,
				legal_entity_id: appContext.legalEntityId,
				template_settings_ids: templates.map((template) => template.id),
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
	
	public async getTemplatesFromExportedTemplate({
													exportedTemplate,
													appContext,
												}: {
		appContext: BmsTableAppContext
		exportedTemplate: BmsTableExportedTemplate
	}): Promise<BmsTableTemplate[]> {
		const ids = exportedTemplate.template_settings_ids?.length >= 1 ? exportedTemplate.template_settings_ids.map((id, index) => {
			return `where[id IN][${index}]=${id}`
		}).join('&') : ''
		const response = await fetch(`${this.apiUrl}/template-settings/list?page=1&per_page=0&legal_entity_id=${appContext.legalEntityId}&${ids}`, {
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
	
	public async deleteExportedTemplate({
										   tableKey,
										   appContext,
											exportedTemplate,
									   }: {
		exportedTemplate: BmsTableExportedTemplate
		tableKey: string
		appContext: BmsTableAppContext
	}): Promise<void> {
		const response = await fetch(`${this.apiUrl}/exported-template-settings/delete/${exportedTemplate.id}?legal_entity_id=${appContext.legalEntityId}`, {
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
	
	public getKeyFromExportedTemplate({
										  exportedTemplate
									}: {
		exportedTemplate: BmsTableExportedTemplate
	}): number {
		return exportedTemplate.id
	}
	
	public getDescriptionFromExportedTemplate({
												  exportedTemplate
											}: {
		exportedTemplate: BmsTableExportedTemplate;
	}): string {
		return exportedTemplate.description
	}
	
	public getNameFromTemplate({
								   template
							   }: {
		template: BmsTableTemplate
	}): string {
		return template.name
	}
	
	public getKeyFromTemplate(props: {
		template: BmsTableTemplate
	}): number {
		return props.template.id
	}
	
	public getNameFromExportedTemplate({
										   exportedTemplate
									   }: {
		exportedTemplate: BmsTableExportedTemplate
	}): string {
		return exportedTemplate.name
	}
	
}
