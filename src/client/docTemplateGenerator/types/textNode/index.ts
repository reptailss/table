export type TextNodeDocTemplateGenerator = {
    text: string
    type: 'text'
    attrs: TextNodeAttrsDocTemplateGenerator
}

export type TextNodeAttrsDocTemplateGenerator = {
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    strikethrough?: boolean;
    color?: string;
    backgroundColor?: string;
}