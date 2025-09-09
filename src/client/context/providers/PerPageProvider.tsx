import React, {ReactNode, useCallback, useLayoutEffect, useRef, useState} from 'react'
import {PerPageContextValue, SetPerPageContextSetter} from "@client/context";
import {IPageableManager} from "@pageable/interfaces/pageableManager";

export const PerPageProvider = ({
									children,
									pageableManager
								}: {
	children: ReactNode
	pageableManager: IPageableManager
}) => {
	
	const [perPage, setPerPage] = useState<number>(pageableManager.perPage);
	
	const originalPerPageRef = useRef<any>(null)
	
	useLayoutEffect(() => {
		originalPerPageRef.current = pageableManager.setPerPage.bind(pageableManager);
		
		pageableManager.setPerPage = (...args) => {
			const result = originalPerPageRef.current.apply(pageableManager, args);
			setPerPage(args[0])
			return result;
		}
		
		return () => {
			pageableManager.setPerPage = originalPerPageRef.current
		}
	}, []);
	
	const onSetPerPage = useCallback((perPage: number) => {
		setPerPage(perPage)
		pageableManager.perPage = perPage
	}, [pageableManager])
	
	return (
		<SetPerPageContextSetter.Provider
			value={onSetPerPage}
		>
			<PerPageContextValue.Provider
				value={perPage}
			>
				{children}
			</PerPageContextValue.Provider>
		</SetPerPageContextSetter.Provider>
	)
}

