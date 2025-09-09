import React from 'react';
import {Box} from "@mui/material";
import sx from './sx'
import {Modal} from "@client/ui/modal/Modal";
import {MutateCustomColumn} from "@client/customColumns/mutateCustomColumn/MutateCustomColumn";
import {CustomColumnRow} from "@client/customColumns/types";


export const MutateCustomColumnModal = ({
											initial,
											onSave,
											openModal,
											onCloseModal,
										}: {
	initial: CustomColumnRow<any> | null
	onSave: () => void
	openModal: boolean
	onCloseModal: () => void
}) => {
	
	if (!openModal) {
		return
	}
	
	return (
		<Modal
			open={openModal}
			onClose={onCloseModal}
			sx={sx.modalInner}
		>
			<Box
				sx={sx.modal}
			>
				<MutateCustomColumn
					initial={initial}
					onSave={onSave}
				/>
			</Box>
		</Modal>
	)
};

