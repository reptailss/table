import {ReactNode} from "react";

export type ContainerTableRenderView = (props: {
	workSpace: ReactNode
	sidebar: ReactNode
}) => ReactNode