import {useEffect} from "react";
import {useInitTemplates} from "@client/publicHooks/useInitTemplates";
import {useSetDocsCounts} from "@client/publicHooks/useSetDocsCounts";

export function useInitDocsScreen() {
	const setDocsCounts = useSetDocsCounts()
	const setTemplates = useInitTemplates()
	useEffect(() => {
		setDocsCounts().then(() => {
		})
		setTemplates().then(() => {
		})
	}, [])
}