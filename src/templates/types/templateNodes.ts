import {ITemplateField} from "@templates/interfaces/templateField";


export type ParagraphTemplateNode = {
	type: 'paragraph'
	attrs: {
		textAlign?: AlignmentTemplateNode | null
	}
	content: Array<
		TextTemplateNode |
		TemplateTextTemplateNode
	>
}

export type HeadingTemplateNode = {
	type: 'heading',
	attrs: {
		textAlign?: AlignmentTemplateNode | null
		level?: 1 | 2 | 3 | 4 | 5 | 6
	}
	content: Array<TextTemplateNode | TemplateTextTemplateNode>
}


export interface TableTemplateNode {
	type: 'table'
	content: TableRowTemplateNode[]
	columnWidths?: number[]
}

export interface TableRowTemplateNode {
	type: 'tableRow'
	content: Array<
		TableCellTemplateNode |
		TableHeaderTemplateNode
	>
	attrs: {
		templateContext: string | null
		isGroupTemplateHead:boolean
		isGroupTemplateRow:boolean
	}
}

export interface TableCellTemplateNode {
	type: 'tableCell',
	content: Array<ParagraphTemplateNode | HeadingTemplateNode>
	attrs: {
		colspan?: number
		rowspan?: number
		colwidth?: number[] | null
	}
}


export interface TableHeaderTemplateNode {
	type: 'tableHeader',
	content: Array<ParagraphTemplateNode | HeadingTemplateNode>
	attrs: {
		colspan?: number
		rowspan?: number
		colwidth?: number[] | null
	}
}


export type ImageTemplateNode = {
	type: 'image'
	attrs: {
		align?: 'left' | 'right' | 'center' | null
		url: string
	}
}

export type ColumnsTemplateNode = {
	type: 'columns'
	attrs: {}
	content: ColumnTemplateNode[]
}


export type ColumnTemplateNode = {
	type: 'column'
	content: Array<
		ParagraphTemplateNode |
		HeadingTemplateNode |
		ImageTemplateNode
	>
}

export type AlignmentTemplateNode = 'left' | 'right' | 'center' | 'justify'

export type TextTemplateNode = {
	text: string
	type: 'text'
	attrs: TextNodeAttrsDocTemplateGenerator
}

export type TextNodeAttrsDocTemplateGenerator = {
	bold?: boolean;
	italic?: boolean;
	underline?: boolean;
	strikethrough?: boolean;
	color?: string;
	backgroundColor?: string;
}

export type TemplateTextTemplateNode = {
	type: 'templateText'
	field: ITemplateField
	attrs: TemplateNodeTextAttrs
}


export type TemplateNodeTextAttrs = {
	bold?: boolean;
	italic?: boolean;
	underline?: boolean;
	strikethrough?: boolean;
	color?: string;
	backgroundColor?: string;
}


