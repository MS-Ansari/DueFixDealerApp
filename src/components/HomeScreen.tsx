import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useAppSelector, useAppDispatch } from '../hooks';
import { logout } from '../store/slices';

// --- Card Component ---
const DashboardCard = ({ title, value, icon, iconSet, isMetric }: { title: string; value?: string; icon?: string; iconSet?: 'material' | 'ionicons' | 'fontawesome'; isMetric?: boolean }) => (
    <TouchableOpacity
        className="bg-dark-100 rounded-2xl p-[18px] mb-4 flex-row items-center border border-gold"
        style={{ shadowColor: '#FFD700', shadowOpacity: 0.2, shadowRadius: 5, elevation: 5 }}
    >
        <View
            className="w-[50px] h-[50px] rounded-xl bg-dark-200 justify-center items-center mr-[15px] border border-gold"
            style={{ shadowColor: '#FFD700', shadowOpacity: 0.4, shadowRadius: 8 }}
        >
            {isMetric ? (
                <Text className="text-[22px] font-bold text-gold-light">{value}</Text>
            ) : (
                <>
                    {iconSet === 'ionicons' && <Ionicons name={icon || 'help'} size={24} color="#FFD700" />}
                    {iconSet === 'fontawesome' && <FontAwesome5 name={icon || 'help'} size={22} color="#FFD700" />}
                    {(!iconSet || iconSet === 'material') && <MaterialCommunityIcons name={icon || 'help'} size={26} color="#FFD700" />}
                </>
            )}
        </View>
        <Text className="text-[15px] font-semibold text-gray-200">{title}</Text>
    </TouchableOpacity>
);

interface DashboardData {
    total_keys: number;
    used_keys: number;
    available_keys: number;
    total_users: number;
    locked_devices: number;
}

const HomeScreen: React.FC = () => {
    const dispatch = useAppDispatch();
    const insets = useSafeAreaInsets();
    const dealer = useAppSelector((state) => state.auth.dealer);
    const baseUrl = useAppSelector((state) => state.apiConfig.baseUrl);

    const handleLogout = () => {
        dispatch(logout());
    };
    const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await fetch(`${baseUrl}/dealer/dashboard-count`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    dealer_id: dealer?.dealer_id,
                }),
            });

            const data = await response.json();
            setDashboardData(data);
        } catch (error) {
            console.error('Failed to fetch dashboard data', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-black">
            <StatusBar barStyle="light-content" backgroundColor="#000" />

            {/* GOLD HEADER */}
            <LinearGradient
                colors={['#FFF3B0', '#FFD700', '#C5A100']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="px-5 pb-20 rounded-b-[30px]"
                style={{ paddingTop: insets.top + 20 }}
            >
                <View>
                    <Text className="text-[54px] font-bold text-black">Due Fix</Text>
                    <Text className="text-xs text-[#3a2f00]">Security at yours fingertips</Text>
                </View>

                
            </LinearGradient>

            <ScrollView className="px-5" style={{ marginTop: -30 }} showsVerticalScrollIndicator={false}>
                {/* Dealer Info Card */}
                <View
                    className="bg-dark-100 rounded-2xl p-5 border border-gold mb-6 flex-row justify-between"
                    style={{ shadowColor: '#FFD700', shadowOpacity: 0.3, shadowRadius: 6, elevation: 6 }}
                >
                    <View>
                        <Text className="text-[10px] text-[#aaa] font-extrabold tracking-widest mb-1 uppercase">{dealer?.firm}</Text>
                        <Text className="text-lg font-bold text-gold-light">{dealer?.name}</Text>
                        <Text className="text-xs text-[#888] mt-1">{dealer?.email}</Text>
                        <Text className="text-xs text-[#888] mt-0.5">{dealer?.phone}</Text>
                    </View>

                    <View className="bg-dark-200 px-3 py-1.5 rounded-xl flex-row items-center border border-gold self-start">
                        <View className="w-1.5 h-1.5 rounded-full bg-gold mr-1.5" />
                        <Text className="text-gold font-bold text-xs">Active</Text>
                    </View>
                </View>

                {/* Dashboard */}
                <Text className="text-base font-bold text-gold mb-4">Dashboard Overview</Text>

                <View>
                    <DashboardCard title="Total Users" value={dashboardData?.total_users?.toString() || '-'} isMetric />
                    <DashboardCard title="Total Keys" value={dashboardData?.total_keys?.toString() || '-'} isMetric />
                    <DashboardCard title="Used Keys" value={dashboardData?.used_keys?.toString() || '-'} isMetric />
                    <DashboardCard title="Available Keys" value={dashboardData?.available_keys?.toString() || '-'} isMetric />
                    <DashboardCard title="Locked Devices" value={dashboardData?.locked_devices?.toString() || '-'} isMetric />
                    <DashboardCard title="Lock Device" icon="lock" iconSet="fontawesome" />
                    <DashboardCard title="Unlock Device" icon="unlock" iconSet="fontawesome" />
                    <DashboardCard title="User Profile" icon="person" iconSet="ionicons" />
                    <DashboardCard title="Tutorials" icon="play-circle" iconSet="material" />
                    <DashboardCard title="Share App" icon="share-variant" iconSet="material" />
                    <DashboardCard title="QR Scanner" icon="qrcode-scan" iconSet="material" />
                </View>

                {/* Logout */}
                <TouchableOpacity
                    className="mt-4 bg-dark-100 py-4 rounded-2xl items-center border border-gold flex-row justify-center"
                    onPress={handleLogout}
                >
                    <MaterialCommunityIcons name="logout" size={20} color="#FFD700" style={{ marginRight: 8 }} />
                    <Text className="text-gold font-bold text-[15px]">Logout Session</Text>
                </TouchableOpacity>

                <View className="h-10" />
            </ScrollView>
        </View>
    );
};

export default HomeScreen;


