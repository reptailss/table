import {TipTapImageNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/image";
import {TipTapHeadingNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/heading";
import {TipTapParagraphNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/paragraph";

export type TipTapColumnsNodeDocTemplateGenerator = {
    type: "columnBlock",
    attrs: {}
    content: TipTapColumnNodeDocTemplateGenerator[]

}

export type TipTapColumnNodeDocTemplateGenerator = {
    type: 'column'
    content: Array<
        TipTapImageNodeDocTemplateGenerator |
        TipTapHeadingNodeDocTemplateGenerator |
        TipTapParagraphNodeDocTemplateGenerator
    >
}