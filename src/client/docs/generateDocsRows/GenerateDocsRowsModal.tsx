import React, {useCallback, useState} from 'react';
import {Modal} from "@client/ui/modal/Modal";
import {GenerateDocsRows} from "@client/docs/generateDocsRows/GenerateDocsRows";
import {SxStyles} from "@sx";
import Button from '@mui/material/Button';
import {useTranslate} from "@client/publicHooks/useTranslate";

const sx: SxStyles = {
	root: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		
	},
	btn: {
		textTransform: 'initial',
		fontSize:'12px'
	}
}

export const GenerateDocsRowsModal = () => {
	
	const [openModal, setOpenModal] = useState<boolean>(false)
	
	const translate = useTranslate()
	const onClose = useCallback(() => {
		setOpenModal(false)
	}, [])
	return (
		<>
			
			<Button
				onClick={() => {
					setOpenModal(true)
				}}
				size={'small'}
				sx={sx.btn}
			>
				{translate('generateDoc')}({translate('allRows')})
			</Button>
			
			{openModal && <Modal
                open={openModal}
                onClose={onClose}
                sx={sx.root}
            >
                <GenerateDocsRows
                    onGenerate={onClose}
                />
            </Modal>}
		</>
	);
};

