import React, {ReactNode, useState} from 'react'
import {IsLoadingTableContextValue, SetIsLoadingTableContextSetter} from "@client/context";
import {Spinner} from '@client/ui/spinner/Spinner';

export const IsLoadingTableProvider = ({
										   children,
									   }: {
	children: ReactNode
}) => {
	
	const [isLoading, setIsLoading] = useState<boolean>(false);
	
	return (
		<>
			{isLoading && <Spinner variant={'overlay'}/>}
			
			<SetIsLoadingTableContextSetter.Provider
				value={setIsLoading}
			>
				<IsLoadingTableContextValue.Provider
					value={isLoading}
				>
					{children}
				</IsLoadingTableContextValue.Provider>
			</SetIsLoadingTableContextSetter.Provider>
		</>
	)
}

