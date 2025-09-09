import React, {ReactNode} from 'react'
import {CustomColumnsProviderContextValue} from "@client/context";
import {ICustomColumnProvider} from "@customColumns/interfaces/customColumnsProvider";

export const ProviderCustomColumnsProvider = ({children, customColumnsProvider}: {
	children: ReactNode
	customColumnsProvider: ICustomColumnProvider<any, any, any> | null
}) => {
	
	return (
		<CustomColumnsProviderContextValue.Provider
			value={customColumnsProvider}
		>
			{children}
		</CustomColumnsProviderContextValue.Provider>
	
	)
}

