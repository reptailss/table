import React, {RefObject} from 'react';
import {OnSaveDocTemplateGeneratorCb} from "@client/docTemplateGenerator/editor/saveDocTemplate/types/events";
import {Editor} from "@tiptap/core";
import {
	docTipTapToRootNodesDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/docTipTapToRootNodes";
import {TipTapDocNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/rootNode";
import {Button} from "@mui/material";
import SaveIcon from '@mui/icons-material/Save';
import {tipTapTableColumnWidthBuilder} from "@client/docTemplateGenerator/editor/helpers/tipTapTableColumnWidthBuilder";

interface Props {
	onSave: OnSaveDocTemplateGeneratorCb
	editor: Editor
	label: string
	editorRef: RefObject<HTMLDivElement>
}

export const SaveEditorDocTemplateGenerator = ({
												   onSave,
												   editor,
												   label,
												   editorRef
											   }: Props) => {
	
	
	const handleSave = async () => {
		const rootNodes = docTipTapToRootNodesDocTemplateGenerator(editor.getJSON() as TipTapDocNodeDocTemplateGenerator)
		
		if (!editorRef.current) {
			await onSave({
				rootNodes
			})
			return
		}
		
		await onSave({
			rootNodes: tipTapTableColumnWidthBuilder(rootNodes, editorRef.current)
		})
		
	}
	return (
		<Button
			variant={'outlined'}
			onClick={handleSave}
			endIcon={<SaveIcon/>}
			sx={{
				alignSelf: 'center',
			}}
		>
			{label}
		</Button>
	);
};
