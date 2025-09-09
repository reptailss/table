import {TableHead} from "@mui/material";
import {ReactNode} from "react";


export const TableHeadViewComponent = ({
									  
									  children,
								  }: {
	children: ReactNode;
}) => {
	return (
		<TableHead>
			{children}
		</TableHead>
	);
};
