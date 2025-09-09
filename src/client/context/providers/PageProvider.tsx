import React, {ReactNode, useCallback, useLayoutEffect, useRef, useState} from 'react'
import {PageContextValue, SetPageContextSetter} from "@client/context";
import {IPageableManager} from "@pageable/interfaces/pageableManager";

export const PageProvider = ({
								 children,
								 pageableManager
							 }: {
	children: ReactNode
	pageableManager: IPageableManager
}) => {
	
	const [page, setPage] = useState<number>(pageableManager.page);
	
	const originalPageRef = useRef<any>(null)
	
	useLayoutEffect(() => {
		originalPageRef.current = pageableManager.setPage.bind(pageableManager);
		
		pageableManager.setPage = (...args) => {
			const result = originalPageRef.current.apply(pageableManager, args);
			setPage(args[0])
			return result;
		}
		
		return () => {
			pageableManager.setPage = originalPageRef.current
		}
	}, []);
	
	const onSetPage = useCallback((page: number) => {
		setPage(page)
		pageableManager.page = page
	}, [pageableManager])
	
	return (
		<SetPageContextSetter.Provider
			value={onSetPage}
		>
			<PageContextValue.Provider
				value={page}
			>
				{children}
			</PageContextValue.Provider>
		</SetPageContextSetter.Provider>
	)
}

