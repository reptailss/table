import {ReactNode} from "react";

export type TabItem = {
    label: ReactNode | string
    component: ReactNode
    key?:string

}