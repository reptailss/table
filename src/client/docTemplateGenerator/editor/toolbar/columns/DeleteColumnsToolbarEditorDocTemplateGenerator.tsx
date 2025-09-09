import React from 'react';
import {Editor} from "@tiptap/core";
import {ToolbarTextButtonDocTemplateGenerator}
    from "@client/docTemplateGenerator/editor/toolbar/views/ToolbarTextButtonDocTemplateGenerator";



export const DeleteColumnsToolbarEditorDocTemplateGenerator = ({
                                                            label,
                                                            editor,
                                                        }: {
    editor: Editor
    label: string
}) => {

    const onDelete = () => {
        editor.chain().focus().deleteColumns().run()
    }

    const enabled = editor.can().deleteColumns()

    return (
        <ToolbarTextButtonDocTemplateGenerator
            onClick={onDelete}
            disabled={!enabled}
        >
            {label}
        </ToolbarTextButtonDocTemplateGenerator>
    );
};
