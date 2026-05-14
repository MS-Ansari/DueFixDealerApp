import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../index';

export interface Key {
    id?: number;
    key_code: string;
    status?: string;
    activation?: number;
    created_at?: string;
}

export interface User {
    id?: number;
    dealer_id: number;
    name: string;
    phone: string;
    email: string;
    state?: string | null;
    city?: string | null;
    state_id?: number | null;
    city_id?: number | null;
    address?: string | null;
    emi_day?: number | null;
    emi_amount?: number | null;
    imei?: string | null;
    device_name?: string | null;
    status?: 'locked' | 'unlocked' | 'pending' | string;
    last_key_code?: string | null;
    last_action?: string | null;
    last_action_at?: string | null;
    visibility?: number;
    is_remove?: number | null;
    fcm_token?: string | null;
    doc_1?: string | null;
    doc_2?: string | null;
    created_at?: string;
    updated_at?: string;
}

interface UsersState {
    users: User[];
    selectedUser: User | null;
    unusedKeys: Key[];
    loading: boolean;
    error: string | null;
    successMessage: string | null;
}

const initialState: UsersState = {
    users: [],
    selectedUser: null,
    unusedKeys: [],
    loading: false,
    error: null,
    successMessage: null,
};

// Async thunk to fetch users
export const fetchUsers = createAsyncThunk(
    'users/fetchUsers',
    async (dealerId: number, { getState, rejectWithValue }) => {
        console.log('=== THUNK: fetchUsers STARTED ===');
        console.log('Dealer ID:', dealerId);
        
        try {
            const state = getState() as RootState;
            const baseUrl = state.apiConfig.baseUrl;
            const url = `${baseUrl}/get-all-users`;
            console.log('API URL:', url);

            const response = await fetch(`${url}?dealer_id=${dealerId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            console.log('Response Status:', response.status);
            const data = await response.json();
            console.log('API Response:', JSON.stringify(data, null, 2));

            // Handle both wrapped and unwrapped responses
            if (data.status === true || data.status === 'success') {
                return data.data as User[];
            } else if (Array.isArray(data)) {
                // Direct array response
                return data as User[];
            } else if (data.users && Array.isArray(data.users)) {
                return data.users as User[];
            } else {
                return rejectWithValue(data.message || 'Failed to fetch users');
            }
        } catch (error: any) {
            console.error('fetchUsers ERROR:', error);
            return rejectWithValue(error.message || 'Network error occurred');
        }
    }
);

// Async thunk to create a new user
export const createUser = createAsyncThunk(
    'users/createUser',
    async (userData: Omit<User, 'id' | 'created_at' | 'updated_at'>, { getState, rejectWithValue }) => {
        console.log('=== THUNK: createUser STARTED ===');
        console.log('UserData received:', JSON.stringify(userData, null, 2));
        
        try {
            const state = getState() as RootState;
            const baseUrl = state.apiConfig.baseUrl;
            
            console.log('API Base URL from Redux:', baseUrl);
            console.log('Full API URL:', `${baseUrl}/create-user`);

            const response = await fetch(`${baseUrl}/create-user`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            console.log('API Response Status:', response.status);
            console.log('API Response OK:', response.ok);

            // Check if response is not OK (404, 500, etc.)
            if (!response.ok) {
                const text = await response.text();
                console.error('API Error Response (HTML):', text.substring(0, 200));
                return rejectWithValue(`Server error ${response.status}: Endpoint not found or server error`);
            }

            const contentType = response.headers.get('content-type');
            console.log('Content-Type:', contentType);

            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Non-JSON response:', text.substring(0, 200));
                return rejectWithValue('Server returned non-JSON response. Check API URL.');
            }

            const data = await response.json();
            console.log('API Response Data:', JSON.stringify(data, null, 2));

            // Handle both boolean true and string 'success'
            if (data.status === true || data.status === 'success') {
                console.log('User created successfully!');
                return data.data as User;
            } else {
                console.error('API returned error:', data.message);
                return rejectWithValue(data.message || 'Failed to create user');
            }
        } catch (error: any) {
            console.error('THUNK ERROR:', error);
            console.error('Error message:', error.message);
            return rejectWithValue(error.message || 'Network error occurred');
        }
    }
);

// Async thunk to update user
export const updateUser = createAsyncThunk(
    'users/updateUser',
    async (userData: Partial<User> & { id: number }, { getState, rejectWithValue }) => {
        try {
            const state = getState() as RootState;
            const baseUrl = state.apiConfig.baseUrl;

            const response = await fetch(`${baseUrl}/dealer/update-user/${userData.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            const data = await response.json();

            if (data.status === 'success') {
                return data.data as User;
            } else {
                return rejectWithValue(data.message || 'Failed to update user');
            }
        } catch (error) {
            return rejectWithValue('Network error occurred');
        }
    }
);

// Async thunk to delete user
export const deleteUser = createAsyncThunk(
    'users/deleteUser',
    async (userId: number, { getState, rejectWithValue }) => {
        try {
            const state = getState() as RootState;
            const baseUrl = state.apiConfig.baseUrl;

            const response = await fetch(`${baseUrl}/dealer/delete-user/${userId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const data = await response.json();

            if (data.status === 'success') {
                return userId;
            } else {
                return rejectWithValue(data.message || 'Failed to delete user');
            }
        } catch (error) {
            return rejectWithValue('Network error occurred');
        }
    }
);

// Async thunk to fetch unused keys
export const fetchUnusedKeys = createAsyncThunk(
    'users/fetchUnusedKeys',
    async (dealerId: number, { getState, rejectWithValue }) => {
        console.log('=== THUNK: fetchUnusedKeys STARTED ===');
        console.log('Dealer ID:', dealerId);

        try {
            const state = getState() as RootState;
            const baseUrl = state.apiConfig.baseUrl;
            const url = `${baseUrl}/get-all-keys-unused/${dealerId}`;
            console.log('API URL:', url);

            const response = await fetch(url, { 
                method: 'GET',
                headers: { 'Content-Type': 'application/json' }
            });
            console.log('Response Status:', response.status);

            const data = await response.json();
            console.log('API Response:', JSON.stringify(data, null, 2));

            if (data.status === true || data.status === 'success') {
                return data.data as Key[];
            } else if (Array.isArray(data)) {
                return data as Key[];
            } else if (data.keys && Array.isArray(data.keys)) {
                return data.keys as Key[];
            } else {
                return rejectWithValue(data.message || 'Failed to fetch unused keys');
            }
        } catch (error: any) {
            console.error('fetchUnusedKeys ERROR:', error);
            return rejectWithValue(error.message || 'Network error occurred');
        }
    }
);

// Async thunk to assign key to user
export const assignKey = createAsyncThunk(
    'users/assignKey',
    async ({ userId, keyCode }: { userId: number; keyCode: string }, { getState, rejectWithValue }) => {
        console.log('=== THUNK: assignKey STARTED ===');
        console.log('User ID:', userId, 'Key Code:', keyCode);

        try {
            const state = getState() as RootState;
            const baseUrl = state.apiConfig.baseUrl;
            const url = `${baseUrl}/assign-key`;
            console.log('API URL:', url);

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ user_id: userId, key_code: keyCode }),
            });

            console.log('Response Status:', response.status);
            const data = await response.json();
            console.log('API Response:', JSON.stringify(data, null, 2));

            if (data.status === true || data.status === 'success') {
                return { userId, keyCode, message: data.message };
            } else if (data.message && data.message.toLowerCase().includes('succes')) {
                return { userId, keyCode, message: data.message };
            } else {
                return rejectWithValue(data.message || 'Failed to assign key');
            }
        } catch (error: any) {
            console.error('assignKey ERROR:', error);
            return rejectWithValue(error.message || 'Network error occurred');
        }
    }
);

// Async thunk to force unlock a user's device
export const forceUnlockUser = createAsyncThunk(
    '/force-unlock',
    async (userId: number, { getState, rejectWithValue }) => {
        console.log('=== THUNK: forceUnlockUser STARTED ===');
        console.log('User ID:', userId);

        try {
            const state = getState() as RootState;
            const baseUrl = state.apiConfig.baseUrl;
            const url = `${baseUrl}/force-unlock`;
            console.log('API URL:', url);

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ user_id: userId }),
            });

            console.log('Response Status:', response.status);

            if (!response.ok) {
                const text = await response.text();
                console.error('API Error Response (non-OK):', text.substring(0, 200));
                return rejectWithValue(`Server error ${response.status}: Endpoint not found or server error`);
            }

            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Non-JSON response:', text.substring(0, 200));
                return rejectWithValue('Server returned non-JSON response. Check API URL.');
            }

            const data = await response.json();
            console.log('API Response:', JSON.stringify(data, null, 2));

            if (data.status === true || data.status === 'success') {
                return { userId, message: data.message };
            } else {
                return rejectWithValue(data.message || 'Failed to unlock device');
            }
        } catch (error: any) {
            console.error('forceUnlockUser ERROR:', error);
            return rejectWithValue(error.message || 'Network error occurred');
        }
    }
);

// Async thunk to force lock a user's device
export const forceLockUser = createAsyncThunk(
    '/force-lock',
    async (userId: number, { getState, rejectWithValue }) => {
        console.log('=== THUNK: forceLockUser STARTED ===');
        console.log('User ID:', userId);

        try {
            const state = getState() as RootState;
            const baseUrl = state.apiConfig.baseUrl;
            const url = `${baseUrl}/force-lock`;
            console.log('API URL:', url);

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ user_id: userId }),
            });

            console.log('Response Status:', response.status);

            if (!response.ok) {
                const text = await response.text();
                console.error('API Error Response (non-OK):', text.substring(0, 200));
                return rejectWithValue(`Server error ${response.status}: Endpoint not found or server error`);
            }

            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Non-JSON response:', text.substring(0, 200));
                return rejectWithValue('Server returned non-JSON response. Check API URL.');
            }

            const data = await response.json();
            console.log('API Response:', JSON.stringify(data, null, 2));

            if (data.status === true || data.status === 'success') {
                return { userId, message: data.message };
            } else {
                return rejectWithValue(data.message || 'Failed to lock device');
            }
        } catch (error: any) {
            console.error('forceLockUser ERROR:', error);
            return rejectWithValue(error.message || 'Network error occurred');
        }
    }
);

// Async thunk to fetch user by ID
export const fetchUserById = createAsyncThunk(
    'users/fetchUserById',
    async (userId: number, { getState, rejectWithValue }) => {
        console.log('=== THUNK: fetchUserById STARTED ===');
        console.log('User ID:', userId);

        try {
            const state = getState() as RootState;
            const baseUrl = state.apiConfig.baseUrl;
            const url = `${baseUrl}/get-user-by-id/${userId}`;
            console.log('API URL:', url);

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            console.log('Response Status:', response.status);

            if (!response.ok) {
                const text = await response.text();
                console.error('API Error Response (non-OK):', text.substring(0, 200));
                return rejectWithValue(`Server error ${response.status}: Endpoint not found or server error`);
            }

            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Non-JSON response:', text.substring(0, 200));
                return rejectWithValue('Server returned non-JSON response. Check API URL.');
            }

            const data = await response.json();
            console.log('API Response:', JSON.stringify(data, null, 2));

            // Handle both wrapped and unwrapped responses
            if (data.status === true || data.status === 'success') {
                return data.data as User;
            } else if (data.id) {
                // Direct user object response
                return data as User;
            } else {
                return rejectWithValue(data.message || 'Failed to fetch user details');
            }
        } catch (error: any) {
            console.error('fetchUserById ERROR:', error);
            return rejectWithValue(error.message || 'Network error occurred');
        }
    }
);

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        clearSuccessMessage: (state) => {
            state.successMessage = null;
        },
        resetUsers: (state) => {
            state.users = [];
            state.selectedUser = null;
            state.error = null;
            state.successMessage = null;
        },
        setSelectedUser: (state, action: PayloadAction<User | null>) => {
            state.selectedUser = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch Users
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Create User
            .addCase(createUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.successMessage = null;
            })
            .addCase(createUser.fulfilled, (state, action: PayloadAction<User>) => {
                state.loading = false;
                state.users.unshift(action.payload);
                state.successMessage = 'User created successfully!';
            })
            .addCase(createUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Update User
            .addCase(updateUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.successMessage = null;
            })
            .addCase(updateUser.fulfilled, (state, action: PayloadAction<User>) => {
                state.loading = false;
                const index = state.users.findIndex(u => u.id === action.payload.id);
                if (index !== -1) {
                    state.users[index] = action.payload;
                }
                state.successMessage = 'User updated successfully!';
            })
            .addCase(updateUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Delete User
            .addCase(deleteUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteUser.fulfilled, (state, action: PayloadAction<number>) => {
                state.loading = false;
                state.users = state.users.filter(u => u.id !== action.payload);
                state.successMessage = 'User deleted successfully!';
            })
            .addCase(deleteUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Fetch User by ID
            .addCase(fetchUserById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUserById.fulfilled, (state, action: PayloadAction<User>) => {
                state.loading = false;
                state.selectedUser = action.payload;
            })
            .addCase(fetchUserById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Assign Key
            .addCase(assignKey.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(assignKey.fulfilled, (state, action: PayloadAction<{ userId: number; keyCode: string; message: string }>) => {
                state.loading = false;
                if (state.selectedUser && state.selectedUser.id === action.payload.userId) {
                    state.selectedUser.last_key_code = action.payload.keyCode;
                }
                state.successMessage = action.payload.message || 'Key assigned successfully!';
            })
            .addCase(assignKey.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Fetch Unused Keys
            .addCase(fetchUnusedKeys.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUnusedKeys.fulfilled, (state, action: PayloadAction<Key[]>) => {
                state.loading = false;
                state.unusedKeys = action.payload;
            })
            .addCase(fetchUnusedKeys.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Force Unlock User
            .addCase(forceUnlockUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(forceUnlockUser.fulfilled, (state, action: PayloadAction<{ userId: number; message: string }>) => {
                state.loading = false;
                if (state.selectedUser && state.selectedUser.id === action.payload.userId) {
                    state.selectedUser.status = 'unlocked';
                }
                state.successMessage = action.payload.message || 'Device unlocked successfully!';
            })
            .addCase(forceUnlockUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Force Lock User
            .addCase(forceLockUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(forceLockUser.fulfilled, (state, action: PayloadAction<{ userId: number; message: string }>) => {
                state.loading = false;
                if (state.selectedUser && state.selectedUser.id === action.payload.userId) {
                    state.selectedUser.status = 'locked';
                }
                state.successMessage = action.payload.message || 'Device locked successfully!';
            })
            .addCase(forceLockUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearError, clearSuccessMessage, resetUsers, setSelectedUser } = usersSlice.actions;
export default usersSlice.reducer;
