import React, {useCallback, useContext} from 'react';
import {Modal} from "@client/ui/modal/Modal";
import {DocsListStateContextValue} from "@client/context";
import {SxStyle} from '@client/system/sx';
import {DocsList} from "@client/docs/docsList/DocsList";


const sx: SxStyle = {
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
}
export const DocsListModal = () => {
	
	const docsListState = useContext(DocsListStateContextValue)
	
	const onCloseModal = useCallback(() => {
		docsListState.setState({
			openModal: false,
			key: '',
		})
	}, [])
	
	if (
		!docsListState.state.openModal
	) {
		return
	}
	return (
		<Modal
			open={docsListState.state.openModal}
			onClose={onCloseModal}
			sx={sx}
		>
			<DocsList
				docsKey={docsListState.state.key}
			/>
		</Modal>
	);
};

