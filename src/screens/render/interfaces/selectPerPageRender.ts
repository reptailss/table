import {ReactNode} from 'react'


export type SelectPerPageRenderView = (props: {
	perPage: number
	perPageOptions: number[]
	setPerPage: (perPage: number) => void
}) => ReactNode