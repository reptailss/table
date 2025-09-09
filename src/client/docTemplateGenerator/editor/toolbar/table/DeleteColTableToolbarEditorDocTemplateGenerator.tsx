import React from 'react';
import {Editor} from "@tiptap/core";
import {
	ToolbarTextButtonDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarTextButtonDocTemplateGenerator";


export const DeleteColTableToolbarEditorDocTemplateGenerator = ({
																	editor,
																	label
																}: {
	editor: Editor
	label: string
}) => {
	
	const onDelete = () => {
		editor.chain().focus().deleteColumn().run();
	}
	
	const enabled = editor.can().deleteColumn()
	
	return (
		<ToolbarTextButtonDocTemplateGenerator
			onClick={onDelete}
			disabled={!enabled}
		>
			{label}
		</ToolbarTextButtonDocTemplateGenerator>
	);
};
