// // import React, { useEffect } from 'react';
// // import {
// //     View,
// //     Text,
// //     StyleSheet,
// //     TouchableOpacity,
// //     ScrollView,
// //     StatusBar,
// //     Alert,
// // } from 'react-native';
// // import LinearGradient from 'react-native-linear-gradient';
// // import { useSafeAreaInsets } from 'react-native-safe-area-context';
// // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // import { useNavigation, useRoute } from '@react-navigation/native';
// // import { useAppSelector, useAppDispatch } from '../hooks';
// // import { fetchUserById, setSelectedUser, clearError, forceUnlockUser, forceLockUser, clearSuccessMessage } from '../store/slices';

// // const UserDetailsScreen: React.FC = () => {
// //     const insets = useSafeAreaInsets();
// //     const navigation = useNavigation();
// //     const route = useRoute();
// //     const dispatch = useAppDispatch();
    
// //     const { selectedUser, loading, error, successMessage } = useAppSelector((state) => state.users);
// //     const userId = (route.params as { userId?: number })?.userId;

// //     useEffect(() => {
// //         if (userId) {
// //             console.log('Fetching user details for ID:', userId);
// //             dispatch(fetchUserById(userId));
// //         }
        
// //         // Cleanup when screen unmounts
// //         return () => {
// //             dispatch(setSelectedUser(null));
// //         };
// //     }, [userId, dispatch]);

// //     useEffect(() => {
// //         if (error) {
// //             Alert.alert('Error', error);
// //             dispatch(clearError());
// //         }
// //     }, [error, dispatch]);

// //     useEffect(() => {
// //         if (successMessage) {
// //             Alert.alert('Success', successMessage);
// //             dispatch(clearSuccessMessage());
// //         }
// //     }, [successMessage, dispatch]);

// //     const getStatusColor = (status?: string) => {
// //         switch (status) {
// //             case 'locked': return '#FF4444';
// //             case 'unlocked': return '#00C851';
// //             case 'pending': return '#FFD700';
// //             default: return '#888';
// //         }
// //     };

// //     const getStatusIcon = (status?: string) => {
// //         switch (status) {
// //             case 'locked': return 'lock';
// //             case 'unlocked': return 'lock-open';
// //             case 'pending': return 'clock-outline';
// //             default: return 'account-question';
// //         }
// //     };

// //     const formatDate = (dateString?: string) => {
// //         if (!dateString) return 'N/A';
// //         const date = new Date(dateString);
// //         return date.toLocaleDateString('en-IN', {
// //             day: '2-digit',
// //             month: 'short',
// //             year: 'numeric',
// //         });
// //     };

// //     if (loading) {
// //         return (
// //             <View style={styles.container}>
// //                 <StatusBar barStyle="light-content" backgroundColor="#000" />
// //                 <View style={styles.loadingContainer}>
// //                     <Icon name="loading" size={50} color="#FFD700" />
// //                     <Text style={styles.loadingText}>Loading user details...</Text>
// //                 </View>
// //             </View>
// //         );
// //     }

// //     if (!selectedUser) {
// //         return (
// //             <View style={styles.container}>
// //                 <StatusBar barStyle="light-content" backgroundColor="#000" />
// //                 <LinearGradient
// //                     colors={['#FFF3B0', '#FFD700', '#C5A100']}
// //                     start={{ x: 0, y: 0 }}
// //                     end={{ x: 1, y: 1 }}
// //                     style={[styles.header, { paddingTop: insets.top + 25 }]}
// //                 >
// //                     <View style={styles.headerTop}>
// //                         <TouchableOpacity onPress={() => navigation.goBack()}>
// //                             <Icon name="arrow-left" size={28} color="#000" />
// //                         </TouchableOpacity>
// //                         <Text style={styles.logoText}>User Details</Text>
// //                         <View style={{ width: 28 }} />
// //                     </View>
// //                 </LinearGradient>
// //                 <View style={styles.errorContainer}>
// //                     <Icon name="account-off" size={60} color="#666" />
// //                     <Text style={styles.errorText}>User not found</Text>
// //                     <TouchableOpacity style={styles.retryButton} onPress={() => navigation.goBack()}>
// //                         <Text style={styles.retryButtonText}>Go Back</Text>
// //                     </TouchableOpacity>
// //                 </View>
// //             </View>
// //         );
// //     }

// //     return (
// //         <View style={styles.container}>
// //             <StatusBar barStyle="light-content" backgroundColor="#000" />

// //             {/* Header */}
// //             <LinearGradient
// //                 colors={['#FFF3B0', '#FFD700', '#C5A100']}
// //                 start={{ x: 0, y: 0 }}
// //                 end={{ x: 1, y: 1 }}
// //                 style={[styles.header, { paddingTop: insets.top + 25 }]}
// //             >
// //                 <View style={styles.headerTop}>
// //                     <TouchableOpacity onPress={() => navigation.goBack()}>
// //                         <Icon name="arrow-left" size={28} color="#000" />
// //                     </TouchableOpacity>
// //                     <Text style={styles.logoText}>User Details</Text>
// //                     <TouchableOpacity>
// //                         <Icon name="dots-vertical" size={28} color="#000" />
// //                     </TouchableOpacity>
// //                 </View>
// //             </LinearGradient>

// //             <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
// //                 {/* User Profile Card */}
// //                 <View style={styles.profileCard}>
// //                     <View style={styles.avatarContainer}>
// //                         <Icon name="account" size={60} color="#FFD700" />
// //                     </View>
// //                     <Text style={styles.userName}>{selectedUser.name}</Text>
// //                     <View style={[styles.statusBadge, { backgroundColor: getStatusColor(selectedUser.status) + '20', borderColor: getStatusColor(selectedUser.status) }]}>
// //                         <Icon name={getStatusIcon(selectedUser.status)} size={16} color={getStatusColor(selectedUser.status)} />
// //                         <Text style={[styles.statusText, { color: getStatusColor(selectedUser.status) }]}>
// //                             {(selectedUser.status || 'Unknown').toUpperCase()}
// //                         </Text>
// //                     </View>
// //                     <Text style={styles.userId}>ID: {selectedUser.id}</Text>
// //                 </View>

// //                 {/* Quick Actions */}
// //                 <View style={styles.quickActionsRow}>
// //                     <TouchableOpacity
// //                         style={styles.quickActionBtn}
// //                         onPress={() => {
// //                             if (selectedUser?.id) {
// //                                 (navigation as any).navigate('AssignKey', { userId: selectedUser.id });
// //                             }
// //                         }}
// //                     >
// //                         <View style={[styles.quickActionIcon, { backgroundColor: '#FFD70020', borderColor: '#FFD700' }]}>
// //                             <Icon name="key" size={24} color="#FFD700" />
// //                         </View>
// //                         <Text style={styles.quickActionText}>Assign Key</Text>
// //                     </TouchableOpacity>

// //                     {selectedUser?.status === 'locked' && (
// //                         <TouchableOpacity
// //                             style={styles.quickActionBtn}
// //                             onPress={() => {
// //                                 if (selectedUser?.id) {
// //                                     dispatch(forceUnlockUser(selectedUser.id));
// //                                 }
// //                             }}
// //                         >
// //                             <View style={[styles.quickActionIcon, { backgroundColor: '#FF444420', borderColor: '#FF4444' }]}>
// //                                 <Icon name="lock-open" size={24} color="#FF4444" />
// //                             </View>
// //                             <Text style={styles.quickActionText}>Unlock</Text>
// //                         </TouchableOpacity>
// //                     )}

// //                     {selectedUser?.status === 'unlocked' && (
// //                         <TouchableOpacity
// //                             style={styles.quickActionBtn}
// //                             onPress={() => {
// //                                 if (selectedUser?.id) {
// //                                     dispatch(forceLockUser(selectedUser.id));
// //                                 }
// //                             }}
// //                         >
// //                             <View style={[styles.quickActionIcon, { backgroundColor: '#00C85120', borderColor: '#00C851' }]}>
// //                                 <Icon name="lock" size={24} color="#00C851" />
// //                             </View>
// //                             <Text style={styles.quickActionText}>Lock</Text>
// //                         </TouchableOpacity>
// //                     )}

// //                     <TouchableOpacity
// //                         style={styles.quickActionBtn}
// //                         onPress={() => navigation.navigate('AddUser' as never)}
// //                     >
// //                         <View style={[styles.quickActionIcon, { backgroundColor: '#33B5E520', borderColor: '#33B5E5' }]}>
// //                             <Icon name="pencil" size={24} color="#33B5E5" />
// //                         </View>
// //                         <Text style={styles.quickActionText}>Edit</Text>
// //                     </TouchableOpacity>
// //                 </View>

// //                 {/* Contact Information */}
// //                 <Text style={styles.sectionTitle}>Contact Information</Text>
// //                 <View style={styles.infoCard}>
// //                     <View style={styles.infoRow}>
// //                         <View style={styles.infoIcon}>
// //                             <Icon name="phone" size={20} color="#FFD700" />
// //                         </View>
// //                         <View style={styles.infoContent}>
// //                             <Text style={styles.infoLabel}>Phone</Text>
// //                             <Text style={styles.infoValue}>{selectedUser.phone || 'N/A'}</Text>
// //                         </View>
// //                         <TouchableOpacity>
// //                             <Icon name="content-copy" size={20} color="#666" />
// //                         </TouchableOpacity>
// //                     </View>
                    
// //                     <View style={styles.divider} />
                    
// //                     <View style={styles.infoRow}>
// //                         <View style={styles.infoIcon}>
// //                             <Icon name="email" size={20} color="#FFD700" />
// //                         </View>
// //                         <View style={styles.infoContent}>
// //                             <Text style={styles.infoLabel}>Email</Text>
// //                             <Text style={styles.infoValue}>{selectedUser.email || 'N/A'}</Text>
// //                         </View>
// //                         <TouchableOpacity>
// //                             <Icon name="content-copy" size={20} color="#666" />
// //                         </TouchableOpacity>
// //                     </View>
                    
// //                     <View style={styles.divider} />
                    
// //                     <View style={styles.infoRow}>
// //                         <View style={styles.infoIcon}>
// //                             <Icon name="map-marker" size={20} color="#FFD700" />
// //                         </View>
// //                         <View style={styles.infoContent}>
// //                             <Text style={styles.infoLabel}>Address</Text>
// //                             <Text style={styles.infoValue}>
// //                                 {selectedUser.address || 'N/A'}
// //                                 {selectedUser.city ? `, ${selectedUser.city}` : ''}
// //                                 {selectedUser.state ? `, ${selectedUser.state}` : ''}
// //                             </Text>
// //                         </View>
// //                     </View>
// //                 </View>

// //                 {/* Device Information */}
// //                 <Text style={styles.sectionTitle}>Device Information</Text>
// //                 <View style={styles.infoCard}>
// //                     <View style={styles.infoRow}>
// //                         <View style={styles.infoIcon}>
// //                             <Icon name="cellphone" size={20} color="#FFD700" />
// //                         </View>
// //                         <View style={styles.infoContent}>
// //                             <Text style={styles.infoLabel}>Device Name</Text>
// //                             <Text style={styles.infoValue}>{selectedUser.device_name || 'N/A'}</Text>
// //                         </View>
// //                     </View>
                    
// //                     <View style={styles.divider} />
                    
// //                     <View style={styles.infoRow}>
// //                         <View style={styles.infoIcon}>
// //                             <Icon name="barcode" size={20} color="#FFD700" />
// //                         </View>
// //                         <View style={styles.infoContent}>
// //                             <Text style={styles.infoLabel}>IMEI</Text>
// //                             <Text style={styles.infoValue}>{selectedUser.imei || 'N/A'}</Text>
// //                         </View>
// //                     </View>
                    
// //                     <View style={styles.divider} />
                    
// //                     <View style={styles.infoRow}>
// //                         <View style={styles.infoIcon}>
// //                             <Icon name="key-variant" size={20} color="#FFD700" />
// //                         </View>
// //                         <View style={styles.infoContent}>
// //                             <Text style={styles.infoLabel}>Last Key Code</Text>
// //                             <Text style={[styles.infoValue, { fontFamily: 'monospace' }]}>
// //                                 {selectedUser.last_key_code || 'N/A'}
// //                             </Text>
// //                         </View>
// //                     </View>
// //                 </View>

// //                 {/* Activity Information */}
// //                 <Text style={styles.sectionTitle}>Activity</Text>
// //                 <View style={styles.infoCard}>
// //                     <View style={styles.infoRow}>
// //                         <View style={styles.infoIcon}>
// //                             <Icon name="history" size={20} color="#FFD700" />
// //                         </View>
// //                         <View style={styles.infoContent}>
// //                             <Text style={styles.infoLabel}>Last Action</Text>
// //                             <Text style={styles.infoValue}>
// //                                 {selectedUser.last_action ? `${selectedUser.last_action} at ${selectedUser.last_action_at || 'N/A'}` : 'N/A'}
// //                             </Text>
// //                         </View>
// //                     </View>
                    
// //                     <View style={styles.divider} />
                    
// //                     <View style={styles.infoRow}>
// //                         <View style={styles.infoIcon}>
// //                             <Icon name="calendar-plus" size={20} color="#FFD700" />
// //                         </View>
// //                         <View style={styles.infoContent}>
// //                             <Text style={styles.infoLabel}>Created</Text>
// //                             <Text style={styles.infoValue}>{formatDate(selectedUser.created_at)}</Text>
// //                         </View>
// //                     </View>
                    
// //                     <View style={styles.divider} />
                    
// //                     <View style={styles.infoRow}>
// //                         <View style={styles.infoIcon}>
// //                             <Icon name="calendar-edit" size={20} color="#FFD700" />
// //                         </View>
// //                         <View style={styles.infoContent}>
// //                             <Text style={styles.infoLabel}>Last Updated</Text>
// //                             <Text style={styles.infoValue}>{formatDate(selectedUser.updated_at)}</Text>
// //                         </View>
// //                     </View>
// //                 </View>

// //                 <View style={{ height: 30 }} />
// //             </ScrollView>
// //         </View>
// //     );
// // };

// // const styles = StyleSheet.create({
// //     container: {
// //         flex: 1,
// //         backgroundColor: '#000000',
// //     },
// //     header: {
// //         paddingBottom: 20,
// //         paddingHorizontal: 20,
// //         borderBottomLeftRadius: 30,
// //         borderBottomRightRadius: 30,
// //     },
// //     headerTop: {
// //         flexDirection: 'row',
// //         justifyContent: 'space-between',
// //         alignItems: 'center',
// //     },
// //     logoText: {
// //         fontSize: 22,
// //         fontWeight: 'bold',
// //         color: '#000',
// //         letterSpacing: 1,
// //     },
// //     content: {
// //         flex: 1,
// //         padding: 20,
// //     },
// //     loadingContainer: {
// //         flex: 1,
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //     },
// //     loadingText: {
// //         color: '#888',
// //         fontSize: 16,
// //         marginTop: 20,
// //     },
// //     errorContainer: {
// //         flex: 1,
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         padding: 20,
// //     },
// //     errorText: {
// //         color: '#888',
// //         fontSize: 18,
// //         marginTop: 20,
// //         marginBottom: 30,
// //     },
// //     retryButton: {
// //         backgroundColor: '#FFD700',
// //         paddingHorizontal: 30,
// //         paddingVertical: 12,
// //         borderRadius: 12,
// //     },
// //     retryButtonText: {
// //         color: '#000',
// //         fontWeight: 'bold',
// //         fontSize: 16,
// //     },
// //     profileCard: {
// //         backgroundColor: '#111',
// //         borderRadius: 20,
// //         padding: 25,
// //         alignItems: 'center',
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //         marginBottom: 20,
// //     },
// //     avatarContainer: {
// //         width: 100,
// //         height: 100,
// //         borderRadius: 50,
// //         backgroundColor: '#1A1A1A',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         borderWidth: 2,
// //         borderColor: '#FFD700',
// //         marginBottom: 15,
// //     },
// //     userName: {
// //         fontSize: 24,
// //         fontWeight: 'bold',
// //         color: '#FFF',
// //         marginBottom: 10,
// //     },
// //     statusBadge: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         paddingHorizontal: 15,
// //         paddingVertical: 6,
// //         borderRadius: 20,
// //         borderWidth: 1,
// //         marginBottom: 10,
// //         gap: 6,
// //     },
// //     statusText: {
// //         fontSize: 12,
// //         fontWeight: 'bold',
// //     },
// //     userId: {
// //         fontSize: 13,
// //         color: '#666',
// //     },
// //     quickActionsRow: {
// //         flexDirection: 'row',
// //         justifyContent: 'space-around',
// //         marginBottom: 25,
// //     },
// //     quickActionBtn: {
// //         alignItems: 'center',
// //         gap: 8,
// //     },
// //     quickActionIcon: {
// //         width: 55,
// //         height: 55,
// //         borderRadius: 15,
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         borderWidth: 1,
// //     },
// //     quickActionText: {
// //         color: '#FFF',
// //         fontSize: 12,
// //         fontWeight: '500',
// //     },
// //     sectionTitle: {
// //         fontSize: 18,
// //         fontWeight: 'bold',
// //         color: '#FFD700',
// //         marginBottom: 15,
// //         marginTop: 5,
// //     },
// //     infoCard: {
// //         backgroundColor: '#111',
// //         borderRadius: 16,
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //         marginBottom: 20,
// //     },
// //     infoRow: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         padding: 18,
// //     },
// //     infoIcon: {
// //         width: 40,
// //         height: 40,
// //         borderRadius: 12,
// //         backgroundColor: '#1A1A1A',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //     },
// //     infoContent: {
// //         flex: 1,
// //         marginLeft: 15,
// //     },
// //     infoLabel: {
// //         fontSize: 12,
// //         color: '#666',
// //         marginBottom: 4,
// //     },
// //     infoValue: {
// //         fontSize: 14,
// //         color: '#FFF',
// //         fontWeight: '500',
// //     },
// //     divider: {
// //         height: 1,
// //         backgroundColor: '#222',
// //         marginHorizontal: 18,
// //     },
// // });

// // export default UserDetailsScreen;




// import React, {useEffect} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ScrollView,
//   StatusBar,
//   Alert,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import {useSafeAreaInsets} from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import {useNavigation, useRoute} from '@react-navigation/native';

// import {useAppSelector, useAppDispatch} from '../hooks';

// import {
//   fetchUserById,
//   setSelectedUser,
//   clearError,
//   forceUnlockUser,
//   forceLockUser,
//   clearSuccessMessage,
// } from '../store/slices';

// const UserDetailsScreen: React.FC = () => {
//   const insets = useSafeAreaInsets();
//   const navigation = useNavigation();
//   const route = useRoute();
//   const dispatch = useAppDispatch();

//   const {selectedUser, loading, error, successMessage} =
//     useAppSelector(state => state.users);

//   const userId = (route.params as {userId?: number})?.userId;

//   useEffect(() => {
//     if (userId) {
//       console.log('Fetching user details for ID:', userId);
//       dispatch(fetchUserById(userId));
//     }

//     return () => {
//       dispatch(setSelectedUser(null));
//     };
//   }, [userId, dispatch]);

//   useEffect(() => {
//     if (error) {
//       Alert.alert('Error', error);
//       dispatch(clearError());
//     }
//   }, [error, dispatch]);

//   useEffect(() => {
//     if (successMessage) {
//       Alert.alert('Success', successMessage);
//       dispatch(clearSuccessMessage());
//     }
//   }, [successMessage, dispatch]);

//   const getStatusColor = (status?: string) => {
//     switch (status) {
//       case 'locked':
//         return '#FF4444';

//       case 'unlocked':
//         return '#00C851';

//       case 'pending':
//         return '#FFD700';

//       default:
//         return '#888';
//     }
//   };

//   const getStatusIcon = (status?: string) => {
//     switch (status) {
//       case 'locked':
//         return 'lock';

//       case 'unlocked':
//         return 'lock-open';

//       case 'pending':
//         return 'clock-outline';

//       default:
//         return 'account-question';
//     }
//   };

//   const formatDate = (dateString?: string) => {
//     if (!dateString) {
//       return 'N/A';
//     }

//     const date = new Date(dateString);

//     return date.toLocaleDateString('en-IN', {
//       day: '2-digit',
//       month: 'short',
//       year: 'numeric',
//     });
//   };

//   if (loading) {
//     return (
//       <View className="flex-1 bg-black">
//         <StatusBar
//           barStyle="light-content"
//           backgroundColor="#000"
//         />

//         <View className="flex-1 justify-center items-center">
//           <Icon name="loading" size={50} color="#FFD700" />

//           <Text className="text-[#888] text-base mt-5">
//             Loading user details...
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   if (!selectedUser) {
//     return (
//       <View className="flex-1 bg-black">
//         <StatusBar
//           barStyle="light-content"
//           backgroundColor="#000"
//         />

//         <LinearGradient
//           colors={['#FFF3B0', '#FFD700', '#C5A100']}
//           start={{x: 0, y: 0}}
//           end={{x: 1, y: 1}}
//           style={{
//             paddingTop: insets.top + 25,
//           }}
//           className="pb-5 px-5 rounded-b-[30px]">
//           <View className="flex-row items-center justify-between">
//             <TouchableOpacity
//               onPress={() => navigation.goBack()}>
//               <Icon
//                 name="arrow-left"
//                 size={28}
//                 color="#000"
//               />
//             </TouchableOpacity>

//             <Text className="text-black text-[22px] font-bold tracking-[1px]">
//               User Details
//             </Text>

//             <View className="w-7" />
//           </View>
//         </LinearGradient>

//         <View className="flex-1 justify-center items-center px-5">
//           <Icon name="account-off" size={60} color="#666" />

//           <Text className="text-[#888] text-lg mt-5 mb-8">
//             User not found
//           </Text>

//           <TouchableOpacity
//             className="bg-[#FFD700] px-8 py-3 rounded-xl"
//             onPress={() => navigation.goBack()}>
//             <Text className="text-black font-bold text-base">
//               Go Back
//             </Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View className="flex-1 bg-black">
//       <StatusBar
//         barStyle="light-content"
//         backgroundColor="#000"
//       />

//       {/* Header */}
//       <LinearGradient
//         colors={['#FFF3B0', '#FFD700', '#C5A100']}
//         start={{x: 0, y: 0}}
//         end={{x: 1, y: 1}}
//         style={{
//           paddingTop: insets.top + 25,
//         }}
//         className="pb-5 px-5 rounded-b-[30px]">
//         <View className="flex-row items-center justify-between">
//           <TouchableOpacity
//             onPress={() => navigation.goBack()}>
//             <Icon
//               name="arrow-left"
//               size={28}
//               color="#000"
//             />
//           </TouchableOpacity>

//           <Text className="text-black text-[22px] font-bold tracking-[1px]">
//             User Details
//           </Text>

//           <TouchableOpacity>
//             <Icon
//               name="dots-vertical"
//               size={28}
//               color="#000"
//             />
//           </TouchableOpacity>
//         </View>
//       </LinearGradient>

//       <ScrollView
//         className="flex-1 px-5"
//         contentContainerStyle={{
//           paddingBottom: 120,
//           flexGrow: 1,
//         }}
//         showsVerticalScrollIndicator={false}>
//         {/* Profile Card */}
//         <View className="bg-[#111] rounded-[20px] p-6 items-center border border-[#FFD70040] mb-5 mt-5">
//           <View className="w-[100px] h-[100px] rounded-full bg-[#1A1A1A] justify-center items-center border-2 border-[#FFD700] mb-4">
//             <Icon
//               name="account"
//               size={60}
//               color="#FFD700"
//             />
//           </View>

//           <Text className="text-white text-2xl font-bold mb-2">
//             {selectedUser.name}
//           </Text>

//           <View
//             className="flex-row items-center px-4 py-1.5 rounded-full border mb-2"
//             style={{
//               backgroundColor:
//                 getStatusColor(selectedUser.status) + '20',

//               borderColor: getStatusColor(
//                 selectedUser.status,
//               ),
//             }}>
//             <Icon
//               name={getStatusIcon(selectedUser.status)}
//               size={16}
//               color={getStatusColor(selectedUser.status)}
//             />

//             <Text
//               className="text-xs font-bold ml-1.5"
//               style={{
//                 color: getStatusColor(selectedUser.status),
//               }}>
//               {(selectedUser.status || 'Unknown').toUpperCase()}
//             </Text>
//           </View>

//           <Text className="text-[#666] text-[13px]">
//             ID: {selectedUser.id}
//           </Text>
//         </View>

//         {/* Quick Actions */}
//         <View className="flex-row justify-around mb-6">
//           <TouchableOpacity
//             className="items-center"
//             onPress={() => {
//               if (selectedUser?.id) {
//                 (navigation as any).navigate('AssignKey', {
//                   userId: selectedUser.id,
//                 });
//               }
//             }}>
//             <View className="w-[55px] h-[55px] rounded-[15px] justify-center items-center border bg-[#FFD70020] border-[#FFD700]">
//               <Icon name="key" size={24} color="#FFD700" />
//             </View>

//             <Text className="text-white text-xs font-medium mt-2">
//               Assign Key
//             </Text>
//           </TouchableOpacity>

//           {selectedUser?.status === 'locked' && (
//             <TouchableOpacity
//               className="items-center"
//               onPress={() => {
//                 if (selectedUser?.id) {
//                   dispatch(forceUnlockUser(selectedUser.id));
//                 }
//               }}>
//               <View className="w-[55px] h-[55px] rounded-[15px] justify-center items-center border bg-[#FF444420] border-[#FF4444]">
//                 <Icon
//                   name="lock-open"
//                   size={24}
//                   color="#FF4444"
//                 />
//               </View>

//               <Text className="text-white text-xs font-medium mt-2">
//                 Unlock
//               </Text>
//             </TouchableOpacity>
//           )}

//           {selectedUser?.status === 'unlocked' && (
//             <TouchableOpacity
//               className="items-center"
//               onPress={() => {
//                 if (selectedUser?.id) {
//                   dispatch(forceLockUser(selectedUser.id));
//                 }
//               }}>
//               <View className="w-[55px] h-[55px] rounded-[15px] justify-center items-center border bg-[#00C85120] border-[#00C851]">
//                 <Icon
//                   name="lock"
//                   size={24}
//                   color="#00C851"
//                 />
//               </View>

//               <Text className="text-white text-xs font-medium mt-2">
//                 Lock
//               </Text>
//             </TouchableOpacity>
//           )}

//           <TouchableOpacity
//             className="items-center"
//             onPress={() =>
//               navigation.navigate('AddUser' as never)
//             }>
//             <View className="w-[55px] h-[55px] rounded-[15px] justify-center items-center border bg-[#33B5E520] border-[#33B5E5]">
//               <Icon
//                 name="pencil"
//                 size={24}
//                 color="#33B5E5"
//               />
//             </View>

//             <Text className="text-white text-xs font-medium mt-2">
//               Edit
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Contact Information */}
//         <Text className="text-[#FFD700] text-lg font-bold mb-4 mt-1">
//           Contact Information
//         </Text>

//         <View className="bg-[#111] rounded-2xl border border-[#FFD70040] mb-5">
//           <View className="flex-row items-center p-[18px]">
//             <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#FFD70040]">
//               <Icon name="phone" size={20} color="#FFD700" />
//             </View>

//             <View className="flex-1 ml-4">
//               <Text className="text-xs text-[#666] mb-1">
//                 Phone
//               </Text>

//               <Text className="text-sm text-white font-medium">
//                 {selectedUser.phone || 'N/A'}
//               </Text>
//             </View>

//             <TouchableOpacity>
//               <Icon
//                 name="content-copy"
//                 size={20}
//                 color="#666"
//               />
//             </TouchableOpacity>
//           </View>

//           <View className="h-[1px] bg-[#222] mx-[18px]" />

//           <View className="flex-row items-center p-[18px]">
//             <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#FFD70040]">
//               <Icon name="email" size={20} color="#FFD700" />
//             </View>

//             <View className="flex-1 ml-4">
//               <Text className="text-xs text-[#666] mb-1">
//                 Email
//               </Text>

//               <Text className="text-sm text-white font-medium">
//                 {selectedUser.email || 'N/A'}
//               </Text>
//             </View>

//             <TouchableOpacity>
//               <Icon
//                 name="content-copy"
//                 size={20}
//                 color="#666"
//               />
//             </TouchableOpacity>
//           </View>

//           <View className="h-[1px] bg-[#222] mx-[18px]" />

//           <View className="flex-row items-center p-[18px]">
//             <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#FFD70040]">
//               <Icon
//                 name="map-marker"
//                 size={20}
//                 color="#FFD700"
//               />
//             </View>

//             <View className="flex-1 ml-4">
//               <Text className="text-xs text-[#666] mb-1">
//                 Address
//               </Text>

//               <Text className="text-sm text-white font-medium">
//                 {selectedUser.address || 'N/A'}
//                 {selectedUser.city
//                   ? `, ${selectedUser.city}`
//                   : ''}
//                 {selectedUser.state
//                   ? `, ${selectedUser.state}`
//                   : ''}
//               </Text>
//             </View>
//           </View>
//         </View>

//         {/* Device Information */}
//         <Text className="text-[#FFD700] text-lg font-bold mb-4 mt-1">
//           Device Information
//         </Text>

//         <View className="bg-[#111] rounded-2xl border border-[#FFD70040] mb-5">
//           <View className="flex-row items-center p-[18px]">
//             <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#FFD70040]">
//               <Icon
//                 name="cellphone"
//                 size={20}
//                 color="#FFD700"
//               />
//             </View>

//             <View className="flex-1 ml-4">
//               <Text className="text-xs text-[#666] mb-1">
//                 Device Name
//               </Text>

//               <Text className="text-sm text-white font-medium">
//                 {selectedUser.device_name || 'N/A'}
//               </Text>
//             </View>
//           </View>

//           <View className="h-[1px] bg-[#222] mx-[18px]" />

//           <View className="flex-row items-center p-[18px]">
//             <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#FFD70040]">
//               <Icon
//                 name="barcode"
//                 size={20}
//                 color="#FFD700"
//               />
//             </View>

//             <View className="flex-1 ml-4">
//               <Text className="text-xs text-[#666] mb-1">
//                 IMEI
//               </Text>

//               <Text className="text-sm text-white font-medium">
//                 {selectedUser.imei || 'N/A'}
//               </Text>
//             </View>
//           </View>

//           <View className="h-[1px] bg-[#222] mx-[18px]" />

//           <View className="flex-row items-center p-[18px]">
//             <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#FFD70040]">
//               <Icon
//                 name="key-variant"
//                 size={20}
//                 color="#FFD700"
//               />
//             </View>

//             <View className="flex-1 ml-4">
//               <Text className="text-xs text-[#666] mb-1">
//                 Last Key Code
//               </Text>

//               <Text className="text-sm text-white font-medium font-mono">
//                 {selectedUser.last_key_code || 'N/A'}
//               </Text>
//             </View>
//           </View>
//         </View>

//         {/* Activity */}
//         <Text className="text-[#FFD700] text-lg font-bold mb-4 mt-1">
//           Activity
//         </Text>

//         <View className="bg-[#111] rounded-2xl border border-[#FFD70040] mb-5">
//           <View className="flex-row items-center p-[18px]">
//             <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#FFD70040]">
//               <Icon
//                 name="history"
//                 size={20}
//                 color="#FFD700"
//               />
//             </View>

//             <View className="flex-1 ml-4">
//               <Text className="text-xs text-[#666] mb-1">
//                 Last Action
//               </Text>

//               <Text className="text-sm text-white font-medium">
//                 {selectedUser.last_action
//                   ? `${selectedUser.last_action} at ${
//                       selectedUser.last_action_at || 'N/A'
//                     }`
//                   : 'N/A'}
//               </Text>
//             </View>
//           </View>

//           <View className="h-[1px] bg-[#222] mx-[18px]" />

//           <View className="flex-row items-center p-[18px]">
//             <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#FFD70040]">
//               <Icon
//                 name="calendar-plus"
//                 size={20}
//                 color="#FFD700"
//               />
//             </View>

//             <View className="flex-1 ml-4">
//               <Text className="text-xs text-[#666] mb-1">
//                 Created
//               </Text>

//               <Text className="text-sm text-white font-medium">
//                 {formatDate(selectedUser.created_at)}
//               </Text>
//             </View>
//           </View>

//           <View className="h-[1px] bg-[#222] mx-[18px]" />

//           <View className="flex-row items-center p-[18px]">
//             <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#FFD70040]">
//               <Icon
//                 name="calendar-edit"
//                 size={20}
//                 color="#FFD700"
//               />
//             </View>

//             <View className="flex-1 ml-4">
//               <Text className="text-xs text-[#666] mb-1">
//                 Last Updated
//               </Text>

//               <Text className="text-sm text-white font-medium">
//                 {formatDate(selectedUser.updated_at)}
//               </Text>
//             </View>
//           </View>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default UserDetailsScreen;




import React, {useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation, useRoute} from '@react-navigation/native';

import {useAppSelector, useAppDispatch} from '../hooks';

import {
  fetchUserById,
  setSelectedUser,
  clearError,
  forceUnlockUser,
  forceLockUser,
  clearSuccessMessage,
} from '../store/slices';

const UserDetailsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useAppDispatch();

  const {selectedUser, loading, error, successMessage} =
    useAppSelector(state => state.users);

  const userId = (route.params as {userId?: number})?.userId;

  useEffect(() => {
    if (userId) {
      console.log('Fetching user details for ID:', userId);
      dispatch(fetchUserById(userId));
    }

    return () => {
      dispatch(setSelectedUser(null));
    };
  }, [userId, dispatch]);

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (successMessage) {
      Alert.alert('Success', successMessage);
      dispatch(clearSuccessMessage());
    }
  }, [successMessage, dispatch]);

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'locked':
        return '#FF4444';

      case 'unlocked':
        return '#00C851';

      case 'pending':
        return '#D4AF37'; // Updated to Primary Theme Color

      default:
        return '#888';
    }
  };

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'locked':
        return 'lock';

      case 'unlocked':
        return 'lock-open';

      case 'pending':
        return 'clock-outline';

      default:
        return 'account-question';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) {
      return 'N/A';
    }

    const date = new Date(dateString);

    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <View className="flex-1 bg-black">
        <StatusBar
          barStyle="light-content"
          backgroundColor="#000"
        />

        <View className="flex-1 justify-center items-center">
          <Icon name="loading" size={50} color="#D4AF37" />

          <Text className="text-[#888] text-base mt-5">
            Loading user details...
          </Text>
        </View>
      </View>
    );
  }

  if (!selectedUser) {
    return (
      <View className="flex-1 bg-black">
        <StatusBar
          barStyle="light-content"
          backgroundColor="#000"
        />

        {/* Header - Not Found State */}
        <View
          style={{
            paddingTop: insets.top + 25,
            backgroundColor: '#D4AF37', // Replaced LinearGradient
          }}
          className="pb-5 px-5 rounded-b-[30px]">
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={() => navigation.goBack()}>
              <Icon
                name="arrow-left"
                size={28}
                color="#0D0D0D"
              />
            </TouchableOpacity>

            <Text className="text-[#0D0D0D] text-[22px] font-bold tracking-[1px]">
              User Details
            </Text>

            <View className="w-7" />
          </View>
        </View>

        <View className="flex-1 justify-center items-center px-5">
          <Icon name="account-off" size={60} color="#666" />

          <Text className="text-[#888] text-lg mt-5 mb-8">
            User not found
          </Text>

          <TouchableOpacity
            className="px-8 py-3 rounded-xl"
            style={{ backgroundColor: '#D4AF37' }}
            onPress={() => navigation.goBack()}>
            <Text className="text-[#0D0D0D] font-bold text-base">
              Go Back
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <StatusBar
        barStyle="light-content"
        backgroundColor="#000"
      />

      {/* Header - Main State */}
      <View
        style={{
          paddingTop: insets.top + 25,
          backgroundColor: '#D4AF37', // Replaced LinearGradient
        }}
        className="pb-5 px-5 rounded-b-[30px]">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => navigation.goBack()}>
            <Icon
              name="arrow-left"
              size={28}
              color="#0D0D0D"
            />
          </TouchableOpacity>

          <Text className="text-[#0D0D0D] text-[22px] font-bold tracking-[1px]">
            User Details
          </Text>

          <TouchableOpacity>
            <Icon
              name="dots-vertical"
              size={28}
              color="#0D0D0D"
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{
          paddingBottom: 120,
          flexGrow: 1,
        }}
        showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View className="bg-[#111] rounded-[20px] p-6 items-center border border-[#D4AF3740] mb-5 mt-5">
          <View className="w-[100px] h-[100px] rounded-full bg-[#1A1A1A] justify-center items-center border-2 border-[#D4AF37] mb-4">
            <Icon
              name="account"
              size={60}
              color="#D4AF37"
            />
          </View>

          <Text className="text-white text-2xl font-bold mb-2">
            {selectedUser.name}
          </Text>

          <View
            className="flex-row items-center px-4 py-1.5 rounded-full border mb-2"
            style={{
              backgroundColor:
                getStatusColor(selectedUser.status) + '20',

              borderColor: getStatusColor(
                selectedUser.status,
              ),
            }}>
            <Icon
              name={getStatusIcon(selectedUser.status)}
              size={16}
              color={getStatusColor(selectedUser.status)}
            />

            <Text
              className="text-xs font-bold ml-1.5"
              style={{
                color: getStatusColor(selectedUser.status),
              }}>
              {(selectedUser.status || 'Unknown').toUpperCase()}
            </Text>
          </View>

          <Text className="text-[#666] text-[13px]">
            ID: {selectedUser.id}
          </Text>
        </View>

        {/* Quick Actions */}
        <View className="flex-row justify-around mb-6">
          <TouchableOpacity
            className="items-center"
            onPress={() => {
              if (selectedUser?.id) {
                (navigation as any).navigate('AssignKey', {
                  userId: selectedUser.id,
                });
              }
            }}>
            <View className="w-[55px] h-[55px] rounded-[15px] justify-center items-center border bg-[#D4AF3720] border-[#D4AF37]">
              <Icon name="key" size={24} color="#D4AF37" />
            </View>

            <Text className="text-white text-xs font-medium mt-2">
              Assign Key
            </Text>
          </TouchableOpacity>

          {selectedUser?.status === 'locked' && (
            <TouchableOpacity
              className="items-center"
              onPress={() => {
                if (selectedUser?.id) {
                  dispatch(forceUnlockUser(selectedUser.id));
                }
              }}>
              <View className="w-[55px] h-[55px] rounded-[15px] justify-center items-center border bg-[#FF444420] border-[#FF4444]">
                <Icon
                  name="lock-open"
                  size={24}
                  color="#FF4444"
                />
              </View>

              <Text className="text-white text-xs font-medium mt-2">
                Unlock
              </Text>
            </TouchableOpacity>
          )}

          {selectedUser?.status === 'unlocked' && (
            <TouchableOpacity
              className="items-center"
              onPress={() => {
                if (selectedUser?.id) {
                  dispatch(forceLockUser(selectedUser.id));
                }
              }}>
              <View className="w-[55px] h-[55px] rounded-[15px] justify-center items-center border bg-[#00C85120] border-[#00C851]">
                <Icon
                  name="lock"
                  size={24}
                  color="#00C851"
                />
              </View>

              <Text className="text-white text-xs font-medium mt-2">
                Lock
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            className="items-center"
            onPress={() =>
              navigation.navigate('AddUser' as never)
            }>
            <View className="w-[55px] h-[55px] rounded-[15px] justify-center items-center border bg-[#33B5E520] border-[#33B5E5]">
              <Icon
                name="pencil"
                size={24}
                color="#33B5E5"
              />
            </View>

            <Text className="text-white text-xs font-medium mt-2">
              Edit
            </Text>
          </TouchableOpacity>
        </View>

        {/* Contact Information */}
        <Text className="text-[#D4AF37] text-lg font-bold mb-4 mt-1">
          Contact Information
        </Text>

        <View className="bg-[#111] rounded-2xl border border-[#D4AF3740] mb-5">
          <View className="flex-row items-center p-[18px]">
            <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#D4AF3740]">
              <Icon name="phone" size={20} color="#D4AF37" />
            </View>

            <View className="flex-1 ml-4">
              <Text className="text-xs text-[#666] mb-1">
                Phone
              </Text>

              <Text className="text-sm text-white font-medium">
                {selectedUser.phone || 'N/A'}
              </Text>
            </View>

            <TouchableOpacity>
              <Icon
                name="content-copy"
                size={20}
                color="#666"
              />
            </TouchableOpacity>
          </View>

          <View className="h-[1px] bg-[#222] mx-[18px]" />

          <View className="flex-row items-center p-[18px]">
            <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#D4AF3740]">
              <Icon name="email" size={20} color="#D4AF37" />
            </View>

            <View className="flex-1 ml-4">
              <Text className="text-xs text-[#666] mb-1">
                Email
              </Text>

              <Text className="text-sm text-white font-medium">
                {selectedUser.email || 'N/A'}
              </Text>
            </View>

            <TouchableOpacity>
              <Icon
                name="content-copy"
                size={20}
                color="#666"
              />
            </TouchableOpacity>
          </View>

          <View className="h-[1px] bg-[#222] mx-[18px]" />

          <View className="flex-row items-center p-[18px]">
            <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#D4AF3740]">
              <Icon
                name="map-marker"
                size={20}
                color="#D4AF37"
              />
            </View>

            <View className="flex-1 ml-4">
              <Text className="text-xs text-[#666] mb-1">
                Address
              </Text>

              <Text className="text-sm text-white font-medium">
                {selectedUser.address || 'N/A'}
                {selectedUser.city
                  ? `, ${selectedUser.city}`
                  : ''}
                {selectedUser.state
                  ? `, ${selectedUser.state}`
                  : ''}
              </Text>
            </View>
          </View>
        </View>

        {/* Device Information */}
        <Text className="text-[#D4AF37] text-lg font-bold mb-4 mt-1">
          Device Information
        </Text>

        <View className="bg-[#111] rounded-2xl border border-[#D4AF3740] mb-5">
          <View className="flex-row items-center p-[18px]">
            <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#D4AF3740]">
              <Icon
                name="cellphone"
                size={20}
                color="#D4AF37"
              />
            </View>

            <View className="flex-1 ml-4">
              <Text className="text-xs text-[#666] mb-1">
                Device Name
              </Text>

              <Text className="text-sm text-white font-medium">
                {selectedUser.device_name || 'N/A'}
              </Text>
            </View>
          </View>

          <View className="h-[1px] bg-[#222] mx-[18px]" />

          <View className="flex-row items-center p-[18px]">
            <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#D4AF3740]">
              <Icon
                name="barcode"
                size={20}
                color="#D4AF37"
              />
            </View>

            <View className="flex-1 ml-4">
              <Text className="text-xs text-[#666] mb-1">
                IMEI
              </Text>

              <Text className="text-sm text-white font-medium">
                {selectedUser.imei || 'N/A'}
              </Text>
            </View>
          </View>

          <View className="h-[1px] bg-[#222] mx-[18px]" />

          <View className="flex-row items-center p-[18px]">
            <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#D4AF3740]">
              <Icon
                name="key-variant"
                size={20}
                color="#D4AF37"
              />
            </View>

            <View className="flex-1 ml-4">
              <Text className="text-xs text-[#666] mb-1">
                Last Key Code
              </Text>

              <Text className="text-sm text-white font-medium font-mono">
                {selectedUser.last_key_code || 'N/A'}
              </Text>
            </View>
          </View>
        </View>

        {/* Activity */}
        <Text className="text-[#D4AF37] text-lg font-bold mb-4 mt-1">
          Activity
        </Text>

        <View className="bg-[#111] rounded-2xl border border-[#D4AF3740] mb-5">
          <View className="flex-row items-center p-[18px]">
            <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#D4AF3740]">
              <Icon
                name="history"
                size={20}
                color="#D4AF37"
              />
            </View>

            <View className="flex-1 ml-4">
              <Text className="text-xs text-[#666] mb-1">
                Last Action
              </Text>

              <Text className="text-sm text-white font-medium">
                {selectedUser.last_action
                  ? `${selectedUser.last_action} at ${
                      selectedUser.last_action_at || 'N/A'
                    }`
                  : 'N/A'}
              </Text>
            </View>
          </View>

          <View className="h-[1px] bg-[#222] mx-[18px]" />

          <View className="flex-row items-center p-[18px]">
            <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#D4AF3740]">
              <Icon
                name="calendar-plus"
                size={20}
                color="#D4AF37"
              />
            </View>

            <View className="flex-1 ml-4">
              <Text className="text-xs text-[#666] mb-1">
                Created
              </Text>

              <Text className="text-sm text-white font-medium">
                {formatDate(selectedUser.created_at)}
              </Text>
            </View>
          </View>

          <View className="h-[1px] bg-[#222] mx-[18px]" />

          <View className="flex-row items-center p-[18px]">
            <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center border border-[#D4AF3740]">
              <Icon
                name="calendar-edit"
                size={20}
                color="#D4AF37"
              />
            </View>

            <View className="flex-1 ml-4">
              <Text className="text-xs text-[#666] mb-1">
                Last Updated
              </Text>

              <Text className="text-sm text-white font-medium">
                {formatDate(selectedUser.updated_at)}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default UserDetailsScreen;