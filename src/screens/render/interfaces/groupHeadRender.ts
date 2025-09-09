import {ReactNode} from 'react'
import {IGroupRow} from "@groupsManager/interfaces/groupRow";


export type GroupHeadRenderView<Row> = (props: {
	groupRow: IGroupRow<Row>
	groupRowIndex: number
	showRows: boolean
	setShowRows: (showRows: boolean) => void
}) => ReactNode