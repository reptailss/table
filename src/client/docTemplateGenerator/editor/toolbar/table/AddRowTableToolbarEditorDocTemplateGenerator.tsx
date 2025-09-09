import React from 'react';
import {Editor} from "@tiptap/core";
import {
	ToolbarTextButtonDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarTextButtonDocTemplateGenerator";


export const AddRowTableToolbarEditorDocTemplateGenerator = ({
																 editor,
																 label
															 }: {
	editor: Editor
	label: string
}) => {
	
	
	const onAdd = () => {
		const {state, view} = editor;
		const {selection} = state;
		const {$from} = selection;
		
		let rowNode: any = null;
		let rowPos = 0;
		
		for (let depth = $from.depth; depth > 0; depth--) {
			const node = $from.node(depth);
			if (node.type.name === 'tableRow') {
				rowNode = node;
				rowPos = $from.before(depth);
				break;
			}
		}
		
		if (
			!rowNode ||
			(
				!rowNode.attrs.isGroupTemplateHead &&
				!rowNode.attrs.isGroupTemplateRow
			)
		) {
			if (editor.can().addRowAfter()) {
				editor.chain().focus().addRowAfter().run();
			}
			editor.chain().focus().addRowBefore().run();
			return;
		}
		
		
		if (rowNode.attrs.isGroupTemplateHead) {
			if (editor.can().addRowBefore()) {
				editor.chain().focus().addRowBefore().run();
			}
			
		
			return;
		}
		
		if (editor.can().addRowAfter()) {
			editor.chain().focus().addRowAfter().run();
		}
	
	};
	
	const enabled = editor.can().addRowAfter() || editor.can().addRowBefore()
	
	return (
		<ToolbarTextButtonDocTemplateGenerator
			onClick={onAdd}
			disabled={!enabled}
		>
			{label}
		</ToolbarTextButtonDocTemplateGenerator>
	);
};
