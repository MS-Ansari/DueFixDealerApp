import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
    createDrawerNavigator,
    DrawerContentScrollView,
    DrawerItemList,
    DrawerContentComponentProps,
} from '@react-navigation/drawer';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import BottomTabs from './BottomTabs';
import { useAppSelector, useAppDispatch } from '../hooks';
import { logout } from '../store/slices';

// Screens for Drawer Items
import SettingsScreen from '../screens/SettingsScreen';
import HelpSupportScreen from '../screens/HelpSupportScreen';

const Drawer = createDrawerNavigator();

const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
    const insets = useSafeAreaInsets();
    const dispatch = useAppDispatch();
    const dealer = useAppSelector((state) => state.auth.dealer);

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <View style={styles.container}>
            {/* Header with Gradient */}
            <LinearGradient
                colors={['#FFF3B0', '#FFD700', '#C5A100']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.header, { paddingTop: insets.top + 20 }]}
            >
                <View style={styles.avatarContainer}>
                    <View style={styles.avatar}>
                        <Icon name="account" size={40} color="#000" />
                    </View>
                </View>
                <Text style={styles.name}>{dealer?.name || 'Dealer'}</Text>
                <Text style={styles.firm}>{dealer?.firm || ''}</Text>
                <Text style={styles.email}>{dealer?.email || ''}</Text>
            </LinearGradient>

            {/* Drawer Items */}
            <DrawerContentScrollView {...props} style={styles.scrollView}>
                <DrawerItemList {...props} />
            </DrawerContentScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Icon name="logout" size={22} color="#FFD700" />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
                <Text style={styles.version}>Version 1.0.0</Text>
            </View>
        </View>
    );
};

const DrawerNavigator: React.FC = () => {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerShown: false,
                drawerStyle: {
                    backgroundColor: '#000000',
                    width: 300,
                },
                drawerActiveBackgroundColor: '#FFD70020',
                drawerActiveTintColor: '#FFD700',
                drawerInactiveTintColor: '#888',
                drawerItemStyle: {
                    marginHorizontal: 10,
                    marginVertical: 4,
                    borderRadius: 12,
                },
                drawerLabelStyle: {
                    fontSize: 15,
                    fontWeight: '600',
                },
            }}
        >
            <Drawer.Screen
                name="HomeMain"
                component={BottomTabs}
                options={{
                    title: 'Home',
                    drawerIcon: ({ color, size }) => (
                        <Icon name="home" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    title: 'Settings',
                    drawerIcon: ({ color, size }) => (
                        <Icon name="cog" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="HelpSupport"
                component={HelpSupportScreen}
                options={{
                    title: 'Help & Support',
                    drawerIcon: ({ color, size }) => (
                        <Icon name="help-circle" size={size} color={color} />
                    ),
                }}
            />
        </Drawer.Navigator>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    header: {
        paddingBottom: 30,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
    },
    avatarContainer: {
        marginBottom: 15,
    },
    avatar: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#000',
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    firm: {
        fontSize: 14,
        color: '#3a2f00',
        marginTop: 2,
    },
    email: {
        fontSize: 12,
        color: '#3a2f00',
        marginTop: 4,
    },
    scrollView: {
        flex: 1,
        marginTop: 10,
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#222',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderRadius: 12,
        backgroundColor: '#111',
        borderWidth: 1,
        borderColor: '#FFD700',
        marginBottom: 15,
    },
    logoutText: {
        color: '#FFD700',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 15,
    },
    version: {
        color: '#555',
        fontSize: 12,
        textAlign: 'center',
    },
});

export default DrawerNavigator;
