// import React, { useState, useEffect } from 'react';
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     ScrollView,
//     StatusBar,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { useNavigation, DrawerActions } from '@react-navigation/native';
// import { useAppSelector } from '../hooks';

// interface DashboardData {
//     total_keys: number;
//     used_keys: number;
//     available_keys: number;
//     total_users: number;
//     locked_devices: number;
//     free_keys_count: number;
// }

// const DashboardCard = ({ title, value, icon, onPress }: { title: string; value?: string; icon?: string; onPress?: () => void }) => (
//     <TouchableOpacity
//         className="flex-1 bg-dark-100 rounded-2xl p-[15px] border border-gold"
//         style={{ shadowColor: '#FFD700', shadowOpacity: 0.2, shadowRadius: 5, elevation: 5 }}
//         onPress={onPress}
//     >
//         <View className="w-[45px] h-[45px] rounded-xl bg-dark-200 justify-center items-center mb-2.5 border border-gold">
//             {value ? (
//                 <Text className="text-lg font-bold text-gold-light">{value}</Text>
//             ) : (
//                 <Icon name={icon || 'help'} size={24} color="#FFD700" />
//             )}
//         </View>
//         <Text className="text-[13px] font-semibold text-gray-200">{title}</Text>
//     </TouchableOpacity>
// );

// const DashboardScreen: React.FC = () => {
//     const navigation = useNavigation();
//     const insets = useSafeAreaInsets();
//     const dealer = useAppSelector((state) => state.auth.dealer);
//     const baseUrl = useAppSelector((state) => state.apiConfig.baseUrl);
//     const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);

//     useEffect(() => {
//         fetchDashboardData();
//     }, []);

//     const fetchDashboardData = async () => {
//         if (!dealer?.dealer_id) return;
//         try {
//             const response = await fetch(`${baseUrl}/dealer/dashboard-count`, {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ dealer_id: dealer.dealer_id }),
//             });
//             const data = await response.json();
//             console.log('Dashboard API Response:', data);
            
//             // Handle both wrapped and unwrapped responses
//             if (data.status === true || data.status === 'success') {
//                 setDashboardData(data.data);
//             } else if (data.total_keys !== undefined) {
//                 // Direct response without status wrapper
//                 setDashboardData(data);
//             } else {
//                 console.error('API Error:', data.message || 'Invalid response format');
//             }
//         } catch (error) {
//             console.error('Failed to fetch dashboard data', error);
//         }
//     };

//     return (
//         <View className="flex-1 bg-black">
//             <StatusBar barStyle="light-content" backgroundColor="#000" />

//             {/* Header */}
//             <LinearGradient
//                 colors={['#FFF3B0', '#FFD700', '#C5A100']}
//                 start={{ x: 0, y: 0 }}
//                 end={{ x: 1, y: 1 }}
//                 className="px-5 pb-6 rounded-b-[30px]"
//                 style={{ paddingTop: insets.top + 25 }}
//             >
//                 <View className="flex-row justify-between items-center">
//                     <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
//                         <Icon name="menu" size={28} color="#000" />
//                     </TouchableOpacity>
//                     <View>
//                         <Text className="text-[22px] font-bold text-black">Due Fix</Text>
//                         <Text className="text-xs text-[#3a2f00]">Security at your fingertips</Text>
//                     </View>
//                     <TouchableOpacity>
//                         <Icon name="bell-outline" size={24} color="#000" />
//                     </TouchableOpacity>
//                 </View>
//             </LinearGradient>

//             <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
//                 {/* Dealer Info Card */}
//                 <View
//                     className="bg-dark-100 rounded-2xl p-[18px] border border-gold mt-4 mb-5 flex-row justify-between items-center"
//                     style={{ shadowColor: '#FFD700', shadowOpacity: 0.3, shadowRadius: 6, elevation: 6 }}
//                 >
//                     <View>
//                         <Text className="text-xs text-[#aaa] font-extrabold tracking-widest mb-1 uppercase">{dealer?.firm}</Text>
//                         <Text className="text-lg font-bold text-gold-light">{dealer?.name}</Text>
//                         <Text className="text-xs text-[#888] mt-1">{dealer?.email}</Text>
//                         <Text className="text-xs text-[#888] mt-0.5">{dealer?.phone}</Text>
//                     </View>
//                     <View className="bg-dark-200 px-3 py-1.5 rounded-xl flex-row items-center border border-gold">
//                         <View className="w-1.5 h-1.5 rounded-full bg-gold mr-1.5" />
//                         <Text className="text-gold font-bold text-xs">Active</Text>
//                     </View>
//                 </View>

//                 {/* Dashboard Title */}
//                 <Text className="text-base font-bold text-gold mb-4">Dashboard Overview</Text>

//                 {/* Stats Grid */}
//                 <View className="flex-row gap-3 mb-3">
//                     <DashboardCard
//                         title="Total Users"
//                         value={dashboardData?.total_users?.toString() || '0'}
//                     />
//                     <DashboardCard
//                         title="Total Keys"
//                         value={dashboardData?.total_keys?.toString() || '0'}
//                     />
//                 </View>

//                 <View className="flex-row gap-3 mb-3">
//                     <DashboardCard
//                         title="Used Keys"
//                         value={dashboardData?.used_keys?.toString() || '0'}
//                     />
//                     <DashboardCard
//                         title="Available Keys"
//                         value={dashboardData?.available_keys?.toString() || '0'}
//                     />
//                 </View>

//                 <View className="flex-row gap-3 mb-3">
//                     <DashboardCard
//                         title="Locked Devices"
//                         value={dashboardData?.locked_devices?.toString() || '0'}
//                     />
//                     <DashboardCard
//                         title="Free Keys"
//                         value={dashboardData?.free_keys_count?.toString() || '0'}
//                     />
//                 </View>

//                 <View className="flex-row gap-3 mb-3">
//                     <DashboardCard title="Lock Device" icon="lock" />
//                 </View>

//                 <View className="h-[100px]" />
//             </ScrollView>
//         </View>
//     );
// };

// export default DashboardScreen;



import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { useAppSelector } from '../hooks';

interface DashboardData {
    total_keys: number;
    used_keys: number;
    available_keys: number;
    total_users: number;
    locked_devices: number;
    free_keys_count: number;
}

const DashboardCard = ({ title, value, icon, onPress }: { title: string; value?: string; icon?: string; onPress?: () => void }) => (
    <TouchableOpacity
        className="flex-1 bg-dark-100 rounded-2xl p-[15px] border border-gold"
        style={{ shadowColor: '#D4AF37', shadowOpacity: 0.2, shadowRadius: 5, elevation: 5 }}
        onPress={onPress}
    >
        <View className="w-[45px] h-[45px] rounded-xl bg-dark-200 justify-center items-center mb-2.5 border border-gold">
            {value ? (
                <Text className="text-lg font-bold text-gold-light">{value}</Text>
            ) : (
                <Icon name={icon || 'help'} size={24} color="#D4AF37" />
            )}
        </View>
        <Text className="text-[13px] font-semibold text-gray-200">{title}</Text>
    </TouchableOpacity>
);

const DashboardScreen: React.FC = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const dealer = useAppSelector((state) => state.auth.dealer);
    const baseUrl = useAppSelector((state) => state.apiConfig.baseUrl);
    const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        if (!dealer?.dealer_id) return;
        try {
            const response = await fetch(`${baseUrl}/dealer/dashboard-count`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ dealer_id: dealer.dealer_id }),
            });
            const data = await response.json();
            console.log('Dashboard API Response:', data);
            
            // Handle both wrapped and unwrapped responses
            if (data.status === true || data.status === 'success') {
                setDashboardData(data.data);
            } else if (data.total_keys !== undefined) {
                // Direct response without status wrapper
                setDashboardData(data);
            } else {
                console.error('API Error:', data.message || 'Invalid response format');
            }
        } catch (error) {
            console.error('Failed to fetch dashboard data', error);
        }
    };

    return (
        <View className="flex-1 bg-black">
            <StatusBar barStyle="light-content" backgroundColor="#000" />

            {/* Header - Replaced LinearGradient with Solid Primary Theme Color */}
            <View
                className="px-5 pb-6 rounded-b-[30px]"
                style={{ paddingTop: insets.top + 25, backgroundColor: '#D4AF37' }}
            >
                <View className="flex-row justify-between items-center">
                    <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
                        <Icon name="menu" size={28} color="#0D0D0D" />
                    </TouchableOpacity>
                    <View>
                        <Text className="text-[22px] font-bold text-[#0D0D0D]">Due Fix</Text>
                        <Text className="text-xs text-[#1A1A1A]">Security at your fingertips</Text>
                    </View>
                    <TouchableOpacity>
                        <Icon name="bell-outline" size={24} color="#0D0D0D" />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
                {/* Dealer Info Card */}
                <View
                    className="bg-dark-100 rounded-2xl p-[18px] border border-gold mt-4 mb-5 flex-row justify-between items-center"
                    style={{ shadowColor: '#D4AF37', shadowOpacity: 0.3, shadowRadius: 6, elevation: 6 }}
                >
                    <View>
                        <Text className="text-xs text-[#aaa] font-extrabold tracking-widest mb-1 uppercase">{dealer?.firm}</Text>
                        <Text className="text-lg font-bold text-gold-light">{dealer?.name}</Text>
                        <Text className="text-xs text-[#888] mt-1">{dealer?.email}</Text>
                        <Text className="text-xs text-[#888] mt-0.5">{dealer?.phone}</Text>
                    </View>
                    <View className="bg-dark-200 px-3 py-1.5 rounded-xl flex-row items-center border border-gold">
                        <View className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#D4AF37', marginRight: 6 }} />
                        <Text className="font-bold text-xs" style={{ color: '#D4AF37' }}>Active</Text>
                    </View>
                </View>

                {/* Dashboard Title */}
                <Text className="text-base font-bold mb-4" style={{ color: '#D4AF37' }}>Dashboard Overview</Text>

                {/* Stats Grid */}
                <View className="flex-row gap-3 mb-3">
                    <DashboardCard
                        title="Total Users"
                        value={dashboardData?.total_users?.toString() || '0'}
                    />
                    <DashboardCard
                        title="Total Keys"
                        value={dashboardData?.total_keys?.toString() || '0'}
                    />
                </View>

                <View className="flex-row gap-3 mb-3">
                    <DashboardCard
                        title="Used Keys"
                        value={dashboardData?.used_keys?.toString() || '0'}
                    />
                    <DashboardCard
                        title="Available Keys"
                        value={dashboardData?.available_keys?.toString() || '0'}
                    />
                </View>

                <View className="flex-row gap-3 mb-3">
                    <DashboardCard
                        title="Locked Devices"
                        value={dashboardData?.locked_devices?.toString() || '0'}
                    />
                    <DashboardCard
                        title="Free Keys"
                        value={dashboardData?.free_keys_count?.toString() || '0'}
                    />
                </View>

                <View className="flex-row gap-3 mb-3">
                    <DashboardCard title="Lock Device" icon="lock" />
                </View>

                <View className="h-[100px]" />
            </ScrollView>
        </View>
    );
};

export default DashboardScreen;