import React, {ReactNode, useCallback, useState} from 'react'
import {DocsCountsContextValue, DocsCountsContextValueSetter} from "@client/context";

export const DocsCountsProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [counts, setCounts] = useState<Record<string, number>>({})
	const getCount = useCallback((rowKey: string | number):number | null => {
		if (!(rowKey in counts)) {
			return null
		}
		return counts[rowKey];
	}, [counts])
	
	
	return (
		<>
			<DocsCountsContextValue.Provider
				value={getCount}
			>
				<DocsCountsContextValueSetter.Provider
					value={setCounts}
				>
					{children}
				</DocsCountsContextValueSetter.Provider>
			</DocsCountsContextValue.Provider>
		</>
	
	
	)
}

