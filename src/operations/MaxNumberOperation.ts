import {FinallyOperationCb, NumberOperationCb} from "@operations/interfaces/operation";
import {AbstractNumberOperation} from "@operations/abstract/AbstractNumberOperation";
import {IMaxNumberOperation} from "@operations/interfaces/maxNumberOperation";


const calcMax: NumberOperationCb = (value, acc) => {
	if (!value) {
		return acc
	}
	if (value > acc) {
		return value
	}
	return acc
}

const finalValue: FinallyOperationCb = (acc, numbersCount) => acc


export class MaxNumberOperation extends AbstractNumberOperation implements IMaxNumberOperation {
	public initialValue: number = 0
	public type = 'max' as const
	
	public finallyCb = finalValue
	public operationCb = calcMax
	
}