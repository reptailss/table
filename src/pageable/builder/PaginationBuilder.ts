

export class PaginationBuilder {
	static buildChunks<Row>(
		rows: Row[],
		perPage: number
	): {
		chunks: Row[][],
		totalPage: number,
	} {
		if (!rows?.length) {
			return {
				chunks: [[]],
				totalPage: 1
			}
		}
		if (perPage <= 0) {
			return {
				chunks: [],
				totalPage: 0,
			}
		}
		
		const chunks: Row[][] = [];
		for (let i = 0; i < rows.length; i += perPage) {
			chunks.push(rows.slice(i, i + perPage));
		}
		
		return {
			chunks,
			totalPage: chunks.length
		}
	}
	
	static getTargetChunk<Row>(
		page: number,
		chunks: Row[][]
	) {
		if (!chunks.length) {
			return []
		}
		if (page - 1 >= chunks.length) {
			return chunks[chunks.length - 1]
		}
		return chunks[page - 1]
	}
}