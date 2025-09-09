import {RootNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/rootNode";
import {TipTapRootNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/rootNode";
import {
    convertParagraphNodeToTipTapDocTemplateGenerator,
    convertTipTapToParagraphNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/paragraphNode";
import {
    convertHeadingNodeToTipTapDocTemplateGenerator,
    convertTipTapToHeadingNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/headingNode";
import {
    convertTableNodeToTipTapDocTemplateGenerator,
    convertTipTapToTableNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/tableNode";
import {MapperTemplateFieldsDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";
import {
    convertColumnsNodeToTipTapDocTemplateGenerator,
    convertTipTapToColumnsNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/columnsNode";
import {
    convertImageNodeToTipTapDocTemplateGenerator,
    convertTipTapToImageNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/imageNode";

export const convertTipTapToRootNodeDocTemplateGenerator = (
    tipTapRootNode: TipTapRootNodeDocTemplateGenerator,
): RootNodeDocTemplateGenerator | null => {
    switch (tipTapRootNode.type) {
        case 'paragraph': {
            return convertTipTapToParagraphNodeDocTemplateGenerator(tipTapRootNode)
        }
        case 'heading': {
            return convertTipTapToHeadingNodeDocTemplateGenerator(tipTapRootNode)
        }
        case 'table': {
            return convertTipTapToTableNodeDocTemplateGenerator(tipTapRootNode)
        }
        case "image": {
            return convertTipTapToImageNodeDocTemplateGenerator(tipTapRootNode)
        }
        case "columnBlock": {
            return convertTipTapToColumnsNodeDocTemplateGenerator(tipTapRootNode)
        }
        default :
            return null
    }
}

export const convertRootNodeToTipTapDocTemplateGenerator = (
    rootNode: RootNodeDocTemplateGenerator,
    mapMapperTemplateFields: Record<string, MapperTemplateFieldsDocTemplateGenerator>
): TipTapRootNodeDocTemplateGenerator | null => {
    switch (rootNode.type) {
        case 'paragraph': {
            return convertParagraphNodeToTipTapDocTemplateGenerator(rootNode)
        }
        case 'heading': {
            return convertHeadingNodeToTipTapDocTemplateGenerator(rootNode)
        }
        case "table": {
            return convertTableNodeToTipTapDocTemplateGenerator(rootNode, mapMapperTemplateFields)
        }
        case "image":
            return convertImageNodeToTipTapDocTemplateGenerator(rootNode)

        case "columns": {
            return convertColumnsNodeToTipTapDocTemplateGenerator(rootNode)
        }
        default :
            return null
    }
}