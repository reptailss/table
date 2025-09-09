import {TipTapParagraphNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/paragraph";
import {TemplateFieldDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";
import {TipTapHeadingNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/heading";


export interface TipTapTableNodeDocTemplateGenerator {
	type: 'table'
	content: TipTapTableRowNodeDocTemplateGenerator[]
}

export interface TipTapTableRowNodeDocTemplateGenerator {
	type: 'tableRow'
	content: Array<
		TipTapTableCellNodeDocTemplateGenerator |
		TipTapTableHeaderNodeDocTemplateGenerator
	>
	attrs: {
		isGroupTemplateHead:boolean
		isGroupTemplateRow:boolean
		templateContext: string | null
		templateFields: TemplateFieldDocTemplateGenerator[]
	}
}

export interface TipTapTableCellNodeDocTemplateGenerator {
	type: 'tableCell',
	content: Array<TipTapParagraphNodeDocTemplateGenerator | TipTapHeadingNodeDocTemplateGenerator>
	attrs: {
		colspan?: number
		rowspan?: number
		colwidth?: number[] | null
	}
}


export interface TipTapTableHeaderNodeDocTemplateGenerator {
	type: 'tableHeader',
	content: Array<TipTapParagraphNodeDocTemplateGenerator | TipTapHeadingNodeDocTemplateGenerator>
	attrs: {
		colspan?: number
		rowspan?: number
		colwidth?: number[] | null
	}
}
