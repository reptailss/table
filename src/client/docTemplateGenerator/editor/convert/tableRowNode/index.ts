import {TipTapTableRowNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/table";
import {TableRowNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/tableNode";
import {
	convertParagraphNodeToTipTapDocTemplateGenerator,
	convertTipTapToParagraphNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/paragraphNode";
import {MapperTemplateFieldsDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";
import {
	convertHeadingNodeToTipTapDocTemplateGenerator,
	convertTipTapToHeadingNodeDocTemplateGenerator
} from "@client/docTemplateGenerator/editor/convert/headingNode";

export const convertTipTapToTableRowNodeDocTemplateGenerator = (
	tipTapTableRowNode: TipTapTableRowNodeDocTemplateGenerator
): TableRowNodeDocTemplateGenerator => {
	return {
		attrs: {
			templateContext: tipTapTableRowNode.attrs.templateContext || null,
			isGroupTemplateHead: tipTapTableRowNode.attrs.isGroupTemplateHead,
			isGroupTemplateRow: tipTapTableRowNode.attrs.isGroupTemplateRow,
		},
		
		type: 'tableRow',
		content: tipTapTableRowNode?.content?.map((col) => {
			switch (col.type) {
				case "tableCell": {
					return {
						type: 'tableCell' as const,
						content: col?.content?.map((content) => {
							switch (content.type) {
								case "paragraph": {
									return convertTipTapToParagraphNodeDocTemplateGenerator(content)
								}
								case "heading": {
									return convertTipTapToHeadingNodeDocTemplateGenerator(content)
								}
							}
						}).filter((content) => !!content),
						attrs: {
							colspan: col.attrs?.colspan,
							rowspan: col.attrs?.rowspan,
							colwidth: col.attrs?.colwidth,
						}
					}
				}
				case "tableHeader": {
					return {
						type: 'tableHeader' as const,
						content: col?.content?.map((content) => {
							switch (content.type) {
								case "paragraph": {
									return convertTipTapToParagraphNodeDocTemplateGenerator(content)
								}
								case "heading": {
									return convertTipTapToHeadingNodeDocTemplateGenerator(content)
								}
							}
						}).filter((content) => !!content),
						attrs: {
							colspan: col.attrs?.colspan,
							rowspan: col.attrs?.rowspan,
							colwidth: col.attrs?.colwidth,
							
						}
					}
				}
			}
		})?.filter((item) => !!item) || []
	}
}


export const convertTableRowNodeToTipTapDocTemplateGenerator = ({
																	tableRowNode,
																	mapMapperTemplateFields,
																}: {
	tableRowNode: TableRowNodeDocTemplateGenerator,
	mapMapperTemplateFields: Record<string, MapperTemplateFieldsDocTemplateGenerator>,
}): TipTapTableRowNodeDocTemplateGenerator => {
	const mapperTemplateFields = tableRowNode.attrs.templateContext ? tableRowNode.attrs.templateContext in mapMapperTemplateFields ? mapMapperTemplateFields[tableRowNode.attrs.templateContext] : null : null
	const templateFields = mapperTemplateFields ? tableRowNode.attrs.isGroupTemplateHead ? mapperTemplateFields.groupFields : mapperTemplateFields.fields : []
	return {
		attrs: {
			templateFields,
			templateContext: tableRowNode.attrs.templateContext || null,
			isGroupTemplateHead: tableRowNode.attrs.isGroupTemplateHead || false,
			isGroupTemplateRow: tableRowNode.attrs.isGroupTemplateRow || false,
		},
		type: 'tableRow',
		content: tableRowNode?.content?.map((col, index) => {
			switch (col.type) {
				case "tableCell": {
					return {
						type: 'tableCell' as const,
						content: col?.content?.map((content,) => {
							switch (content.type) {
								case "paragraph": {
									return convertParagraphNodeToTipTapDocTemplateGenerator(content)
								}
								case "heading": {
									return convertHeadingNodeToTipTapDocTemplateGenerator(content)
								}
							}
						}).filter((item) => !!item),
						attrs: {
							colspan: col.attrs?.colspan,
							rowspan: col.attrs?.rowspan,
							colwidth: col.attrs?.colwidth,
						},
					}
				}
				case "tableHeader": {
					return {
						type: 'tableHeader' as const,
						content: col?.content?.map((content) => {
							switch (content.type) {
								case "paragraph": {
									return convertParagraphNodeToTipTapDocTemplateGenerator(content)
								}
								case "heading": {
									return convertHeadingNodeToTipTapDocTemplateGenerator(content)
								}
							}
							
						}).filter((item) => !!item),
						attrs: {
							colspan: col.attrs?.colspan,
							rowspan: col.attrs?.rowspan,
							colwidth: col.attrs?.colwidth,
						}
					}
				}
			}
		})?.filter((item) => !!item) || []
	}
}