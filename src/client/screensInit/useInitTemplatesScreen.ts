import { useInitTemplates } from "@client/publicHooks/useInitTemplates";
import {useEffect} from "react";

export function useInitTemplatesScreen() {
	const initTemplates = useInitTemplates()
	useEffect(() => {
		initTemplates().then(() => {
		})
	}, [])
}