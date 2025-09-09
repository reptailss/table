import {
	IRowMapperTemplateFieldByCb,
	IRowMapperTemplateFieldByValue,
	IRowTemplateFieldByCb,
	IRowTemplateFieldByValue,
	IRowsTemplateFieldByCb,
	IRowsTemplateFieldByValue, IRowsMapperTemplateFieldByValue, IRowsMapperTemplateFieldByCb
} from "@templates/interfaces/template";

export interface ITemplateManager<Row, TableContext, AppContext> {
	rowManager: IRowTemplatesManager<Row, TableContext, AppContext>
	rowsManager: IRowsTemplatesManager<Row, TableContext, AppContext>
}

export interface IRowTemplatesManager<Row, TableContext, AppContext> {
	templateFieldsByCb: IRowTemplateFieldByCb<Row, TableContext, AppContext>[]
	
	templateFieldsByValue: IRowTemplateFieldByValue[]
	
	mapperTemplateFieldsByCb: IRowMapperTemplateFieldByCb<any, Row, TableContext, AppContext>[]
	
	mapperTemplateFieldsByValue: IRowMapperTemplateFieldByValue<any, Row, TableContext, AppContext>[]
	
	saveTemplateFieldByCb(template: IRowTemplateFieldByCb<Row, TableContext, AppContext>): this
	
	saveTemplateFieldByValue(template: IRowTemplateFieldByValue): this
	
	saveMapperTemplateFieldByCb<MapperRow>(mapperTemplateFields: IRowMapperTemplateFieldByCb<MapperRow, Row, TableContext, AppContext>): this
	
	saveMapperTemplateFieldByValue<MapperRow>(mapperTemplateFields: IRowMapperTemplateFieldByValue<MapperRow, Row, TableContext, AppContext>): this
}

export interface IRowsTemplatesManager<Row, TableContext, AppContext> {
	templateFieldsByCb: IRowsTemplateFieldByCb<Row, TableContext, AppContext>[]
	
	templateFieldsByValue: IRowsTemplateFieldByValue[]
	
	mapperTemplateFieldsByCb: IRowsMapperTemplateFieldByCb<any, Row, TableContext, AppContext>[]
	
	mapperTemplateFieldsByValue: IRowsMapperTemplateFieldByValue<any, Row, TableContext, AppContext>[]
	
	saveTemplateFieldByCb(template: IRowsTemplateFieldByCb<Row, TableContext, AppContext>): this
	
	saveTemplateFieldByValue(template: IRowsTemplateFieldByValue): this
	
	saveMapperTemplateFieldByCb<MapperRow>(mapperTemplateFields: IRowsMapperTemplateFieldByCb<MapperRow, Row, TableContext, AppContext>): this
	
	saveMapperTemplateFieldByValue<MapperRow>(mapperTemplateFields: IRowsMapperTemplateFieldByValue<MapperRow, Row, TableContext, AppContext>): this
}




