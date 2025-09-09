import {IRowTemplatesManager} from "@templates/interfaces/templatesManager";
import {
	IRowMapperTemplateFieldByCb,
	IRowMapperTemplateFieldByValue,
	IRowTemplateFieldByCb,
	IRowTemplateFieldByValue
} from "@templates/interfaces/template";

export class RowTemplateManager<Row, TableContext,AppContext> implements IRowTemplatesManager<Row, TableContext,AppContext> {
	
	public templateFieldsByCb: IRowTemplateFieldByCb<Row, TableContext,AppContext>[] = []
	
	public templateFieldsByValue: IRowTemplateFieldByValue[] = []
	
	public mapperTemplateFieldsByCb: IRowMapperTemplateFieldByCb<any, Row, TableContext,AppContext>[] = []
	
	public mapperTemplateFieldsByValue: IRowMapperTemplateFieldByValue<any, Row, TableContext,AppContext>[] = []
	
	public saveTemplateFieldByCb(field: IRowTemplateFieldByCb<Row, TableContext,AppContext>): this {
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
	
	public saveTemplateFieldByValue(field: IRowTemplateFieldByValue): this {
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
	
	public saveMapperTemplateFieldByCb<MapperRow>(field: IRowMapperTemplateFieldByCb<MapperRow, Row, TableContext,AppContext>): this {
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
	
	public saveMapperTemplateFieldByValue<MapperRow>(field: IRowMapperTemplateFieldByValue<MapperRow, Row, TableContext,AppContext>): this {
		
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