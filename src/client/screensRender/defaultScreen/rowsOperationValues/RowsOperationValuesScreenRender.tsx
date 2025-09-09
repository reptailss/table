import React from 'react';
import {RowsOperationsValuesRenderView} from "@screens/render/interfaces/rowsOperationsValues";
import {useScreenRender} from "@client/publicHooks/useScreenRender";

export const RowsOperationValuesScreenRender: RowsOperationsValuesRenderView = ({
																					values,
																					hasEmptyCell,
																					operationKey,
																				}) => {
	const screenRender = useScreenRender()
	
	return (
		
		<>
			{Object.keys(values.sum).length >= 1 && <screenRender.RowsSumValuesRender
                values={values.sum}
                hasEmptyCell={hasEmptyCell}
                key={`${operationKey}_sum`}
            />}
			{Object.keys(values.min).length >= 1 && <screenRender.RowsMinValuesRender
                values={values.min}
                hasEmptyCell={hasEmptyCell}
                key={`${operationKey}min`}
            />}
			{Object.keys(values.max).length >= 1 && <screenRender.RowsMaxValuesRender
                values={values.max}
                hasEmptyCell={hasEmptyCell}
                key={`${operationKey}_maa`}
            />}
			{Object.keys(values.average).length >= 1 && <screenRender.RowsAverageValuesRender
                values={values.average}
                hasEmptyCell={hasEmptyCell}
                key={`${operationKey}_average'`}
            />}
		</>
	);
};
