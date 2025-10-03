import { ActionBankType } from "../action-types";
import type { ActionBank } from "../actions";

const InitialState = 0;

const reducer = (state: number = InitialState, action: ActionBank) => {
	switch (action.type) {
		case ActionBankType.DEPOSIT:
			return state + action.payload;
		case ActionBankType.WITHDRAW:
			return state - action.payload;
		case ActionBankType.BANKRUPT:
			return 0;
		default:
			return state;
	}
};

export default reducer;
