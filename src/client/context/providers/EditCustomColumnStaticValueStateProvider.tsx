import React, {ReactNode, useMemo, useState} from 'react'
import {EditCustomColumnStaticValueStateContextValue} from "@client/context";
import {MutateStaticValueModal} from "@client/customColumns/mutateStaticValue/MutateStaticValueModal";

export const EditCustomColumnStaticValueStateProvider = ({children}: {
	children: ReactNode
}) => {
	
	const [state, setState] = useState<{
		openModal: boolean
		rowKey: string | number,
		columnKey: string
	}>({
		rowKey: '',
		columnKey: '',
		openModal: false
	})
	
	const value: {
		state: {
			openModal: boolean
			rowKey: string | number
			columnKey: string
		}
		setState(state: {
			openModal: boolean
			rowKey: string | number
			columnKey: string
		}): void
	} = useMemo(() => {
		return {
			state,
			setState
		}
	}, [state])
	
	return (
		<EditCustomColumnStaticValueStateContextValue.Provider
			value={value}
		>
			<MutateStaticValueModal/>
			{children}
		</EditCustomColumnStaticValueStateContextValue.Provider>
	
	)
}

