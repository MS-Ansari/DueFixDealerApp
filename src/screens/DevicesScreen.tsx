import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { useAppSelector } from '../hooks';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface EmiOverdueItem {
    user_id: number;
    name: string;
    phone: string;
    device_name: string | null;
    emi_amount: string;
    overdue_days?: number;
}

interface EmiAlertItem {
    user_id: number;
    name: string;
    phone: string;
    device_name: string | null;
    emi_amount: string;
    next_emi_date: string;
    days_left: number;
    urgency: string;
}

interface EmiOverdueData {
    total_overdue: number;
    overdue_list: EmiOverdueItem[];
}

interface EmiAlertData {
    alert_window_days: number;
    total_alerts: number;
    alerts: EmiAlertItem[];
}
const DevicesScreen: React.FC = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const dealer = useAppSelector((state) => state.auth.dealer);
    const baseUrl = useAppSelector((state) => state.apiConfig.baseUrl);

    const [emiOverdue, setEmiOverdue] = useState<EmiOverdueData | null>(null);
    const [emiAlerts, setEmiAlerts] = useState<EmiAlertData | null>(null);
    const [emiLoading, setEmiLoading] = useState(false);

    useEffect(() => {
        fetchEmiData();
    }, []);

    const fetchEmiData = async () => {
        if (!dealer?.dealer_id) return;
        setEmiLoading(true);
        try {
            const overdueRes = await fetch(`${baseUrl}/dealer/emi-overdue?dealer_id=${dealer.dealer_id}`);
            const overdueData = await overdueRes.json();
            if (overdueData.status === true && overdueData.data) {
                setEmiOverdue(overdueData.data);
            }

            const alertsRes = await fetch(`${baseUrl}/dealer/emi-alerts?dealer_id=${dealer.dealer_id}&days=5`);
            const alertsData = await alertsRes.json();
            if (alertsData.status === true && alertsData.data) {
                setEmiAlerts(alertsData.data);
            }
        } catch (error) {
            console.error('Failed to fetch EMI data', error);
        } finally {
            setEmiLoading(false);
        }
    };

    const getUrgencyColor = (urgency?: string) => {
        switch (urgency) {
            case 'critical': return '#FF4444';
            case 'warning': return '#FFD700';
            default: return '#888';
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#000" />

            {/* Header */}
            <LinearGradient
                colors={['#FFF3B0', '#FFD700', '#C5A100']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.header, { paddingTop: insets.top + 25 }]}
            >
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
                        <Icon name="menu" size={28} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.logoText}>Devices</Text>
                    <TouchableOpacity onPress={fetchEmiData}>
                        <Icon name="refresh" size={26} color="#000" />
                    </TouchableOpacity>
                </View>
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* EMI Status */}
                <Text style={styles.sectionTitle}>EMI Status</Text>
                {emiLoading ? (
                    <View style={styles.emiLoading}>
                        <ActivityIndicator color="#FFD700" />
                        <Text style={styles.emiLoadingText}>Loading EMI data...</Text>
                    </View>
                ) : (
                    <>
                        <View style={styles.statsRow}>
                            <View style={[styles.statCard, styles.overdueCard]}>
                                <Icon name="alert-circle" size={24} color="#FF4444" />
                                <Text style={[styles.statValue, { color: '#FF4444' }]}>
                                    {emiOverdue?.total_overdue ?? 0}
                                </Text>
                                <Text style={styles.statLabel}>Overdue EMI</Text>
                            </View>
                            <View style={[styles.statCard, styles.alertCard]}>
                                <Icon name="bell-alert" size={24} color="#FFD700" />
                                <Text style={styles.statValue}>
                                    {emiAlerts?.total_alerts ?? 0}
                                </Text>
                                <Text style={styles.statLabel}>Upcoming (5d)</Text>
                            </View>
                        </View>

                        {/* Overdue List */}
                        {emiOverdue && emiOverdue.total_overdue > 0 && (
                            <View style={styles.emiListContainer}>
                                <Text style={styles.emiListTitle}>Overdue Customers</Text>
                                {emiOverdue.overdue_list.map((item, index) => (
                                    <View key={`overdue-${item.user_id}-${index}`} style={[styles.emiItem, styles.emiItemOverdue]}>
                                        <View style={styles.emiItemLeft}>
                                            <View style={[styles.emiIconWrap, { backgroundColor: '#FF444420', borderColor: '#FF4444' }]}>
                                                <Icon name="account" size={20} color="#FF4444" />
                                            </View>
                                            <View>
                                                <Text style={styles.emiItemName}>{item.name}</Text>
                                                <Text style={styles.emiItemPhone}>{item.phone}</Text>
                                                {item.device_name && (
                                                    <Text style={styles.emiItemDevice}>{item.device_name}</Text>
                                                )}
                                            </View>
                                        </View>
                                        <View style={styles.emiItemRight}>
                                            <Text style={[styles.emiItemAmount, { color: '#FF4444' }]}>₹{item.emi_amount}</Text>
                                            <Text style={styles.emiItemMeta}>
                                                {item.overdue_days !== undefined ? `${item.overdue_days} days overdue` : 'EMI Overdue'}
                                            </Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        )}

                        {/* Alerts List */}
                        {emiAlerts && emiAlerts.total_alerts > 0 && (
                            <View style={styles.emiListContainer}>
                                <Text style={styles.emiListTitle}>
                                    EMI Alerts (Next {emiAlerts.alert_window_days} Days)
                                </Text>
                                {emiAlerts.alerts.map((item, index) => (
                                    <View
                                        key={`alert-${item.user_id}-${index}`}
                                        style={[
                                            styles.emiItem,
                                            { borderColor: getUrgencyColor(item.urgency) + '60' },
                                        ]}
                                    >
                                        <View style={styles.emiItemLeft}>
                                            <View style={[styles.emiIconWrap, { backgroundColor: getUrgencyColor(item.urgency) + '20', borderColor: getUrgencyColor(item.urgency) }]}>
                                                <Icon name="bell" size={20} color={getUrgencyColor(item.urgency)} />
                                            </View>
                                            <View>
                                                <Text style={styles.emiItemName}>{item.name}</Text>
                                                <Text style={styles.emiItemPhone}>{item.phone}</Text>
                                                {item.device_name && (
                                                    <Text style={styles.emiItemDevice}>{item.device_name}</Text>
                                                )}
                                            </View>
                                        </View>
                                        <View style={styles.emiItemRight}>
                                            <Text style={[styles.emiItemAmount, { color: getUrgencyColor(item.urgency) }]}>
                                                ₹{item.emi_amount}
                                            </Text>
                                            <Text style={styles.emiItemMeta}>
                                                Due {item.next_emi_date} ({item.days_left}d left)
                                            </Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        )}

                        {(!emiOverdue || emiOverdue.total_overdue === 0) && (!emiAlerts || emiAlerts.total_alerts === 0) && (
                            <View style={styles.emiEmpty}>
                                <Icon name="check-circle" size={40} color="#00C851" />
                                <Text style={styles.emiEmptyText}>No EMI overdue or upcoming alerts</Text>
                            </View>
                        )}
                    </>
                )}

            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    header: {
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logoText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
    },
    content: {
        flex: 1,
        paddingHorizontal: 16,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 20,
        marginBottom: 25,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#111',
        borderRadius: 16,
        padding: 18,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FFD70040',
    },
    statValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFD700',
        marginTop: 8,
    },
    statLabel: {
        fontSize: 12,
        color: '#888',
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 15,
    },
    emiLoading: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    emiLoadingText: {
        color: '#888',
        fontSize: 14,
        marginTop: 10,
    },
    overdueCard: {
        borderColor: '#FF444460',
    },
    alertCard: {
        borderColor: '#FFD70060',
    },
    emiListContainer: {
        marginTop: 10,
        marginBottom: 10,
    },
    emiListTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 10,
    },
    emiItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#111',
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#FFD70040',
    },
    emiItemOverdue: {
        borderColor: '#FF444460',
    },
    emiItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    emiIconWrap: {
        width: 42,
        height: 42,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        borderWidth: 1,
    },
    emiItemName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFF',
    },
    emiItemPhone: {
        fontSize: 12,
        color: '#888',
        marginTop: 2,
    },
    emiItemDevice: {
        fontSize: 11,
        color: '#666',
        marginTop: 2,
    },
    emiItemRight: {
        alignItems: 'flex-end',
    },
    emiItemAmount: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    emiItemMeta: {
        fontSize: 11,
        color: '#888',
        marginTop: 4,
    },
    emiEmpty: {
        alignItems: 'center',
        paddingVertical: 25,
    },
    emiEmptyText: {
        color: '#888',
        fontSize: 14,
        marginTop: 10,
    },
});

export default DevicesScreen;
