import {ReactNode} from 'react'
import {IGroupRow} from "@groupsManager/interfaces/groupRow";


export type GroupRowsRenderView<Row> = (props: {
	pageableRows: Row[]
	groupRow: IGroupRow<Row>
	groupRowIndex: number
}) => ReactNode