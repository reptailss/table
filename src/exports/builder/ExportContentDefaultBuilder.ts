import {TemplateContent} from "@templates/types/templateContent";
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {IGroupColumn} from "@columns/interfaces/groupColumn";



export class ExportContentDefaultBuilder {
	
	
	static build<Row>({
						  rowsColumns,
						  groupColumns,
						  translate,
					  }: {
		rowsColumns: IRowColumn<Row, unknown>[],
		groupColumns: IGroupColumn<Row>[]
		translate: (key: string) => string
	}): TemplateContent {
		const onlyTemplateColumns = rowsColumns.filter((column)=>column.showInTemplates)
		return [
			{
				type: 'table',
				content: [
					{
						attrs: {
							templateContext: null,
							isGroupTemplateHead: false,
							isGroupTemplateRow: false
						},
						type: "tableRow",
						content: onlyTemplateColumns.map((column)=>{
							return {
								type: 'tableHeader',
								content: [
									{
										type: 'paragraph',
										content: [
											{
												type: 'text',
												attrs: {},
												text: translate(column.name)
											}
										],
										attrs: {
											'textAlign': null
										}
									}
								],
								attrs: {
									colspan: 1,
									rowspan: 1,
									colwidth: null
								}
							}
						})
					},
					{
						attrs: {
							templateContext: 'rows',
							isGroupTemplateHead: false,
							isGroupTemplateRow: false
						},
						type: 'tableRow',
						content: onlyTemplateColumns.map((column)=>{
							return {
								type: 'tableCell',
								content: [
									{
										type: 'paragraph',
										content: [
											{
												type: 'templateText',
												attrs: {},
												field: {
													label: column.name,
													context: 'rows',
													key: column.key
												}
											}
										],
										attrs: {
											textAlign: null
										}
									}
								],
								attrs: {
									colspan: 1,
									rowspan: 1,
									colwidth: null
								}
							}
						})
					}
				],
				columnWidths: []
			}
		]
	}
}