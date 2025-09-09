import {IGroupRow} from "@groupsManager/interfaces/groupRow";
import {IGroupColumn} from "@columns/interfaces/groupColumn";

export class GroupRowsBuilder {
	static buildGroupRows<Row>(
		rows: Row[],
		groupColumns: IGroupColumn<Row>[]
	) {
		if (!rows.length || !groupColumns.length) {
			return []
		}
		const groupMap: Record<string, Row[]> = {}
		for (const row of rows) {
			const groupValue = groupColumns.map((group) => {
				return group.getGroupValue(row)
			}).join('_||_')
			if (!(groupValue in groupMap)) {
				groupMap[groupValue] = []
			}
			groupMap[groupValue].push(row)
		}
		return Object.entries(groupMap).map(([groupKey, rows]) => {
			const array = groupKey.split('_||_')
			return {
				groupKey: array.join('-'),
				rows,
				groupValues: array.map((value, i) => {
					return {
						groupColumn: groupColumns[i],
						value,
					}
				})
			}
		})?.sort((a, b) => a.groupKey.localeCompare(b.groupKey)) as IGroupRow<Row>[]
	}
}