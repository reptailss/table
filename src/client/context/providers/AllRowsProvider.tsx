import React, {ReactNode} from 'react'
import {AllRowsContextValue} from "@client/context";

export const AllRowsProvider = ({children, allRows}: {
	children: ReactNode
	allRows: unknown[]
}) => {
	
	return (
		<AllRowsContextValue.Provider
			value={allRows}
		>
			{children}
		</AllRowsContextValue.Provider>
	
	)
}

