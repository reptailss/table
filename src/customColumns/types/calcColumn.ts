import {CustomColumnSettings, TableOperationColumnSettings} from "@customColumns/types/settings";

export type CalcCustomColumn = {
	type: 'calc'
	operations: CalcCustomColumnOperation[]
	settings:CustomColumnSettings
	operation_settings:TableOperationColumnSettings
}

export type CalcCustomColumnOperation = {
	column_reference: string
	operator: CalcCustomColumnOperator
}

export type CalcCustomColumnOperator = 'plus' | 'minus' | 'multiply' | 'divide'