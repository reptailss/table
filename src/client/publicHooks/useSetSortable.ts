import {useContext} from 'react'
import {SortableContextSetter} from '@client/context'
import {ISortableValue} from "@sortable/interfaces/sortableValue";

export function useSetSortable<Row>(): (sortable: {
	direction: 'ASC' | 'DESC'
	sortableValue: ISortableValue<Row> | null
}) => void {
	return useContext(SortableContextSetter)
}