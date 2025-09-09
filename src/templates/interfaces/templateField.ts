export interface ITemplateField {
	key:string
	label:string
	context:string
}

export interface IMapperTemplateField{
	label:string
	context:string
	fields:ITemplateField[]
	groupFields:ITemplateField[]
}