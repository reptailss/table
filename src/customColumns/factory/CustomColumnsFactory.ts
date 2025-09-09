import {CustomColumn} from "@customColumns/types/customColumn";
import {RowColumn} from "@columns/RowColumn";
import {StringField} from "@fields/impl/StringField";
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {NumberToWordCustomColumn} from "@customColumns/types/numberToWordColumn";
//@ts-ignore
import n2words from 'n2words'
import {StringJoinCustomColumn} from "@customColumns/types/stringJoinColumn";
import {CalcCustomColumn} from "@customColumns/types/calcColumn";
import {NumberField} from "@fields/impl/NumberField";
import {StaticCustomColumn} from "@customColumns/types/staticColumn";
import {IHeadColumn} from "@columns/interfaces/headColumn";
import {HeadColumn} from "@columns/HeadColumn";
import {SortableValue} from "@sortable/SortableValue";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {GroupColumn} from "@columns/GroupColumn";

const applyOp: Record<string, (a: number, b: number) => number> = {
	plus: (a, b) => a + b,
	minus: (a, b) => a - b,
	multiply: (a, b) => a * b,
	divide: (a, b) => a / b,
}

export class CustomColumnsFactory {
	
	static createCustomColumns<Row>(
		customColumns: {
			name: string
			key: string
			customColumn: CustomColumn
		}[],
		columns: IRowColumn<any, any>[],
		getRowKeyCb: (row: Row) => string | number
	): {
		headColumns: IHeadColumn<Row>[]
		rowColumns: IRowColumn<Row, any>[],
		groupColumns: IGroupColumn<Row>[],
	} {
		const {
			rowColumns,
			columnsMap,
		} = this.createRowCustomColumns(
			customColumns,
			columns,
			getRowKeyCb,
		)
		const headColumns = this.createHeadCustomColumns(
			customColumns,
			getRowKeyCb,
			columnsMap,
		)
		
		
		return {
			rowColumns,
			headColumns,
			groupColumns: this.createGroupCustomColumns(
				customColumns,
				rowColumns,
			)
		}
	}
	
	private static createGroupCustomColumns<Row>(
		customColumns: {
			name: string
			key: string
			customColumn: CustomColumn
		}[],
		rowColumns: IRowColumn<Row, any>[],
	): IGroupColumn<any>[] {
		if (
			!customColumns.length ||
			!rowColumns.length
		) {
			return []
		}
		const res: IGroupColumn<any>[] = []
		customColumns.forEach(column => {
			if (!column.customColumn.settings.show_in_group) {
				return
			}
			const rowColumn = rowColumns.find((col) => col.key === column.key)
			if (!rowColumn) {
				return;
			}
			res.push(
				new GroupColumn(
					column.key,
					(row) => rowColumn.getRowCellValue(row as any)
				).setName(column.name),
			)
		})
		return res
		
	}
	
	private static createHeadCustomColumns<Row>(
		customColumns: {
			name: string
			key: string
			customColumn: CustomColumn
		}[],
		getRowKeyCb: (row: Row) => string | number,
		columnsMap: Record<string, IRowColumn<any, any>>
	): IHeadColumn<Row>[] {
		
		const {
			staticColumns,
			calcColumns,
			n2WordColumns,
			joinColumns,
		} = this.groupedColumns(customColumns)
		
		const res: IHeadColumn<Row>[] = []
		
		for (const column of staticColumns) {
			res.push(
				new HeadColumn<Row>()
					.setName(column.name)
					.setSortableValue(
						new SortableValue(
							column.key,
							(row) => this.getStaticCbValue(
								row,
								getRowKeyCb,
								column.customColumn
							)
						)
					)
			)
		}
		for (const column of calcColumns) {
			res.push(new HeadColumn<Row>()
				.setName(column.name)
				.setSortableValue(
					new SortableValue(
						column.key,
						(row) => {
							return this.getCalcCbValue(
								row,
								column.customColumn,
								columnsMap,
							)
						}
					)
				)
			)
		}
		for (const column of n2WordColumns) {
			res.push(
				new HeadColumn<Row>()
					.setName(column.name)
					.setSortableValue(
						new SortableValue(
							column.key,
							(row) => {
								return this.getNumberToWordCbValue(
									row,
									column.customColumn,
									columnsMap,
								)
							}
						)
					)
			)
			
		}
		for (const column of joinColumns) {
			res.push(
				new HeadColumn<Row>()
					.setName(column.name)
					.setSortableValue(
						new SortableValue(
							column.key,
							(row) => {
								return this.getJoinCbValue(
									row,
									column.customColumn,
									columnsMap,
								)
							}
						)
					)
			)
		}
		return res
	}
	
	private static createRowCustomColumns<Row>(
		customColumns: {
			name: string
			key: string
			customColumn: CustomColumn
		}[],
		columns: IRowColumn<any, any>[],
		getRowKeyCb: (row: Row) => string | number
	): {
		rowColumns: IRowColumn<Row, any>[],
		columnsMap: Record<string, IRowColumn<any, any>>
		
	} {
		
		const res: IRowColumn<any, any>[] = []
		
		const columnsMap: Record<string, IRowColumn<any, any>> = {}
		
		for (const column of columns) {
			if (column.showInCustomColumns) {
				columnsMap[column.key] = column
			}
		}
		
		
		const {
			staticColumns,
			calcColumns,
			n2WordColumns,
			joinColumns,
		} = this.groupedColumns(customColumns)
		for (const column of staticColumns) {
			const col = this.createStatic(
				column.customColumn,
				column.key,
				column.name,
				getRowKeyCb
			)
			columnsMap[column.key] = col
			res.push(col)
		}
		for (const column of calcColumns) {
			const col = this.createCalc(
				column.customColumn,
				column.key,
				column.name,
				columnsMap
			)
			columnsMap[column.key] = col
			res.push(col)
		}
		for (const column of n2WordColumns) {
			const col = this.createNumberToWord(
				column.customColumn,
				column.key,
				column.name,
				columnsMap
			)
			columnsMap[column.key] = col
			res.push(col)
			
		}
		for (const column of joinColumns) {
			res.push(
				this.createStringJoin(
					column.customColumn,
					column.key,
					column.name,
					columnsMap
				)
			)
		}
		return {
			rowColumns: res,
			columnsMap
		}
	}
	
	private static groupedColumns(customColumns: {
		customColumn: CustomColumn
		key: string
		name: string
	}[]): {
		staticColumns: {
			name: string
			key: string
			customColumn: StaticCustomColumn
		}[]
		calcColumns: {
			name: string
			key: string
			customColumn: CalcCustomColumn
		}[]
		n2WordColumns: {
			name: string
			key: string
			customColumn: NumberToWordCustomColumn
		}[]
		joinColumns: {
			name: string
			key: string
			customColumn: StringJoinCustomColumn
		}[]
	} {
		
		const staticColumns: {
			name: string
			key: string
			customColumn: StaticCustomColumn
		}[] = []
		const calcColumns: {
			name: string
			key: string
			customColumn: CalcCustomColumn
		}[] = []
		const n2WordColumns: {
			name: string
			key: string
			customColumn: NumberToWordCustomColumn
		}[] = []
		const joinColumns: {
			name: string
			key: string
			customColumn: StringJoinCustomColumn
		}[] = []
		
		for (const column of customColumns) {
			switch (column.customColumn.type) {
				case "static": {
					staticColumns.push(column as {
						name: string
						key: string
						customColumn: StaticCustomColumn
					})
					break
				}
				case "calc": {
					calcColumns.push(column as {
						name: string
						key: string
						customColumn: CalcCustomColumn
					})
					break
				}
				case "number-to-word": {
					n2WordColumns.push(column as {
						name: string
						key: string
						customColumn: NumberToWordCustomColumn
					})
					break
				}
				case "string-join": {
					joinColumns.push(column as {
						name: string
						key: string
						customColumn: StringJoinCustomColumn
					})
					break
				}
			}
		}
		return {
			staticColumns,
			calcColumns,
			n2WordColumns,
			joinColumns,
		}
	}
	
	
	private static createNumberToWord<Row>(
		customColumn: NumberToWordCustomColumn,
		key: string,
		name: string,
		columns: Record<string, IRowColumn<any, any>>
	) {
		
		const column = new RowColumn<Row, string>(
			key,
			new StringField(),
			(row: Row) => {
				return this.getNumberToWordCbValue(
					row,
					customColumn,
					columns
				)
			}
		).setName(name)
		
		if (customColumn.settings.show_in_template) {
			column.setShowInTemplates()
		}
		return column
	}
	
	
	private static createStringJoin<Row>(
		customColumn: StringJoinCustomColumn,
		key: string,
		name: string,
		columns: Record<string, IRowColumn<any, any>>
	) {
		const column = new RowColumn<Row, string>(
			key,
			new StringField(),
			(row: Row) => {
				return this.getJoinCbValue(
					row,
					customColumn,
					columns
				)
			}
		).setName(name)
		
		if (customColumn.settings.show_in_template) {
			column.setShowInTemplates()
		}
		return column
	}
	
	private static createCalc<Row>(
		customColumn: CalcCustomColumn,
		key: string,
		name: string,
		columns: Record<
			string, IRowColumn<any, any>
		>
	) {
		
		const numberField = new NumberField()
		
		if (customColumn.operation_settings.is_sum_enabled === 1) {
			numberField.configureOperations((operations) => {
				operations.sumOperation.setEnabled()
			})
		}
		if (customColumn.operation_settings.is_min_enabled === 1) {
			numberField.configureOperations((operations) => {
				operations.minOperation.setEnabled()
			})
		}
		if (customColumn.operation_settings.is_max_enabled === 1) {
			numberField.configureOperations((operations) => {
				operations.maxOperation.setEnabled()
			})
		}
		if (customColumn.operation_settings.is_average_enabled === 1) {
			numberField.configureOperations((operations) => {
				operations.averageOperation.setEnabled()
			})
		}
		
		const column = new RowColumn<Row, number>(
			key,
			numberField,
			(row: Row) => {
				return this.getCalcCbValue(row, customColumn, columns)
			}
		).setName(name)
		
		if (customColumn.settings.show_in_template) {
			column.setShowInTemplates()
		}
		
		
		return column
	}
	
	private static createStatic<Row>(
		customColumn: StaticCustomColumn,
		key: string,
		name: string,
		getRowKeyCb: (row: Row) => string | number
	) {
		
		if (customColumn.value_type === 'number') {
			const numberField = new NumberField()
			
			if (customColumn.operation_settings.is_sum_enabled === 1) {
				numberField.configureOperations((operations) => {
					operations.sumOperation.setEnabled()
				})
			}
			if (customColumn.operation_settings.is_min_enabled === 1) {
				numberField.configureOperations((operations) => {
					operations.minOperation.setEnabled()
				})
			}
			if (customColumn.operation_settings.is_max_enabled === 1) {
				numberField.configureOperations((operations) => {
					operations.maxOperation.setEnabled()
				})
			}
			if (customColumn.operation_settings.is_average_enabled === 1) {
				numberField.configureOperations((operations) => {
					operations.averageOperation.setEnabled()
				})
			}
			
			const column = new RowColumn<Row, number>(
				key,
				numberField,
				(row: Row) => {
					return this.getStaticCbValue(
						row,
						getRowKeyCb,
						customColumn
					) as number
				}
			).setName(name)
			
			if (customColumn.settings.show_in_template) {
				column.setShowInTemplates()
			}
			column.addMeta('isStaticCustomColumn', true)
			return column
		}
		const column = new RowColumn<Row, string>(
			key,
			new StringField(),
			(row: Row) => {
				return this.getStaticCbValue(
					row,
					getRowKeyCb,
					customColumn
				) as string
			}
		).setName(name)
		
		if (customColumn.settings.show_in_template) {
			column.setShowInTemplates()
		}
		return column
	}
	
	private static getStaticCbValue<Row>(
		row: Row,
		getRowKeyCb: (row: Row) => string | number,
		customColumn: StaticCustomColumn,
	) {
		const key = getRowKeyCb(row)
		if (!(key in customColumn.values)) {
			return customColumn.default_value
		}
		return customColumn.values[key]
	}
	
	private static getCalcCbValue<Row>(
		row: Row,
		customColumn: CalcCustomColumn,
		columns: Record<
			string, IRowColumn<any, any>
		>
	) {
		const ops = customColumn.operations
		if (!ops.length) {
			return 0
		}
		
		const firstCol = columns[ops[0].column_reference]
		let res = firstCol ? firstCol.getRowCellValue(row) ?? 0 : 0
		
		for (let i = 1; i < ops.length; i++) {
			const col = columns[ops[i].column_reference]
			if (!col) {
				continue
			}
			const value = col.getRowCellValue(row) ?? 0
			const operator = ops[i - 1].operator
			const fn = applyOp[operator]
			if (fn) {
				res = fn(res, value)
			}
		}
		
		return res
	}
	
	private static getNumberToWordCbValue<Row>(
		row: Row,
		customColumn: NumberToWordCustomColumn,
		columns: Record<
			string, IRowColumn<any, any>
		>
	) {
		const referenceColumn = columns[customColumn.column_reference]
		if (!referenceColumn) {
			return ''
		}
		return n2words(
			referenceColumn.getRowCellValue(row),
			{lang: 'uk'}
		)
	}
	
	private static getJoinCbValue<Row>(
		row: Row,
		customColumn: StringJoinCustomColumn,
		columns: Record<
			string, IRowColumn<any, any>
		>
	) {
		if (!customColumn.values.length) {
			return ''
		}
		return customColumn.values.map((item) => {
			const referenceColumn = columns[item.column_reference]
			if (!referenceColumn) {
				return ''
			}
			return String(referenceColumn.getRowCellValue(row))
		}).join(customColumn.separator)
	}
}