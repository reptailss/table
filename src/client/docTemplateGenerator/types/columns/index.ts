import {ParagraphNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/paragraphNode";
import {HeadingNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/headingNode";
import {ImageNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/imageNode";

export type ColumnsNodeDocTemplateGenerator = {
    type: 'columns'
    attrs: {}
    content: ColumnNodeDocTemplateGenerator[]
}


export type ColumnNodeDocTemplateGenerator = {
    type: 'column'
    content: Array<
        ParagraphNodeDocTemplateGenerator |
        HeadingNodeDocTemplateGenerator |
        ImageNodeDocTemplateGenerator
    >
}

