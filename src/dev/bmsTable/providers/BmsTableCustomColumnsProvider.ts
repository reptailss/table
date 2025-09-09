import {ICustomColumnProvider} from "../../../customColumns/interfaces/customColumnsProvider";
import {BmsTableAppContext} from "../types/appContext";
import {CustomColumn} from "../../../customColumns/types/customColumn";


type Column = {
	key: string
	name: string
	column: CustomColumn
	id: number
}

export class BmsTableCustomColumnsProvider<TableContext> implements ICustomColumnProvider<Column, TableContext, BmsTableAppContext> {
	public async getColumns(props: {
		tableKey: string
		appContext: BmsTableAppContext
	}): Promise<Column[]> {
		const response = await fetch(`http://localhost:3017/table-columns/list?where[table]=${props.tableKey}&page=1&per_page=0&where[legal_entity_id]=${props.appContext.legalEntityId}`, {
			method: 'GET',
			headers: {
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
		})
		if (!response.ok) {
			const res = await response.json()
			return Promise.reject(res)
		}
		const res: {
			rows: Column[]
		} = await response.json()
		return res.rows
	}
	
	public getCustomColumnFromColumn(props: {
		tableKey: string
		appContext: BmsTableAppContext
		column: Column
	}): CustomColumn {
		return props.column.column
	}
	
	public async addCustomColumn(props: {
		tableKey: string
		appContext: BmsTableAppContext
		customColumn: CustomColumn
		name: string
		key: string
	}): Promise<void> {
		await fetch('http://localhost:3017/table-columns/save', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
			body: JSON.stringify({
				table: props.tableKey,
				legal_entity_id: props.appContext.legalEntityId,
				key: props.key,
				name: props.name,
				column: props.customColumn,
			})
		})
	}
	
	public async updateCustomColumn(props: {
		tableKey: string
		appContext: BmsTableAppContext
		customColumn: CustomColumn
		column: Column
		name: string
		key: string
	}): Promise<void> {
		await fetch('http://localhost:3017/table-columns/save', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
			body: JSON.stringify({
				table: props.tableKey,
				legal_entity_id: props.appContext.legalEntityId,
				key: props.key,
				name: props.name,
				column: props.customColumn,
			})
		})
	}
	
	public async deleteCustomColumn(props: {
		tableKey: string
		appContext: BmsTableAppContext
		customColumn: CustomColumn
		column: Column
		name: string
		key: string
	}): Promise<void> {
		await fetch('http://localhost:3017/table-columns/delete', {
			method: 'DELETE',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBbmRyaXlTeXN0ZW1Vc2VyIiwiZXhwIjo0ODI2NzkxMTc3LCJ1c2VySWQiOjExMzksImlhdCI6MTY3MTExMzk3Nn0.stEVKO8vNMHulHFsekcIYFe1FdFENZyOIRlXrTehHGo'
			},
			body: JSON.stringify({
				table: props.tableKey,
				legal_entity_id: props.appContext.legalEntityId,
				key: props.key,
			})
		})
	}
	
	public buildCustomColumnKey(): string {
		const randomStringLength = 5;
		let result = '';
		let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
		let charactersLength = characters.length;
		for (let i = 0; i < randomStringLength; i++) {
			result += characters.charAt(Math.floor(Math.random() * charactersLength));
		}
		return `custom_${result}`;
	}
	
	public getCustomColumnKeyFromColumn(props: {
		tableKey: string;
		tableContext: TableContext;
		appContext: BmsTableAppContext;
		column: Column
	}): string {
		return props.column.key
	}
	
	public getCustomColumnNameFromColumn(props: {
		tableKey: string;
		tableContext: TableContext;
		appContext: BmsTableAppContext;
		column: Column
	}): string {
		return props.column.name
	}
}