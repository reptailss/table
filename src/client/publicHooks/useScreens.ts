import {useContext} from "react";
import {ScreensContextValue} from "@client/context";
import {IScreen} from "@screens/interfaces/screen";

export function useScreens<Row, ActionsContext, TableContext, AppContext>(): IScreen<Row, ActionsContext, TableContext, AppContext>[] {
	return useContext(ScreensContextValue)
}