import React from 'react';
import {HeadRenderView} from "@screens/render/interfaces/headRender";
import {TableHeadViewComponent} from "@client/ui/tableView/TableHeadViewComponent";
import {useScreenRender} from "@client/publicHooks/useScreenRender";

export const HeadScreenRender: HeadRenderView = () => {
	const screenRender = useScreenRender()
	
	return (
		<TableHeadViewComponent>
			<screenRender.HeadRowRender/>
		</TableHeadViewComponent>
	);
};

