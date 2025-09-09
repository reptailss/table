export type NumberOperationCb = (value: number | null, acc: number) => number
export type FinallyOperationCb = (acc: number, numbersCount: number) => number

export interface INumberOperation {
	type: string
	
	enabled: boolean
	
	operationCb: NumberOperationCb
	
	finallyCb: FinallyOperationCb
	
	initialValue: number
	
	setOperationCb(operationCb: NumberOperationCb): this
	
	setFinallyCb(finallyCb: FinallyOperationCb): this
	
	setEnabled(): this
	
	setInitialValue(value: number): this
}