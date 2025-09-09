import {useContext} from "react";
import {ActionsContextProviderContextValue} from "@client/context";

export function useActionsContext<ActionsContext>(): ActionsContext {
	return useContext(ActionsContextProviderContextValue)
}