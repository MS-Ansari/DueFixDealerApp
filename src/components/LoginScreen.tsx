// import React, { useState, useEffect } from 'react';
// import {
//     View,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     StatusBar,
//     Alert,
//     ActivityIndicator,
//     KeyboardAvoidingView,
//     Platform,
//     ScrollView,
//     Dimensions
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useAppDispatch, useAppSelector } from '../hooks';
// import { loginDealer, clearError } from '../store/slices';

// const { width } = Dimensions.get('window');

// const LoginScreen: React.FC = () => {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const dispatch = useAppDispatch();
//     const { loading, error } = useAppSelector((state) => state.auth);
//     const baseUrl = useAppSelector((state) => state.apiConfig.baseUrl);
//     const insets = useSafeAreaInsets();

//     useEffect(() => {
//         if (error) {
//             Alert.alert('Login Failed', error);
//             dispatch(clearError());
//         }
//     }, [error, dispatch]);

//     const handleLogin = async () => {
//         if (!email || !password) {
//             Alert.alert('Error', 'Please enter email and password');
//             return;
//         }
//         dispatch(loginDealer({ email, password, baseUrl }));
//     };

//     return (
//         <KeyboardAvoidingView 
//             behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//             className="flex-1 bg-black"
//         >
//             <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            
//             <ScrollView contentContainerStyle={{ flexGrow: 1 }} bounces={false}>
//                 {/* --- Fancy Curved Header --- */}
//                 <View className="overflow-hidden">
//                     <LinearGradient
//                         colors={['#FFF3B0', '#FFD700', '#C5A100']}
//                         start={{ x: 0, y: 0 }}
//                         end={{ x: 1, y: 1 }}
//                         style={{
//                             paddingTop: insets.top + 60,
//                             paddingBottom: 80,
//                             borderBottomLeftRadius: width * 0.15,
//                             borderBottomRightRadius: width * 0.15,
//                             transform: [{ scaleX: 1.2 }], // Creates a deeper elliptical curve
//                         }}
//                         className="items-center justify-center px-10"
//                     >
//                         <View style={{ transform: [{ scaleX: 0.83 }] }} className="items-center">
//                             <View className="w-20 h-20 bg-black/10 rounded-full items-center justify-center mb-4 border border-black/5">
//                                 <Text className="text-4xl">🔐</Text> 
//                             </View>
//                             <Text className="text-[32px] font-extrabold text-black tracking-tighter">Due Fix</Text>
//                             <View className="h-1 w-10 bg-black/20 rounded-full mt-1" />
//                             <Text className="text-sm font-medium text-[#3a2f00] mt-2 uppercase tracking-[2px]">
//                                 Premium Security
//                             </Text>
//                         </View>
//                     </LinearGradient>
//                 </View>

//                 {/* --- Form Container --- */}
//                 <View className="flex-1 px-8 pt-10">
//                     <Text className="text-3xl font-bold text-white mb-2">Welcome Back</Text>
//                     <Text className="text-gray-400 text-[15px] mb-8">Login to manage your dealer account</Text>

//                     {/* Email Input */}
//                     <View className="mb-6">
//                         <Text className="text-gold text-[12px] font-bold mb-2 ml-1 uppercase tracking-widest opacity-80">
//                             Email Address
//                         </Text>
//                         <TextInput
//                             className="bg-[#1a1a1a] rounded-2xl px-5 py-4 text-white border border-[#333] focus:border-gold text-[16px]"
//                             placeholder="example@mail.com"
//                             placeholderTextColor="#555"
//                             value={email}
//                             onChangeText={setEmail}
//                             keyboardType="email-address"
//                             autoCapitalize="none"
//                         />
//                     </View>

//                     {/* Password Input */}
//                     <View className="mb-4">
//                         <Text className="text-gold text-[12px] font-bold mb-2 ml-1 uppercase tracking-widest opacity-80">
//                             Password
//                         </Text>
//                         <TextInput
//                             className="bg-[#1a1a1a] rounded-2xl px-5 py-4 text-white border border-[#333] focus:border-gold text-[16px]"
//                             placeholder="••••••••"
//                             placeholderTextColor="#555"
//                             value={password}
//                             onChangeText={setPassword}
//                             secureTextEntry
//                         />
//                     </View>

//                     <TouchableOpacity className="align-self-end mb-8">
//                         <Text className="text-gold/70 text-right font-medium">Forgot Password?</Text>
//                     </TouchableOpacity>

//                     {/* Login Button */}
//                     <TouchableOpacity
//                         activeOpacity={0.8}
//                         onPress={handleLogin}
//                         disabled={loading}
//                         className="shadow-xl shadow-gold/20"
//                     >
//                         <LinearGradient
//                             colors={['#FFD700', '#C5A100']}
//                             className="py-4 rounded-2xl items-center shadow-lg"
//                         >
//                             {loading ? (
//                                 <ActivityIndicator color="#000" />
//                             ) : (
//                                 <Text className="text-black font-bold text-lg tracking-wide">SIGN IN</Text>
//                             )}
//                         </LinearGradient>
//                     </TouchableOpacity>

//                     <View className="mt-10 items-center">
//                         <Text className="text-gray-500 text-sm">
//                             Powered by <Text className="text-gold font-bold">Due Fix Security Systems</Text>
//                         </Text>
//                     </View>
//                 </View>
//             </ScrollView>
//         </KeyboardAvoidingView>
//     );
// };

// export default LoginScreen;/


import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StatusBar,
    Alert,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Dimensions,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../hooks';
import { loginDealer, clearError } from '../store/slices';
{/* NEW */}
import { Image } from 'react-native';
const { width } = Dimensions.get('window');

const COLORS = {
    primary: '#D4AF37',
    tertiary: '#C5A028',
    secondary: '#1A1A1A',
    neutral: '#0D0D0D',
    textPrimary: '#F5E6B3',
    border: '#2A2A2A',
};

const LoginScreen: React.FC = ({ navigation }: any) => {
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
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1"
            style={{ backgroundColor: COLORS.neutral }}
        >
            <StatusBar
                barStyle="light-content"
                backgroundColor={COLORS.neutral}
            />

            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
                bounces={false}
            >
                {/* HEADER */}
                <View className="overflow-hidden">
                    <View
                        style={{
                            backgroundColor: COLORS.primary,
                            paddingTop: insets.top + 55,
                            paddingBottom: 75,
                            borderBottomLeftRadius: width * 0.15,
                            borderBottomRightRadius: width * 0.15,
                            transform: [{ scaleX: 1.15 }],
                        }}
                        className="items-center justify-center px-10"
                    >
                        <View
                            style={{ transform: [{ scaleX: 0.87 }] }}
                            className="items-center"
                        >
                            <View
    style={{
        width: 95,
        height: 95,
        borderRadius: 50,
        backgroundColor: 'rgba(0,0,0,0.08)',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    }}
    className="items-center justify-center mb-4 overflow-hidden"
>
    <Image
        source={require('../assets/duefix-logo.jpeg')}
        style={{
            width: 93,
            height: 93,
            resizeMode: 'contain',
        }}
    />
</View>

                            <Text
                                style={{ color: '#111' }}
                                className="text-[34px] font-extrabold tracking-tight"
                            >
                                Due Fix
                            </Text>

                            <View
                                style={{
                                    height: 4,
                                    width: 45,
                                    borderRadius: 10,
                                    backgroundColor: 'rgba(0,0,0,0.25)',
                                    marginTop: 8,
                                }}
                            />

                            <Text
                                style={{ color: '#3A2F00' }}
                                className="text-sm font-semibold mt-3 uppercase tracking-[2px]"
                            >
                                Premium Security
                            </Text>
                        </View>
                    </View>
                </View>

                {/* FORM */}
                <View className="flex-1 px-7 pt-10">
                    <Text
                        style={{ color: COLORS.textPrimary }}
                        className="text-3xl font-bold mb-2"
                    >
                        Welcome Back
                    </Text>

                    <Text
                        style={{ color: '#8A8A8A' }}
                        className="text-[15px] mb-8"
                    >
                        Login to manage your dealer account
                    </Text>

                    {/* EMAIL */}
                    <View className="mb-6">
                        <Text
                            style={{ color: COLORS.primary }}
                            className="text-[12px] font-bold mb-2 ml-1 uppercase tracking-widest"
                        >
                            Email Address
                        </Text>

                        <TextInput
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            placeholder="example@mail.com"
                            placeholderTextColor="#666"
                            style={{
                                backgroundColor: COLORS.secondary,
                                borderColor: COLORS.border,
                                color: '#FFF',
                                borderWidth: 1,
                                borderRadius: 18,
                                paddingHorizontal: 18,
                                paddingVertical: 16,
                                fontSize: 16,
                            }}
                        />
                    </View>

                    {/* PASSWORD */}
                    <View className="mb-4">
                        <Text
                            style={{ color: COLORS.primary }}
                            className="text-[12px] font-bold mb-2 ml-1 uppercase tracking-widest"
                        >
                            Password
                        </Text>

                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            placeholder="••••••••"
                            placeholderTextColor="#666"
                            style={{
                                backgroundColor: COLORS.secondary,
                                borderColor: COLORS.border,
                                color: '#FFF',
                                borderWidth: 1,
                                borderRadius: 18,
                                paddingHorizontal: 18,
                                paddingVertical: 16,
                                fontSize: 16,
                            }}
                        />
                    </View>

                    {/* FORGOT PASSWORD */}
                    <TouchableOpacity 
                        className="self-end mb-8"
                        onPress={() => navigation.navigate('ForgotPassword')}
                    >
                        <Text
                            style={{ color: COLORS.primary }}
                            className="font-medium opacity-80"
                        >
                            Forgot Password?
                        </Text>
                    </TouchableOpacity>

                    {/* LOGIN BUTTON */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={handleLogin}
                        disabled={loading}
                        style={{
                            backgroundColor: COLORS.primary,
                            paddingVertical: 16,
                            borderRadius: 18,
                            alignItems: 'center',
                            shadowColor: COLORS.primary,
                            shadowOpacity: 0.25,
                            shadowRadius: 10,
                            elevation: 5,
                        }}
                    >
                        {loading ? (
                            <ActivityIndicator color="#000" />
                        ) : (
                            <Text className="text-black font-bold text-lg tracking-wide">
                                SIGN IN
                            </Text>
                        )}
                    </TouchableOpacity>

                    {/* FOOTER */}
                    <View className="mt-10 items-center">
                        <Text
                            style={{ color: '#666' }}
                            className="text-sm"
                        >
                            Powered by{' '}
                            <Text
                                style={{ color: COLORS.primary }}
                                className="font-bold"
                            >
                                Due Fix Security Systems
                            </Text>
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default LoginScreen;