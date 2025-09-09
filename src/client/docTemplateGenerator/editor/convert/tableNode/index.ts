import {TipTapTableNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/table";
import {
    convertTableRowNodeToTipTapDocTemplateGenerator,
    convertTipTapToTableRowNodeDocTemplateGenerator
} from "../tableRowNode";
import {TableNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/tableNode";
import {MapperTemplateFieldsDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";
import {
    getColumnWidthsFromTipTapDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/columnWidths/getColumnWidths";

export const convertTipTapToTableNodeDocTemplateGenerator = (
    tipTapTableNodeDocTemplateGenerator: TipTapTableNodeDocTemplateGenerator,
): TableNodeDocTemplateGenerator => {
    return {
        type: 'table',
        content: tipTapTableNodeDocTemplateGenerator?.content.map((row) => {
            return convertTipTapToTableRowNodeDocTemplateGenerator(row)
        })?.filter((item) => !!item) || [],
        columnWidths: getColumnWidthsFromTipTapDocTemplateGenerator(tipTapTableNodeDocTemplateGenerator),
    }
}


export const convertTableNodeToTipTapDocTemplateGenerator = (
    tableNode: TableNodeDocTemplateGenerator,
    mapMapperTemplateFields: Record<string, MapperTemplateFieldsDocTemplateGenerator>
): TipTapTableNodeDocTemplateGenerator => {
    return {
        type: 'table',
        content: tableNode?.content?.map((tableRowNode) => {
            return convertTableRowNodeToTipTapDocTemplateGenerator({
                tableRowNode,
                mapMapperTemplateFields,
            })
        })?.filter((item) => !!item) || [],
    }

}
