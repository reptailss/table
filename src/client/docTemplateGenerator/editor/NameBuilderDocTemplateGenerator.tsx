import React, {useMemo} from 'react';
import {TextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/textNode";
import {TemplateTextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/templateNode";
import {EditorContent, useEditor} from "@tiptap/react";
import Text from "@tiptap/extension-text";
import {
    getMentionNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/nodes/mention/MentionNodeDocTemplateGenerator";
import {TemplateFieldDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";
import Document from '@tiptap/extension-document'
import Paragraph from '@tiptap/extension-paragraph'
import {
    convertBuilderToTipTapNameDocTemplateGenerator,
    convertTipTapNameBuilderDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/nameBuilder";
import {TipTapDocNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/rootNode";

interface Props {
    templateName?: Array<
        TextNodeDocTemplateGenerator |
        TemplateTextNodeDocTemplateGenerator
    >
    onChange: (value: Array<
        TextNodeDocTemplateGenerator |
        TemplateTextNodeDocTemplateGenerator
    >) => void
    rootTemplateFields: TemplateFieldDocTemplateGenerator[]
}

export const NameBuilderDocTemplateGenerator = ({
                                             templateName,
                                             onChange,
                                             rootTemplateFields,
                                         }: Props) => {


    const content = useMemo(() => {
        return convertBuilderToTipTapNameDocTemplateGenerator({
            templateName,
            rootTemplateFields,
            mapMapperTemplateFields: {},
        })
    }, [templateName])

    const editor = useEditor({
        editorProps: {
            attributes: {
                class: "name-builder-doc-template-generator"
            }
        },
        extensions: [
            Document,
            Paragraph,
            Text,
            getMentionNodeDocTemplateGenerator({
                rootTemplateFields,
            }),
        ],
        content,
        onUpdate: (props) => {
            onChange(convertTipTapNameBuilderDocTemplateGenerator(props.editor.getJSON() as TipTapDocNodeDocTemplateGenerator))
        }
    })


    return (
        <EditorContent
            editor={editor}
        />
    );
};
