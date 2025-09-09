export type TemplateFieldDocTemplateGenerator = {
    key: string
    label: string
    context:string
}


export type MapperTemplateFieldsDocTemplateGenerator = {
    label: string
    fields: TemplateFieldDocTemplateGenerator[]
    groupFields:TemplateFieldDocTemplateGenerator[]
    context:string
}