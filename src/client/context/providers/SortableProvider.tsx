import React, {ReactNode, useCallback, useLayoutEffect, useRef, useState} from 'react'
import {SortableContextSetter, SortableContextValue} from "@client/context";
import {ISortableValue} from "@sortable/interfaces/sortableValue";
import {ISortableManager} from "@sortable/interfaces/sortableManager";

export const SortableProvider = ({
									 children,
									 sortableManager
								 }: {
	children: ReactNode
	sortableManager: ISortableManager<any>
}) => {
	
	const [sortable, setSortable] = useState<{
		direction: 'ASC' | 'DESC'
		sortableValue: ISortableValue<any> | null
	}>({
		direction: sortableManager.direction,
		sortableValue: sortableManager.sortableValue
	});
	const originalDirectionRef = useRef<any>(null)
	const originalSortableRef = useRef<any>(null)
	
	
	useLayoutEffect(() => {
		originalDirectionRef.current = sortableManager.setDirection.bind(sortableManager);
		originalSortableRef.current = sortableManager.setSortableValue.bind(sortableManager);
		
		sortableManager.setDirection = (...args) => {
			const result = originalDirectionRef.current.apply(sortableManager, args);
			setSortable((prev) => {
				return {
					direction: args[0],
					sortableValue: prev.sortableValue
				}
			})
			return result;
		}
		sortableManager.setSortableValue = (...args) => {
			const result = originalDirectionRef.current.apply(sortableManager, args);
			setSortable((prev) => {
				return {
					direction: prev.direction,
					sortableValue: args[0]
				}
			})
			return result;
		}
		
		return () => {
			sortableManager.setDirection = originalDirectionRef.current
			sortableManager.sortableValue = originalSortableRef.current
		}
	}, []);
	
	const onSetSortable = useCallback((sortable: {
		direction: 'ASC' | 'DESC'
		sortableValue: ISortableValue<any> | null
	}) => {
		setSortable(sortable)
		sortableManager.direction = sortable.direction
		sortableManager.sortableValue = sortable.sortableValue
	}, [sortableManager])
	
	return (
		<SortableContextSetter.Provider
			value={onSetSortable}
		>
			<SortableContextValue.Provider
				value={sortable}
			>
				{children}
			</SortableContextValue.Provider>
		</SortableContextSetter.Provider>
	)
}

