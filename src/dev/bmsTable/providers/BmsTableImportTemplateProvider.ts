import {IImportTemplateProvider} from "../../../templates/interfaces/templatesProvider";
import {BmsTableExportedTemplate, BmsTableTargetImport} from "../types/templates";
import {BmsTableAppContext} from "../types/appContext";

export class BmsTableTemplateImportProvider implements IImportTemplateProvider<
	BmsTableExportedTemplate,
	BmsTableTargetImport,
	unknown,
	BmsTableAppContext
> {
	private apiUrl: string = 'http://localhost:3017'
	
	
	public async import({
							tableKey,
							exportedTemplate,
							appContext,
							importTarget,
						}: {
		tableKey: string
		appContext: BmsTableAppContext
		exportedTemplate: BmsTableExportedTemplate
		importTarget: BmsTableTargetImport
	}): Promise<void> {
		const response = await fetch(`${this.apiUrl}/exported-template-settings/import/${exportedTemplate.id}?legal_entity_id=${importTarget.legal_entity_id}`, {
			method: 'POST',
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
	
	public async getExportedTemplates({
										  tableKey,
										  appContext,
									  }: {
		tableKey: string
		appContext: BmsTableAppContext;
	}): Promise<BmsTableExportedTemplate[]> {
		const response = await fetch(`${this.apiUrl}/exported-template-settings/list?page=1&per_page=0&legal_entity_id=${appContext.legalEntityId}`, {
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
	
	public async getImportTargets({
									  tableKey,
									  appContext,
								  }: {
		tableKey: string
		appContext: BmsTableAppContext
	}): Promise<BmsTableTargetImport[]> {
		return [
			{
				legal_entity_id: 1,
				name: 'ME'
			},
			{
				legal_entity_id: 2,
				name: 'ME'
			},
		]
	}
	
	public getNameFromImportTarget({
									   importTarget
								   }: {
		importTarget: BmsTableTargetImport
	}): string {
		return importTarget.name
	}
	
	public getNameFromExportedTemplate({
										   exportedTemplate
									   }: {
		exportedTemplate: BmsTableExportedTemplate
	}): string {
		return exportedTemplate.name
	}
	
	
	public getKeyFromImportTarget({
									  importTarget
								  }: {
		importTarget: BmsTableTargetImport
	}): string | number {
		return importTarget.legal_entity_id
	}
	
	public getKeyFromExportedTemplate({
										  exportedTemplate
									  }: {
		exportedTemplate: BmsTableExportedTemplate
	}): string | number {
		return exportedTemplate.id
	}
}
