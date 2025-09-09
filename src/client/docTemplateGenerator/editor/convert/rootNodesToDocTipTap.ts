import {RootNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/rootNode";
import {
    TipTapDocNodeDocTemplateGenerator,
    TipTapRootNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/types/tipTap/rootNode";
import {convertRootNodeToTipTapDocTemplateGenerator} from "@client/docTemplateGenerator/editor/convert/rootNode";
import {
    MapperTemplateFieldsDocTemplateGenerator,
    TemplateFieldDocTemplateGenerator
} from "@client/docTemplateGenerator/types/templates";
import {
    filtersRootNodesDocGeneratorByMapperTemplateFields
} from "@client/docTemplateGenerator/editor/convert/filters/filtersRootNodesByMapperTemplateFields";

export const rootNodesToDocTipTapDocTemplateGenerator = ({
                                                             rootNodes,
                                                             mapperTemplateFields,
                                                             rootTemplateFields,
                                                         }: {
    rootNodes: RootNodeDocTemplateGenerator[],
    mapperTemplateFields: MapperTemplateFieldsDocTemplateGenerator[]
    rootTemplateFields: TemplateFieldDocTemplateGenerator[]
}): TipTapDocNodeDocTemplateGenerator => {
    if (!rootNodes?.length) {
        return {
            type: 'doc',
            content: [
                {
                    type: 'paragraph',
                    attrs: {},
                    content: [{
                        type: 'text',
                        text: 'some text...'
                    }]
                }
            ]
        }
    }

    const content: TipTapRootNodeDocTemplateGenerator[] = []
    const mapMapperTemplateFields = getMapMapperTemplateFieldsFromArray(mapperTemplateFields)

    const filteredByMapperTemplateFields = filtersRootNodesDocGeneratorByMapperTemplateFields({
        rootNodes,
        mapMapperTemplateFields,
        rootTemplateFields
    })

    filteredByMapperTemplateFields.forEach(rootNode => {
        const node = convertRootNodeToTipTapDocTemplateGenerator(rootNode, mapMapperTemplateFields)
        if (!node) {
            return
        }
        content.push(node)
    })

    return {
        type: 'doc',
        content,
    }
}

const getMapMapperTemplateFieldsFromArray = (mapperTemplateFields: MapperTemplateFieldsDocTemplateGenerator[]): Record<string, MapperTemplateFieldsDocTemplateGenerator> => {
    if (!mapperTemplateFields?.length) {
        return {}
    }
    const res: Record<string, MapperTemplateFieldsDocTemplateGenerator> = {}

    mapperTemplateFields.forEach(template => {
        res[template.context] = template
    })

    return res;

}

