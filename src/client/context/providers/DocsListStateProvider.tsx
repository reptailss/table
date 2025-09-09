import React, {ReactNode, useMemo, useState} from 'react'
import {DocsListStateContextValue} from "@client/context";
import {DocsListModal} from "@client/docs/docsList/DocsListModal";

export const DocsListStateProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [state, setState] = useState<{
		openModal: boolean
		key: string | null
	}>({
		openModal: false,
		key: null,
	})
	
	const value = useMemo(() => {
		return {
			state,
			setState
		}
	}, [state])
	
	return (
		<DocsListStateContextValue.Provider
			value={value}
		>
			<DocsListModal/>
			{children}
		</DocsListStateContextValue.Provider>
	
	)
}

