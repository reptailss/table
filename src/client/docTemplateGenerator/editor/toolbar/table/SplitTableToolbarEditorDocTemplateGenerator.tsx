import React from 'react';
import {Editor} from "@tiptap/core";
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import {ToolbarToggleButtonDocTemplateGenerator}
    from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarToggleButtonDocTemplateGenerator";


export const SplitTableToolbarEditorDocTemplateGenerator = ({
                                                         editor
                                                     }: {
    editor: Editor
}) => {

    const onSplit = () => {
        editor.chain().focus().splitCell().run();
    }
    return (
        <ToolbarToggleButtonDocTemplateGenerator
            onClick={onSplit}
            disabled={!editor.can().splitCell()}
            value={'splitCell'}
        >
            <ViewModuleIcon/>
        </ToolbarToggleButtonDocTemplateGenerator>
    );
};
