import React from 'react';

import {MutateTemplate} from "@client/templates/mutateTemplate/MutateTemplate";
import {Box} from "@mui/material";
import sx from './sx'
import {ITemplateRow} from "@client/templates/types/templateRow";
import {TemplateContent} from "@templates/types/templateContent";
import {TemplateDocName} from "@templates/types/templateDocName";
import {TemplateOrientation} from "@templates/types/templateOrientation";
import {TemplateType} from "@templates/types/templateType";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {Modal} from "@client/ui/modal/Modal";


export const MutateTemplateModal = ({
										initial,
										onSave,
										openModal,
										onCloseModal,
									}: {
	initial: {
		templateRow: ITemplateRow<any> | null
		content: TemplateContent | null
		templateDocName: TemplateDocName | null
		templateOrientation: TemplateOrientation | null
		templateType: TemplateType | null
		targetGroupColumns: IGroupColumn<any>[] | null
	} | null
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
				<MutateTemplate
					initial={initial}
					onSave={onSave}
				/>
			</Box>
		</Modal>
	)
};

