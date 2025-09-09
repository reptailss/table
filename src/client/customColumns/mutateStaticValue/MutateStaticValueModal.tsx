import React, {useCallback, useContext} from 'react';
import {Modal} from "@client/ui/modal/Modal";
import {MutateStaticValue} from "@client/customColumns/mutateStaticValue/MutateStaticValue";
import {EditCustomColumnStaticValueStateContextValue} from "@client/context";
import { SxStyle } from '@client/system/sx';


const sx: SxStyle = {
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
}
export const MutateStaticValueModal = () => {
	
	const editCustomStaticState = useContext(EditCustomColumnStaticValueStateContextValue)
	
	const onCloseModal = useCallback(() => {
		editCustomStaticState.setState({
			openModal: false,
			rowKey:'',
			columnKey: ''
		})
	}, [])
	
	return (
		<Modal
			open={editCustomStaticState.state.openModal}
			onClose={onCloseModal}
			sx={sx}
		>
			<MutateStaticValue
				rowKey={editCustomStaticState.state.rowKey}
				columnKey={editCustomStaticState.state.columnKey}
				onSave={onCloseModal}
			/>
		</Modal>
	);
};

