import {FinallyOperationCb, INumberOperation, NumberOperationCb} from "@operations/interfaces/operation";

export abstract class AbstractNumberOperation implements INumberOperation {
	public enabled: boolean = false
	abstract type: string
	abstract initialValue: number
	abstract operationCb: NumberOperationCb
	abstract finallyCb: FinallyOperationCb
	
	public setEnabled(): this {
		this.enabled = true
		return this
	}
	
	public setOperationCb(operationCb: NumberOperationCb): this {
		this.operationCb = operationCb
		return this
	}
	
	public setInitialValue(initialValue: number): this {
		this.initialValue = initialValue
		return this
	}
	
	public setFinallyCb(finallyCb: FinallyOperationCb): this {
		this.finallyCb = finallyCb
		return this
	}
	
}