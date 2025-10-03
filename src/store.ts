import type { Action, ThunkAction } from "@reduxjs/toolkit";
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./infrastructure/store/counterSlice";
import memberReducer from "./infrastructure/store/memberSlice";

const store = configureStore({
	reducer: {
		member: memberReducer,
		counter: counterReducer,
	},
});

export type AppStore = typeof store;
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
// Define a reusable type describing thunk functions
export type AppThunk<ThunkReturnType = void> = ThunkAction<
	ThunkReturnType,
	RootState,
	unknown,
	Action
>;

export default store;
