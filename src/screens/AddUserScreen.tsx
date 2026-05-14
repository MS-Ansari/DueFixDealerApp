import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    ScrollView,
    Alert,
    ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector, useAppDispatch } from '../hooks';
import { createUser, clearError, clearSuccessMessage } from '../store/slices';

const AddUserScreen: React.FC = () => {
    const navigation = useNavigation();
    const dispatch = useAppDispatch();
    const dealer = useAppSelector((state) => state.auth.dealer);
    const { loading, error, successMessage } = useAppSelector((state) => state.users);
    const insets = useSafeAreaInsets();

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [stateId, setStateId] = useState('');
    const [cityId, setCityId] = useState('');
    const [address, setAddress] = useState('');
    const [emiDay, setEmiDay] = useState('');
    const [emiAmount, setEmiAmount] = useState('');

    // Handle error and success messages
    useEffect(() => {
        console.log('Redux State - loading:', loading, '| error:', error, '| successMessage:', successMessage);
        
        if (error) {
            console.error('CREATE USER ERROR:', error);
            Alert.alert('Error', error);
            dispatch(clearError());
        }
        if (successMessage) {
            console.log('CREATE USER SUCCESS:', successMessage);
            Alert.alert('Success', successMessage, [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
            dispatch(clearSuccessMessage());
            // Reset form
            setName('');
            setPhone('');
            setEmail('');
            setStateId('');
            setCityId('');
            setAddress('');
            setEmiDay('');
            setEmiAmount('');
        }
    }, [error, successMessage, loading, dispatch, navigation]);

    const validateForm = () => {
        if (!name.trim()) {
            Alert.alert('Error', 'Please enter user name');
            return false;
        }
        if (!phone.trim()) {
            Alert.alert('Error', 'Please enter phone number');
            return false;
        }
        if (!email.trim()) {
            Alert.alert('Error', 'Please enter email');
            return false;
        }
        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert('Error', 'Please enter a valid email address');
            return false;
        }
        // Phone validation (Indian mobile format)
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
            Alert.alert('Error', 'Please enter a valid 10-digit phone number');
            return false;
        }
        if (!stateId.trim()) {
            Alert.alert('Error', 'Please enter state ID');
            return false;
        }
        if (!cityId.trim()) {
            Alert.alert('Error', 'Please enter city ID');
            return false;
        }
        if (!address.trim()) {
            Alert.alert('Error', 'Please enter address');
            return false;
        }
        if (!emiDay.trim()) {
            Alert.alert('Error', 'Please enter EMI day');
            return false;
        }
        const emiDayNum = parseInt(emiDay, 10);
        if (isNaN(emiDayNum) || emiDayNum < 1 || emiDayNum > 31) {
            Alert.alert('Error', 'Please enter a valid EMI day (1-31)');
            return false;
        }
        if (!emiAmount.trim()) {
            Alert.alert('Error', 'Please enter EMI amount');
            return false;
        }
        const emiAmountNum = parseFloat(emiAmount);
        if (isNaN(emiAmountNum) || emiAmountNum <= 0) {
            Alert.alert('Error', 'Please enter a valid EMI amount');
            return false;
        }
        return true;
    };

    const handleCreateUser = () => {
        console.log('=== CREATE USER STARTED ===');
        
        if (!validateForm()) {
            console.log('Validation failed');
            return;
        }

        console.log('Dealer from Redux:', dealer);
        console.log('Dealer ID:', dealer?.dealer_id);

        if (!dealer?.dealer_id) {
            console.error('ERROR: Dealer ID not found in Redux state');
            Alert.alert('Error', 'Dealer information not found. Please login again.');
            return;
        }

        const userData = {
            dealer_id: dealer.dealer_id,
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim().toLowerCase(),
            state_id: parseInt(stateId, 10),
            city_id: parseInt(cityId, 10),
            address: address.trim(),
            emi_day: parseInt(emiDay, 10),
            emi_amount: parseFloat(emiAmount),
        };

        console.log('User data to send:', JSON.stringify(userData, null, 2));
        console.log('Dispatch createUser action sent');
        
        dispatch(createUser(userData));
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
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Icon name="arrow-left" size={28} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.logoText}>Add User</Text>
                    <View style={{ width: 28 }} />
                </View>
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Form Card */}
                <View style={styles.formCard}>
                    <Text style={styles.formTitle}>Create New User</Text>
                    <Text style={styles.formSubtitle}>
                        User will be associated with dealer: {dealer?.firm || dealer?.name}
                    </Text>

                    {/* Name Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Full Name</Text>
                        <View style={styles.inputWrapper}>
                            <Icon name="account" size={22} color="#FFD700" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Enter user full name"
                                placeholderTextColor="#666"
                                value={name}
                                onChangeText={setName}
                                autoCapitalize="words"
                            />
                        </View>
                    </View>

                    {/* Phone Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Phone Number</Text>
                        <View style={styles.inputWrapper}>
                            <Icon name="phone" size={22} color="#FFD700" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Enter 10-digit phone number"
                                placeholderTextColor="#666"
                                value={phone}
                                onChangeText={setPhone}
                                keyboardType="phone-pad"
                                maxLength={10}
                            />
                        </View>
                    </View>

                    {/* Email Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Email Address</Text>
                        <View style={styles.inputWrapper}>
                            <Icon name="email" size={22} color="#FFD700" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Enter email address"
                                placeholderTextColor="#666"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>
                    </View>

                    {/* State ID Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>State ID</Text>
                        <View style={styles.inputWrapper}>
                            <Icon name="map-marker" size={22} color="#FFD700" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Enter state ID"
                                placeholderTextColor="#666"
                                value={stateId}
                                onChangeText={setStateId}
                                keyboardType="number-pad"
                            />
                        </View>
                    </View>

                    {/* City ID Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>City ID</Text>
                        <View style={styles.inputWrapper}>
                            <Icon name="city" size={22} color="#FFD700" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Enter city ID"
                                placeholderTextColor="#666"
                                value={cityId}
                                onChangeText={setCityId}
                                keyboardType="number-pad"
                            />
                        </View>
                    </View>

                    {/* Address Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Address</Text>
                        <View style={styles.inputWrapper}>
                            <Icon name="home" size={22} color="#FFD700" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Enter full address"
                                placeholderTextColor="#666"
                                value={address}
                                onChangeText={setAddress}
                                autoCapitalize="words"
                            />
                        </View>
                    </View>

                    {/* EMI Day Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>EMI Day (1-31)</Text>
                        <View style={styles.inputWrapper}>
                            <Icon name="calendar" size={22} color="#FFD700" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Enter EMI day of month"
                                placeholderTextColor="#666"
                                value={emiDay}
                                onChangeText={setEmiDay}
                                keyboardType="number-pad"
                                maxLength={2}
                            />
                        </View>
                    </View>

                    {/* EMI Amount Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>EMI Amount</Text>
                        <View style={styles.inputWrapper}>
                            <Icon name="currency-inr" size={22} color="#FFD700" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Enter EMI amount"
                                placeholderTextColor="#666"
                                value={emiAmount}
                                onChangeText={setEmiAmount}
                                keyboardType="decimal-pad"
                            />
                        </View>
                    </View>

                    {/* Submit Button */}
                    <TouchableOpacity
                        style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
                        onPress={handleCreateUser}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#000" />
                        ) : (
                            <>
                                <Icon name="account-plus" size={22} color="#000" style={{ marginRight: 8 }} />
                                <Text style={styles.submitText}>Create User</Text>
                            </>
                        )}
                    </TouchableOpacity>

                    {/* Cancel Button */}
                    <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() => navigation.goBack()}
                        disabled={loading}
                    >
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                </View>

                {/* Info Card */}
                <View style={styles.infoCard}>
                    <Icon name="information" size={24} color="#FFD700" />
                    <Text style={styles.infoText}>
                        User will receive login credentials via SMS and email once account is created.
                    </Text>
                </View>

                <View style={{ height: 40 }} />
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
        marginTop: 20,
    },
    formCard: {
        backgroundColor: '#111',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: '#FFD70040',
    },
    formTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 4,
    },
    formSubtitle: {
        fontSize: 13,
        color: '#888',
        marginBottom: 25,
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 12,
        color: '#FFD700',
        fontWeight: '600',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#FFD70040',
        paddingHorizontal: 12,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        paddingVertical: 14,
        color: '#FFF',
        fontSize: 15,
    },
    submitBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFD700',
        paddingVertical: 16,
        borderRadius: 12,
        marginTop: 10,
    },
    submitBtnDisabled: {
        opacity: 0.7,
    },
    submitText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 16,
    },
    cancelBtn: {
        alignItems: 'center',
        paddingVertical: 14,
        marginTop: 10,
    },
    cancelText: {
        color: '#888',
        fontSize: 15,
        fontWeight: '600',
    },
    infoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#111',
        borderRadius: 12,
        padding: 16,
        marginTop: 20,
        borderWidth: 1,
        borderColor: '#FFD70030',
    },
    infoText: {
        flex: 1,
        color: '#888',
        fontSize: 13,
        marginLeft: 12,
        lineHeight: 18,
    },
});

export default AddUserScreen;
