import {ReactNode} from 'react'


export type PaginationRenderView = (props: {
	totalPage: number
	page: number
	setPage: (perPage: number) => void
}) => ReactNode