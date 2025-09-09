export interface IRowTemplateFieldByCb<Row, TableContext,AppContext> {
	key: string
	label: string
	
	getValueCb(props: {
		row: Row
		tableContext: TableContext
		appContext:AppContext
		translate: (key: string) => string
	}): Promise<string> | string
}

export interface IRowTemplateFieldByValue {
	key: string
	label: string
	value: string
}


export interface IRowMapperTemplateFieldByCb<MapperRow, Row, TableContext,AppContext> {
	context: string
	label: string
	fields: {
		key: string
		label: string
		getValueCb(props: {
			mapperRow: MapperRow
			row: Row
			tableContext: TableContext
			appContext:AppContext
			translate: (key: string) => string
		}): string
	}[]
	
	getValueCb(props: {
		row: Row
		tableContext: TableContext
		appContext:AppContext
		translate: (key: string) => string
	}): Promise<MapperRow[]> | MapperRow[]
}


export interface IRowMapperTemplateFieldByValue<MapperRow, Row, TableContext,AppContext> {
	context: string
	label: string
	fields: {
		key: string
		label: string
		getValueCb(props: {
			mapperRow: MapperRow
			row: Row
			tableContext: TableContext
			appContext:AppContext
			translate: (key: string) => string
		}): string
	}[]
	
	value:MapperRow[]
}







export interface IRowsTemplateFieldByCb<Row, TableContext,AppContext> {
	key: string
	label: string
	
	getValueCb(props: {
		rows: Row[]
		tableContext: TableContext
		appContext:AppContext
		translate: (key: string) => string
	}): Promise<string> | string
}

export interface IRowsTemplateFieldByValue {
	key: string
	label: string
	value: string
}


export interface IRowsMapperTemplateFieldByCb<MapperRow, Row, TableContext,AppContext> {
	context: string
	label: string
	fields: {
		key: string
		label: string
		getValueCb(props: {
			mapperRow: MapperRow
			rows: Row[]
			tableContext: TableContext
			appContext:AppContext
			translate: (key: string) => string
		}): string
	}[]
	
	getValueCb(props: {
		rows: Row[]
		tableContext: TableContext
		appContext:AppContext
		translate: (key: string) => string
	}): Promise<MapperRow[]> | MapperRow[]
}


export interface IRowsMapperTemplateFieldByValue<MapperRow, Row, TableContext,AppContext> {
	context: string
	label: string
	fields: {
		key: string
		label: string
		getValueCb(props: {
			mapperRow: MapperRow
			rows: Row[]
			tableContext: TableContext
			appContext:AppContext
			translate: (key: string) => string
		}): string
	}[]
	
	value:MapperRow[]
}


