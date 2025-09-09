import React from 'react';
import {Editor} from "@tiptap/core";
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import {ToolbarToggleButtonDocTemplateGenerator}
    from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarToggleButtonDocTemplateGenerator";


export const HeadingToolbarEditorDocTemplateGenerator = ({
                                                      editor
                                                  }:  {
    editor: Editor
}) => {
    return (
        <ToggleButtonGroup>
            <ToolbarToggleButtonDocTemplateGenerator
                value="heading1"
                onClick={() =>
                    editor.chain().focus().toggleHeading({level: 1}).run()
                }
                selected={editor.isActive("heading1")}>
                h1
            </ToolbarToggleButtonDocTemplateGenerator>

            <ToolbarToggleButtonDocTemplateGenerator
                value="heading2"
                aria-label="Toggle Heading 2 selection"
                onClick={() =>
                    editor.chain().focus().toggleHeading({level: 2}).run()
                }
                selected={editor.isActive("heading2")}>
                h2
            </ToolbarToggleButtonDocTemplateGenerator>

            <ToolbarToggleButtonDocTemplateGenerator
                value="toggleHeading-3"
                aria-label="Toggle Heading 3 selection"
                onClick={() =>
                    editor.chain().focus().toggleHeading({level: 3}).run()
                }
                selected={editor.isActive("toggleHeading-3")}>
                h3
            </ToolbarToggleButtonDocTemplateGenerator>

            <ToolbarToggleButtonDocTemplateGenerator
                value="toggleHeading-4"
                aria-label="Toggle Heading 4 selection"
                onClick={() =>
                    editor.chain().focus().toggleHeading({level: 4}).run()
                }
                selected={editor.isActive("toggleHeading-4")}>
                h4
            </ToolbarToggleButtonDocTemplateGenerator>

            <ToolbarToggleButtonDocTemplateGenerator
                value="toggleHeading-5"
                aria-label="Toggle Heading 5 selection"
                onClick={() =>
                    editor.chain().focus().toggleHeading({level: 5}).run()
                }
                selected={editor.isActive("toggleHeading-5")}>
                h5
            </ToolbarToggleButtonDocTemplateGenerator>

            <ToolbarToggleButtonDocTemplateGenerator
                value="toggleHeading-6"
                aria-label="Toggle Heading 6 selection"
                onClick={() =>
                    editor.chain().focus().toggleHeading({level: 6}).run()
                }
                selected={editor.isActive("toggleHeading-6")}>
                h6
            </ToolbarToggleButtonDocTemplateGenerator>
        </ToggleButtonGroup>
    );
};
