import {CustomColumnValueType} from "@customColumns/types/columnValueType";
import {CustomColumnValue} from "@customColumns/types/columnValue";
import {CustomColumnSettings, TableOperationColumnSettings} from "@customColumns/types/settings";


export type StaticCustomColumn = StaticNumberCustomColumn | StaticStringCustomColumn

type StaticNumberCustomColumn = BaseStaticCustomColumn<'number'> & {
	operation_settings:TableOperationColumnSettings
}
type StaticStringCustomColumn = BaseStaticCustomColumn<'string'>

type BaseStaticCustomColumn<ValueType extends CustomColumnValueType> = {
	type: 'static'
	value_type: ValueType
	default_value: CustomColumnValue<ValueType>
	values: Record<string, CustomColumnValue<ValueType>>
	settings:CustomColumnSettings
}

