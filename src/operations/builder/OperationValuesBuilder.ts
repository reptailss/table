import {FieldsMatcher} from "@fields/helper/FieldsMatcher";
import {INumberField} from "@fields/interfaces/number";
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {OperationValues} from "@operations/types/operationValues";

export class OperationValuesBuilder {
	static buildOperationValues<Row>({rows, rowsColumns}: {
		rows: Row[]
		rowsColumns: IRowColumn<Row,unknown>[]
	}): OperationValues {
		const sum: Record<string, number> = {}
		const max: Record<string, number> = {}
		const min: Record<string, number> = {}
		const average: Record<string, number> = {}
		const numberRowColumns = rowsColumns.filter((rowColumn) => {
			return FieldsMatcher.isNumber(rowColumn.rowCellField) &&
				(
					rowColumn.rowCellField.operations.sumOperation.enabled ||
					rowColumn.rowCellField.operations.minOperation.enabled ||
					rowColumn.rowCellField.operations.maxOperation.enabled
				)
		})
		if (!numberRowColumns) {
			return {
				max,
				min,
				average,
				sum
			}
		}
		
		numberRowColumns.forEach((rowColumn) => {
			const rowCellField = rowColumn.rowCellField as INumberField
			if (rowCellField.operations.sumOperation.enabled) {
				let acc = rowCellField.operations.sumOperation.initialValue
				rows.forEach((row) => {
					const newValue = rowColumn.getRowCellValue(row)
					acc = rowCellField.operations.sumOperation.operationCb(newValue as number, acc)
				})
				sum[rowColumn.key] = rowCellField.operations.sumOperation.finallyCb(acc,rows.length)
			}
			if (rowCellField.operations.minOperation.enabled) {
				let acc = rowCellField.operations.minOperation.initialValue
				rows.forEach((row) => {
					const newValue = rowColumn.getRowCellValue(row)
					acc = rowCellField.operations.minOperation.operationCb(newValue as number, acc)
				})
				min[rowColumn.key] = rowCellField.operations.minOperation.finallyCb(acc,rows.length)
			}
			if (rowCellField.operations.maxOperation.enabled) {
				let acc = rowCellField.operations.maxOperation.initialValue
				rows.forEach((row) => {
					const newValue = rowColumn.getRowCellValue(row)
					acc = rowCellField.operations.maxOperation.operationCb(newValue as number, acc)
				})
				max[rowColumn.key] = rowCellField.operations.maxOperation.finallyCb(acc,rows.length)
			}
			if (rowCellField.operations.averageOperation.enabled) {
				let acc = rowCellField.operations.averageOperation.initialValue
				rows.forEach((row) => {
					const newValue = rowColumn.getRowCellValue(row)
					acc = rowCellField.operations.averageOperation.operationCb(newValue as number, acc)
				})
				average[rowColumn.key] = rowCellField.operations.averageOperation.finallyCb(acc,rows.length)
			}
			
		})
		
		return {
			sum,
			max,
			min,
			average,
		}
	}
	
	
}