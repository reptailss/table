import {useContext} from "react";
import {AppContextProviderContextValue} from "@client/context";

export function useAppContext<AppContext>(): AppContext {
	return useContext(AppContextProviderContextValue)
}