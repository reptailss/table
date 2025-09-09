import React, {ReactNode} from 'react'
import {ExportProvidersContextValue} from "@client/context";
import {IExportProvider} from "@exports/interfaces/exportProvider";

export const ExportProvidersProvider = ({children, exportProviders}: {
	children: ReactNode
	exportProviders: IExportProvider<any, any, any>[]
}) => {
	
	return (
		<ExportProvidersContextValue.Provider
			value={exportProviders}
		>
			{children}
		</ExportProvidersContextValue.Provider>
	
	)
}

