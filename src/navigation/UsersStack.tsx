import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UsersScreen from '../screens/UsersScreen';
import AddUserScreen from '../screens/AddUserScreen';
import UserDetailsScreen from '../screens/UserDetailsScreen';
import AssignKeyScreen from '../screens/AssignKeyScreen';

const Stack = createNativeStackNavigator();

const UsersStack: React.FC = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="UsersList" component={UsersScreen} />
            <Stack.Screen name="AddUser" component={AddUserScreen} />
            <Stack.Screen name="UserDetails" component={UserDetailsScreen} />
            <Stack.Screen name="AssignKey" component={AssignKeyScreen} />
        </Stack.Navigator>
    );
};

export default UsersStack;
