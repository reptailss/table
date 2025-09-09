import {ContextGroupMapperData, ContextMapperData, ContextRootData} from "@contextData/types";
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {IRowsTemplatesManager, IRowTemplatesManager} from "@templates/interfaces/templatesManager";
import {OperationValues} from "@operations/types/operationValues";
import {FieldsMatcher} from "@fields/helper/FieldsMatcher";
import {NumberOperationsKeyBuilder} from "@fields/operations/utils/NumberOperationsKeyBuilder";
import {IGroupRow} from "@groupsManager/interfaces/groupRow";
import {OperationValuesBuilder} from "@operations/builder/OperationValuesBuilder";

const getRowValue = ({
						 row,
						 rowColumn,
						 translate
					 }: {
	rowColumn: IRowColumn<any, any>
	row: any
	translate: (key: string) => string
}) => {
	const value = rowColumn.getRowCellValue(row)
	return rowColumn.rowCellField.render.getStringValue(value, translate)
}

export class ContextDataBuilder {
	static async buildRowContextData<Row>({
											  row,
											  rowManager,
											  rowsColumns,
											  appContext,
											  tableContext,
											  translate,
										  }: {
		row: Row
		rowManager: IRowTemplatesManager<any, any, any>,
		rowsColumns: IRowColumn<any, any>[],
		appContext: any
		tableContext: any
		translate: (key: string) => string
	}): Promise<{
		rootContextData: ContextRootData
		mapperContextData: ContextMapperData
		groupContextMapperData: ContextGroupMapperData
		
	}> {
		const rootContextData: ContextRootData = {}
		const mapperContextData: ContextMapperData = {}
		const groupContextMapperData: ContextGroupMapperData = {}
		rowsColumns.forEach((rowColumn) => {
			if (!rowColumn.showInTemplates) {
				return
			}
			
			rootContextData[rowColumn.key] = getRowValue({
				row,
				translate,
				rowColumn,
			})
		})
		
		if (rowManager) {
			if (rowManager.templateFieldsByCb.length >= 1) {
				for (const template of rowManager.templateFieldsByCb) {
					rootContextData[template.key] = await template.getValueCb({
						row,
						appContext,
						tableContext,
						translate,
					})
				}
			}
			if (rowManager.templateFieldsByValue.length >= 1) {
				rowManager.templateFieldsByValue.forEach(template => {
					rootContextData[template.key] = template.value
				})
			}
			
			if (rowManager.mapperTemplateFieldsByCb.length >= 1) {
				for (const template of rowManager.mapperTemplateFieldsByCb) {
					const res = await template.getValueCb({
						row,
						appContext,
						tableContext,
						translate,
					})
					mapperContextData[template.context] = res.map((item) => {
						const res = {}
						template.fields.forEach(field => {
							res[field.key] = field.getValueCb({
								row,
								appContext,
								tableContext,
								mapperRow: item,
								translate,
							})
						})
						
						return res;
					})
				}
			}
			
			if (rowManager.mapperTemplateFieldsByValue.length >= 1) {
				for (const template of rowManager.mapperTemplateFieldsByValue) {
					mapperContextData[template.context] = template.value.map((item) => {
						const res = {}
						template.fields.forEach(field => {
							res[field.key] = field.getValueCb({
								row,
								appContext,
								tableContext,
								mapperRow: item,
								translate,
							})
						})
						return res;
					})
				}
			}
		}
		
		return {
			rootContextData,
			mapperContextData,
			groupContextMapperData,
		}
	}
	
	static async buildRowsContextData<Row>({
											   rows,
											   rowsManager,
											   rowsColumns,
											   appContext,
											   tableContext,
											   rowsOperationValues,
											   groupRows,
											   buildType,
											   translate,
										   }: {
		rows: Row[]
		groupRows: IGroupRow<Row>[]
		rowsManager: IRowsTemplatesManager<any, any, any>,
		rowsColumns: IRowColumn<any, any>[],
		appContext: any
		tableContext: any
		rowsOperationValues: OperationValues
		buildType: 'rows' | 'group'
		translate: (key: string) => string
	}): Promise<{
		rootContextData: ContextRootData
		mapperContextData: ContextMapperData
		groupContextMapperData: ContextGroupMapperData
	}> {
		const rootContextData: ContextRootData = {}
		const mapperContextData: ContextMapperData = {}
		const groupContextMapperData: ContextGroupMapperData = {}
		rowsColumns.forEach((rowColumn) => {
			if (!rowColumn.showInTemplates) {
				return
			}
			if (FieldsMatcher.isNumber(rowColumn.rowCellField)) {
				
				if (
					rowColumn.rowCellField.operations.sumOperation.enabled
				) {
					const key = NumberOperationsKeyBuilder.sum(rowColumn.key)
					if (rowColumn.key in rowsOperationValues.sum) {
						rootContextData[key] = String(rowsOperationValues.sum[rowColumn.key])
					}
					
				}
				if (rowColumn.rowCellField.operations.minOperation.enabled) {
					const key = NumberOperationsKeyBuilder.min(rowColumn.key)
					if (rowColumn.key in rowsOperationValues.min) {
						rootContextData[key] = String(rowsOperationValues.min[rowColumn.key])
					}
				}
				if (rowColumn.rowCellField.operations.maxOperation.enabled) {
					const key = NumberOperationsKeyBuilder.max(rowColumn.key)
					if (rowColumn.key in rowsOperationValues.max) {
						rootContextData[key] = String(rowsOperationValues.max[rowColumn.key])
					}
				}
				if (rowColumn.rowCellField.operations.averageOperation.enabled) {
					const key = NumberOperationsKeyBuilder.average(rowColumn.key)
					if (rowColumn.key in rowsOperationValues.average) {
						rootContextData[key] = String(rowsOperationValues.average[rowColumn.key])
					}
				}
			}
		})
		if (buildType === 'group' && groupRows.length) {
			const res: {
				group: Record<string, string>,
				values: Record<string, string>[]
			}[] = []
			groupRows.forEach((groupRow) => {
				const values: Record<string, string>[] = []
				const group: Record<string, string> = {}
				if (groupRow.groupValues.length) {
					groupRow.groupValues.forEach(groupValue => {
						group[groupValue.groupColumn.key] = groupValue.value
					})
				}
				if (groupRow.rows.length) {
					groupRow.rows.forEach((row) => {
						const res: Record<string, string> = {}
						rowsColumns.forEach((rowColumn) => {
							if (!rowColumn.showInTemplates) {
								return
							}
							res[rowColumn.key] = getRowValue({
								row,
								translate,
								rowColumn,
							})
						})
						values.push(res)
					})
				}
				
				const groupOperationValues = OperationValuesBuilder.buildOperationValues({
					rows: groupRow.rows,
					rowsColumns,
				})
				rowsColumns.forEach((rowColumn) => {
					if (!rowColumn.showInTemplates) {
						return
					}
					if (FieldsMatcher.isNumber(rowColumn.rowCellField)) {
						if (rowColumn.rowCellField.operations.sumOperation.enabled && rowColumn.key in groupOperationValues.sum) {
							group[NumberOperationsKeyBuilder.sum(rowColumn.key)] = String(groupOperationValues.sum[rowColumn.key])
						}
					}
					if (FieldsMatcher.isNumber(rowColumn.rowCellField)) {
						if (rowColumn.rowCellField.operations.minOperation.enabled && rowColumn.key in groupOperationValues.min) {
							group[NumberOperationsKeyBuilder.min(rowColumn.key)] = String(groupOperationValues.min[rowColumn.key])
						}
					}
					if (FieldsMatcher.isNumber(rowColumn.rowCellField)) {
						if (rowColumn.rowCellField.operations.maxOperation.enabled && rowColumn.key in groupOperationValues.max) {
							group[NumberOperationsKeyBuilder.max(rowColumn.key)] = String(groupOperationValues.max[rowColumn.key])
						}
					}
					if (FieldsMatcher.isNumber(rowColumn.rowCellField)) {
						if (rowColumn.rowCellField.operations.averageOperation.enabled && rowColumn.key in groupOperationValues.average) {
							group[NumberOperationsKeyBuilder.average(rowColumn.key)] = String(groupOperationValues.average[rowColumn.key])
						}
					}
				})
				res.push({
					values,
					group
				})
			})
			groupContextMapperData['groupRows'] = res
		}
		
		if (buildType === 'rows' && rows.length) {
			const values: Record<string, string>[] = []
			rows.forEach(row => {
				const res: Record<string, string> = {}
				rowsColumns.forEach((rowColumn) => {
					if (!rowColumn.key) {
						return
					}
					res[rowColumn.key] = getRowValue({
						row,
						translate,
						rowColumn,
					})
				})
				values.push(res)
				
			})
			mapperContextData['rows'] = values
		}
		
		
		if (rowsManager) {
			if (rowsManager.templateFieldsByCb.length >= 1) {
				for (const template of rowsManager.templateFieldsByCb) {
					rootContextData[template.key] = await template.getValueCb({
						rows,
						appContext,
						tableContext,
						translate,
					})
				}
			}
			if (rowsManager.templateFieldsByValue.length >= 1) {
				rowsManager.templateFieldsByValue.forEach(template => {
					rootContextData[template.key] = template.value
				})
			}
			
			if (rowsManager.mapperTemplateFieldsByCb.length >= 1) {
				for (const template of rowsManager.mapperTemplateFieldsByCb) {
					const res = await template.getValueCb({
						rows,
						appContext,
						tableContext,
						translate,
					})
					mapperContextData[template.context] = res.map((item) => {
						const res = {}
						template.fields.forEach(field => {
							res[field.key] = field.getValueCb({
								rows,
								appContext,
								tableContext,
								mapperRow: item,
								translate
							})
						})
						
						return res;
					})
				}
			}
			
			if (rowsManager.mapperTemplateFieldsByValue.length >= 1) {
				for (const template of rowsManager.mapperTemplateFieldsByValue) {
					mapperContextData[template.context] = template.value.map((item) => {
						const res = {}
						template.fields.forEach(field => {
							res[field.key] = field.getValueCb({
								rows,
								appContext,
								tableContext,
								mapperRow: item,
								translate,
							})
						})
						return res;
					})
				}
			}
		}
		
		return {
			rootContextData,
			mapperContextData,
			groupContextMapperData,
		}
	}
}