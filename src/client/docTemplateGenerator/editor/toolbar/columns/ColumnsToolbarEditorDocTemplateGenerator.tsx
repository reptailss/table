import React from 'react';
import {CreateColumnsToolbarEditorDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/columns/CreateColumnsToolbarEditorDocTemplateGenerator";
import {DeleteColumnsToolbarEditorDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/columns/DeleteColumnsToolbarEditorDocTemplateGenerator";
import ButtonGroup from "@mui/material/ButtonGroup";
import {Editor} from "@tiptap/core";
import {LabelsDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/labels";


export const ColumnsToolbarEditorDocTemplateGenerator = ({
															 editor,
															 labels
														 }:  {
	editor: Editor
	labels: LabelsDocTemplateGenerator
}) => {
	
	return (
		<ButtonGroup
			variant={'text'}
		>
			<CreateColumnsToolbarEditorDocTemplateGenerator
				editor={editor}
				labels={labels}
			/>
			
			<DeleteColumnsToolbarEditorDocTemplateGenerator
				editor={editor}
				label={labels.deleteGrid}
			/>
		
		</ButtonGroup>
	);
};
