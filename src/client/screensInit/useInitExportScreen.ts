import { useInitTemplates } from "@client/publicHooks/useInitTemplates";
import {useEffect} from "react";

export function useInitExportScreen() {
	
	const setTemplates = useInitTemplates()
	
	useEffect(() => {
		setTemplates().then(() => {
		})
	}, [])
}