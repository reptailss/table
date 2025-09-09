import {ParagraphNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/paragraphNode";
import {HeadingNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/headingNode";


export interface TableNodeDocTemplateGenerator {
    type: 'table'
    content: TableRowNodeDocTemplateGenerator[]
    columnWidths?: number[]
}

export interface TableRowNodeDocTemplateGenerator {
    type: 'tableRow'
    content: Array<
        TableCellNodeDocTemplateGenerator |
        TableHeaderNodeDocTemplateGenerator
    >
    attrs: {
        templateContext: string | null
        isGroupTemplateHead:boolean
        isGroupTemplateRow:boolean
    }
}

export interface TableCellNodeDocTemplateGenerator {
    type: 'tableCell',
    content: Array<ParagraphNodeDocTemplateGenerator | HeadingNodeDocTemplateGenerator>
    attrs: {
        colspan?: number
        rowspan?: number
        colwidth?: number[] | null
    }
}


export interface TableHeaderNodeDocTemplateGenerator {
    type: 'tableHeader',
    content: Array<ParagraphNodeDocTemplateGenerator | HeadingNodeDocTemplateGenerator>
    attrs: {
        colspan?: number
        rowspan?: number
        colwidth?: number[] | null
    }
}