import type { ActionBankType } from "../action-types";

interface DepositAction {
	type: ActionBankType.DEPOSIT;
	payload: number;
}

interface WithdrawAction {
	type: ActionBankType.WITHDRAW;
	payload: number;
}

interface BackruptAction {
	type: ActionBankType.BANKRUPT;
}

export type ActionBank = DepositAction | WithdrawAction | BackruptAction;
