import {TipTapParagraphNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/paragraph";
import {TipTapHeadingNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/heading";
import {TipTapTableNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/table";
import {TipTapImageNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/image";
import {TipTapColumnsNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/columns";

export type TipTapRootNodeDocTemplateGenerator =
    TipTapParagraphNodeDocTemplateGenerator |
    TipTapHeadingNodeDocTemplateGenerator |
    TipTapTableNodeDocTemplateGenerator |
    TipTapImageNodeDocTemplateGenerator |
    TipTapColumnsNodeDocTemplateGenerator

export type TipTapDocNodeDocTemplateGenerator = {
    type: 'doc',
    content: TipTapRootNodeDocTemplateGenerator[]
}