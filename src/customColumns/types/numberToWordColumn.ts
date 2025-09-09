import {CustomColumnSettings} from "@customColumns/types/settings";

export type NumberToWordCustomColumn = {
    type: 'number-to-word'
    column_reference:string
    settings:CustomColumnSettings
}