import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface User {
    id: string
    username: string
    role: "admin" | "editor"
}

interface AuthState {
    user: User | null
    token: string | null
    isLoading: boolean
}

const initialState: AuthState = {
    user: null,
    token: null,
    isLoading: true,
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setCredentials: (
            state,
            action: PayloadAction<{ user: User; token: string }>
        ) => {
            const { user, token } = action.payload
            state.user = user
            state.token = token
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload
        },
        logout: (state) => {
            state.user = null
            state.token = null
        },
    },
})

export const { setCredentials, setLoading, logout } = authSlice.actions
export default authSlice.reducer

// Selectors
export const selectCurrentUser = (state: { auth: AuthState }) => state.auth.user
export const selectCurrentToken = (state: { auth: AuthState }) => state.auth.token
export const selectIsLoading = (state: { auth: AuthState }) => state.auth.isLoading 