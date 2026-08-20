import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';

import authReducer from './slices/authSlice';
import usersReducer from './slices/usersSlice';
import apiConfigReducer from './slices/apiConfigSlice';
import pinReducer from './slices/pinSlice';

const persistConfig = {
    key: 'root_v3',  // Bumped key to invalidate old cache and switch to live API
    storage: AsyncStorage,
    whitelist: ['auth', 'apiConfig'],
};

const rootReducer = combineReducers({
    auth: authReducer,
    users: usersReducer,
    apiConfig: apiConfigReducer,
    pin: pinReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);

// Get the type of the root reducer
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
