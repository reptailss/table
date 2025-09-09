import React, {ReactNode} from 'react';
import {ShowSidebarProvider} from "@client/context/providers/ShowSidebarProvider";
import {IsLoadingTableProvider} from "@client/context/providers/IsLoadingTableProvider";
import {SnackBarProvider} from "@client/context/providers/SnackBarProvider";


export const TableProvider = ({
								  children,
							  }: {
	children: ReactNode
}) => {
	return (
		<ShowSidebarProvider>
			<IsLoadingTableProvider>
				<SnackBarProvider>
					{children}
				</SnackBarProvider>
			</IsLoadingTableProvider>
		</ShowSidebarProvider>
	
	);
};

