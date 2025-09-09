import {ParagraphNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/paragraphNode";
import {TipTapParagraphNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/paragraph";
import {
    convertTextNodeToTipTapDocTemplateGenerator,
    convertTipTapTextNodeToDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/textNode";
import {
    convertTemplateTextNodeToTipTapMentionDocTemplateGenerator,
    convertTipTapMentionNodeToTemplateTextDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/templateNode";


export const convertTipTapToParagraphNodeDocTemplateGenerator = (
    tipTapParagraph: TipTapParagraphNodeDocTemplateGenerator
): ParagraphNodeDocTemplateGenerator => {
    return {
        type: 'paragraph',
        content: tipTapParagraph?.content?.map((node) => {
            switch (node.type) {
                case "text":
                    return convertTipTapTextNodeToDocTemplateGenerator(node)
                case "mention":
                    return convertTipTapMentionNodeToTemplateTextDocTemplateGenerator(node)
            }
        })?.filter((item) => !!item) || [],
        attrs: {
            textAlign: tipTapParagraph?.attrs?.textAlign
        }
    }
}


export const convertParagraphNodeToTipTapDocTemplateGenerator = (paragraphNode: ParagraphNodeDocTemplateGenerator): TipTapParagraphNodeDocTemplateGenerator => {
    return {
        type: 'paragraph',
        content: paragraphNode?.content?.map((node) => {
            switch (node.type) {
                case "text":
                    return convertTextNodeToTipTapDocTemplateGenerator(node)
                case "templateText":
                    return convertTemplateTextNodeToTipTapMentionDocTemplateGenerator(node)
            }
        })?.filter((item) => !!item) || [],
        attrs: {
            textAlign: paragraphNode?.attrs?.textAlign
        }
    }
}

