import {RootNodeDocTemplateGenerator} from "@client/docTemplateGenerator/types/rootNode";

export type OnSaveDocTemplateGeneratorCb = (props: {
    rootNodes: RootNodeDocTemplateGenerator[]
}) => Promise<void>