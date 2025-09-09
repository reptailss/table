import Mention from "@tiptap/extension-mention";
import {TemplateFieldDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";
import {Editor, ReactRenderer} from "@tiptap/react";
import tippy, {GetReferenceClientRect, Instance} from "tippy.js";
import {TipTapTableRowNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/table";
import {
    MentionListDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/nodes/mention/MentionListDocTemplateGenerator";


export const getMentionNodeDocTemplateGenerator = ({
                                                       rootTemplateFields,
                                                   }: {
    rootTemplateFields: TemplateFieldDocTemplateGenerator[],
}) => {
    return Mention.extend({
        addAttributes() {
            return {
                key: {
                    default: '',
                    parseHTML: (element) => {
                        return element.getAttribute("data-field-key");
                    },
                    renderHTML: (attributes) => {
                        return {
                            "data-field-key": attributes.key,
                        };
                    },
                },
                label: {
                    default: '',
                    parseHTML: (element) => {
                        return element.getAttribute("data-label");
                    },
                    renderHTML: (attributes) => {
                        return {
                            "data-label": attributes.label,
                        };
                    },
                },
                context: {
                    parseHTML: (element) => {
                        return element.getAttribute("data-field-context")
                    },
                    renderHTML: (attributes) => {
                        return {
                            "data-field-context": attributes.context,
                        };
                    },
                },
            };
        },
    }).configure({
        HTMLAttributes: {
            class: "mention"
        },
        suggestion: {
            items: ({
                        query,
                        editor
                    }) => {
                return getTemplates({
                    rootTemplateFields,
                    editor,
                }).filter((field) => field?.label?.toLowerCase().includes(query?.toLowerCase()))
            },
            render: () => {
                let reactRenderer: ReactRenderer;
                let popup: Instance[];
                return {
                    onStart: (props) => {
                        if (!props.clientRect) {
                            return
                        }
                        reactRenderer = new ReactRenderer(MentionListDocTemplateGenerator, {
                            props,
                            editor: props.editor
                        })
                        popup = tippy("body", {
                            getReferenceClientRect: props.clientRect as GetReferenceClientRect,
                            appendTo: () => document.body,
                            content: reactRenderer.element,
                            showOnCreate: true,
                            interactive: true,
                            trigger: "manual",
                            placement: "bottom-start",
                        });
                    },

                    onUpdate(props: Record<string, any>) {
                        reactRenderer.updateProps(props);
                        if (!props.clientRect) {
                            return;
                        }
                        popup[0].setProps({
                            getReferenceClientRect: props.clientRect
                        });
                    },

                    onKeyDown(props: any) {
                        if (props.event.key === "Escape") {
                            popup[0].hide();

                            return true;
                        }
                        //@ts-ignore
                        return reactRenderer.ref?.onKeyDown(props);
                    },

                    onExit() {
                        popup[0].destroy();
                        reactRenderer.destroy();
                    }
                };
            }
        }
    })
}


const getTemplates = ({
                          rootTemplateFields,
                          editor,
                      }: {
    rootTemplateFields: TemplateFieldDocTemplateGenerator[],
    editor: Editor
}): TemplateFieldDocTemplateGenerator[] => {

    const {
        $from
    } = editor.state.selection

    const parentNode = $from.node($from.depth - 2);
    if (!checkTemplateIsTipTapTableRowNode(parentNode)) {
        return rootTemplateFields
    }
    if (!parentNode.attrs?.templateFields?.length || !parentNode?.attrs?.templateContext) {
        return rootTemplateFields
    }
    return [
        ...parentNode.attrs.templateFields,
        ...rootTemplateFields
    ]
}

const checkTemplateIsTipTapTableRowNode = (node: any): node is TipTapTableRowNodeDocTemplateGenerator => {
    return node
        && typeof node === 'object' &&
        node.type.name === 'tableRow'
}