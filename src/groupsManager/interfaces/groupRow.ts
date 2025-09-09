import {IGroupColumn} from "@columns/interfaces/groupColumn"

export interface IGroupRow<Row> {
	rows: Row[]
	groupKey: string
	groupValues: {
		groupColumn: IGroupColumn<Row>
		value: string
	}[]
}