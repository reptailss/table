import {
	ColumnsTemplateNode,
	HeadingTemplateNode,
	ImageTemplateNode,
	ParagraphTemplateNode,
	TableTemplateNode
} from "@templates/types/templateNodes";

export type TemplateContent =
	Array<
		ParagraphTemplateNode |
		HeadingTemplateNode |
		TableTemplateNode |
		ImageTemplateNode |
		ColumnsTemplateNode
	>
