import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StatusBar,
    Alert,
    ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../hooks';
import { loginDealer, clearError } from '../store/slices';

const LoginScreen: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useAppDispatch();
    const { loading, error } = useAppSelector((state) => state.auth);
    const baseUrl = useAppSelector((state) => state.apiConfig.baseUrl);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        if (error) {
            Alert.alert('Login Failed', error);
            dispatch(clearError());
        }
    }, [error, dispatch]);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please enter email and password');
            return;
        }

        dispatch(loginDealer({ email, password, baseUrl }));
    };

    return (
        <View className="flex-1 bg-black">
            <StatusBar barStyle="light-content" backgroundColor="#000" />

            {/* Header */}
            <LinearGradient
                colors={['#FFF3B0', '#FFD700', '#C5A100']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="px-5 pb-10 rounded-b-[30px]"
                style={{ paddingTop: insets.top + 40 }}
            >
                <Text className="text-[28px] font-bold text-black">Pay Block</Text>
                <Text className="text-sm text-[#3a2f00] mt-1">Security at your fingertips</Text>
            </LinearGradient>

            {/* Login Form */}
            <View className="mt-10 px-5">
                <Text className="text-2xl font-bold text-gold mb-2">Dealer Login</Text>
                <Text className="text-sm text-[#aaa] mb-8">Enter your credentials to continue</Text>

                <View className="mb-5">
                    <Text className="text-xs text-gold font-semibold mb-2 uppercase tracking-widest">Email</Text>
                    <TextInput
                        className="bg-dark-100 rounded-xl px-4 py-3.5 text-white border border-gold text-[15px]"
                        placeholder="Enter your email"
                        placeholderTextColor="#666"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                <View className="mb-5">
                    <Text className="text-xs text-gold font-semibold mb-2 uppercase tracking-widest">Password</Text>
                    <TextInput
                        className="bg-dark-100 rounded-xl px-4 py-3.5 text-white border border-gold text-[15px]"
                        placeholder="Enter your password"
                        placeholderTextColor="#666"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                </View>

                <TouchableOpacity
                    className="mt-5 bg-gold py-4 rounded-2xl items-center"
                    onPress={handleLogin}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#000" />
                    ) : (
                        <Text className="text-black font-bold text-base">Login</Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default LoginScreen;
