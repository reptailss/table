import React from 'react';
import {Editor} from "@tiptap/core";
import {ToolbarTextButtonDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarTextButtonDocTemplateGenerator";


export const AddColTableToolbarEditorDocTemplateGenerator = ({
																 editor,
																 label
															 }: {
	editor: Editor
	label: string
}) => {
	
	const onAdd = () => {
		if (editor.can().addColumnAfter()) {
			editor.chain().focus().addColumnAfter().run();
		}
		editor.chain().focus().addColumnBefore().run();
	}
	
	const enabled = editor.can().addColumnAfter() || editor.can().addColumnBefore()
	
	return (
		<ToolbarTextButtonDocTemplateGenerator
			onClick={onAdd}
			disabled={!enabled}
		>
			{label}
		</ToolbarTextButtonDocTemplateGenerator>
	);
};
