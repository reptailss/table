import {CustomColumnSettings} from "@customColumns/types/settings";

export type StringJoinCustomColumn = {
	type: 'string-join'
	separator: string
	values: StringJoinValueCustomColumn[]
	settings:CustomColumnSettings
}

export type StringJoinValueCustomColumn = {
	column_reference: string
}