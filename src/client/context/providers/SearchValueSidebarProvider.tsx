import React, {ReactNode, useCallback, useLayoutEffect, useRef} from 'react'
import {SearchValueContextValue, SetSearchValueContextSetter} from "@client/context";
import {ISearchManager} from "@searcher/interfaces/searchManager";

export const SearchValueProvider = ({children, searchManager,}: {
	children: ReactNode
	searchManager: ISearchManager<any>
}) => {
	
	const [searchValue, setSearchValue] = React.useState<string>(searchManager.searchValue)
	
	const originalRef = useRef<any>(null)
	
	useLayoutEffect(() => {
		originalRef.current = searchManager.setSearchValue.bind(searchManager);
		searchManager.setSearchValue = (...args) => {
			const result = originalRef.current.apply(searchManager, args);
			setSearchValue(args[0])
			return result;
		}
		
		return () => {
			searchManager.setSearchValue = originalRef.current
		}
	}, []);
	
	const onSearchValue = useCallback((searchValue: string) => {
		setSearchValue(searchValue)
		searchManager.searchValue = searchValue
	}, [searchManager])
	
	return (
		<SetSearchValueContextSetter.Provider
			value={onSearchValue}
		>
			<SearchValueContextValue.Provider
				value={searchValue}
			>
				{children}
			</SearchValueContextValue.Provider>
		</SetSearchValueContextSetter.Provider>
	
	)
}

