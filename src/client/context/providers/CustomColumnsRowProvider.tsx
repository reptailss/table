import React, {ReactNode, useState} from 'react'
import {CustomColumnsRowContextValue, CustomColumnsRowContextValueSetter} from "@client/context";
import {CustomColumnRow} from "@client/customColumns/types";

export const CustomColumnsRowProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [customColumnsRow, setCustomColumnsRow] = useState<CustomColumnRow<any>[]>([]);
	
	return (
		<CustomColumnsRowContextValueSetter.Provider
			value={setCustomColumnsRow}
		>
			<CustomColumnsRowContextValue.Provider
				value={customColumnsRow}
			>
				{children}
			</CustomColumnsRowContextValue.Provider>
		</CustomColumnsRowContextValueSetter.Provider>
	
	
	)
}

