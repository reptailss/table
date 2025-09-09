import React, {useState} from 'react';
import {Editor} from "@tiptap/core";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import {
	createTipTapDefaultTableDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/createTable/createDefaultTable";
import {LabelsDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/labels";
import {ToolbarTextButtonDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarTextButtonDocTemplateGenerator";

export const CreateTableToolbarEditorDocTemplateGenerator = ({
																 editor,
																 labels
															 }: {
																 editor: Editor,
																 labels: LabelsDocTemplateGenerator
															 }
) => {
	const [open, setOpen] = useState(false)
	const [rows, setRows] = useState(3)
	const [cols, setCols] = useState(3)
	
	const handleClickOpen = () => {
		setOpen(true);
	};
	
	const handleClose = () => {
		setOpen(false);
	};
	
	const handleRowChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setRows(Number(event.target.value));
	};
	
	const handleColChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setCols(Number(event.target.value));
	};
	
	
	const onCreate = () => {
		editor.chain()
			.focus()
			.insertContent(createTipTapDefaultTableDocTemplateGenerator({
				rows: Math.max(1, Math.min(rows, 100)),
				cols: Math.max(1, Math.min(cols, 100))
			}))
			.run()
		handleClose();
	};
	
	const isAtTopLevel = editor?.state?.selection?.$anchor?.depth === 1;
	
	return (
		<>
			<ToolbarTextButtonDocTemplateGenerator
				onClick={handleClickOpen}
				disabled={!isAtTopLevel}
			>
				{labels.addTable}
			</ToolbarTextButtonDocTemplateGenerator>
			
			<Dialog
				open={open}
				onClose={handleClose}
			>
				<DialogTitle>
					{labels.addTable}
				</DialogTitle>
				
				<DialogContent>
					<TextField
						autoFocus
						margin="dense"
						label={labels.rowsCount}
						type="number"
						fullWidth
						value={rows}
						onChange={handleRowChange}
						size={'small'}
					/>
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

