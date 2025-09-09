import React from 'react';
import {Editor} from "@tiptap/core";
import {ToolbarTextButtonDocTemplateGenerator}
    from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarTextButtonDocTemplateGenerator";


export const DeleteTableToolbarEditorDocTemplateGenerator = ({
                                                          editor,
                                                          label
                                                      }: {
    editor: Editor
    label: string
}) => {

    const onDelete = () => {
        editor.chain().focus().deleteTable().run();
    }

    const enabled = editor.can().deleteTable()

    return (
        <ToolbarTextButtonDocTemplateGenerator
            onClick={onDelete}
            disabled={!enabled}
        >
            {label}
        </ToolbarTextButtonDocTemplateGenerator>
    );
};
