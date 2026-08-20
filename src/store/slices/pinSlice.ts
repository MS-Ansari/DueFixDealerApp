import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PinState {
    isPinSet: boolean;
    isPinVerified: boolean;
    pin: string | null;
}

const initialState: PinState = {
    isPinSet: false,
    isPinVerified: false,
    pin: null,
};

const pinSlice = createSlice({
    name: 'pin',
    initialState,
    reducers: {
        setPin: (state, action: PayloadAction<string>) => {
            state.pin = action.payload;
            state.isPinSet = true;
        },
        verifyPin: (state, action: PayloadAction<boolean>) => {
            state.isPinVerified = action.payload;
        },
        resetPin: (state) => {
            state.pin = null;
            state.isPinSet = false;
            state.isPinVerified = false;
        },
        clearPinVerification: (state) => {
            state.isPinVerified = false;
        },
    },
});

export const { setPin, verifyPin, resetPin, clearPinVerification } = pinSlice.actions;
export default pinSlice.reducer;
