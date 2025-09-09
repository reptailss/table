import React, {ReactNode} from 'react'
import {TemplateManagerProviderContextValue} from "@client/context";
import {ITemplateManager} from "@templates/interfaces/templatesManager";

export const TemplateManagerContextProvider = ({
												   children,
												   templateManager
											   }: {
	children: ReactNode
	templateManager: ITemplateManager<any, any, any>
}) => {
	
	return (
		<TemplateManagerProviderContextValue.Provider
			value={templateManager}
		>
			{children}
		</TemplateManagerProviderContextValue.Provider>
	)
}

