import {IRowTemplatesManager, IRowsTemplatesManager} from "@templates/interfaces/templatesManager";
import {
	IRowMapperTemplateFieldByCb,
	IRowMapperTemplateFieldByValue, IRowsMapperTemplateFieldByCb,
	IRowsMapperTemplateFieldByValue, IRowsTemplateFieldByCb,
	IRowsTemplateFieldByValue,
	IRowTemplateFieldByCb,
	IRowTemplateFieldByValue
} from "@templates/interfaces/template";

export class RowsTemplateManager<Row, TableContext,AppContext> implements IRowsTemplatesManager<Row, TableContext,AppContext> {
	
	public templateFieldsByCb: IRowsTemplateFieldByCb<Row, TableContext,AppContext>[] = []
	
	public templateFieldsByValue: IRowsTemplateFieldByValue[] = []
	
	public mapperTemplateFieldsByCb: IRowsMapperTemplateFieldByCb<any, Row, TableContext,AppContext>[] = []
	
	public mapperTemplateFieldsByValue: IRowsMapperTemplateFieldByValue<any, Row, TableContext,AppContext>[] = []
	
	public saveTemplateFieldByCb(field: IRowsTemplateFieldByCb<Row, TableContext,AppContext>): this {
		const oldField = this.templateFieldsByCb.find((item) => item.key === field.key)
		if (oldField) {
			this.templateFieldsByCb.map((item) => {
				if (item.key === field.key) {
					return field
				}
				return item
			})
			return this
		}
		
		this.templateFieldsByCb.push(field)
		return this
	}
	
	public saveTemplateFieldByValue(field: IRowsTemplateFieldByValue): this {
		const oldField = this.templateFieldsByValue.find((item) => item.key === field.key)
		if (oldField) {
			this.templateFieldsByValue.map((item) => {
				if (item.key === field.key) {
					return field
				}
				return item
			})
			return this
		}
		this.templateFieldsByValue.push(field)
		return this
	}
	
	public saveMapperTemplateFieldByCb<MapperRow>(field: IRowsMapperTemplateFieldByCb<MapperRow, Row, TableContext,AppContext>): this {
		const oldField = this.mapperTemplateFieldsByCb.find((item) => item.context === field.context)
		if (oldField) {
			this.mapperTemplateFieldsByCb.map((item) => {
				if (item.context === field.context) {
					return field
				}
				return item
			})
			return this
		}
		this.mapperTemplateFieldsByCb.push(field)
		return this
	}
	
	public saveMapperTemplateFieldByValue<MapperRow>(field: IRowsMapperTemplateFieldByValue<MapperRow, Row, TableContext,AppContext>): this {
		
		const oldField = this.mapperTemplateFieldsByValue.find((item) => item.context === field.context)
		if (oldField) {
			this.mapperTemplateFieldsByValue.map((item) => {
				if (item.context === field.context) {
					return field
				}
				return item
			})
			return this
		}
		this.mapperTemplateFieldsByValue.push(field)
		return this
	}
}