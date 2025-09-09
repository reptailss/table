import {TipTapTextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/text";
import {TipTapAlignmentNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/alignment";
import {TipTapMentionNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/mention";

export type TipTapParagraphNodeDocTemplateGenerator = {
    type: "paragraph",
    attrs: {
        textAlign?: TipTapAlignmentNodeDocTemplateGenerator | null
    }
    content: Array<TipTapTextNodeDocTemplateGenerator | TipTapMentionNodeDocTemplateGenerator>
}