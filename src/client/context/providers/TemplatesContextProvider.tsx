import React, {ReactNode} from 'react'
import {TemplatesProviderContextContextValue} from "@client/context";
import {ITemplatesProvider} from "@templates/interfaces/templatesProvider";

export const TemplatesContextProvider = ({
											 children,
											 templatesProvider
										 }: {
	children: ReactNode
	templatesProvider: ITemplatesProvider<any, any, any> | null
}) => {
	
	return (
		<TemplatesProviderContextContextValue.Provider
			value={templatesProvider}
		>
			{children}
		</TemplatesProviderContextContextValue.Provider>
	)
}

