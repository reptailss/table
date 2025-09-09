import {TemplateDocName} from "../../../templates/types/templateDocName";

export type BmsTableTemplate = {
	id: number
	template_nodes: []
	template_doc_name: TemplateDocName
	type: string
	name: string
	legal_entity_id: number
	orientation: 'portrait' | 'landscape'
	group_keys: string | null
	template_type: string
}


export type BmsTableExportedTemplate = {
	name: string
	description: string
	template_settings_type: string
	legal_entity_id: number
	template_settings_ids: number[]
	author_open_user_id: number
	id: number
	date_add: string
	date_update: string
}

export type BmsTableTargetImport = {
	legal_entity_id: number
	name: string
}