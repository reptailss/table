import React, {ReactNode} from 'react'
import {ScreenRenderContextValue} from "@client/context";
import {IScreenRender} from "@screens/render/interfaces/screenRender";

export const ScreenRenderProvider = ({children, render}: {
	children: ReactNode
	render: IScreenRender<any, any, any, any>
}) => {
	
	return (
		<ScreenRenderContextValue.Provider
			value={render}
		>
			{children}
		</ScreenRenderContextValue.Provider>
	
	)
}

