import {ReactNode} from "react";

export type SearchInputRenderView<Row> = (props: {
	searchValue: string
	setSearchValue: (value: string) => void
}) => ReactNode;