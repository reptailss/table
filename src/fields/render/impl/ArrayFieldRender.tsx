import React from "react";
import {IArrayRender} from "@fields/render/interfaces/array";
import {FieldRenderView, FieldValueRenderView} from "@fields/render/interfaces/render";
import {Button, Paper} from "@mui/material";
import {AbstractFieldRender} from "@fields/render/abstract/AbstractFieldRender";
import {IArrayField} from "@fields/interfaces/array";
import {Popover} from "@client/ui/popover/Popover";
import Stack from "@mui/material/Stack";
import {FieldInfo} from "@client/ui/fieldInfo/FieldInfo";
import {ArrayRenderValueRenderConfig} from "@fields/render/valueRenderConfig/ArrayRenderValueRenderConfig";


const FieldRender: FieldRenderView<any[]> = (props) => {
	return (
		<div></div>
	)
}

const ValueRender = ({
						 value,
						 field,
						 translate,
					 }: {
	value: any[]
	field: IArrayField<any>
	translate: (key: string) => string
}) => {
	if (field.render.valueRenderConfig.showInPopover) {
		return (
			<Popover
				button={
					<Button
						variant={'outlined'}
					>
						{translate(field.name)}
					</Button>
				}
			>
				<Stack
					gap={2}
					sx={{
						padding: 2,
						minWidth: 320,
					}}
				>
					<FieldInfo
						title={translate(field.name)}
					/>
					
					<Stack
						direction={'row'}
						flexWrap={'wrap'}
						gap={1}
					>
						{(value as any) && Array.isArray(value) && (value as any[]).map((item, index) => (
							
							<Paper
								key={index}
								variant="outlined"
								sx={{
									p: 2,
									backgroundColor: '#fafafa',
									borderRadius: 2,
								}}
							>
								<field.shape.render.ValueRender
									field={field.shape}
									value={item}
									renderConfig={field.shape.render.valueRenderConfig}
									translate={translate}
								/>
							</Paper>
						))}
					</Stack>
				</Stack>
			</Popover>
		)
	}
	
	return (
		<Stack
			gap={2}
		>
			<FieldInfo
				title={translate(field.name)}
			/>
			
			{(value as any) && Array.isArray(value) && (value as any[]).map((item, index) => (
				<Paper
					key={index}
					variant="outlined"
					sx={{
						p: 2,
						position: 'relative',
						backgroundColor: '#fafafa',
						borderRadius: 2,
					}}
				>
					<field.shape.render.ValueRender
						field={field.shape}
						value={item}
						renderConfig={field.shape.render.valueRenderConfig}
						translate={translate}
					/>
				</Paper>
			))}
		</Stack>
	)
}


export class ArrayFieldRender<
	Value extends Array<any>,
> extends AbstractFieldRender<Value> implements IArrayRender<Value> {
	
	public valueRenderConfig = new ArrayRenderValueRenderConfig<Value>()
	
	public FieldRender = FieldRender as unknown as FieldRenderView<Value>
	
	public ValueRender = ValueRender as unknown as FieldValueRenderView<Value>
	
	public getStringValue(value: Array<any>, translate: (key: string) => string): string {
		return JSON.stringify(value)
	}
}