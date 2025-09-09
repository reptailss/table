import {TemplateFieldDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";

export type TemplateTextNodeDocTemplateGenerator = {
    type: 'templateText'
    field: TemplateFieldDocTemplateGenerator
    attrs: TemplateTextNodeAttrsDocTemplateGenerator
}


export type TemplateTextNodeAttrsDocTemplateGenerator = {
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    strikethrough?: boolean;
    color?: string;
    backgroundColor?: string;
}