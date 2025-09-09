import {TextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/textNode";
import {AlignmentNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/alignment";
import {TemplateTextNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/templateNode";


export type HeadingNodeDocTemplateGenerator = {
    type: 'heading',
    attrs: {
        textAlign?: AlignmentNodeDocTemplateGenerator | null
        level?: 1 | 2 | 3 | 4 | 5 | 6
    }
    content: Array<TextNodeDocTemplateGenerator | TemplateTextNodeDocTemplateGenerator>
}

