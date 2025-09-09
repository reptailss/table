import React, {ReactNode} from 'react'
import {DocsProviderContextValue} from "@client/context";
import {IDocsProvider} from "../../../docs/interfaces/docsProvider";

export const DocsProvidersProvider = ({children, docsProviders}: {
	children: ReactNode
	docsProviders: IDocsProvider<any, any, any, any> | null
}) => {
	
	return (
		<DocsProviderContextValue.Provider
			value={docsProviders}
		>
			{children}
		</DocsProviderContextValue.Provider>
	
	)
}

