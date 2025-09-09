import {ImageNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/imageNode";
import {TipTapImageNodeDocTemplateGenerator} from "@client/docTemplateGenerator/editor/types/tipTap/image";


export const convertTipTapToImageNodeDocTemplateGenerator = (
    tipTapHeading: TipTapImageNodeDocTemplateGenerator
): ImageNodeDocTemplateGenerator => {
    return {
        type: 'image',
        attrs: {
            align: tipTapHeading?.attrs?.align || 'left',
            url: tipTapHeading?.attrs?.src
        }
    }
}


export const convertImageNodeToTipTapDocTemplateGenerator = (headingNode: ImageNodeDocTemplateGenerator): TipTapImageNodeDocTemplateGenerator => {
    return {
        type: 'image',
        attrs: {
            align: headingNode?.attrs?.align || 'left',
            src: headingNode?.attrs?.url
        }
    }
}

