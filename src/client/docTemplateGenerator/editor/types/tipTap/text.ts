export type TipTapTextNodeDocTemplateGenerator = {
    type: 'text',
    text: string
    marks?: TipTapMarkTextNodeDocTemplateGenerator[]
}

export type TipTapMarkTextNodeDocTemplateGenerator = {
    type: 'bold' | 'italic' | 'underline'
}