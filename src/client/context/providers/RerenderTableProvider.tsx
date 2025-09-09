import React, {ReactNode, useCallback, useState} from 'react'
import {RerenderTableContextValue} from "@client/context";
import { Spinner } from '@client/ui/spinner/Spinner';

export const RerenderTableProvider = ({
										  children,
									  }: {
	children: ReactNode
}) => {
	
	const [showTable, setShowTable] = useState<boolean>(true)
	
	const rerender = useCallback(() => {
		setShowTable(false)
		setTimeout(() => {
			setShowTable(true)
		}, 300)
	}, [])
	
	return (
		<RerenderTableContextValue.Provider
			value={rerender}
		>
			{showTable  ? children : <Spinner variant={'overlay'} />}
		</RerenderTableContextValue.Provider>
	)
}

