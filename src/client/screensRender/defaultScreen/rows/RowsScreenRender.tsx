import {memo, useMemo} from "react";
import {usePageableRows} from "@client/publicHooks/usePageableRows";
import {useScreenRender} from "@client/publicHooks/useScreenRender";
import {useGetRowKeyCb} from "@client/publicHooks/useGetRowKeyCb";
import {RowsRenderView} from "@screens/render/interfaces/rowsRender";

export const RowsScreenRender:RowsRenderView = memo(() => {
	
	const pageable = usePageableRows()
	const screenRender = useScreenRender()
	const getRowKeyCb = useGetRowKeyCb()
	
	return useMemo(() => {
		return pageable.pageableRows.map((row, index,) => {
			return (
				<screenRender.RowRender
					row={row}
					key={getRowKeyCb(row)}
					rowIndex={index}
				/>
			)
		})
	}, [
		pageable.pageableRows,
		getRowKeyCb,
	])
}) as unknown as RowsRenderView

