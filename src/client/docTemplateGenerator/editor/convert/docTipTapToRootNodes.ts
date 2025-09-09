import {RootNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/rootNode";
import {TipTapDocNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/rootNode";
import {convertTipTapToRootNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/convert/rootNode";

export const docTipTapToRootNodesDocTemplateGenerator = (
    doc: TipTapDocNodeDocTemplateGenerator,
): RootNodeDocTemplateGenerator[] => {

    if (!doc?.content?.length) {
        return []
    }

    const content: RootNodeDocTemplateGenerator[] = []

    doc.content.forEach(tipTapNode => {
        const node = convertTipTapToRootNodeDocTemplateGenerator(tipTapNode)
        if (!node) {
            return
        }
        content.push(node)
    })

    return content
}