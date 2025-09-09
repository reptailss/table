import React from 'react';
import {Modal} from "@client/ui/modal/Modal";
import sx from "./sx";
import {Box} from "@mui/material";
import {MutateExportTemplate} from "@client/templates/export/mutateExportTemplate/MutateExportTemplate";
import {IExportTemplateRow} from "@client/templates/types/templateRow";

export const MutateExportTemplateModal = ({
											  initial,
											  onSave,
											  openModal,
											  onCloseModal,
										  }: {
	
	initial: {
		exportTemplateRow: IExportTemplateRow<any> | null
		templates: any[] | null
	} | null
	onSave: () => Promise<void>
	openModal: boolean
	onCloseModal: () => void
}) => {
	
	if (!openModal) {
		return null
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
				<MutateExportTemplate
					initial={initial}
					onSave={onSave}
				/>
			</Box>
		</Modal>
	)
};

