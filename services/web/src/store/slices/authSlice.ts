import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Role = "student" | "teacher" | "staff" | "administrator";

interface AuthState {
  userName: string;
  role: Role;
}

const initialState: AuthState = {
  userName: "Demo Admin",
  role: "administrator"
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setRole(state, action: PayloadAction<Role>) {
      state.role = action.payload;
    }
  }
});

export const { setRole } = authSlice.actions;
export default authSlice.reducer;
