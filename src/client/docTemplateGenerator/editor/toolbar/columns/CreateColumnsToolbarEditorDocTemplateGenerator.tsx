import React, {useState} from 'react';
import {Editor} from "@tiptap/core";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import TextField from "@mui/material/TextField";
import DialogActions from "@mui/material/DialogActions";
import {LabelsDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/labels";
import {ToolbarTextButtonDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarTextButtonDocTemplateGenerator";

export const CreateColumnsToolbarEditorDocTemplateGenerator = ({
																   editor,
																   labels
															   }: {
	editor: Editor
	labels: LabelsDocTemplateGenerator
}) => {
	
	const [open, setOpen] = useState<boolean>(false)
	const [cols, setCols] = useState<number>(2)
	
	const handleClickOpen = () => {
		setOpen(true)
	};
	
	const handleClose = () => {
		setOpen(false);
	}
	
	const onCreate = () => {
		editor.chain().focus().setColumns(cols).run()
		handleClose()
	}
	
	const handleColChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setCols(parseInt(event.target.value) || 2);
	}
	
	const isAtTopLevel = editor?.state?.selection?.$anchor?.depth === 1;
	
	return (
		<>
			
			<ToolbarTextButtonDocTemplateGenerator
				onClick={handleClickOpen}
				disabled={!isAtTopLevel}
			>
				{labels.addGrid}
			</ToolbarTextButtonDocTemplateGenerator>
			
			<Dialog
				open={open}
				onClose={handleClose}
			>
				<DialogTitle>
					{labels.addGrid}
				</DialogTitle>
				
				<DialogContent>
					<TextField
						margin="dense"
						label={labels.columnsCount}
						type="number"
						fullWidth
						value={cols}
						onChange={handleColChange}
					/>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleClose} color="primary">
						{labels.cancel}
					</Button>
					
					<Button onClick={onCreate} variant={'contained'} color="primary">
						{labels.add}
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
};
