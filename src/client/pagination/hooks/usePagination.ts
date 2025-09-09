import {useMemo} from "react"
import {PaginationBuilder} from "@pageable/builder/PaginationBuilder";

export function usePagination<Row>({
									   rows,
									   page,
									   perPage,
								   }: {
	rows: Row[]
	page: number
	perPage: number
}): {
	pageableRows: Row[]
	totalPage: number
} {
	
	const result = useMemo(() => {
		return PaginationBuilder.buildChunks(rows, perPage)
	}, [rows, perPage])
	
	const pageableRows = useMemo(() => {
		return PaginationBuilder.getTargetChunk(page, result.chunks)
	}, [page, result.chunks])
	
	
	return {
		pageableRows,
		totalPage: result.totalPage
	}
}