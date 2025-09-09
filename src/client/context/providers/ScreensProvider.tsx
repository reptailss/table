import React, {ReactNode} from 'react'
import {ScreensContextValue} from "@client/context";
import {IScreen} from "@screens/interfaces/screen";

export const ScreensProvider = ({children, screens}: {
	children: ReactNode
	screens: IScreen<any, any, any, any>[]
}) => {
	
	return (
		<ScreensContextValue.Provider
			value={screens}
		>
			{children}
		</ScreensContextValue.Provider>
	
	)
}

