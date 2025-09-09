import {RootNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/rootNode";
import {
	MapperTemplateFieldsDocTemplateGenerator,
	TemplateFieldDocTemplateGenerator
} from "@client/docTemplateGenerator/types/templates";
import {TextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/textNode";
import {TemplateTextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/templateNode";

export const filtersRootNodesDocGeneratorByMapperTemplateFields = ({
																	   rootNodes,
																	   mapMapperTemplateFields,
																	   rootTemplateFields,
																   }: {
	rootNodes: RootNodeDocTemplateGenerator[],
	mapMapperTemplateFields: Record<string, MapperTemplateFieldsDocTemplateGenerator>
	rootTemplateFields: TemplateFieldDocTemplateGenerator[]
}): RootNodeDocTemplateGenerator[] => {
	
	return rootNodes.map((rootNode) => {
		
		switch (rootNode?.type) {
			case "paragraph": {
				return {
					...rootNode,
					content: filtersSimpleNodesDocGeneratorByMapperTemplateFields({
						nodes: rootNode?.content,
						mapMapperTemplateFields,
						rootTemplateFields,
					})
				}
			}
			case "heading": {
				return {
					...rootNode,
					content: filtersSimpleNodesDocGeneratorByMapperTemplateFields({
						nodes: rootNode?.content,
						mapMapperTemplateFields,
						rootTemplateFields,
					})
				}
			}
			
			case "columns": {
				return {
					...rootNode,
					content: rootNode.content.map((column) => {
						return {
							...column,
							content: column.content.map((row) => {
								switch (row.type) {
									case "paragraph": {
										return {
											...row,
											content: filtersSimpleNodesDocGeneratorByMapperTemplateFields({
												nodes: row?.content,
												mapMapperTemplateFields,
												rootTemplateFields,
											})
										}
									}
									case "heading": {
										return {
											...row,
											content: filtersSimpleNodesDocGeneratorByMapperTemplateFields({
												nodes: row?.content,
												mapMapperTemplateFields,
												rootTemplateFields,
											})
										}
									}
									default:
										return row
								}
							})
						}
					})
				}
			}
			case "table": {
				return {
					...rootNode,
					content: rootNode?.content?.map((row) => {
						return {
							...row,
							content: row?.content?.map((cell) => {
								return {
									...cell,
									content: cell?.content.map((paragraph) => {
										return {
											...paragraph,
											content: filtersSimpleNodesDocGeneratorByMapperTemplateFieldsAngGroup({
												nodes: paragraph?.content,
												mapMapperTemplateFields,
												rootTemplateFields,
												isGroupTemplateHead: row.attrs.isGroupTemplateHead,
												isGroupTemplateRow: row.attrs.isGroupTemplateRow,
											})
										}
									})
								}
							})
						}
					})
				}
			}
		}
		
		return rootNode
	})
	
}

export const filtersSimpleNodesDocGeneratorByMapperTemplateFields = ({
																		 nodes,
																		 mapMapperTemplateFields,
																		 rootTemplateFields,
																	 }: {
	nodes: Array<TextNodeDocTemplateGenerator | TemplateTextNodeDocTemplateGenerator>,
	mapMapperTemplateFields: Record<string, MapperTemplateFieldsDocTemplateGenerator>
	rootTemplateFields: TemplateFieldDocTemplateGenerator[]
}): Array<TextNodeDocTemplateGenerator | TemplateTextNodeDocTemplateGenerator> => {
	return nodes?.filter((item) => {
		if (item?.type !== 'templateText') {
			return true
		}
		if (item?.field?.context === 'root') {
			return rootTemplateFields?.some((field) => field.key === item.field.key)
		}
		return item?.field?.context in mapMapperTemplateFields &&
			mapMapperTemplateFields[item?.field?.context]?.fields?.some((field) => {
				return field?.key === item?.field?.key
			})
	})
	
}

export const filtersSimpleNodesDocGeneratorByMapperTemplateFieldsAngGroup = ({
																				 nodes,
																				 mapMapperTemplateFields,
																				 rootTemplateFields,
																				 isGroupTemplateHead,
																				 isGroupTemplateRow,
																			 }: {
	nodes: Array<TextNodeDocTemplateGenerator | TemplateTextNodeDocTemplateGenerator>,
	mapMapperTemplateFields: Record<string, MapperTemplateFieldsDocTemplateGenerator>
	rootTemplateFields: TemplateFieldDocTemplateGenerator[]
	isGroupTemplateHead: boolean
	isGroupTemplateRow: boolean
}): Array<TextNodeDocTemplateGenerator | TemplateTextNodeDocTemplateGenerator> => {
	
	return nodes?.filter((item) => {
		if (item?.type !== 'templateText') {
			return true
		}
		if (item?.field?.context === 'root') {
			return rootTemplateFields?.some((field) => field.key === item.field.key)
		}
		
		if (isGroupTemplateHead) {
			return item?.field?.context in mapMapperTemplateFields &&
				mapMapperTemplateFields[item?.field?.context]?.groupFields?.some((field) => {
					return field?.key === item?.field?.key
				})
		}
		if(isGroupTemplateRow){
		
		}
		
		return item?.field?.context in mapMapperTemplateFields &&
			mapMapperTemplateFields[item?.field?.context]?.fields?.some((field) => {
				return field?.key === item?.field?.key
			})
	})
	
}