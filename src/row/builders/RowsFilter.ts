import {ISortableValue} from "@sortable/interfaces/sortableValue";
import {ISearchField} from "@searcher/interfaces/searchField";

export class RowsFilter {
	static filter<Row>({
						   rows,
						   sortableValue,
						   searchFields,
						   searchValue,
						   direction,
					   }: {
		rows: Row[]
		searchValue: string
		sortableValue: ISortableValue<Row> | null
		direction: 'ASC' | 'DESC'
		searchFields: ISearchField<Row>[]
	}): Row[] {
		if (!rows?.length) {
			return []
		}
		
		if (
			(
				!searchValue ||
				!searchFields.length
			) &&
			!sortableValue?.cb
		) {
			return rows
		}
		
		if (
			!sortableValue?.cb
		) {
			const searchValueLowerCase = searchValue.toLowerCase().trim()
			return rows.filter((row) => {
				for (const searchField of searchFields) {
					const value: string = searchField.cb(row)
					if (!value) {
						continue
					}
					const hasValue = value.toLowerCase().trim().indexOf(searchValueLowerCase) !== -1
					if (hasValue) {
						return true
					}
				}
				return false
			})
		}
		
		if (!searchValue || !searchFields.length) {
			return rows.slice().sort((a, b) => {
				const valueA = sortableValue.cb(a)
				const valueB = sortableValue.cb(b)
				
				const comparison = (typeof valueA === 'string' || typeof valueB === 'string') ? String(valueA ?? '').localeCompare(String(valueB ?? '')) : (valueA ?? 0) - (valueB ?? 0);
				
				return direction === 'DESC' ? -comparison : comparison;
			})
		}
		
		const searchValueLowerCase = searchValue.toLowerCase().trim()
		
		return rows.filter((row) => {
			for (const searchField of searchFields) {
				const value: string = searchField.cb(row)
				if (!value) {
					continue
				}
				const hasValue = value.toLowerCase().trim().indexOf(searchValueLowerCase) !== -1
				if (hasValue) {
					return true
				}
			}
			return false
		}).sort((a, b) => {
			
			const valueA = sortableValue.cb(a)
			const valueB = sortableValue.cb(b)
			
			const comparison = (typeof valueA === 'string' || typeof valueB === 'string') ? String(valueA ?? '').localeCompare(String(valueB ?? '')) : (valueA ?? 0) - (valueB ?? 0);
			
			return direction === 'DESC' ? -comparison : comparison;
		})
	}
}