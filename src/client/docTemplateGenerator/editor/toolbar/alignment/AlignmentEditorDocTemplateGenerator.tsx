import React from 'react';
import {Editor} from "@tiptap/core";
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import {ToolbarToggleButtonDocTemplateGenerator}
	from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarToggleButtonDocTemplateGenerator";
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";

export const AlignmentEditorDocTemplateGenerator = ({
														editor
													}: {
														editor: Editor
													}
) => {
	return (
		<ToggleButtonGroup>
			<ToolbarToggleButtonDocTemplateGenerator
				value="setTextAlign-left"
				aria-label="Set text align left"
				onClick={() => editor.chain().focus().setTextAlign("left").run()}
				selected={editor.isActive("left")}>
				<FormatAlignLeftIcon/>
			</ToolbarToggleButtonDocTemplateGenerator>
			<ToolbarToggleButtonDocTemplateGenerator
				value="setTextAlign-center"
				aria-label="Set text align right"
				onClick={() => editor.chain().focus().setTextAlign("center").run()}
				selected={editor.isActive("center")}>
				<FormatAlignCenterIcon/>
			</ToolbarToggleButtonDocTemplateGenerator>
			<ToolbarToggleButtonDocTemplateGenerator
				value="setTextAlign-right"
				aria-label="Set text align right"
				onClick={() => editor.chain().focus().setTextAlign("right").run()}
				selected={editor.isActive("right")}>
				<FormatAlignRightIcon/>
			</ToolbarToggleButtonDocTemplateGenerator>
			<ToolbarToggleButtonDocTemplateGenerator
				value="setTextAlign-justify"
				aria-label="Set text align right"
				onClick={() => editor.chain().focus().setTextAlign("justify").run()}
				selected={editor.isActive("justify")}>
				<FormatAlignJustifyIcon/>
			</ToolbarToggleButtonDocTemplateGenerator>
		</ToggleButtonGroup>
	);
};
