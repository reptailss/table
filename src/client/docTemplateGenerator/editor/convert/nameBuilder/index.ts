import {TipTapDocNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/rootNode";
import {TextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/textNode";
import {TemplateTextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/templateNode";
import {
    convertTextNodeToTipTapDocTemplateGenerator,
    convertTipTapTextNodeToDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/textNode";
import {
    convertTemplateTextNodeToTipTapMentionDocTemplateGenerator,
    convertTipTapMentionNodeToTemplateTextDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/templateNode";
import {
    filtersSimpleNodesDocGeneratorByMapperTemplateFields
} from "@client/docTemplateGenerator/editor/convert/filters/filtersRootNodesByMapperTemplateFields";
import {
    MapperTemplateFieldsDocTemplateGenerator,
    TemplateFieldDocTemplateGenerator
} from "@client/docTemplateGenerator/types/templates";

export const convertTipTapNameBuilderDocTemplateGenerator = (doc: TipTapDocNodeDocTemplateGenerator): Array<
    TextNodeDocTemplateGenerator |
    TemplateTextNodeDocTemplateGenerator
> => {
    if (!doc?.content?.length) {
        return []
    }

    const res: Array<
        TextNodeDocTemplateGenerator |
        TemplateTextNodeDocTemplateGenerator
    > = []

    doc.content.forEach((node) => {
        if (node.type !== "paragraph") {
            return
        }
        if(node?.content?.length){
            node.content.forEach((content) => {
                switch (content.type) {
                    case "text":
                        res.push(convertTipTapTextNodeToDocTemplateGenerator(content))
                        break
                    case "mention":
                        res.push(convertTipTapMentionNodeToTemplateTextDocTemplateGenerator(content))
                }
            })
        }
        
    })
    return res;
}

export const convertBuilderToTipTapNameDocTemplateGenerator = ({
                                                                   templateName,
                                                                   mapMapperTemplateFields,
                                                                   rootTemplateFields,
                                                               }: {
    templateName?: Array<
        TextNodeDocTemplateGenerator |
        TemplateTextNodeDocTemplateGenerator
    >,
    mapMapperTemplateFields: Record<string, MapperTemplateFieldsDocTemplateGenerator>
    rootTemplateFields: TemplateFieldDocTemplateGenerator[]
}): TipTapDocNodeDocTemplateGenerator => {
    if (!templateName?.length) {
        return {
            type: 'doc',
            content: [
                {
                    type: 'paragraph',
                    attrs: {},
                    content: []
                }
            ]
        }
    }

    const filteredByMapperTemplateFields = filtersSimpleNodesDocGeneratorByMapperTemplateFields({
        nodes: templateName,
        rootTemplateFields,
        mapMapperTemplateFields,
    })
    return {
        type: 'doc',
        content: [
            {
                type: 'paragraph',
                attrs: {},
                content: filteredByMapperTemplateFields?.map((node) => {
                    switch (node.type) {
                        case "text":
                            return convertTextNodeToTipTapDocTemplateGenerator(node)
                        case "templateText":
                            return convertTemplateTextNodeToTipTapMentionDocTemplateGenerator(node)
                    }
                })?.filter((item) => !!item),
            }
        ]
    }
}