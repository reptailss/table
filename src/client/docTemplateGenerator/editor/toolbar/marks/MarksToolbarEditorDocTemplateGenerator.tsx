import React from 'react';
import {Editor} from "@tiptap/core";
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import {
	ToolbarToggleButtonDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarToggleButtonDocTemplateGenerator";
import FormatBoldIcon from "@mui/icons-material/FormatBold";
import FormatItalicIcon from "@mui/icons-material/FormatItalic";
import FormatUnderlinedIcon from "@mui/icons-material/FormatUnderlined";

export const MarksToolbarEditorDocTemplateGenerator = ({editor}: {
														   editor: Editor
													   }
) => {
	return (
		<ToggleButtonGroup>
			<ToolbarToggleButtonDocTemplateGenerator
				value="bold"
				aria-label="Toggle Bold selection"
				onClick={() => editor.chain().focus().toggleBold().run()}
				selected={editor.isActive("bold")}>
				<FormatBoldIcon/>
			</ToolbarToggleButtonDocTemplateGenerator>
			
			<ToolbarToggleButtonDocTemplateGenerator
				value="italic"
				aria-label="Toggle Italic selection"
				onClick={() => editor.chain().focus().toggleItalic().run()}
				selected={editor.isActive("italic")}>
				<FormatItalicIcon/>
			</ToolbarToggleButtonDocTemplateGenerator>
			
			<ToolbarToggleButtonDocTemplateGenerator
				value="underline"
				aria-label="Toggle Italic selection"
				onClick={() => editor.chain().focus().toggleUnderline().run()}
				selected={editor.isActive("underline")}>
				<FormatUnderlinedIcon/>
			</ToolbarToggleButtonDocTemplateGenerator>
		</ToggleButtonGroup>
	);
};
