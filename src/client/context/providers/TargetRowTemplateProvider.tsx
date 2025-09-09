import React, {ReactNode, useState} from 'react'
import {TargetRowTemplateContextSetter, TargetRowTemplateContextValue} from "@client/context";
import {ITemplateRow} from "@client/templates/types/templateRow";

export const TargetRowTemplateProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [targetRowTemplate, setTargetRowTemplate] = useState<ITemplateRow<any> | null>(null);
	
	return (
		<TargetRowTemplateContextSetter.Provider
			value={setTargetRowTemplate}
		>
			<TargetRowTemplateContextValue.Provider
				value={targetRowTemplate}
			>
				{children}
			</TargetRowTemplateContextValue.Provider>
		</TargetRowTemplateContextSetter.Provider>
	
	
	)
}

