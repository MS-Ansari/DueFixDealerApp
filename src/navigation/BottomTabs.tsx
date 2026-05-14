import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator, BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Screens
import DashboardScreen from '../screens/DashboardScreen';
import UsersStack from './UsersStack';
import DevicesScreen from '../screens/DevicesScreen';
import QRScannerScreen from '../screens/QRScannerScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const CustomTabBarButton = ({ children, onPress }: BottomTabBarButtonProps) => (
    <TouchableOpacity
        style={{
            top: -20,
            justifyContent: 'center',
            alignItems: 'center',
            ...styles.shadow,
        }}
        onPress={onPress}
        activeOpacity={0.8}
    >
        <View
            style={{
                width: 65,
                height: 65,
                borderRadius: 35,
                backgroundColor: '#FFD700',
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: 3,
                borderColor: '#000',
            }}
        >
            {children}
        </View>
    </TouchableOpacity>
);

const BottomTabs: React.FC = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: true,
                tabBarStyle: {
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: '#111',
                    borderTopWidth: 1,
                    borderTopColor: '#FFD70030',
                    elevation: 0,
                    height: 70,
                    paddingBottom: 10,
                },
                tabBarActiveTintColor: '#FFD700',
                tabBarInactiveTintColor: '#666',
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                    marginTop: -5,
                },
            }}
        >
            <Tab.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    tabBarIcon: ({ color, size, focused }) => (
                        <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
                            <Icon name="view-dashboard" size={22} color={color} />
                        </View>
                    ),
                }}
            />
            <Tab.Screen
                name="Users"
                component={UsersStack}
                options={{
                    tabBarIcon: ({ color, size, focused }) => (
                        <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
                            <Icon name="account-group" size={22} color={color} />
                        </View>
                    ),
                }}
            />
            <Tab.Screen
                name="QRScanner"
                component={QRScannerScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="qrcode-scan" size={30} color="#000" />
                    ),
                    tabBarButton: (props) => (
                        <CustomTabBarButton {...props} />
                    ),
                    tabBarLabel: () => null,
                }}
            />
            <Tab.Screen
                name="Devices"
                component={DevicesScreen}
                options={{
                    tabBarIcon: ({ color, size, focused }) => (
                        <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
                            <Icon name="cellphone-lock" size={22} color={color} />
                        </View>
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size, focused }) => (
                        <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
                            <Icon name="account-circle" size={22} color={color} />
                        </View>
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 5,
    },
    activeIconContainer: {
        backgroundColor: '#FFD70020',
        borderWidth: 1,
        borderColor: '#FFD700',
    },
    shadow: {
        shadowColor: '#FFD700',
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 8,
    },
});

export default BottomTabs;
