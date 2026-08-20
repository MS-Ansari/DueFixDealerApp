// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { Provider } from 'react-redux';
// import { PersistGate } from 'redux-persist/integration/react';
// import { store, persistor } from './src/store';
// import LoginScreen from './src/components/LoginScreen';
// import DrawerNavigator from './src/navigation/DrawerNavigator';
// import { useAppSelector } from './src/hooks';

// import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
// import OtpVerificationScreen from './src/screens/OtpVerificationScreen';
// import ResetPasswordScreen from './src/screens/ResetPasswordScreen';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const Stack = createNativeStackNavigator();

// const Navigation = () => {
//     const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
//     const isPinVerified = useAppSelector((state) => state.pin.isPinVerified);
//     const [hasPin, setHasPin] = React.useState(false);

//     React.useEffect(() => {
//         checkPinExists();
//     }, []);

//     const checkPinExists = async () => {
//         const pin = await AsyncStorage.getItem('APP_PIN');
//         setHasPin(!!pin);
//     };

//     return (
//         <NavigationContainer>
//             <Stack.Navigator screenOptions={{ headerShown: false }}>
//                 {!isPinVerified ? (
//                     <>
//                         <Stack.Screen name="PinScreen" component={PinScreen} />
//                         <Stack.Screen name="ForgotPin" component={ForgotPinScreen} />
//                     </>
//                 ) : (
//                     <>
//                         {!isAuthenticated ? (
//                             <>
//                                 <Stack.Screen name="Login" component={LoginScreen} />
//                                 <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
//                                 <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
//                                 <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
//                             </>
//                         ) : (
//                             <Stack.Screen name="MainApp" component={DrawerNavigator} />
//                         )}
//                     </>
//                 )}
//             </Stack.Navigator>
//         </NavigationContainer>
//     );
// };

// const App = () => {
//     return (
//         <Provider store={store}>
//             <PersistGate loading={null} persistor={persistor}>
//                 <SafeAreaProvider>
//                     <Navigation />
//                 </SafeAreaProvider>
//             </PersistGate>
//         </Provider>
//     );
// };

// export default App;



// // import React from 'react';
// // import { NavigationContainer } from '@react-navigation/native';
// // import { createNativeStackNavigator } from '@react-navigation/native-stack';
// // import { SafeAreaProvider } from 'react-native-safe-area-context';
// // import { Provider } from 'react-redux';
// // import { PersistGate } from 'redux-persist/integration/react';
// // import { store, persistor } from './src/store';
// // import LoginScreen from './src/components/LoginScreen';
// // import DrawerNavigator from './src/navigation/DrawerNavigator';
// // import { useAppSelector } from './src/hooks';
// // import PinScreen from './src/screens/PinScreen';
// // const Stack = createNativeStackNavigator();

// // const Navigation = () => {
// //     const isAuthenticated = useAppSelector(
// //         (state) => state.auth.isAuthenticated
// //     );

// //     return (
// //         <NavigationContainer>
// //             <Stack.Navigator screenOptions={{ headerShown: false }}>

// //                 {!isAuthenticated ? (

// //                     <Stack.Screen
// //                         name="Login"
// //                         component={LoginScreen}
// //                     />

// //                 ) : (

// //                     <>
// //                         <Stack.Screen
// //                             name="PinScreen"
// //                             component={PinScreen}
// //                         />

// //                         <Stack.Screen
// //                             name="MainApp"
// //                             component={DrawerNavigator}
// //                         />
// //                     </>

// //                 )}

// //             </Stack.Navigator>
// //         </NavigationContainer>
// //     );
// // };
// // const App = () => {
// //     return (
// //         <Provider store={store}>
// //             <PersistGate loading={null} persistor={persistor}>
// //                 <SafeAreaProvider>
// //                     <Navigation />
// //                 </SafeAreaProvider>
// //             </PersistGate>
// //         </Provider>
// //     );
// // };

// // export default App;



import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/store';
import LoginScreen from './src/components/LoginScreen';
import DrawerNavigator from './src/navigation/DrawerNavigator';
import { useAppSelector } from './src/hooks';

import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import OtpVerificationScreen from './src/screens/OtpVerificationScreen';
import ResetPasswordScreen from './src/screens/ResetPasswordScreen';

const Stack = createNativeStackNavigator();

const Navigation = () => {
    const isAuthenticated = useAppSelector(
        (state) => state.auth.isAuthenticated
    );

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {!isAuthenticated ? (
                    <>
                        <Stack.Screen
                            name="Login"
                            component={LoginScreen}
                        />
                        <Stack.Screen
                            name="ForgotPassword"
                            component={ForgotPasswordScreen}
                        />
                        <Stack.Screen
                            name="OtpVerification"
                            component={OtpVerificationScreen}
                        />
                        <Stack.Screen
                            name="ResetPassword"
                            component={ResetPasswordScreen}
                        />
                    </>
                ) : (
                    <Stack.Screen
                        name="MainApp"
                        component={DrawerNavigator}
                    />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

const App = () => {
    return (
        <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
                <SafeAreaProvider>
                    <Navigation />
                </SafeAreaProvider>
            </PersistGate>
        </Provider>
    );
};

export default App;

// #endregion
