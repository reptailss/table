import React, {ReactNode, useMemo} from 'react'
import {GetRowKeyCbContextValue} from "@client/context";
import {IRowsManager} from "@row/interfaces/rowsManager";

export const GetRowKeyCbProvider = ({
										children,
										rowsManager
									}: {
	children: ReactNode
	rowsManager: IRowsManager<any>
}) => {
	
	const getRowKeyCb = useMemo(() => {
		return rowsManager.getRowKeyCb ? rowsManager.getRowKeyCb.bind(rowsManager) : rowsManager.defaultGetRowKeyCb.bind(rowsManager)
	}, [rowsManager])
	
	return (
		<GetRowKeyCbContextValue.Provider
			value={getRowKeyCb}
		>
			{children}
		</GetRowKeyCbContextValue.Provider>
	
	)
}

