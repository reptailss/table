import React, {ReactNode, useCallback, useEffect, useState} from 'react'
import {TranslateProviderContextValue} from "@client/context";
import {ITranslationsProvider} from "@translations/interfaces";
import {Spinner} from "@client/ui/spinner/Spinner";
import {IRowColumn} from "@columns/interfaces/rowColumn";
import {IHeadColumn} from "@columns/interfaces/headColumn";
import {IGroupColumn} from "@columns/interfaces/groupColumn";
import {RowActionColumn} from "@columns/RowActionColumn";

export const TranslateProvider = ({
									  children,
									  translationsProvider,
									  rowsColumns,
									  headColumns,
									  groupColumns,
									  rowActionColumns,
								  }: {
	children: ReactNode
	translationsProvider: ITranslationsProvider<any, any, any, any> | null
	rowsColumns: IRowColumn<any, any>[]
	headColumns: IHeadColumn<any>[]
	groupColumns: IGroupColumn<any>[]
	rowActionColumns: RowActionColumn<any, any, any, any>[]
}) => {
	
	const [isLoading, setIsLoading] = useState<boolean>(true)
	
	const translate = useCallback((key: string) => {
		if (!translationsProvider) {
			return key
		}
		return translationsProvider.translate.call(translationsProvider, key)
	}, [translationsProvider])
	
	useEffect(() => {
		if (!translationsProvider) {
			setIsLoading(false)
			return
		}
		setIsLoading(true)
		
		translationsProvider.init({
			groupColumns,
			headColumns,
			rowActionColumns,
			rowsColumns,
		}).then(() => {
			setIsLoading(false)
		}).catch(() => {
			setIsLoading(false)
		})
	}, []);
	
	if (isLoading) {
		return <Spinner variant={'overlay'}/>
	}
	
	return (
		<TranslateProviderContextValue.Provider
			value={translate}
		>
			{children}
		</TranslateProviderContextValue.Provider>
	
	)
}

