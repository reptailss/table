import {IMapperTemplateField, ITemplateField} from "@templates/interfaces/templateField";
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {FieldsMatcher} from "@fields/helper/FieldsMatcher";
import {NumberOperationsKeyBuilder} from "@fields/operations/utils/NumberOperationsKeyBuilder";
import {IRowsTemplatesManager, IRowTemplatesManager} from "@templates/interfaces/templatesManager";
import {IGroupColumn} from "@columns/interfaces/groupColumn";

export class TemplateRowsBuilder {
	
	
	static buildRowFields(
		rowManager: IRowTemplatesManager<any, any, any>,
		translate: (key: string) => string,
		rowsColumns: IRowColumn<any, any>[],
	): ITemplateField[] {
		
		const res: ITemplateField[] = []
		
		if (rowsColumns.length > 0) {
			rowsColumns.forEach((rowColumn) => {
				if (!rowColumn.showInTemplates) {
					return
				}
				res.push({
					key: rowColumn.key,
					label: translate(rowColumn.name),
					context: 'root'
				})
				
			})
		}
		
		if (rowManager) {
			if (rowManager.templateFieldsByCb.length >= 1) {
				rowManager.templateFieldsByCb.forEach(template => {
					res.push({
						key: template.key,
						context: 'root',
						label: translate(template.label),
					})
				})
			}
			if (rowManager.templateFieldsByValue.length >= 1) {
				rowManager.templateFieldsByValue.forEach(template => {
					res.push({
						key: template.key,
						context: 'root',
						label: translate(template.label),
					})
				})
			}
			
		}
		return res;
	}
	
	static buildRowsFields(
		rowsManager: IRowsTemplatesManager<any, any, any>,
		translate: (key: string) => string,
		rowsColumns: IRowColumn<any, any>[],
	) {
		if (!rowsColumns.length) {
			return []
		}
		const res: ITemplateField[] = []
		rowsColumns.forEach((rowColumn) => {
			if (!rowColumn.showInTemplates) {
				return
			}
			if (FieldsMatcher.isNumber(rowColumn.rowCellField)) {
				if (rowColumn.rowCellField.operations.sumOperation.enabled) {
					res.push({
						key: NumberOperationsKeyBuilder.sum(rowColumn.key),
						label: `${translate(rowColumn.name)}(${translate('sum')})`,
						context: 'root'
					})
				}
				if (rowColumn.rowCellField.operations.minOperation.enabled) {
					res.push({
						key: NumberOperationsKeyBuilder.min(rowColumn.key),
						label: `${translate(rowColumn.name)}(${translate('min')})`,
						context: 'root'
					})
				}
				if (rowColumn.rowCellField.operations.maxOperation.enabled) {
					res.push({
						key: NumberOperationsKeyBuilder.max(rowColumn.key),
						label: `${translate(rowColumn.name)}(${translate('max')})`,
						context: 'root'
					})
				}
				if (rowColumn.rowCellField.operations.averageOperation.enabled) {
					res.push({
						key: NumberOperationsKeyBuilder.average(rowColumn.key),
						label: `${translate(rowColumn.name)}(${translate('average')})`,
						context: 'root'
					})
				}
			}
		})
		
		if (rowsManager) {
			if (rowsManager.templateFieldsByCb.length >= 1) {
				rowsManager.templateFieldsByCb.forEach(template => {
					res.push({
						key: template.key,
						context: 'root',
						label: translate(template.label),
					})
				})
			}
			if (rowsManager.templateFieldsByValue.length >= 1) {
				rowsManager.templateFieldsByValue.forEach(template => {
					res.push({
						key: template.key,
						context: 'root',
						label: translate(template.label),
					})
				})
			}
			
		}
		return res;
	}
	
	static buildRowMapperFields(
		rowManager: IRowTemplatesManager<any, any, any>,
		translate: (key: string) => string
	): IMapperTemplateField[] {
		const res: IMapperTemplateField[] = []
		if (rowManager.mapperTemplateFieldsByCb.length >= 1) {
			rowManager.mapperTemplateFieldsByCb.forEach(template => {
				res.push({
					fields: template.fields.map((field) => {
						return {
							context: template.context,
							label: translate(field.label),
							key: field.key
						}
					}),
					label: translate(template.label),
					context: template.context,
					groupFields: []
				})
			})
		}
		
		if (rowManager.mapperTemplateFieldsByValue.length >= 1) {
			rowManager.mapperTemplateFieldsByValue.forEach(template => {
				res.push({
					fields: template.fields.map((field) => {
						return {
							context: template.context,
							label: translate(field.label),
							key: field.key
						}
					}),
					label: translate(template.label),
					context: template.context,
					groupFields: []
				})
			})
		}
		return res
	}
	
	static buildRowsMapperFields(
		rowsManager: IRowsTemplatesManager<any, any, any>,
		translate: (key: string) => string,
		rowsColumns: IRowColumn<any, any>[],
		targetGroupColumns: IGroupColumn<any>[]
	): IMapperTemplateField[] {
		const res: IMapperTemplateField[] = []
		
		if (targetGroupColumns.length) {
			const groupFields: ITemplateField[] = []
			targetGroupColumns.forEach((groupColumn) => {
				groupFields.push({
					key: groupColumn.key,
					label: `${translate(groupColumn.name)}(${translate('group')})`,
					context: 'groupRows'
				})
			})
			
			const fields: ITemplateField[] = []
			if (rowsColumns.length) {
				rowsColumns.forEach((rowColumn) => {
					if(!rowColumn.showInTemplates){
						return
					}
					fields.push({
						key: rowColumn.key,
						label: translate(rowColumn.name),
						context: 'groupRows'
					})
					if (FieldsMatcher.isNumber(rowColumn.rowCellField)) {
						if (rowColumn.rowCellField.operations.sumOperation.enabled) {
							groupFields.push({
								key: NumberOperationsKeyBuilder.sum(rowColumn.key),
								label: `${translate(rowColumn.name)}(${translate('group')}:${translate('sum')})`,
								context: 'groupRows'
							})
						}
						if (rowColumn.rowCellField.operations.minOperation.enabled) {
							groupFields.push({
								key: NumberOperationsKeyBuilder.min(rowColumn.key),
								label: `${translate(rowColumn.name)}(${translate('group')}:${translate('min')})`,
								context: 'groupRows'
							})
						}
						if (rowColumn.rowCellField.operations.maxOperation.enabled) {
							groupFields.push({
								key: NumberOperationsKeyBuilder.max(rowColumn.key),
								label: `${translate(rowColumn.name)}(${translate('group')}:${translate('max')})`,
								context: 'groupRows'
							})
						}
						if (rowColumn.rowCellField.operations.averageOperation.enabled) {
							groupFields.push({
								key: NumberOperationsKeyBuilder.average(rowColumn.key),
								label: `${translate(rowColumn.name)}(${translate('group')}:${translate('average')})`,
								context: 'groupRows'
							})
						}
					}
					
					
				})
			}
			res.push({
				context: 'groupRows',
				fields,
				label: translate('groupRows'),
				groupFields
			})
			
		}else{
			const fields: ITemplateField[] = []
			if (rowsColumns.length) {
				rowsColumns.forEach((rowColumn) => {
					if (!rowColumn.showInTemplates) {
						return
					}
					fields.push({
						key: rowColumn.key,
						label: translate(rowColumn.name),
						context: 'rows'
					})
					
				})
				res.push({
					context: 'rows',
					fields,
					label: translate('rows'),
					groupFields:[]
				})
			}
		}
		
		if (rowsManager.mapperTemplateFieldsByCb.length >= 1) {
			rowsManager.mapperTemplateFieldsByCb.forEach(template => {
				res.push({
					fields: template.fields.map((field) => {
						return {
							context: template.context,
							label: translate(field.label),
							key: field.key
						}
					}),
					label: translate(template.label),
					context: template.context,
					groupFields: []
				})
			})
		}
		
		if (rowsManager.mapperTemplateFieldsByValue.length >= 1) {
			rowsManager.mapperTemplateFieldsByValue.forEach(template => {
				res.push({
					fields: template.fields.map((field) => {
						return {
							context: template.context,
							label: translate(field.label),
							key: field.key
						}
					}),
					label: translate(template.label),
					context: template.context,
					groupFields: []
				})
			})
		}
		
		return res
	}
}