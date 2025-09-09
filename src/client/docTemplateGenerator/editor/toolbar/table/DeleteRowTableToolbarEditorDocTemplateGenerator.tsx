import React from 'react';
import {Editor} from "@tiptap/core";
import {
	ToolbarTextButtonDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarTextButtonDocTemplateGenerator";


export const DeleteRowTableToolbarEditorDocTemplateGenerator = ({
																	editor,
																	label
																}: {
	editor: Editor
	label: string
}) => {
	
	const onDelete = () => {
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
		
		if (!rowNode) {
			editor.chain().focus().deleteRow().run();
			return;
		}
		
		if (!rowNode.attrs.isGroupTemplateHead && !rowNode.attrs.isGroupTemplateRow) {
			editor.chain().focus().deleteRow().run();
			return;
		}
		
		const tr = state.tr;
		
		tr.delete(rowPos, rowPos + rowNode.nodeSize);
		
		if (rowNode.attrs.isGroupTemplateHead) {
			const nextRowNode = tr.doc.nodeAt(rowPos);
			if (nextRowNode?.type.name === 'tableRow' && nextRowNode.attrs.isGroupTemplateRow) {
				tr.delete(rowPos, rowPos + nextRowNode.nodeSize);
			}
		} else if (rowNode.attrs.isGroupTemplateRow) {
			const prevRowPos = rowPos - 1;
			const $prev = state.doc.resolve(prevRowPos);
			const prevRowNode = $prev.node($prev.depth);
			const prevRowStart = $prev.before($prev.depth);
			
			if (prevRowNode?.type.name === 'tableRow' && prevRowNode.attrs.isGroupTemplateHead) {
				tr.delete(prevRowStart, prevRowStart + prevRowNode.nodeSize);
			}
		}
		
		view.dispatch(tr);
	};
	
	const enabled = editor.can().deleteRow()
	
	return (
		<ToolbarTextButtonDocTemplateGenerator
			onClick={onDelete}
			disabled={!enabled}
		>
			{label}
		</ToolbarTextButtonDocTemplateGenerator>
	);
};
