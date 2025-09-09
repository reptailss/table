import React, {useState} from 'react';
import {Editor} from "@tiptap/core";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import {
	SelectTemplateFieldsContextDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/templateFields/selectTemplateFieldsContext/SelectTemplateFieldsContextDocTemplateGenerator";
import {MapperTemplateFieldsDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";
import Box from "@mui/material/Box";
import {TipTapTableRowNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/table";
import {LabelsDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/labels";


export const AddTemplateRowTableToolbarEditorDocTemplateGenerator = ({
																		 editor,
																		 mapperTemplateFields,
																		 labels,
																	 }: {
		editor: Editor
		mapperTemplateFields: MapperTemplateFieldsDocTemplateGenerator[]
		labels: LabelsDocTemplateGenerator
	}) => {
		const [open, setOpen] = useState(false)
		
		const [context, setContext] = useState(mapperTemplateFields[0]?.context)
		
		const handleClickOpen = () => {
			setOpen(true);
		};
		
		const handleClose = () => {
			setOpen(false);
		};
		
		
		const onAdd = () => {
			if (!context) {
				return
			}
			const mapperField = mapperTemplateFields.find((item) => item.context === context)
			if (!mapperField) {
				return
			}
			if (!mapperField.groupFields.length) {
				editor.commands.insertContentAt(
					{from: editor.state.selection.from, to: editor.state.selection.to},
					{
						attrs: {
							templateContext: mapperField.context,
							templateFields: mapperField.fields,
							isGroupTemplateHead: false,
							isGroupTemplateRow: false,
						},
						content: [],
						type: 'tableRow'
					} satisfies TipTapTableRowNodeDocTemplateGenerator
				)
				handleClose();
				return;
			}
			editor.commands.insertContentAt(
				{from: editor.state.selection.from, to: editor.state.selection.to},
				[
					{
						attrs: {
							templateContext: mapperField.context,
							templateFields: mapperField.groupFields,
							isGroupTemplateHead: true,
							isGroupTemplateRow:false,
						},
						content: [],
						type: 'tableRow'
					} satisfies TipTapTableRowNodeDocTemplateGenerator,
					{
						attrs: {
							templateContext: mapperField.context,
							templateFields: mapperField.fields,
							isGroupTemplateHead: false,
							isGroupTemplateRow:true,
						},
						content: [],
						type: 'tableRow'
					} satisfies TipTapTableRowNodeDocTemplateGenerator
				]
			)
			handleClose();
			
		};
		
		const enabled = editor.can().addRowAfter() || editor.can().addRowBefore()
		
		
		return (
			<>
				<Button
					onClick={handleClickOpen}
					disabled={!enabled}
					size={'small'}
					variant={'outlined'}
				>
					{labels.addList}
				</Button>
				
				<Dialog
					open={open}
					onClose={handleClose}
				>
					<DialogTitle>
						{labels.addList}
					</DialogTitle>
					
					<DialogContent
					>
						<Box
							sx={{
								padding: '10px',
								minWidth: '250px'
							}}
						>
							<SelectTemplateFieldsContextDocTemplateGenerator
								context={context}
								onChange={setContext}
								mapperTemplateFields={mapperTemplateFields}
							/>
						</Box>
					</DialogContent>
					<DialogActions>
						<Button onClick={handleClose} color="primary">
							{labels.cancel}
						</Button>
						
						<Button
							onClick={onAdd}
							variant={'contained'}
							color="primary"
						>
							{labels.add}
						</Button>
					</DialogActions>
				</Dialog>
			</>
		);
	}
;

