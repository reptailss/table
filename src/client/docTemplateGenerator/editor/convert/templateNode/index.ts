import {
    TemplateTextNodeAttrsDocTemplateGenerator,
    TemplateTextNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/types/templateNode";
import {
    TipTapMarkMentionNodeDocTemplateGenerator,
    TipTapMentionNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/types/tipTap/mention";
import {TipTapMarkTextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/text";
import {TextNodeAttrsDocTemplateGenerator} from "@client/docTemplateGenerator/types/textNode";

export const convertTipTapMentionNodeToTemplateTextDocTemplateGenerator = (
    tipTapMention: TipTapMentionNodeDocTemplateGenerator
): TemplateTextNodeDocTemplateGenerator => {
    return {
        type: 'templateText',
        attrs: getAttr(tipTapMention),
        field: {
            label: tipTapMention.attrs.label,
            context: tipTapMention.attrs.context,
            key: tipTapMention.attrs.key,
        }
    }
}

export const convertTemplateTextNodeToTipTapMentionDocTemplateGenerator = (
    templateTextNode: TemplateTextNodeDocTemplateGenerator
): TipTapMentionNodeDocTemplateGenerator => {
    return {
        type: 'mention',
        marks: getMarks(templateTextNode),
        attrs: {
            label: templateTextNode.field.label,
            context: templateTextNode.field.context,
            key: templateTextNode.field.key,
        }
    }
}


const getAttr = (tiTapTextNode: TipTapMentionNodeDocTemplateGenerator): TemplateTextNodeAttrsDocTemplateGenerator => {
    if (!tiTapTextNode?.marks?.length) {
        return {}
    }
    const attr: TextNodeAttrsDocTemplateGenerator = {}

    tiTapTextNode.marks.forEach(mark => {
        switch (mark.type) {
            case "underline": {
                attr.underline = true
                break
            }
            case "italic": {
                attr.italic = true
                break
            }
            case "bold": {
                attr.bold = true
                break
            }
        }
    })
    return attr
}

const getMarks = (templateTextNode: TemplateTextNodeDocTemplateGenerator): TipTapMarkMentionNodeDocTemplateGenerator[] => {
    if (!templateTextNode?.attrs) {
        return []
    }

    const marks: TipTapMarkTextNodeDocTemplateGenerator[] = []

    if (templateTextNode.attrs.bold) {
        marks.push({
            type: 'bold'
        })
    }
    if (templateTextNode.attrs.italic) {
        marks.push({
            type: 'italic'
        })
    }
    if (templateTextNode.attrs.underline) {
        marks.push({
            type: 'underline'
        })
    }
    return marks
}