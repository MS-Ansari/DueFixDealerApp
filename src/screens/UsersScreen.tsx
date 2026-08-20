// // import React, { useEffect } from 'react';
// // import {
// //     View,
// //     Text,
// //     StyleSheet,
// //     TouchableOpacity,
// //     ScrollView,
// //     StatusBar,
// // } from 'react-native';
// // import LinearGradient from 'react-native-linear-gradient';
// // import { useSafeAreaInsets } from 'react-native-safe-area-context';
// // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // import { useNavigation, DrawerActions } from '@react-navigation/native';
// // import { useAppSelector, useAppDispatch } from '../hooks';
// // import { fetchUsers } from '../store/slices';

// // const UsersScreen: React.FC = () => {
// //     const navigation = useNavigation();
// //     const insets = useSafeAreaInsets();
// //     const dispatch = useAppDispatch();
// //     const dealer = useAppSelector((state) => state.auth.dealer);
// //     const { users, loading } = useAppSelector((state) => state.users);
// //     const [filterStatus, setFilterStatus] = React.useState<string | null>(null);

// //     useEffect(() => {
// //         if (dealer?.dealer_id) {
// //             dispatch(fetchUsers(dealer.dealer_id));
// //         }
// //     }, [dealer?.dealer_id, dispatch]);

// //     // Calculate status counts from API data
// //     const statusCounts = {
// //         total: users.length,
// //         unlocked: users.filter((u: { status?: string }) => u.status === 'unlocked').length,
// //         locked: users.filter((u: { status?: string }) => u.status === 'locked').length,
// //         pending: users.filter((u: { status?: string }) => u.status === 'pending').length,
// //     };

// //     // Get highlight color based on status + IMEI
// //     const getHighlightColor = (status?: string, imei?: string | null) => {
// //         if (!imei) return null; // No IMEI = no highlight
// //         if (status === 'locked') return '#FF4444';
// //         if (status === 'unlocked') return '#00C851';
// //         if (status === 'pending') return '#FFD700';
// //         return null;
// //     };

// //     // Filter users based on selected status
// //     const filteredUsers = filterStatus 
// //         ? users.filter((u: { status?: string }) => u.status === filterStatus)
// //         : users;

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
// //                     <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
// //                         <Icon name="menu" size={28} color="#000" />
// //                     </TouchableOpacity>
// //                     <Text style={styles.logoText}>Users</Text>
// //                     <TouchableOpacity onPress={() => navigation.navigate('AddUser' as never)}>
// //                         <Icon name="plus" size={28} color="#000" />
// //                     </TouchableOpacity>
// //                 </View>
// //             </LinearGradient>

// //             <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
// //                 {/* Stats - Click to filter */}
// //                 <View style={styles.statsRow}>
// //                     <TouchableOpacity 
// //                         style={[styles.statCard, !filterStatus && styles.statCardActive]}
// //                         onPress={() => setFilterStatus(null)}
// //                     >
// //                         <Text style={styles.statValue}>{statusCounts.total}</Text>
// //                         <Text style={styles.statLabel}>All Users</Text>
// //                     </TouchableOpacity>
// //                     <TouchableOpacity 
// //                         style={[styles.statCard, filterStatus === 'unlocked' && styles.statCardActive]}
// //                         onPress={() => setFilterStatus('unlocked')}
// //                     >
// //                         <Text style={[styles.statValue, { color: '#00C851' }]}>{statusCounts.unlocked}</Text>
// //                         <Text style={styles.statLabel}>Unlocked</Text>
// //                     </TouchableOpacity>
// //                     <TouchableOpacity 
// //                         style={[styles.statCard, filterStatus === 'locked' && styles.statCardActive]}
// //                         onPress={() => setFilterStatus('locked')}
// //                     >
// //                         <Text style={[styles.statValue, { color: '#FF4444' }]}>{statusCounts.locked}</Text>
// //                         <Text style={styles.statLabel}>Locked</Text>
// //                     </TouchableOpacity>
// //                     <TouchableOpacity 
// //                         style={[styles.statCard, filterStatus === 'pending' && styles.statCardActive]}
// //                         onPress={() => setFilterStatus('pending')}
// //                     >
// //                         <Text style={[styles.statValue, { color: '#FFD700' }]}>{statusCounts.pending}</Text>
// //                         <Text style={styles.statLabel}>Pending</Text>
// //                     </TouchableOpacity>
// //                 </View>
                
// //                 {/* Active Filter Indicator */}
// //                 {filterStatus && (
// //                     <View style={styles.filterIndicator}>
// //                         <Text style={styles.filterText}>
// //                             Showing: {filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)}
// //                         </Text>
// //                         <TouchableOpacity onPress={() => setFilterStatus(null)}>
// //                             <Icon name="close-circle" size={20} color="#FFD700" />
// //                         </TouchableOpacity>
// //                     </View>
// //                 )}

// //                 {/* Search */}
// //                 <View style={styles.searchContainer}>
// //                     <Icon name="magnify" size={22} color="#666" />
// //                     <Text style={styles.searchText}>Search users...</Text>
// //                 </View>

// //                 {/* Loading */}
// //                 {loading && (
// //                     <View style={styles.loadingState}>
// //                         <Text style={styles.loadingText}>Loading users...</Text>
// //                     </View>
// //                 )}

// //                 {/* Users List */}
// //                 {!loading && filteredUsers.length > 0 && (
// //                     <View style={styles.usersList}>
// //                         {filteredUsers.map((user: { id?: number; name: string; phone: string; email: string; imei?: string | null; status?: string }, index: number) => (
// //                             <TouchableOpacity 
// //                                 key={user.id || index} 
// //                                 style={[
// //                                     styles.userCard,
// //                                     getHighlightColor(user.status, user.imei) && {
// //                                         borderColor: getHighlightColor(user.status, user.imei)!,
// //                                         borderWidth: 2,
// //                                         backgroundColor: getHighlightColor(user.status, user.imei)! + '10',
// //                                     }
// //                                 ]}
// //                                 onPress={() => {
// //                                     if (user.id) {
// //                                         console.log('Navigating to user details:', user.id);
// //                                         (navigation as any).navigate('UserDetails', { userId: user.id });
// //                                     }
// //                                 }}
// //                                 activeOpacity={0.8}
// //                             >
// //                                 <View style={[
// //                                     styles.userIcon,
// //                                     getHighlightColor(user.status, user.imei) && {
// //                                         borderColor: getHighlightColor(user.status, user.imei)!,
// //                                         backgroundColor: getHighlightColor(user.status, user.imei)! + '20',
// //                                     }
// //                                 ]}>
// //                                     <Icon name="account" size={30} color="#FFD700" />
// //                                 </View>
// //                                 <View style={styles.userInfo}>
// //                                     <View style={styles.userNameRow}>
// //                                         <Text style={styles.userName}>{user.name}</Text>
// //                                         {user.imei && (
// //                                             <View style={[
// //                                                 styles.imeiBadge,
// //                                                 {
// //                                                     borderColor: getHighlightColor(user.status, user.imei) || '#00C851',
// //                                                     backgroundColor: (getHighlightColor(user.status, user.imei) || '#00C851') + '20',
// //                                                 }
// //                                             ]}>
// //                                                 <Icon name="cellphone-check" size={12} color={getHighlightColor(user.status, user.imei) || '#00C851'} />
// //                                                 <Text style={[styles.imeiText, { color: getHighlightColor(user.status, user.imei) || '#00C851' }]}>Has IMEI</Text>
// //                                             </View>
// //                                         )}
// //                                     </View>
// //                                     <Text style={styles.userPhone}>{user.phone}</Text>
// //                                     <Text style={styles.userEmail}>{user.email}</Text>
// //                                     {user.status && (
// //                                         <View style={[styles.statusBadge, { 
// //                                             backgroundColor: user.status === 'locked' ? '#FF444420' : 
// //                                                             user.status === 'unlocked' ? '#00C85120' : '#FFD70020',
// //                                             borderColor: user.status === 'locked' ? '#FF4444' : 
// //                                                         user.status === 'unlocked' ? '#00C851' : '#FFD700'
// //                                         }]}>
// //                                             <Icon 
// //                                                 name={user.status === 'locked' ? 'lock' : 
// //                                                       user.status === 'unlocked' ? 'lock-open' : 'clock-outline'} 
// //                                                 size={12} 
// //                                                 color={user.status === 'locked' ? '#FF4444' : 
// //                                                        user.status === 'unlocked' ? '#00C851' : '#FFD700'} 
// //                                             />
// //                                             <Text style={[styles.statusBadgeText, { 
// //                                                 color: user.status === 'locked' ? '#FF4444' : 
// //                                                        user.status === 'unlocked' ? '#00C851' : '#FFD700'
// //                                             }]}>
// //                                                 {user.status.toUpperCase()}
// //                                             </Text>
// //                                         </View>
// //                                     )}
// //                                 </View>
// //                                 <Icon name="chevron-right" size={24} color="#666" />
// //                             </TouchableOpacity>
// //                         ))}
// //                     </View>
// //                 )}

// //                 {/* Empty State */}
// //                 {!loading && filteredUsers.length === 0 && (
// //                     <View style={styles.emptyState}>
// //                         <View style={styles.emptyIcon}>
// //                             <Icon name="account-group" size={50} color="#FFD700" />
// //                         </View>
// //                         <Text style={styles.emptyTitle}>No Users Found</Text>
// //                         <Text style={styles.emptyText}>Start by adding your first user</Text>
// //                         <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AddUser' as never)}>
// //                             <Icon name="plus" size={20} color="#000" />
// //                             <Text style={styles.addButtonText}>Add User</Text>
// //                         </TouchableOpacity>
// //                     </View>
// //                 )}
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
// //     },
// //     content: {
// //         flex: 1,
// //         paddingHorizontal: 16,
// //     },
// //     statsRow: {
// //         flexDirection: 'row',
// //         gap: 10,
// //         marginTop: 20,
// //         marginBottom: 20,
// //     },
// //     statCard: {
// //         flex: 1,
// //         backgroundColor: '#111',
// //         borderRadius: 12,
// //         padding: 15,
// //         alignItems: 'center',
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //     },
// //     statValue: {
// //         fontSize: 24,
// //         fontWeight: 'bold',
// //         color: '#FFD700',
// //     },
// //     statLabel: {
// //         fontSize: 11,
// //         color: '#888',
// //         marginTop: 4,
// //     },
// //     searchContainer: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         backgroundColor: '#111',
// //         borderRadius: 12,
// //         paddingHorizontal: 15,
// //         paddingVertical: 12,
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //         marginBottom: 20,
// //     },
// //     searchText: {
// //         marginLeft: 10,
// //         color: '#666',
// //         fontSize: 14,
// //     },
// //     emptyState: {
// //         alignItems: 'center',
// //         marginTop: 50,
// //     },
// //     emptyIcon: {
// //         width: 100,
// //         height: 100,
// //         borderRadius: 50,
// //         backgroundColor: '#111',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         borderWidth: 1,
// //         borderColor: '#FFD700',
// //         marginBottom: 20,
// //     },
// //     emptyTitle: {
// //         fontSize: 20,
// //         fontWeight: 'bold',
// //         color: '#FFF',
// //         marginBottom: 8,
// //     },
// //     emptyText: {
// //         fontSize: 14,
// //         color: '#888',
// //         marginBottom: 25,
// //     },
// //     addButton: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         backgroundColor: '#FFD700',
// //         paddingHorizontal: 25,
// //         paddingVertical: 12,
// //         borderRadius: 12,
// //         gap: 8,
// //     },
// //     addButtonText: {
// //         color: '#000',
// //         fontWeight: 'bold',
// //         fontSize: 15,
// //     },
// //     loadingState: {
// //         alignItems: 'center',
// //         marginTop: 50,
// //     },
// //     loadingText: {
// //         color: '#888',
// //         fontSize: 16,
// //     },
// //     usersList: {
// //         gap: 12,
// //     },
// //     userCard: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         backgroundColor: '#111',
// //         borderRadius: 16,
// //         padding: 15,
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //     },
// //     userIcon: {
// //         width: 50,
// //         height: 50,
// //         borderRadius: 25,
// //         backgroundColor: '#1A1A1A',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         borderWidth: 1,
// //         borderColor: '#FFD700',
// //     },
// //     userInfo: {
// //         flex: 1,
// //         marginLeft: 15,
// //     },
// //     userName: {
// //         fontSize: 16,
// //         fontWeight: 'bold',
// //         color: '#FFF',
// //         marginBottom: 4,
// //     },
// //     userPhone: {
// //         fontSize: 13,
// //         color: '#888',
// //         marginBottom: 2,
// //     },
// //     userEmail: {
// //         fontSize: 12,
// //         color: '#666',
// //     },
// //     statCardActive: {
// //         borderColor: '#FFD700',
// //         borderWidth: 2,
// //         backgroundColor: '#FFD70010',
// //     },
// //     filterIndicator: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         justifyContent: 'space-between',
// //         backgroundColor: '#111',
// //         borderRadius: 12,
// //         paddingHorizontal: 15,
// //         paddingVertical: 10,
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //         marginBottom: 15,
// //     },
// //     filterText: {
// //         color: '#FFD700',
// //         fontSize: 14,
// //         fontWeight: '500',
// //     },
// //     // Dynamic highlight styles applied inline based on status + IMEI
// //     // pending + IMEI = #FFD700 (yellow)
// //     // locked + IMEI = #FF4444 (red)
// //     // unlocked + IMEI = #00C851 (green)
// //     // no IMEI = no highlight
// //     userNameRow: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         gap: 8,
// //         marginBottom: 4,
// //     },
// //     imeiBadge: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         backgroundColor: '#00C85120',
// //         paddingHorizontal: 8,
// //         paddingVertical: 3,
// //         borderRadius: 10,
// //         borderWidth: 1,
// //         borderColor: '#00C851',
// //         gap: 4,
// //     },
// //     imeiText: {
// //         color: '#00C851',
// //         fontSize: 10,
// //         fontWeight: 'bold',
// //     },
// //     statusBadge: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         alignSelf: 'flex-start',
// //         paddingHorizontal: 10,
// //         paddingVertical: 4,
// //         borderRadius: 12,
// //         borderWidth: 1,
// //         marginTop: 6,
// //         gap: 5,
// //     },
// //     statusBadgeText: {
// //         fontSize: 11,
// //         fontWeight: 'bold',
// //     },
// // });

// // export default UsersScreen;



// import React, {useEffect} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ScrollView,
//   StatusBar,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import {useSafeAreaInsets} from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import {useNavigation, DrawerActions} from '@react-navigation/native';
// import {useAppSelector, useAppDispatch} from '../hooks';
// import {fetchUsers} from '../store/slices';

// const UsersScreen: React.FC = () => {
//   const navigation = useNavigation();
//   const insets = useSafeAreaInsets();
//   const dispatch = useAppDispatch();

//   const dealer = useAppSelector(state => state.auth.dealer);
//   const {users, loading} = useAppSelector(state => state.users);

//   const [filterStatus, setFilterStatus] = React.useState<
//     string | null
//   >(null);

//   useEffect(() => {
//     if (dealer?.dealer_id) {
//       dispatch(fetchUsers(dealer.dealer_id));
//     }
//   }, [dealer?.dealer_id, dispatch]);

//   // Calculate status counts from API data
//   const statusCounts = {
//     total: users.length,
//     unlocked: users.filter(
//       (u: {status?: string}) => u.status === 'unlocked',
//     ).length,
//     locked: users.filter(
//       (u: {status?: string}) => u.status === 'locked',
//     ).length,
//     pending: users.filter(
//       (u: {status?: string}) => u.status === 'pending',
//     ).length,
//   };

//   // Get highlight color based on status + IMEI
//   const getHighlightColor = (
//     status?: string,
//     imei?: string | null,
//   ) => {
//     if (!imei) {
//       return null;
//     }

//     if (status === 'locked') {
//       return '#FF4444';
//     }

//     if (status === 'unlocked') {
//       return '#00C851';
//     }

//     if (status === 'pending') {
//       return '#FFD700';
//     }

//     return null;
//   };

//   // Filter users based on selected status
//   const filteredUsers = filterStatus
//     ? users.filter(
//         (u: {status?: string}) =>
//           u.status === filterStatus,
//       )
//     : users;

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
//             onPress={() =>
//               navigation.dispatch(DrawerActions.openDrawer())
//             }>
//             <Icon name="menu" size={28} color="#000" />
//           </TouchableOpacity>

//           <Text className="text-[22px] font-bold text-black">
//             Users
//           </Text>

//           <TouchableOpacity
//             onPress={() =>
//               navigation.navigate('AddUser' as never)
//             }>
//             <Icon name="plus" size={28} color="#000" />
//           </TouchableOpacity>
//         </View>
//       </LinearGradient>

//       <ScrollView
//         className="flex-1 px-4"
//         showsVerticalScrollIndicator={false}>
//         {/* Stats */}
//         <View className="flex-row gap-[10px] mt-5 mb-5">
//           <TouchableOpacity
//             className={`flex-1 bg-[#111] rounded-xl p-[15px] items-center border ${
//               !filterStatus
//                 ? 'border-[#FFD700] bg-[#FFD70010] border-2'
//                 : 'border-[#FFD70040]'
//             }`}
//             onPress={() => setFilterStatus(null)}>
//             <Text className="text-2xl font-bold text-[#FFD700]">
//               {statusCounts.total}
//             </Text>

//             <Text className="text-[11px] text-[#888] mt-1">
//               All Users
//             </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             className={`flex-1 bg-[#111] rounded-xl p-[15px] items-center border ${
//               filterStatus === 'unlocked'
//                 ? 'border-[#FFD700] bg-[#FFD70010] border-2'
//                 : 'border-[#FFD70040]'
//             }`}
//             onPress={() => setFilterStatus('unlocked')}>
//             <Text className="text-2xl font-bold text-[#00C851]">
//               {statusCounts.unlocked}
//             </Text>

//             <Text className="text-[11px] text-[#888] mt-1">
//               Unlocked
//             </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             className={`flex-1 bg-[#111] rounded-xl p-[15px] items-center border ${
//               filterStatus === 'locked'
//                 ? 'border-[#FFD700] bg-[#FFD70010] border-2'
//                 : 'border-[#FFD70040]'
//             }`}
//             onPress={() => setFilterStatus('locked')}>
//             <Text className="text-2xl font-bold text-[#FF4444]">
//               {statusCounts.locked}
//             </Text>

//             <Text className="text-[11px] text-[#888] mt-1">
//               Locked
//             </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             className={`flex-1 bg-[#111] rounded-xl p-[15px] items-center border ${
//               filterStatus === 'pending'
//                 ? 'border-[#FFD700] bg-[#FFD70010] border-2'
//                 : 'border-[#FFD70040]'
//             }`}
//             onPress={() => setFilterStatus('pending')}>
//             <Text className="text-2xl font-bold text-[#FFD700]">
//               {statusCounts.pending}
//             </Text>

//             <Text className="text-[11px] text-[#888] mt-1">
//               Pending
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Filter Indicator */}
//         {filterStatus && (
//           <View className="flex-row items-center justify-between bg-[#111] rounded-xl px-4 py-2.5 border border-[#FFD70040] mb-4">
//             <Text className="text-[#FFD700] text-sm font-medium">
//               Showing:{' '}
//               {filterStatus.charAt(0).toUpperCase() +
//                 filterStatus.slice(1)}
//             </Text>

//             <TouchableOpacity
//               onPress={() => setFilterStatus(null)}>
//               <Icon
//                 name="close-circle"
//                 size={20}
//                 color="#FFD700"
//               />
//             </TouchableOpacity>
//           </View>
//         )}

//         {/* Search */}
//         <View className="flex-row items-center bg-[#111] rounded-xl px-4 py-3 border border-[#FFD70040] mb-5">
//           <Icon name="magnify" size={22} color="#666" />

//           <Text className="ml-2.5 text-[#666] text-sm">
//             Search users...
//           </Text>
//         </View>

//         {/* Loading */}
//         {loading && (
//           <View className="items-center mt-[50px]">
//             <Text className="text-[#888] text-base">
//               Loading users...
//             </Text>
//           </View>
//         )}

//         {/* Users List */}
//         {!loading && filteredUsers.length > 0 && (
//           <View className="gap-3">
//             {filteredUsers.map(
//               (
//                 user: {
//                   id?: number;
//                   name: string;
//                   phone: string;
//                   email: string;
//                   imei?: string | null;
//                   status?: string;
//                 },
//                 index: number,
//               ) => (
//                 <TouchableOpacity
//                   key={user.id || index}
//                   className="flex-row items-center bg-[#111] rounded-2xl p-4 border border-[#FFD70040]"
//                   style={
//                     getHighlightColor(
//                       user.status,
//                       user.imei,
//                     )
//                       ? {
//                           borderColor: getHighlightColor(
//                             user.status,
//                             user.imei,
//                           )!,
//                           borderWidth: 2,
//                           backgroundColor:
//                             getHighlightColor(
//                               user.status,
//                               user.imei,
//                             )! + '10',
//                         }
//                       : {}
//                   }
//                   onPress={() => {
//                     if (user.id) {
//                       console.log(
//                         'Navigating to user details:',
//                         user.id,
//                       );

//                       (navigation as any).navigate(
//                         'UserDetails',
//                         {
//                           userId: user.id,
//                         },
//                       );
//                     }
//                   }}
//                   activeOpacity={0.8}>
//                   <View
//                     className="w-[50px] h-[50px] rounded-full bg-[#1A1A1A] justify-center items-center border border-[#FFD700]"
//                     style={
//                       getHighlightColor(
//                         user.status,
//                         user.imei,
//                       )
//                         ? {
//                             borderColor: getHighlightColor(
//                               user.status,
//                               user.imei,
//                             )!,
//                             backgroundColor:
//                               getHighlightColor(
//                                 user.status,
//                                 user.imei,
//                               )! + '20',
//                           }
//                         : {}
//                     }>
//                     <Icon
//                       name="account"
//                       size={30}
//                       color="#FFD700"
//                     />
//                   </View>

//                   <View className="flex-1 ml-4">
//                     <View className="flex-row items-center gap-2 mb-1">
//                       <Text className="text-base font-bold text-white">
//                         {user.name}
//                       </Text>

//                       {user.imei && (
//                         <View
//                           className="flex-row items-center px-2 py-[3px] rounded-[10px] border"
//                           style={{
//                             borderColor:
//                               getHighlightColor(
//                                 user.status,
//                                 user.imei,
//                               ) || '#00C851',

//                             backgroundColor:
//                               (getHighlightColor(
//                                 user.status,
//                                 user.imei,
//                               ) || '#00C851') + '20',
//                           }}>
//                           <Icon
//                             name="cellphone-check"
//                             size={12}
//                             color={
//                               getHighlightColor(
//                                 user.status,
//                                 user.imei,
//                               ) || '#00C851'
//                             }
//                           />

//                           <Text
//                             className="text-[10px] font-bold ml-1"
//                             style={{
//                               color:
//                                 getHighlightColor(
//                                   user.status,
//                                   user.imei,
//                                 ) || '#00C851',
//                             }}>
//                             Has IMEI
//                           </Text>
//                         </View>
//                       )}
//                     </View>

//                     <Text className="text-[13px] text-[#888] mb-[2px]">
//                       {user.phone}
//                     </Text>

//                     <Text className="text-xs text-[#666]">
//                       {user.email}
//                     </Text>

//                     {user.status && (
//                       <View
//                         className="flex-row items-center self-start px-[10px] py-1 rounded-xl border mt-2"
//                         style={{
//                           backgroundColor:
//                             user.status === 'locked'
//                               ? '#FF444420'
//                               : user.status === 'unlocked'
//                               ? '#00C85120'
//                               : '#FFD70020',

//                           borderColor:
//                             user.status === 'locked'
//                               ? '#FF4444'
//                               : user.status === 'unlocked'
//                               ? '#00C851'
//                               : '#FFD700',
//                         }}>
//                         <Icon
//                           name={
//                             user.status === 'locked'
//                               ? 'lock'
//                               : user.status === 'unlocked'
//                               ? 'lock-open'
//                               : 'clock-outline'
//                           }
//                           size={12}
//                           color={
//                             user.status === 'locked'
//                               ? '#FF4444'
//                               : user.status === 'unlocked'
//                               ? '#00C851'
//                               : '#FFD700'
//                           }
//                         />

//                         <Text
//                           className="text-[11px] font-bold ml-1"
//                           style={{
//                             color:
//                               user.status === 'locked'
//                                 ? '#FF4444'
//                                 : user.status ===
//                                   'unlocked'
//                                 ? '#00C851'
//                                 : '#FFD700',
//                           }}>
//                           {user.status.toUpperCase()}
//                         </Text>
//                       </View>
//                     )}
//                   </View>

//                   <Icon
//                     name="chevron-right"
//                     size={24}
//                     color="#666"
//                   />
//                 </TouchableOpacity>
//               ),
//             )}
//           </View>
//         )}

//         {/* Empty State */}
//         {!loading && filteredUsers.length === 0 && (
//           <View className="items-center mt-[50px]">
//             <View className="w-[100px] h-[100px] rounded-full bg-[#111] justify-center items-center border border-[#FFD700] mb-5">
//               <Icon
//                 name="account-group"
//                 size={50}
//                 color="#FFD700"
//               />
//             </View>

//             <Text className="text-white text-xl font-bold mb-2">
//               No Users Found
//             </Text>

//             <Text className="text-sm text-[#888] mb-6">
//               Start by adding your first user
//             </Text>

//             <TouchableOpacity
//               className="flex-row items-center bg-[#FFD700] px-6 py-3 rounded-xl"
//               onPress={() =>
//                 navigation.navigate('AddUser' as never)
//               }>
//               <Icon name="plus" size={20} color="#000" />

//               <Text className="text-black font-bold text-[15px] ml-2">
//                 Add User
//               </Text>
//             </TouchableOpacity>
//           </View>
//         )}
//       </ScrollView>
//     </View>
//   );
// };

// export default UsersScreen;


import React, {useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation, DrawerActions} from '@react-navigation/native';
import {useAppSelector, useAppDispatch} from '../hooks';
import {fetchUsers} from '../store/slices';

const UsersScreen: React.FC = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();

  const dealer = useAppSelector(state => state.auth.dealer);
  const {users, loading} = useAppSelector(state => state.users);

  const [filterStatus, setFilterStatus] = React.useState<string | null>(null);

  useEffect(() => {
    if (dealer?.dealer_id) {
      dispatch(fetchUsers(dealer.dealer_id));
    }
  }, [dealer?.dealer_id, dispatch]);

  // Calculate status counts from API data
  const statusCounts = {
    total: users.length,
    unlocked: users.filter(
      (u: {status?: string}) => u.status === 'unlocked',
    ).length,
    locked: users.filter(
      (u: {status?: string}) => u.status === 'locked',
    ).length,
    pending: users.filter(
      (u: {status?: string}) => u.status === 'pending',
    ).length,
  };

  // Get highlight color based on status + IMEI
  const getHighlightColor = (
    status?: string,
    imei?: string | null,
  ) => {
    if (!imei) {
      return null;
    }

    if (status === 'locked') {
      return '#FF4444';
    }

    if (status === 'unlocked') {
      return '#00C851';
    }

    if (status === 'pending') {
      return '#D4AF37'; // Updated to Primary Theme Color
    }

    return null;
  };

  // Filter users based on selected status
  const filteredUsers = filterStatus
    ? users.filter(
        (u: {status?: string}) =>
          u.status === filterStatus,
      )
    : users;

  return (
    <View className="flex-1 bg-black">
      <StatusBar
        barStyle="light-content"
        backgroundColor="#000"
      />

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 25,
          backgroundColor: '#D4AF37', // Replaced LinearGradient with Solid Primary Theme Color
        }}
        className="pb-5 px-5 rounded-b-[30px]">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() =>
              navigation.dispatch(DrawerActions.openDrawer())
            }>
            <Icon name="menu" size={28} color="#0D0D0D" />
          </TouchableOpacity>

          <Text className="text-[22px] font-bold text-[#0D0D0D]">
            Users
          </Text>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('AddUser' as never)
            }>
            <Icon name="plus" size={28} color="#0D0D0D" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}>
        {/* Stats */}
        <View className="flex-row gap-[10px] mt-5 mb-5">
          <TouchableOpacity
            className={`flex-1 bg-[#111] rounded-xl p-[15px] items-center border ${
              !filterStatus
                ? 'border-[#D4AF37] bg-[#D4AF3710] border-2'
                : 'border-[#D4AF3740]'
            }`}
            onPress={() => setFilterStatus(null)}>
            <Text className="text-2xl font-bold text-[#D4AF37]">
              {statusCounts.total}
            </Text>

            <Text className="text-[11px] text-[#888] mt-1">
              All Users
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`flex-1 bg-[#111] rounded-xl p-[15px] items-center border ${
              filterStatus === 'unlocked'
                ? 'border-[#D4AF37] bg-[#D4AF3710] border-2'
                : 'border-[#D4AF3740]'
            }`}
            onPress={() => setFilterStatus('unlocked')}>
            <Text className="text-2xl font-bold text-[#00C851]">
              {statusCounts.unlocked}
            </Text>

            <Text className="text-[11px] text-[#888] mt-1">
              Unlocked
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`flex-1 bg-[#111] rounded-xl p-[15px] items-center border ${
              filterStatus === 'locked'
                ? 'border-[#D4AF37] bg-[#D4AF3710] border-2'
                : 'border-[#D4AF3740]'
            }`}
            onPress={() => setFilterStatus('locked')}>
            <Text className="text-2xl font-bold text-[#FF4444]">
              {statusCounts.locked}
            </Text>

            <Text className="text-[11px] text-[#888] mt-1">
              Locked
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`flex-1 bg-[#111] rounded-xl p-[15px] items-center border ${
              filterStatus === 'pending'
                ? 'border-[#D4AF37] bg-[#D4AF3710] border-2'
                : 'border-[#D4AF3740]'
            }`}
            onPress={() => setFilterStatus('pending')}>
            <Text className="text-2xl font-bold text-[#D4AF37]">
              {statusCounts.pending}
            </Text>

            <Text className="text-[11px] text-[#888] mt-1">
              Pending
            </Text>
          </TouchableOpacity>
        </View>

        {/* Filter Indicator */}
        {filterStatus && (
          <View className="flex-row items-center justify-between bg-[#111] rounded-xl px-4 py-2.5 border border-[#D4AF3740] mb-4">
            <Text className="text-[#D4AF37] text-sm font-medium">
              Showing:{' '}
              {filterStatus.charAt(0).toUpperCase() +
                filterStatus.slice(1)}
            </Text>

            <TouchableOpacity
              onPress={() => setFilterStatus(null)}>
              <Icon
                name="close-circle"
                size={20}
                color="#D4AF37"
              />
            </TouchableOpacity>
          </View>
        )}

        {/* Search */}
        <View className="flex-row items-center bg-[#111] rounded-xl px-4 py-3 border border-[#D4AF3740] mb-5">
          <Icon name="magnify" size={22} color="#666" />

          <Text className="ml-2.5 text-[#666] text-sm">
            Search users...
          </Text>
        </View>

        {/* Loading */}
        {loading && (
          <View className="items-center mt-[50px]">
            <Text className="text-[#888] text-base">
              Loading users...
            </Text>
          </View>
        )}

        {/* Users List */}
        {!loading && filteredUsers.length > 0 && (
          <View className="gap-3">
            {filteredUsers.map(
              (
                user: {
                  id?: number;
                  name: string;
                  phone: string;
                  email: string;
                  imei?: string | null;
                  status?: string;
                },
                index: number,
              ) => (
                <TouchableOpacity
                  key={user.id || index}
                  className="flex-row items-center bg-[#111] rounded-2xl p-4 border border-[#D4AF3740]"
                  style={
                    getHighlightColor(
                      user.status,
                      user.imei,
                    )
                      ? {
                          borderColor: getHighlightColor(
                            user.status,
                            user.imei,
                          )!,
                          borderWidth: 2,
                          backgroundColor:
                            getHighlightColor(
                              user.status,
                              user.imei,
                            )! + '10',
                        }
                      : {}
                  }
                  onPress={() => {
                    if (user.id) {
                      console.log(
                        'Navigating to user details:',
                        user.id,
                      );

                      (navigation as any).navigate(
                        'UserDetails',
                        {
                          userId: user.id,
                        },
                      );
                    }
                  }}
                  activeOpacity={0.8}>
                  <View
                    className="w-[50px] h-[50px] rounded-full bg-[#1A1A1A] justify-center items-center border border-[#D4AF37]"
                    style={
                      getHighlightColor(
                        user.status,
                        user.imei,
                      )
                        ? {
                            borderColor: getHighlightColor(
                              user.status,
                              user.imei,
                            )!,
                            backgroundColor:
                              getHighlightColor(
                                user.status,
                                user.imei,
                              )! + '20',
                          }
                        : {}
                    }>
                    <Icon
                      name="account"
                      size={30}
                      color="#D4AF37"
                    />
                  </View>

                  <View className="flex-1 ml-4">
                    <View className="flex-row items-center gap-2 mb-1">
                      <Text className="text-base font-bold text-white">
                        {user.name}
                      </Text>

                      {user.imei && (
                        <View
                          className="flex-row items-center px-2 py-[3px] rounded-[10px] border"
                          style={{
                            borderColor:
                              getHighlightColor(
                                user.status,
                                user.imei,
                              ) || '#00C851',

                            backgroundColor:
                              (getHighlightColor(
                                user.status,
                                user.imei,
                              ) || '#00C851') + '20',
                          }}>
                          <Icon
                            name="cellphone-check"
                            size={12}
                            color={
                              getHighlightColor(
                                user.status,
                                user.imei,
                              ) || '#00C851'
                            }
                          />

                          <Text
                            className="text-[10px] font-bold ml-1"
                            style={{
                              color:
                                getHighlightColor(
                                  user.status,
                                  user.imei,
                                ) || '#00C851',
                            }}>
                            Has IMEI
                          </Text>
                        </View>
                      )}
                    </View>

                    <Text className="text-[13px] text-[#888] mb-[2px]">
                      {user.phone}
                    </Text>

                    <Text className="text-xs text-[#666]">
                      {user.email}
                    </Text>

                    {user.status && (
                      <View
                        className="flex-row items-center self-start px-[10px] py-1 rounded-xl border mt-2"
                        style={{
                          backgroundColor:
                            user.status === 'locked'
                              ? '#FF444420'
                              : user.status === 'unlocked'
                              ? '#00C85120'
                              : '#D4AF3720',

                          borderColor:
                            user.status === 'locked'
                              ? '#FF4444'
                              : user.status === 'unlocked'
                              ? '#00C851'
                              : '#D4AF37',
                        }}>
                        <Icon
                          name={
                            user.status === 'locked'
                              ? 'lock'
                              : user.status === 'unlocked'
                              ? 'lock-open'
                              : 'clock-outline'
                          }
                          size={12}
                          color={
                            user.status === 'locked'
                              ? '#FF4444'
                              : user.status === 'unlocked'
                              ? '#00C851'
                              : '#D4AF37'
                          }
                        />

                        <Text
                          className="text-[11px] font-bold ml-1"
                          style={{
                            color:
                              user.status === 'locked'
                                ? '#FF4444'
                                : user.status ===
                                  'unlocked'
                                ? '#00C851'
                                : '#D4AF37',
                          }}>
                          {user.status.toUpperCase()}
                        </Text>
                      </View>
                    )}
                  </View>

                  <Icon
                    name="chevron-right"
                    size={24}
                    color="#666"
                  />
                </TouchableOpacity>
              ),
            )}
          </View>
        )}

        {/* Empty State */}
        {!loading && filteredUsers.length === 0 && (
          <View className="items-center mt-[50px]">
            <View className="w-[100px] h-[100px] rounded-full bg-[#111] justify-center items-center border border-[#D4AF37] mb-5">
              <Icon
                name="account-group"
                size={50}
                color="#D4AF37"
              />
            </View>

            <Text className="text-white text-xl font-bold mb-2">
              No Users Found
            </Text>

            <Text className="text-sm text-[#888] mb-6">
              Start by adding your first user
            </Text>

            <TouchableOpacity
              className="flex-row items-center bg-[#D4AF37] px-6 py-3 rounded-xl"
              onPress={() =>
                navigation.navigate('AddUser' as never)
              }>
              <Icon name="plus" size={20} color="#0D0D0D" />

              <Text className="text-[#0D0D0D] font-bold text-[15px] ml-2">
                Add User
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default UsersScreen;