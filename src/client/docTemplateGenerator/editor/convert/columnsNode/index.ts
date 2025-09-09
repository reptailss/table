import {TipTapColumnsNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/columns";
import {ColumnsNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/columns";
import {
    convertParagraphNodeToTipTapDocTemplateGenerator,
    convertTipTapToParagraphNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/paragraphNode";
import {
    convertHeadingNodeToTipTapDocTemplateGenerator,
    convertTipTapToHeadingNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/headingNode";
import {
    convertImageNodeToTipTapDocTemplateGenerator,
    convertTipTapToImageNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/imageNode";


export const convertTipTapToColumnsNodeDocTemplateGenerator = (
    tipTapColumns: TipTapColumnsNodeDocTemplateGenerator
): ColumnsNodeDocTemplateGenerator => {
    return {
        type: 'columns',
        content: tipTapColumns.content.map((col) => {
            return {
                ...col,

                content: col.content.map((tipTapRootNode) => {
                    switch (tipTapRootNode.type) {
                        case 'paragraph': {
                            return convertTipTapToParagraphNodeDocTemplateGenerator(tipTapRootNode)
                        }
                        case 'heading': {
                            return convertTipTapToHeadingNodeDocTemplateGenerator(tipTapRootNode)
                        }
                        case "image": {
                            return convertTipTapToImageNodeDocTemplateGenerator(tipTapRootNode)
                        }
                    }
                })?.filter((col) => !!col)
            }
        }),
        attrs: {}
    }
}


export const convertColumnsNodeToTipTapDocTemplateGenerator = (
    columnsNode: ColumnsNodeDocTemplateGenerator,
): TipTapColumnsNodeDocTemplateGenerator => {
    return {
        type: 'columnBlock',
        content: columnsNode.content.map((col) => {
            return {
                ...col,
                content: col.content.map((rootNode) => {
                    switch (rootNode.type) {
                        case 'paragraph': {
                            return convertParagraphNodeToTipTapDocTemplateGenerator(rootNode)
                        }
                        case 'heading': {
                            return convertHeadingNodeToTipTapDocTemplateGenerator(rootNode)
                        }
                        case "image":
                            return convertImageNodeToTipTapDocTemplateGenerator(rootNode)
                    }
                })?.filter((col) => !!col)
            }
        }),
        attrs: {}
    }
}

