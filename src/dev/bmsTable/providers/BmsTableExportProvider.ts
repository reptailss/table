import {IExportProvider} from "../../../exports/interfaces/exportProvider";
import {BmsTableTemplate} from "../types/templates";
import {BmsTableAppContext} from "../types/appContext";
import {TemplateContent} from "../../../templates/types/templateContent";
import {ContextGroupMapperData, ContextMapperData, ContextRootData } from "@contextData/types";

export class BmsTablePdfExportProvider implements IExportProvider<
	BmsTableTemplate,
	unknown,
	BmsTableAppContext
> {
	public readonly name: string = 'pdf'
	
	public async runExportFromTemplate({
										   groupContextMapperData,
										   appContext,
										   mapperContextData,
										   rootContextData,
										   template,
										   
									   }: {
		template: BmsTableTemplate
		rootContextData: ContextRootData
		mapperContextData: ContextMapperData
		groupContextMapperData: ContextGroupMapperData
		appContext: BmsTableAppContext
	}): Promise<void> {
		const response = await fetch('http://localhost:3017/doc-builder/download-doc-by-template', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
			body: JSON.stringify({
				root_context_data: rootContextData,
				group_mapper_context_data: groupContextMapperData,
				mapper_context_data: mapperContextData,
				template_settings_id: template.id,
				legal_entity_id: appContext.legalEntityId,
				doc_type: 'pdf'
			})
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
		const blob = await response.blob()
		const url = window.URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url
		a.download = `example.pdf`
		document.body.appendChild(a)
		a.click()
		a.remove()
		window.URL.revokeObjectURL(url)
	}
	
	public async runExportFromContent({
										  groupContextMapperData,
										  appContext,
										  mapperContextData,
										  rootContextData,
										  content,
										  
									  }: {
		content: TemplateContent
		rootContextData: ContextRootData
		mapperContextData: ContextMapperData
		groupContextMapperData: ContextGroupMapperData
		appContext: BmsTableAppContext
	}) {
		const response = await fetch('http://localhost:3017/doc-builder/download-doc-by-nodes', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
			body: JSON.stringify({
				root_context_data: rootContextData,
				group_mapper_context_data: groupContextMapperData,
				mapper_context_data: mapperContextData,
				nodes: content,
				legal_entity_id: appContext.legalEntityId,
				doc_type: 'pdf',
				orientation:'portrait'
			})
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
		const blob = await response.blob()
		const url = window.URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url
		a.download = `example.pdf`
		document.body.appendChild(a)
		a.click()
		a.remove()
		window.URL.revokeObjectURL(url)
	}
}

export class BmsTableExcelExportProvider implements IExportProvider<
	BmsTableTemplate,
	unknown,
	BmsTableAppContext
> {
	public readonly name: string = 'excel'
	
	public async runExportFromTemplate({
										   groupContextMapperData,
										   appContext,
										   mapperContextData,
										   rootContextData,
										   template,
										   
									   }: {
		template: BmsTableTemplate
		rootContextData: ContextRootData
		mapperContextData: ContextMapperData
		groupContextMapperData: ContextGroupMapperData
		appContext: BmsTableAppContext
	}): Promise<void> {
		const response = await fetch('http://localhost:3017/doc-builder/download-doc-by-template', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
			body: JSON.stringify({
				root_context_data: rootContextData,
				group_mapper_context_data: groupContextMapperData,
				mapper_context_data: mapperContextData,
				template_settings_id: template.id,
				legal_entity_id: appContext.legalEntityId,
				doc_type: 'xlsx',
			})
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
		const blob = await response.blob()
		const url = window.URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url
		a.download = `example.xlsx`
		document.body.appendChild(a)
		a.click()
		a.remove()
		window.URL.revokeObjectURL(url)
	}
	
	public async runExportFromContent({
										  groupContextMapperData,
										  appContext,
										  mapperContextData,
										  rootContextData,
										  content,
										  
									  }: {
		content: TemplateContent
		rootContextData: ContextRootData
		mapperContextData: ContextMapperData
		groupContextMapperData: ContextGroupMapperData
		appContext: BmsTableAppContext
	}) {
		const response = await fetch('http://localhost:3017/doc-builder/download-doc-by-nodes', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
			body: JSON.stringify({
				root_context_data: rootContextData,
				group_mapper_context_data: groupContextMapperData,
				mapper_context_data: mapperContextData,
				nodes: content,
				legal_entity_id: appContext.legalEntityId,
				doc_type: 'xlsx',
				orientation:'portrait'
			})
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
		const blob = await response.blob()
		const url = window.URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url
		a.download = `example.xlsx`
		document.body.appendChild(a)
		a.click()
		a.remove()
		window.URL.revokeObjectURL(url)
	}
}