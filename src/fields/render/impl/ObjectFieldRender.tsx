import React, {useMemo} from "react";
import {FieldRenderView, FieldValueRenderView} from "@fields/render/interfaces/render";
import {AbstractFieldRender} from "@fields/render/abstract/AbstractFieldRender";
import {IObjectRender} from "@fields/render/interfaces/object";
import {Popover} from "@client/ui/popover/Popover";
import Stack from "@mui/material/Stack";
import {FieldInfo} from "@client/ui/fieldInfo/FieldInfo";
import {IObjectField} from "@fields/interfaces/object";
import {IField} from "@fields/interfaces/field";
import {ObjectRenderValueRenderConfig} from "@fields/render/valueRenderConfig/ObjectRenderValueRenderConfig";
import {Button} from "@mui/material";


const FieldRender: FieldRenderView<object> = (props) => {
	return (
		<div></div>
	)
}

const ValueRender = ({
						 field,
						 value,
						 translate,
					 }: {
	field: IObjectField<any>
	value: object,
	translate: (key: string) => string
}) => {
	
	const arrayFields = useMemo(() => {
		const fields: {
			key: string
			field: IField<any>
		}[] = []
		for (const key in field.shape) {
			fields.push({
				key,
				field: field.shape[key],
			})
		}
		return fields.sort((a, b) => a.key.localeCompare(b.key))
		
	}, [field])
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
					gap={'10px'}
					sx={{
						padding: 2,
						minWidth: 320,
					}}
				>
					<FieldInfo
						title={field.name}
					/>
					
					{arrayFields.map(({key, field}) => {
						return (
							<field.render.ValueRender
								field={field}
								value={value && typeof value === 'object' && key in (value as object) ? value[key] : null}
								renderConfig={field.render.valueRenderConfig}
								translate={translate}
								key={key}
							/>
						)
					})}
				</Stack>
			</Popover>
		)
	}
	
	return (
		<Stack
			gap={'10px'}
		>
			<FieldInfo
				title={field.name}
			/>
			
			{arrayFields.map(({key, field}) => {
				return (
					<field.render.ValueRender
						field={field}
						value={value && typeof value === 'object' && key in (value as object) ? value[key] : null}
						renderConfig={field.render.valueRenderConfig}
						translate={translate}
						key={key}
					/>
				)
			})}
		</Stack>
	)
}


export class ObjectFieldRender<
	Value extends object,
> extends AbstractFieldRender<Value> implements IObjectRender<Value> {
	
	public valueRenderConfig = new ObjectRenderValueRenderConfig<Value>()
	
	public FieldRender = FieldRender as unknown as FieldRenderView<Value>
	
	public ValueRender = ValueRender as unknown as FieldValueRenderView<Value>
	
	public getStringValue(value: Value, translate: (key: string) => string): string {
		return JSON.stringify(value)
	}
}