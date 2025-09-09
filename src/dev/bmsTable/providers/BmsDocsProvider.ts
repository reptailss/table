import {IDocsProvider} from "../../../docs/interfaces/docsProvider";
import {BmsTableTemplate} from "../types/templates";
import {BmsTableAppContext} from "../types/appContext";
import {ContextGroupMapperData, ContextMapperData, ContextRootData} from "../../../contextData/types";


type Doc = {
	row_id: string
	legal_entity_id: number
	type: string
	template_settings_id: number
	doc_file_path: string
	name: string
	id: number
	date_add: string
	date_update: string
}

export class BmsDocsProvider implements IDocsProvider<Doc, BmsTableTemplate, unknown, BmsTableAppContext> {
	public docTypes: string[] = ['pdf', 'xlsx']
	
	public async getDocs(props: {
		tableKey: string
		appContext: BmsTableAppContext
		key: string | null
	}): Promise<Doc[]> {
		const keyStr = props.key ? `&where[row_id]=${props.key}` : ''
		const response = await fetch(`http://localhost:3017/doc-storage/list?where[type]=${props.tableKey}&legal_entity_id=${props.appContext.legalEntityId}${keyStr}`, {
			method: 'GET',
			headers: {
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
		})
		const res: {
			rows: Doc[]
		} = await response.json()
		return res.rows
	}
	
	public async getDocsCounts(props: {
		tableKey: string;
		tableContext: unknown;
		appContext: BmsTableAppContext
	}): Promise<{
		[rowKey: string]: number
	}> {
		const rows = await this.getDocs({
			key: null,
			appContext: props.appContext,
			tableKey: props.tableKey,
		});
		const res: { [rowKey: string]: number } = {
			__all:rows.length
		}
		for (const row of rows) {
			if (!(row.row_id in res)) {
				res[row.row_id] = 0
			}
			res[row.row_id] = res[row.row_id] + 1
		}
		return res
	}
	
	
	public async deleteDoc(props: {
		tableKey: string
		tableContext: unknown
		appContext: BmsTableAppContext
		doc: Doc
	}): Promise<void> {
		const response = await fetch(`http://localhost:3017/doc-storage/delete/${props.doc.id}?legal_entity_id=${props.appContext.legalEntityId}`, {
			method: 'DELETE',
			headers: {
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
	}
	
	
	public getFilePathFromDoc(props: {
		tableKey: string
		appContext: BmsTableAppContext
		doc: Doc
	}): string {
		return props.doc.doc_file_path
	}
	
	public getDateAddFromDoc(props: {
		tableKey: string
		appContext: BmsTableAppContext
		doc: Doc
	}): Date {
		return new Date(props.doc.date_add)
	}
	
	
	public getNameFromDoc(props: {
		tableKey: string
		appContext: BmsTableAppContext
		doc: Doc
	}): string {
		return props.doc.name
	}
	
	
	public async generateDoc(props: {
		template: BmsTableTemplate
		rootContextData: ContextRootData
		mapperContextData: ContextMapperData
		groupContextMapperData: ContextGroupMapperData
		tableKey: string
		appContext: BmsTableAppContext
		hasDeleteOldDoc: boolean
		key: string
		docType: string
	}): Promise<void> {
		const response = await fetch(`http://localhost:3017/doc-storage/generate-doc`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
			body: JSON.stringify({
				row_id: props.key,
				root_context_data: props.rootContextData,
				mapper_context_data: props.mapperContextData,
				group_mapper_context_data: props.groupContextMapperData,
				doc_type: props.docType,
				has_delete_old_doc: props.hasDeleteOldDoc ? 1 : 0,
				legal_entity_id: props.appContext.legalEntityId,
				template_settings_id: props.template.id
			})
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
	}
	
	public async generateMultipleDocs(props: {
		template: BmsTableTemplate;
		data: {
			key: string;
			rootContextData: ContextRootData;
			mapperContextData: ContextMapperData;
			groupContextMapperData: ContextGroupMapperData
		}[];
		tableKey: string
		appContext: BmsTableAppContext
		hasDeleteOldDoc: boolean
		docType: string
	}): Promise<void> {
		const response = await fetch(`http://localhost:3017/doc-storage/generate-multiple-docs`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
			body: JSON.stringify({
				data: props.data.map((item) => {
					return {
						row_id: item.key,
						root_context_data: item.rootContextData,
						mapper_context_data: item.mapperContextData,
						group_mapper_context_data: item.groupContextMapperData,
					}
				}),
				doc_type: props.docType,
				has_delete_old_doc: props.hasDeleteOldDoc ? 1 : 0,
				legal_entity_id: props.appContext.legalEntityId,
				template_settings_id: props.template.id
			})
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
	}
	
	public async downloadDoc(props: {
		tableKey: string
		appContext: BmsTableAppContext
		doc: Doc
	}): Promise<void> {
		const response = await fetch(`http://localhost:3017/${props.doc.doc_file_path}`, {
			method: 'GET',
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
		const blob = await response.blob()
		const url = window.URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url
		document.body.appendChild(a)
		a.click()
		a.remove()
		window.URL.revokeObjectURL(url)
	}
	
	public async downloadZipDocs(props: {
		tableKey: string
		appContext: BmsTableAppContext
		key: string
		template: BmsTableTemplate | null
	}) {
		const templateStr = props.template?.id ? `&template_settings_id=${props.template.id}` : ''
		const response = await fetch(`http://localhost:3017/doc-storage/get-zip-archive/${props.tableKey}?legal_entity_id=${props.appContext.legalEntityId}&row_id=${props.key}&token=eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo${templateStr}`, {
			method: 'GET',
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
		const blob = await response.blob()
		const url = window.URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url
		document.body.appendChild(a)
		a.click()
		a.remove()
		window.URL.revokeObjectURL(url)
	}
	
}