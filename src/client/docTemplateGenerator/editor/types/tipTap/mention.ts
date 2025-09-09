import {TemplateFieldDocTemplateGenerator} from "@client/docTemplateGenerator/types/templates";

export type  TipTapMentionNodeDocTemplateGenerator = {
    type: 'mention',
    attrs: TemplateFieldDocTemplateGenerator
    marks?: TipTapMarkMentionNodeDocTemplateGenerator[]
}

export type TipTapMarkMentionNodeDocTemplateGenerator = {
    type: 'bold' | 'italic' | 'underline'
}