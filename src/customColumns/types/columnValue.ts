import {CustomColumnValueType} from "@customColumns/types/columnValueType";

export type CustomColumnValue<Type extends CustomColumnValueType> = Type extends 'string' ? string
    : Type extends 'number' ? number : never