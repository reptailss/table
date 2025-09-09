import {
    convertTextNodeToTipTapDocTemplateGenerator,
    convertTipTapTextNodeToDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/textNode";
import {TipTapHeadingNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/heading";
import {HeadingNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/headingNode";
import {
    convertTemplateTextNodeToTipTapMentionDocTemplateGenerator,
    convertTipTapMentionNodeToTemplateTextDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/templateNode";


export const convertTipTapToHeadingNodeDocTemplateGenerator = (
    tipTapHeading: TipTapHeadingNodeDocTemplateGenerator
): HeadingNodeDocTemplateGenerator => {
    return {
        type: 'heading',
        content: tipTapHeading?.content?.map((node) => {
            switch (node.type) {
                case "text":
                    return convertTipTapTextNodeToDocTemplateGenerator(node)
                case "mention":
                    return convertTipTapMentionNodeToTemplateTextDocTemplateGenerator(node)
            }
        })?.filter((item) => !!item) || [],
        attrs: {
            textAlign: tipTapHeading?.attrs?.textAlign,
            level: tipTapHeading?.attrs?.level
        }
    }
}


export const convertHeadingNodeToTipTapDocTemplateGenerator = (headingNode: HeadingNodeDocTemplateGenerator): TipTapHeadingNodeDocTemplateGenerator => {
    return {
        type: 'heading',
        content: headingNode?.content?.map((node) => {
            switch (node.type) {
                case "text":
                    return convertTextNodeToTipTapDocTemplateGenerator(node)
                case "templateText":
                    return convertTemplateTextNodeToTipTapMentionDocTemplateGenerator(node)
            }
        })?.filter((item) => !!item),
        attrs: {
            textAlign: headingNode?.attrs?.textAlign,
            level: headingNode?.attrs?.level
        }
    }
}

