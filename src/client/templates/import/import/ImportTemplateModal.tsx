import React from 'react';
import {Box} from "@mui/material";
import sx from './sx'
import {IExportedTemplateRow} from "@client/templates/types/templateRow";
import {Modal} from "@client/ui/modal/Modal";
import {ImportTemplate} from "@client/templates/import/import/ImportTemplate";


export const ImportTemplateModal = ({
										exportedTemplateRow,
										onImport,
										openModal,
										onCloseModal,
									}: {
	exportedTemplateRow: IExportedTemplateRow<any>
	onImport: () => void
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
				<ImportTemplate
					exportedTemplateRow={exportedTemplateRow}
					onImport={onImport}
				/>
			</Box>
		</Modal>
	)
};

