import React from 'react';
import {HeadSortableValueRenderView} from "@screens/render/interfaces/headSortableRender";
import Stack from "@mui/material/Stack";
import IconButton from '@mui/material/IconButton';
import {UpArrowSvg} from "@client/icons/UpArrowSvg";
import {DownArrowSvg} from "@client/icons/DownArrowSvg";
import {useSetSortable} from "@client/publicHooks/useSetSortable";
import { useSortable } from '@client/publicHooks/useSortable';

export const HeadSortableValueScreenRender: HeadSortableValueRenderView<any> = ({
																						  headColumn,
																						  headColumnIndex,
																					  }) => {
	
	const setSortable = useSetSortable()
	const sortable = useSortable()
	
	
	if (
		!headColumn.sortableValue
	) {
		return null
	}
	
	const activeASC = sortable.sortableValue?.key === headColumn.sortableValue.key && sortable.direction === 'ASC'
	const activeDESC = sortable.sortableValue?.key === headColumn.sortableValue.key && sortable.direction === 'DESC'
	
	return (
		<Stack
			direction={'row'}
		>
			<IconButton
				onClick={() => setSortable({
					direction: 'ASC',
					sortableValue: headColumn.sortableValue
				})}
				size={'small'}
				color={activeASC ? "primary" : "gray" as any}
			>
				<UpArrowSvg/>
			</IconButton>
			
			<IconButton
				size={'small'}
				onClick={() => setSortable({
					direction: 'DESC',
					sortableValue: headColumn.sortableValue
				})}
				color={activeDESC ? "primary" : "gray" as any}
			>
				<DownArrowSvg/>
			</IconButton>
		</Stack>
	)
};

