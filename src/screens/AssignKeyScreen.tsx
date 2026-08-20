// // import React, { useEffect } from 'react';
// // import {
// //     View,
// //     Text,
// //     StyleSheet,
// //     TouchableOpacity,
// //     StatusBar,
// //     Alert,
// //     ActivityIndicator,
// //     ScrollView,
// // } from 'react-native';
// // import LinearGradient from 'react-native-linear-gradient';
// // import { useSafeAreaInsets } from 'react-native-safe-area-context';
// // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // import { useNavigation, useRoute } from '@react-navigation/native';
// // import { useAppSelector, useAppDispatch } from '../hooks';
// // import { assignKey, clearError, clearSuccessMessage, fetchUserById, fetchUnusedKeys } from '../store/slices';
// // import { Key } from '../store/slices';

// // const AssignKeyScreen: React.FC = () => {
// //     const insets = useSafeAreaInsets();
// //     const navigation = useNavigation();
// //     const route = useRoute();
// //     const dispatch = useAppDispatch();

// //     const { selectedUser, unusedKeys, loading, error, successMessage } = useAppSelector((state) => state.users);
// //     const dealer = useAppSelector((state) => state.auth.dealer);
// //     const userId = (route.params as { userId?: number })?.userId;

// //     useEffect(() => {
// //         if (userId) {
// //             dispatch(fetchUserById(userId));
// //         }
// //         if (dealer?.dealer_id) {
// //             dispatch(fetchUnusedKeys(dealer.dealer_id));
// //         }
// //     }, [userId, dealer?.dealer_id, dispatch]);

// //     useEffect(() => {
// //         if (error) {
// //             Alert.alert('Error', error);
// //             dispatch(clearError());
// //         }
// //     }, [error, dispatch]);

// //     useEffect(() => {
// //         if (successMessage) {
// //             Alert.alert('Success', successMessage, [
// //                 { text: 'OK', onPress: () => navigation.goBack() }
// //             ]);
// //             dispatch(clearSuccessMessage());
// //         }
// //     }, [successMessage, dispatch, navigation]);

// //     const handleAssignKey = (keyCode: string) => {
// //         if (!userId) {
// //             Alert.alert('Error', 'User ID not found');
// //             return;
// //         }

// //         Alert.alert(
// //             'Assign Key',
// //             `Assign key "${keyCode}" to ${selectedUser?.name || 'user'}?`,
// //             [
// //                 { text: 'Cancel', style: 'cancel' },
// //                 {
// //                     text: 'Assign',
// //                     onPress: () => {
// //                         console.log('Assigning key:', keyCode, 'to user:', userId);
// //                         dispatch(assignKey({ userId, keyCode: keyCode.trim() }));
// //                     }
// //                 }
// //             ]
// //         );
// //     };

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
// //                     <Text style={styles.logoText}>Assign Key</Text>
// //                     <View style={{ width: 28 }} />
// //                 </View>
// //             </LinearGradient>

// //             <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
// //                 {/* User Info Card */}
// //                 {selectedUser && (
// //                     <View style={styles.userCard}>
// //                         <View style={styles.userIcon}>
// //                             <Icon name="account" size={30} color="#FFD700" />
// //                         </View>
// //                         <View style={styles.userInfo}>
// //                             <Text style={styles.userName}>{selectedUser.name}</Text>
// //                             <Text style={styles.userPhone}>{selectedUser.phone}</Text>
// //                         </View>
// //                     </View>
// //                 )}

// //                 {/* Available Keys Section */}
// //                 <View style={styles.sectionCard}>
// //                     <View style={styles.sectionHeader}>
// //                         <Icon name="key-chain" size={22} color="#FFD700" />
// //                         <Text style={styles.sectionTitle}>Available Keys ({unusedKeys.length})</Text>
// //                     </View>

// //                     {loading && unusedKeys.length === 0 ? (
// //                         <ActivityIndicator color="#FFD700" style={{ marginVertical: 20 }} />
// //                     ) : unusedKeys.length === 0 ? (
// //                         <View style={styles.emptyState}>
// //                             <Icon name="key-remove" size={40} color="#666" />
// //                             <Text style={styles.emptyText}>No unused keys available</Text>
// //                         </View>
// //                     ) : (
// //                         <View style={styles.keysList}>
// //                             {unusedKeys.map((key: Key, index: number) => (
// //                                 <TouchableOpacity
// //                                     key={key.id || index}
// //                                     style={styles.keyCard}
// //                                     onPress={() => handleAssignKey(key.key_code)}
// //                                     activeOpacity={0.8}
// //                                 >
// //                                     <View style={styles.keyIcon}>
// //                                         <Icon name="key" size={24} color="#FFD700" />
// //                                     </View>
// //                                     <View style={styles.keyInfo}>
// //                                         <Text style={styles.keyCode}>{key.key_code}</Text>
// //                                         <Text style={styles.keyStatus}>Available</Text>
// //                                     </View>
// //                                     <Icon name="chevron-right" size={22} color="#666" />
// //                                 </TouchableOpacity>
// //                             ))}
// //                         </View>
// //                     )}
// //                 </View>

// //                 <View style={{ height: 50 }} />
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
// //     userCard: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         backgroundColor: '#111',
// //         borderRadius: 16,
// //         padding: 18,
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //         marginBottom: 20,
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
// //         marginLeft: 15,
// //         flex: 1,
// //     },
// //     userName: {
// //         fontSize: 18,
// //         fontWeight: 'bold',
// //         color: '#FFF',
// //         marginBottom: 4,
// //     },
// //     userPhone: {
// //         fontSize: 14,
// //         color: '#888',
// //     },
// //     sectionCard: {
// //         backgroundColor: '#111',
// //         borderRadius: 20,
// //         padding: 20,
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //     },
// //     sectionHeader: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         gap: 12,
// //         marginBottom: 20,
// //     },
// //     sectionTitle: {
// //         fontSize: 18,
// //         fontWeight: 'bold',
// //         color: '#FFD700',
// //     },
// //     emptyState: {
// //         alignItems: 'center',
// //         justifyContent: 'center',
// //         paddingVertical: 30,
// //         gap: 10,
// //     },
// //     emptyText: {
// //         color: '#666',
// //         fontSize: 14,
// //     },
// //     keysList: {
// //         gap: 12,
// //     },
// //     keyCard: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         backgroundColor: '#1A1A1A',
// //         borderRadius: 14,
// //         padding: 16,
// //         borderWidth: 1,
// //         borderColor: '#FFD70030',
// //     },
// //     keyIcon: {
// //         width: 44,
// //         height: 44,
// //         borderRadius: 22,
// //         backgroundColor: '#FFD70015',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //     },
// //     keyInfo: {
// //         flex: 1,
// //         marginLeft: 14,
// //     },
// //     keyCode: {
// //         fontSize: 16,
// //         fontWeight: 'bold',
// //         color: '#FFF',
// //         letterSpacing: 2,
// //         marginBottom: 4,
// //     },
// //     keyStatus: {
// //         fontSize: 12,
// //         color: '#00C851',
// //         fontWeight: '600',
// //     },
// // });

// // export default AssignKeyScreen;





// import React, {useEffect} from 'react';

// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StatusBar,
//   Alert,
//   ActivityIndicator,
//   ScrollView,
// } from 'react-native';

// import LinearGradient from 'react-native-linear-gradient';

// import {useSafeAreaInsets} from 'react-native-safe-area-context';

// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// import {useNavigation, useRoute} from '@react-navigation/native';

// import {useAppSelector, useAppDispatch} from '../hooks';

// import {
//   assignKey,
//   clearError,
//   clearSuccessMessage,
//   fetchUserById,
//   fetchUnusedKeys,
// } from '../store/slices';

// import {Key} from '../store/slices';

// const AssignKeyScreen: React.FC = () => {
//   const insets = useSafeAreaInsets();

//   const navigation = useNavigation();

//   const route = useRoute();

//   const dispatch = useAppDispatch();

//   const {
//     selectedUser,
//     unusedKeys,
//     loading,
//     error,
//     successMessage,
//   } = useAppSelector(state => state.users);

//   const dealer = useAppSelector(state => state.auth.dealer);

//   const userId = (route.params as {userId?: number})
//     ?.userId;

//   useEffect(() => {
//     if (userId) {
//       dispatch(fetchUserById(userId));
//     }

//     if (dealer?.dealer_id) {
//       dispatch(fetchUnusedKeys(dealer.dealer_id));
//     }
//   }, [userId, dealer?.dealer_id, dispatch]);

//   useEffect(() => {
//     if (error) {
//       Alert.alert('Error', error);

//       dispatch(clearError());
//     }
//   }, [error, dispatch]);

//   useEffect(() => {
//     if (successMessage) {
//       Alert.alert('Success', successMessage, [
//         {
//           text: 'OK',
//           onPress: () => navigation.goBack(),
//         },
//       ]);

//       dispatch(clearSuccessMessage());
//     }
//   }, [successMessage, dispatch, navigation]);

//   const handleAssignKey = (keyCode: string) => {
//     if (!userId) {
//       Alert.alert('Error', 'User ID not found');

//       return;
//     }

//     Alert.alert(
//       'Assign Key',
//       `Assign key "${keyCode}" to ${
//         selectedUser?.name || 'user'
//       }?`,
//       [
//         {
//           text: 'Cancel',
//           style: 'cancel',
//         },

//         {
//           text: 'Assign',

//           onPress: () => {
//             console.log(
//               'Assigning key:',
//               keyCode,
//               'to user:',
//               userId,
//             );

//             dispatch(
//               assignKey({
//                 userId,
//                 keyCode: keyCode.trim(),
//               }),
//             );
//           },
//         },
//       ],
//     );
//   };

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

//           <Text className="text-[22px] font-bold text-black tracking-[1px]">
//             Assign Key
//           </Text>

//           <View className="w-7" />
//         </View>
//       </LinearGradient>

//       <ScrollView
//         className="flex-1 px-5"
//         contentContainerStyle={{
//           paddingBottom: 100,
//         }}
//         showsVerticalScrollIndicator={false}>
//         {/* User Info Card */}
//         {selectedUser && (
//           <View className="flex-row items-center bg-[#111] rounded-2xl p-[18px] border border-[#FFD70040] mb-5 mt-5">
//             <View className="w-[50px] h-[50px] rounded-full bg-[#1A1A1A] justify-center items-center border border-[#FFD700]">
//               <Icon
//                 name="account"
//                 size={30}
//                 color="#FFD700"
//               />
//             </View>

//             <View className="ml-[15px] flex-1">
//               <Text className="text-[18px] font-bold text-white mb-1">
//                 {selectedUser.name}
//               </Text>

//               <Text className="text-sm text-[#888]">
//                 {selectedUser.phone}
//               </Text>
//             </View>
//           </View>
//         )}

//         {/* Available Keys Section */}
//         <View className="bg-[#111] rounded-[20px] p-5 border border-[#FFD70040]">
//           <View className="flex-row items-center mb-5">
//             <Icon
//               name="key-chain"
//               size={22}
//               color="#FFD700"
//             />

//             <Text className="text-[18px] font-bold text-[#FFD700] ml-3">
//               Available Keys ({unusedKeys.length})
//             </Text>
//           </View>

//           {loading && unusedKeys.length === 0 ? (
//             <ActivityIndicator
//               color="#FFD700"
//               style={{
//                 marginVertical: 20,
//               }}
//             />
//           ) : unusedKeys.length === 0 ? (
//             <View className="items-center justify-center py-[30px]">
//               <Icon
//                 name="key-remove"
//                 size={40}
//                 color="#666"
//               />

//               <Text className="text-[#666] text-sm mt-[10px]">
//                 No unused keys available
//               </Text>
//             </View>
//           ) : (
//             <View className="gap-3">
//               {unusedKeys.map(
//                 (key: Key, index: number) => (
//                   <TouchableOpacity
//                     key={key.id || index}
//                     className="flex-row items-center bg-[#1A1A1A] rounded-[14px] p-4 border border-[#FFD70030]"
//                     onPress={() =>
//                       handleAssignKey(key.key_code)
//                     }
//                     activeOpacity={0.8}>
//                     <View className="w-[44px] h-[44px] rounded-full bg-[#FFD70015] justify-center items-center">
//                       <Icon
//                         name="key"
//                         size={24}
//                         color="#FFD700"
//                       />
//                     </View>

//                     <View className="flex-1 ml-[14px]">
//                       <Text className="text-base font-bold text-white tracking-[2px] mb-1">
//                         {key.key_code}
//                       </Text>

//                       <Text className="text-xs text-[#00C851] font-semibold">
//                         Available
//                       </Text>
//                     </View>

//                     <Icon
//                       name="chevron-right"
//                       size={22}
//                       color="#666"
//                     />
//                   </TouchableOpacity>
//                 ),
//               )}
//             </View>
//           )}
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default AssignKeyScreen;


import React, {useEffect} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import {useSafeAreaInsets} from 'react-native-safe-area-context';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {useNavigation, useRoute} from '@react-navigation/native';

import {useAppSelector, useAppDispatch} from '../hooks';

import {
  assignKey,
  clearError,
  clearSuccessMessage,
  fetchUserById,
  fetchUnusedKeys,
} from '../store/slices';

import {Key} from '../store/slices';

const AssignKeyScreen: React.FC = () => {
  const insets = useSafeAreaInsets();

  const navigation = useNavigation();

  const route = useRoute();

  const dispatch = useAppDispatch();

  const {
    selectedUser,
    unusedKeys,
    loading,
    error,
    successMessage,
  } = useAppSelector(state => state.users);

  const dealer = useAppSelector(state => state.auth.dealer);

  const userId = (route.params as {userId?: number})
    ?.userId;

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserById(userId));
    }

    if (dealer?.dealer_id) {
      dispatch(fetchUnusedKeys(dealer.dealer_id));
    }
  }, [userId, dealer?.dealer_id, dispatch]);

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);

      dispatch(clearError());
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (successMessage) {
      Alert.alert('Success', successMessage, [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);

      dispatch(clearSuccessMessage());
    }
  }, [successMessage, dispatch, navigation]);

  const handleAssignKey = (keyCode: string) => {
    if (!userId) {
      Alert.alert('Error', 'User ID not found');

      return;
    }

    Alert.alert(
      'Assign Key',
      `Assign key "${keyCode}" to ${
        selectedUser?.name || 'user'
      }?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },

        {
          text: 'Assign',

          onPress: () => {
            console.log(
              'Assigning key:',
              keyCode,
              'to user:',
              userId,
            );

            dispatch(
              assignKey({
                userId,
                keyCode: keyCode.trim(),
              }),
            );
          },
        },
      ],
    );
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar
        barStyle="light-content"
        backgroundColor="#000"
      />

      {/* Header - Replaced LinearGradient */}
      <View
        style={{
          paddingTop: insets.top + 25,
          backgroundColor: '#D4AF37', // Applied Primary Theme Color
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

          <Text className="text-[22px] font-bold text-[#0D0D0D] tracking-[1px]">
            Assign Key
          </Text>

          <View className="w-7" />
        </View>
      </View>

      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}>
        {/* User Info Card */}
        {selectedUser && (
          <View className="flex-row items-center bg-[#111] rounded-2xl p-[18px] border border-[#D4AF3740] mb-5 mt-5">
            <View className="w-[50px] h-[50px] rounded-full bg-[#1A1A1A] justify-center items-center border border-[#D4AF37]">
              <Icon
                name="account"
                size={30}
                color="#D4AF37"
              />
            </View>

            <View className="ml-[15px] flex-1">
              <Text className="text-[18px] font-bold text-white mb-1">
                {selectedUser.name}
              </Text>

              <Text className="text-sm text-[#888]">
                {selectedUser.phone}
              </Text>
            </View>
          </View>
        )}

        {/* Available Keys Section */}
        <View className="bg-[#111] rounded-[20px] p-5 border border-[#D4AF3740]">
          <View className="flex-row items-center mb-5">
            <Icon
              name="key-chain"
              size={22}
              color="#D4AF37"
            />

            <Text className="text-[18px] font-bold text-[#D4AF37] ml-3">
              Available Keys ({unusedKeys.length})
            </Text>
          </View>

          {loading && unusedKeys.length === 0 ? (
            <ActivityIndicator
              color="#D4AF37"
              style={{
                marginVertical: 20,
              }}
            />
          ) : unusedKeys.length === 0 ? (
            <View className="items-center justify-center py-[30px]">
              <Icon
                name="key-remove"
                size={40}
                color="#666"
              />

              <Text className="text-[#666] text-sm mt-[10px]">
                No unused keys available
              </Text>
            </View>
          ) : (
            <View className="gap-3">
              {unusedKeys.map(
                (key: Key, index: number) => (
                  <TouchableOpacity
                    key={key.id || index}
                    className="flex-row items-center bg-[#1A1A1A] rounded-[14px] p-4 border border-[#D4AF3730]"
                    onPress={() =>
                      handleAssignKey(key.key_code)
                    }
                    activeOpacity={0.8}>
                    <View className="w-[44px] h-[44px] rounded-full bg-[#D4AF3715] justify-center items-center">
                      <Icon
                        name="key"
                        size={24}
                        color="#D4AF37"
                      />
                    </View>

                    <View className="flex-1 ml-[14px]">
                      <Text className="text-base font-bold text-white tracking-[2px] mb-1">
                        {key.key_code}
                      </Text>

                      <Text className="text-xs text-[#00C851] font-semibold">
                        Available
                      </Text>
                    </View>

                    <Icon
                      name="chevron-right"
                      size={22}
                      color="#666"
                    />
                  </TouchableOpacity>
                ),
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default AssignKeyScreen;