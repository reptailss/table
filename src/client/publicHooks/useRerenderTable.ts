import {useContext} from "react";
import {RerenderTableContextValue} from "@client/context";

export function useRerenderTable(): () => void {
	return useContext(RerenderTableContextValue)
}