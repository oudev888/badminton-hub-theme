import type { AppThunk, RootState } from "@/store";
import type { PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface MemberState {
	name: string;
	status: "idle" | "loading" | "failed";
}

// Define the initial value for the slice state
const initialState: MemberState = {
	name: "",
	status: "idle",
};

export const memberSlice = createSlice({
	name: "member",
	initialState,
	reducers: {
		setMember: (state, action) => {
			state.name = action.payload;
		},
	},
});

// Action creators are generated for each case reducer function
export const { setMember } = memberSlice.actions;

export default memberSlice.reducer;
// Selector functions allows us to select a value from the Redux root state.
// Selectors can also be defined inline in the `useSelector` call
// in a component, or inside the `createSlice.selectors` field.
export const selectName = (state: RootState) => state.member.name;
export const selectStatus = (state: RootState) => state.member.status;
