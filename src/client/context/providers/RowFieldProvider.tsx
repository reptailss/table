import React, {ReactNode} from 'react'
import {RowFieldProviderContextValue} from "@client/context";
import {IField} from "@fields/interfaces/field";

export const RowFieldProvider = ({children, rowField}: {
	children: ReactNode
	rowField: IField<any>
}) => {
	
	return (
		<RowFieldProviderContextValue.Provider
			value={rowField}
		>
			{children}
		</RowFieldProviderContextValue.Provider>
	
	)
}

