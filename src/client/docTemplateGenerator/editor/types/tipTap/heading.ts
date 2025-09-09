import {TipTapTextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/text";
import {TipTapAlignmentNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/alignment";
import {TipTapMentionNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/mention";

export type TipTapHeadingNodeDocTemplateGenerator = {
    type: 'heading',
    attrs: {
        textAlign?: TipTapAlignmentNodeDocTemplateGenerator | null
        level?: 1 | 2 | 3 | 4 | 5 | 6
    }
    content: Array<TipTapTextNodeDocTemplateGenerator | TipTapMentionNodeDocTemplateGenerator>
}