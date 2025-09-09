import {
    TipTapTableNodeDocTemplateGenerator,
    TipTapTableRowNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/types/tipTap/table";

export const createTipTapDefaultTableDocTemplateGenerator = ({
                                                                 rows,
                                                                 cols,
                                                             }: {
    rows: number
    cols: number
}): TipTapTableNodeDocTemplateGenerator => {

    const colsArray = Array.from({length: cols}).fill(0)
    const rowsArray = Array.from({length: rows}).fill(0)

    const rowsNodes: TipTapTableRowNodeDocTemplateGenerator[] = rowsArray.map((row) => {
        return {
            type: 'tableRow',
            attrs: {
                templateFields: [],
                templateContext: null,
                isGroupTemplateHead: false,
                isGroupTemplateRow:false,
            },
            content: colsArray.map((col) => {
                return {
                    attrs: {},
                    type: 'tableCell',
                    content: [
                        {
                            type: 'paragraph',
                            attrs: {},
                            content: []
                        }
                    ]
                }
            })
        }
    })
    return {
        type: 'table',
        content: [
            {
                type: 'tableRow',
                attrs: {
                    templateFields: [],
                    templateContext: null,
                    isGroupTemplateHead: false,
                    isGroupTemplateRow:false,
                },
                content: colsArray.map((col) => {
                    return {
                        type: 'tableHeader',
                        attrs: {},
                        content: [
                            {
                                type: 'paragraph',
                                attrs: {},
                                content: []
                            }
                        ]
                    }
                })
            },
            ...rowsNodes,

        ]
    }
}


