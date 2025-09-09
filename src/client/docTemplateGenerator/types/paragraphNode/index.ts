import {TextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/textNode";
import {AlignmentNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/alignment";
import {TemplateTextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/templateNode";


export type ParagraphNodeDocTemplateGenerator = {
    type: 'paragraph'
    attrs: {
        textAlign?: AlignmentNodeDocTemplateGenerator | null
    }
    content: Array<
        TextNodeDocTemplateGenerator |
        TemplateTextNodeDocTemplateGenerator
    >
}

