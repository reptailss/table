import {HeadingNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/headingNode";
import {ParagraphNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/paragraphNode";
import {TableNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/tableNode";
import {ImageNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/imageNode";
import {ColumnsNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/columns";


export type RootNodeDocTemplateGenerator =
    ParagraphNodeDocTemplateGenerator |
    HeadingNodeDocTemplateGenerator |
    TableNodeDocTemplateGenerator |
    ImageNodeDocTemplateGenerator |
    ColumnsNodeDocTemplateGenerator