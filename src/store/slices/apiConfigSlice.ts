import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ApiConfigState {
    baseUrl: string;
    timeout: number;
    headers: Record<string, string>;
}

const initialState: ApiConfigState = {
    baseUrl: 'https://www.duefix.com/api',
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
};

const apiConfigSlice = createSlice({
    name: 'apiConfig',
    initialState,
    reducers: {
        setBaseUrl: (state, action: PayloadAction<string>) => {
            state.baseUrl = action.payload;
        },
        setTimeout: (state, action: PayloadAction<number>) => {
            state.timeout = action.payload;
        },
        setHeader: (state, action: PayloadAction<{ key: string; value: string }>) => {
            state.headers[action.payload.key] = action.payload.value;
        },
        removeHeader: (state, action: PayloadAction<string>) => {
            delete state.headers[action.payload];
        },
        resetConfig: (state) => {
            state.baseUrl = initialState.baseUrl;
            state.timeout = initialState.timeout;
            state.headers = { ...initialState.headers };
        },
        updateConfig: (state, action: PayloadAction<Partial<ApiConfigState>>) => {
            return { ...state, ...action.payload };
        },
    },
});

export const { setBaseUrl, setTimeout, setHeader, removeHeader, resetConfig, updateConfig } = apiConfigSlice.actions;
export default apiConfigSlice.reducer;
