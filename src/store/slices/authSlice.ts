import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { clearPinVerification } from './pinSlice';

export interface DealerData {
    dealer_id: number;
    name: string;
    firm: string;
    email: string;
    phone: string;
}

interface AuthState {
    dealer: DealerData | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    dealer: null,
    isAuthenticated: false,
    loading: false,
    error: null,
};

export const loginDealer = createAsyncThunk(
  'dealer/login',
    async ({ email, password, baseUrl }: { email: string; password: string; baseUrl: string }, { rejectWithValue }) => {
        try {
            const response = await fetch(`${baseUrl}/dealer/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (data.status === 'success') {
                return data.data as DealerData;
            } else {
                return rejectWithValue(data.message || 'Login failed');
            }
        } catch (error) {
            return rejectWithValue('Failed to connect to server');
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setDealer: (state, action: PayloadAction<DealerData>) => {
            state.dealer = action.payload;
            state.isAuthenticated = true;
            state.error = null;
        },
        logout: (state) => {
            state.dealer = null;
            state.isAuthenticated = false;
            state.error = null;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginDealer.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginDealer.fulfilled, (state, action) => {
                state.loading = false;
                state.dealer = action.payload;
                state.isAuthenticated = true;
            })
            .addCase(loginDealer.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(clearPinVerification, (state) => {
                // Clear PIN verification when user logs out
            });
    },
});

export const { setDealer, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
