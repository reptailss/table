import {
    TipTapMarkTextNodeDocTemplateGenerator,
    TipTapTextNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/types/tipTap/text";
import {
    TextNodeAttrsDocTemplateGenerator,
    TextNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/types/textNode";

export const convertTipTapTextNodeToDocTemplateGenerator = (
    tiTapTextNode: TipTapTextNodeDocTemplateGenerator
): TextNodeDocTemplateGenerator => {
    return {
        type: 'text',
        attrs: getAttr(tiTapTextNode),
        text: tiTapTextNode.text
    }
}

export const convertTextNodeToTipTapDocTemplateGenerator = (
    textNode: TextNodeDocTemplateGenerator
): TipTapTextNodeDocTemplateGenerator => {
    return {
        type: 'text',
        marks: getMarks(textNode),
        text: textNode.text
    }
}

const getAttr = (tiTapTextNode: TipTapTextNodeDocTemplateGenerator): TextNodeAttrsDocTemplateGenerator => {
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

const getMarks = (textNode: TextNodeDocTemplateGenerator): TipTapMarkTextNodeDocTemplateGenerator[] => {
    if (!textNode?.attrs) {
        return []
    }

    const marks: TipTapMarkTextNodeDocTemplateGenerator[] = []

    if (textNode.attrs.bold) {
        marks.push({
            type: 'bold'
        })
    }
    if (textNode.attrs.italic) {
        marks.push({
            type: 'italic'
        })
    }
    if (textNode.attrs.underline) {
        marks.push({
            type: 'underline'
        })
    }
    return marks
}