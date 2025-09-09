import {StaticCustomColumn} from "@customColumns/types/staticColumn";
import {NumberToWordCustomColumn} from "@customColumns/types/numberToWordColumn";
import {CalcCustomColumn} from "@customColumns/types/calcColumn";
import {StringJoinCustomColumn} from "@customColumns/types/stringJoinColumn";


export type CustomColumn =
    StaticCustomColumn |
    NumberToWordCustomColumn |
    CalcCustomColumn |
    StringJoinCustomColumn