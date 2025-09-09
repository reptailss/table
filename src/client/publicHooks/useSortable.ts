import {useContext} from 'react'
import {SortableContextValue} from '@client/context'
import {ISortableValue} from "@sortable/interfaces/sortableValue";

export function useSortable<Row>(): {
	direction: 'ASC' | 'DESC'
	sortableValue: ISortableValue<Row> | null
} {
	return useContext(SortableContextValue)
}