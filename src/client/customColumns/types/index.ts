import {CustomColumn} from "@customColumns/types/customColumn";

export type CustomColumnRow<Column> = {
	customColumn: CustomColumn
	column: Column
	name: string
	key: string
}

export type CustomColumnReference = {
	key: string
	name: string
}