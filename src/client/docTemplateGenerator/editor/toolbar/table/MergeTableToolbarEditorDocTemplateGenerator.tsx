import React from 'react';
import {Editor} from "@tiptap/core";
import ViewQuiltIcon from '@mui/icons-material/ViewQuilt';
import {ToolbarToggleButtonDocTemplateGenerator}
    from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarToggleButtonDocTemplateGenerator";


export const MergeTableToolbarEditorDocTemplateGenerator = ({
                                                         editor
                                                     }: {
    editor: Editor
}) => {

    const onMerge = () => {
        //@ts-ignore
        editor.chain().focus().mergeCellsIfNotContext().run();
    }
    return (
        <ToolbarToggleButtonDocTemplateGenerator
            onClick={onMerge}
            disabled={!editor.can().mergeCells()}
            value={'mergeCell'}
        >
            <ViewQuiltIcon/>
        </ToolbarToggleButtonDocTemplateGenerator>
    );
};
