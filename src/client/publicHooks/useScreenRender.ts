import {useContext} from "react";
import {ScreenRenderContextValue} from "@client/context";
import {IScreenRender} from "@screens/render/interfaces/screenRender";

export function useScreenRender<Row, ActionsContext, TableContext, AppContext>(): IScreenRender<Row, ActionsContext, TableContext, AppContext> {
	return useContext(ScreenRenderContextValue)
}