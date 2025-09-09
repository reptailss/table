import {FinallyOperationCb, NumberOperationCb} from "@operations/interfaces/operation";
import {AbstractNumberOperation} from "@operations/abstract/AbstractNumberOperation";
import {IMinNumberOperation} from "@operations/interfaces/minNumberOperation";


const calcMin: NumberOperationCb = (value, acc) => {
	if(!value){
		return 0
	}
	if(value < acc){
		return  value
	}
	return  acc
}
const finalValue: FinallyOperationCb = (acc, numbersCount) => acc

export class MinNumberOperation extends AbstractNumberOperation implements IMinNumberOperation {
	public initialValue: number = Infinity
	public type = 'min' as const
	
	public finallyCb = finalValue
	public operationCb = calcMin
	
}