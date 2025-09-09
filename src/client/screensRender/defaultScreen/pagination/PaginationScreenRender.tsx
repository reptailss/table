import React from 'react';
import {PaginationRenderView} from "@screens/render/interfaces/paginationRender";
import {Pagination} from "@mui/material";

export const PaginationScreenRender: PaginationRenderView = ({
																	   totalPage,
																	   page,
																	   setPage,
																   }) => {
	if (totalPage < 2) {
		return null
	}
	
	return (
		<Pagination
			count={totalPage}
			page={totalPage >= page ? page : totalPage}
			onChange={(e, value) => setPage(value)}
			sx={{display: 'flex', justifyContent: 'center', marginTop: '8px'}}
			color="primary"
		/>
	);
};

