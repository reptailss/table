import React, {ReactNode, useCallback, useLayoutEffect, useRef, useState} from 'react'
import {PerPageOptionsContextValue, SetPerPageOptionsContextSetter} from "@client/context";
import {IPageableManager} from "@pageable/interfaces/pageableManager";

export const PerPageOptionsProvider = ({
										   children,
										   pageableManager
									   }: {
	children: ReactNode
	pageableManager: IPageableManager
}) => {
	
	const [perPageOptions, setPerPageOptions] = useState<number[]>(pageableManager.perPageOptions);
	
	const originalPerPageRef = useRef<any>(null)
	
	useLayoutEffect(() => {
		originalPerPageRef.current = pageableManager.setPerPageOptions.bind(pageableManager);
		
		pageableManager.setPerPageOptions = (...args) => {
			const result = originalPerPageRef.current.apply(pageableManager, args);
			setPerPageOptions(args[0])
			return result;
		}
		
		return () => {
			pageableManager.setPerPageOptions = originalPerPageRef.current
		}
	}, []);
	
	const onSetPerPageOptions = useCallback((perPageOptions: number[]) => {
		setPerPageOptions(perPageOptions)
		pageableManager.perPageOptions = perPageOptions
	}, [pageableManager])
	
	return (
		<SetPerPageOptionsContextSetter.Provider
			value={onSetPerPageOptions}
		>
			<PerPageOptionsContextValue.Provider
				value={perPageOptions}
			>
				{children}
			</PerPageOptionsContextValue.Provider>
		</SetPerPageOptionsContextSetter.Provider>
	)
}

