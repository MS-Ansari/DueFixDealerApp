// // import React from 'react';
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
// // import { DealerData } from '../store/slices';
// // import { useAppSelector } from '../hooks';
// // interface ProfileScreenProps {
// //     route: { params?: { dealerData?: DealerData } };
// // }

// // const MenuItem = ({ icon, title, subtitle, onPress }: { icon: string; title: string; subtitle?: string; onPress?: () => void }) => (
// //     <TouchableOpacity style={styles.menuItem} onPress={onPress}>
// //         <View style={styles.menuIcon}>
// //             <Icon name={icon} size={22} color="#FFD700" />
// //         </View>
// //         <View style={styles.menuContent}>
// //             <Text style={styles.menuTitle}>{title}</Text>
// //             {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
// //         </View>
// //         <Icon name="chevron-right" size={22} color="#666" />
// //     </TouchableOpacity>
// // );

// // const ProfileScreen: React.FC<ProfileScreenProps> = ({ route }) => {
// //     const insets = useSafeAreaInsets();
// //     const navigation = useNavigation();
// //     // const dealerData = route.params?.dealerData;
// // const dealerData = useAppSelector((state) => state.auth.dealer);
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
// //                     <Text style={styles.logoText}>Profile</Text>
// //                     <TouchableOpacity>
// //                         <Icon name="pencil" size={24} color="#000" />
// //                     </TouchableOpacity>
// //                 </View>
// //             </LinearGradient>

// //             <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
// //                 {/* Profile Card */}
// //                 <View style={styles.profileCard}>
// //                     <View style={styles.avatar}>
// //                         <Icon name="account" size={50} color="#000" />
// //                     </View>
// //                     <Text style={styles.name}>{dealerData?.name}</Text>
// //                     <Text style={styles.firm}>{dealerData?.firm}</Text>
// //                     <View style={styles.badge}>
// //                         <Icon name="shield-check" size={14} color="#FFD700" />
// //                         <Text style={styles.badgeText}>Verified Dealer</Text>
// //                     </View>
// //                 </View>

// //                 {/* Info Section */}
// //                 <View style={styles.section}>
// //                     <Text style={styles.sectionTitle}>Contact Information</Text>
// //                     <View style={styles.infoCard}>
// //                         <View style={styles.infoRow}>
// //                             <Icon name="email" size={20} color="#FFD700" />
// //                             <Text style={styles.infoText}>{dealerData?.email}</Text>
// //                         </View>
// //                         <View style={styles.divider} />
// //                         <View style={styles.infoRow}>
// //                             <Icon name="phone" size={20} color="#FFD700" />
// //                             <Text style={styles.infoText}>{dealerData?.phone}</Text>
// //                         </View>
// //                         <View style={styles.divider} />
// //                         <View style={styles.infoRow}>
// //                             <Icon name="identifier" size={20} color="#FFD700" />
// //                             <Text style={styles.infoText}>ID: {dealerData?.dealer_id}</Text>
// //                         </View>
// //                     </View>
// //                 </View>

         

// //                 {/* About Section */}
// //                 <View style={styles.section}>
// //                     <Text style={styles.sectionTitle}>About</Text>
// //                     <View style={styles.menuCard}>
// //                         <MenuItem icon="information" title="About DueFix" />
// //                         <View style={styles.menuDivider} />
// //                         <MenuItem icon="file-document" title="Terms & Conditions" />
// //                         <View style={styles.menuDivider} />
// //                         <MenuItem icon="shield" title="Privacy Policy" />
// //                     </View>
// //                 </View>

// //                 <View style={{ height: 100 }} />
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
// //     profileCard: {
// //         backgroundColor: '#111',
// //         borderRadius: 20,
// //         padding: 25,
// //         alignItems: 'center',
// //         borderWidth: 1,
// //         borderColor: '#FFD700',
// //         marginTop: 15,
// //         marginBottom: 25,
// //     },
// //     avatar: {
// //         width: 90,
// //         height: 90,
// //         borderRadius: 45,
// //         backgroundColor: '#FFD700',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         marginBottom: 15,
// //         borderWidth: 3,
// //         borderColor: '#FFD70040',
// //     },
// //     name: {
// //         fontSize: 22,
// //         fontWeight: 'bold',
// //         color: '#FFF',
// //         marginBottom: 5,
// //     },
// //     firm: {
// //         fontSize: 14,
// //         color: '#888',
// //         marginBottom: 12,
// //     },
// //     badge: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         backgroundColor: '#FFD70020',
// //         paddingHorizontal: 15,
// //         paddingVertical: 6,
// //         borderRadius: 20,
// //         borderWidth: 1,
// //         borderColor: '#FFD700',
// //         gap: 6,
// //     },
// //     badgeText: {
// //         color: '#FFD700',
// //         fontSize: 12,
// //         fontWeight: '600',
// //     },
// //     section: {
// //         marginBottom: 25,
// //     },
// //     sectionTitle: {
// //         fontSize: 16,
// //         fontWeight: 'bold',
// //         color: '#FFD700',
// //         marginBottom: 12,
// //     },
// //     infoCard: {
// //         backgroundColor: '#111',
// //         borderRadius: 16,
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //         padding: 15,
// //     },
// //     infoRow: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         paddingVertical: 12,
// //         gap: 15,
// //     },
// //     infoText: {
// //         color: '#FFF',
// //         fontSize: 14,
// //     },
// //     divider: {
// //         height: 1,
// //         backgroundColor: '#222',
// //     },
// //     menuCard: {
// //         backgroundColor: '#111',
// //         borderRadius: 16,
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //     },
// //     menuItem: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         padding: 16,
// //     },
// //     menuIcon: {
// //         width: 40,
// //         height: 40,
// //         borderRadius: 12,
// //         backgroundColor: '#1A1A1A',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //     },
// //     menuContent: {
// //         flex: 1,
// //         marginLeft: 15,
// //     },
// //     menuTitle: {
// //         color: '#FFF',
// //         fontSize: 15,
// //         fontWeight: '600',
// //     },
// //     menuSubtitle: {
// //         color: '#666',
// //         fontSize: 12,
// //         marginTop: 2,
// //     },
// //     menuDivider: {
// //         height: 1,
// //         backgroundColor: '#222',
// //         marginLeft: 71,
// //     },
// // });

// // export default ProfileScreen;










// import React from 'react';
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
// import {DealerData} from '../store/slices';
// import {useAppSelector} from '../hooks';

// interface ProfileScreenProps {
//   route: {params?: {dealerData?: DealerData}};
// }

// const MenuItem = ({
//   icon,
//   title,
//   subtitle,
//   onPress,
// }: {
//   icon: string;
//   title: string;
//   subtitle?: string;
//   onPress?: () => void;
// }) => (
//   <TouchableOpacity
//     className="flex-row items-center px-4 py-4"
//     onPress={onPress}>
//     <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] items-center justify-center">
//       <Icon name={icon} size={22} color="#FFD700" />
//     </View>

//     <View className="flex-1 ml-4">
//       <Text className="text-white text-[15px] font-semibold">{title}</Text>

//       {subtitle && (
//         <Text className="text-[#666] text-xs mt-0.5">{subtitle}</Text>
//       )}
//     </View>

//     <Icon name="chevron-right" size={22} color="#666" />
//   </TouchableOpacity>
// );

// const ProfileScreen: React.FC<ProfileScreenProps> = ({route}) => {
//   const insets = useSafeAreaInsets();
//   const navigation = useNavigation();

//   const dealerData = useAppSelector(state => state.auth.dealer);

//   return (
//     <View className="flex-1 bg-black">
//       <StatusBar barStyle="light-content" backgroundColor="#000" />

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

//           <Text className="text-black text-[22px] font-bold">
//             Profile
//           </Text>

//           <TouchableOpacity>
//             <Icon name="pencil" size={24} color="#000" />
//           </TouchableOpacity>
//         </View>
//       </LinearGradient>

//       <ScrollView
//         className="flex-1 px-4"
//         showsVerticalScrollIndicator={false}>
//         {/* Profile Card */}
//         <View className="bg-[#111] rounded-[20px] p-6 items-center border border-[#FFD700] mt-4 mb-6">
//           <View className="w-[90px] h-[90px] rounded-full bg-[#FFD700] items-center justify-center mb-4 border-4 border-[#FFD70040]">
//             <Icon name="account" size={50} color="#000" />
//           </View>

//           <Text className="text-white text-[22px] font-bold mb-1">
//             {dealerData?.name}
//           </Text>

//           <Text className="text-[#888] text-sm mb-3">
//             {dealerData?.firm}
//           </Text>

//           <View className="flex-row items-center bg-[#FFD70020] px-4 py-1.5 rounded-full border border-[#FFD700]">
//             <Icon name="shield-check" size={14} color="#FFD700" />

//             <Text className="text-[#FFD700] text-xs font-semibold ml-1.5">
//               Verified Dealer
//             </Text>
//           </View>
//         </View>

//         {/* Contact Section */}
//         <View className="mb-6">
//           <Text className="text-[#FFD700] text-base font-bold mb-3">
//             Contact Information
//           </Text>

//           <View className="bg-[#111] rounded-2xl border border-[#FFD70040] p-4">
//             <View className="flex-row items-center py-3">
//               <Icon name="email" size={20} color="#FFD700" />

//               <Text className="text-white text-sm ml-4">
//                 {dealerData?.email}
//               </Text>
//             </View>

//             <View className="h-[1px] bg-[#222]" />

//             <View className="flex-row items-center py-3">
//               <Icon name="phone" size={20} color="#FFD700" />

//               <Text className="text-white text-sm ml-4">
//                 {dealerData?.phone}
//               </Text>
//             </View>

//             <View className="h-[1px] bg-[#222]" />

//             <View className="flex-row items-center py-3">
//               <Icon name="identifier" size={20} color="#FFD700" />

//               <Text className="text-white text-sm ml-4">
//                 ID: {dealerData?.dealer_id}
//               </Text>
//             </View>
//           </View>
//         </View>

//         {/* About Section */}
//         <View className="mb-6">
//           <Text className="text-[#FFD700] text-base font-bold mb-3">
//             About
//           </Text>

//           <View className="bg-[#111] rounded-2xl border border-[#FFD70040]">
//             <MenuItem icon="information" title="About DueFix" />

//             <View className="h-[1px] bg-[#222] ml-[71px]" />

//             <MenuItem
//               icon="file-document"
//               title="Terms & Conditions"
//             />

//             <View className="h-[1px] bg-[#222] ml-[71px]" />

//             <MenuItem icon="shield" title="Privacy Policy" />
//           </View>
//         </View>

//         <View className="h-[100px]" />
//       </ScrollView>
//     </View>
//   );
// };

// export default ProfileScreen;

import React from 'react';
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
import { DealerData } from '../store/slices';
import { useAppSelector } from '../hooks';

interface ProfileScreenProps {
  route: { params?: { dealerData?: DealerData } };
}

const MenuItem = ({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
}) => (
  <TouchableOpacity
    className="flex-row items-center px-4 py-4"
    onPress={onPress}>
    <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] items-center justify-center">
      <Icon name={icon} size={22} color="#D4AF37" />
    </View>

    <View className="flex-1 ml-4">
      <Text className="text-white text-[15px] font-semibold">{title}</Text>

      {subtitle && (
        <Text className="text-[#666] text-xs mt-0.5">{subtitle}</Text>
      )}
    </View>

    <Icon name="chevron-right" size={22} color="#666" />
  </TouchableOpacity>
);

const ProfileScreen: React.FC<ProfileScreenProps> = ({ route }) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const dealerData = useAppSelector(state => state.auth.dealer);

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* Header - Replaced LinearGradient with Solid Primary Color */}
      <View
        style={{
          paddingTop: insets.top + 25,
          backgroundColor: '#D4AF37',
        }}
        className="pb-5 px-5 rounded-b-[30px]">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() =>
              navigation.dispatch(DrawerActions.openDrawer())
            }>
            <Icon name="menu" size={28} color="#0D0D0D" />
          </TouchableOpacity>

          <Text className="text-[#0D0D0D] text-[22px] font-bold">
            Profile
          </Text>

          <TouchableOpacity>
            <Icon name="pencil" size={24} color="#0D0D0D" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View className="bg-[#111] rounded-[20px] p-6 items-center border border-[#D4AF37] mt-4 mb-6">
          <View className="w-[90px] h-[90px] rounded-full bg-[#D4AF37] items-center justify-center mb-4 border-4 border-[#D4AF3740]">
            <Icon name="account" size={50} color="#0D0D0D" />
          </View>

          <Text className="text-white text-[22px] font-bold mb-1">
            {dealerData?.name}
          </Text>

          <Text className="text-[#888] text-sm mb-3">
            {dealerData?.firm}
          </Text>

          <View className="flex-row items-center bg-[#D4AF3720] px-4 py-1.5 rounded-full border border-[#D4AF37]">
            <Icon name="shield-check" size={14} color="#D4AF37" />

            <Text className="text-[#D4AF37] text-xs font-semibold ml-1.5">
              Verified Dealer
            </Text>
          </View>
        </View>

        {/* Contact Section */}
        <View className="mb-6">
          <Text className="text-[#D4AF37] text-base font-bold mb-3">
            Contact Information
          </Text>

          <View className="bg-[#111] rounded-2xl border border-[#D4AF3740] p-4">
            <View className="flex-row items-center py-3">
              <Icon name="email" size={20} color="#D4AF37" />

              <Text className="text-white text-sm ml-4">
                {dealerData?.email}
              </Text>
            </View>

            <View className="h-[1px] bg-[#222]" />

            <View className="flex-row items-center py-3">
              <Icon name="phone" size={20} color="#D4AF37" />

              <Text className="text-white text-sm ml-4">
                {dealerData?.phone}
              </Text>
            </View>

            <View className="h-[1px] bg-[#222]" />

            <View className="flex-row items-center py-3">
              <Icon name="identifier" size={20} color="#D4AF37" />

              <Text className="text-white text-sm ml-4">
                ID: {dealerData?.dealer_id}
              </Text>
            </View>
          </View>
        </View>

        {/* About Section */}
        <View className="mb-6">
          <Text className="text-[#D4AF37] text-base font-bold mb-3">
            About
          </Text>

          <View className="bg-[#111] rounded-2xl border border-[#D4AF3740]">
            <MenuItem icon="information" title="About DueFix" />

            <View className="h-[1px] bg-[#222] ml-[71px]" />

            <MenuItem
              icon="file-document"
              title="Terms & Conditions"
            />

            <View className="h-[1px] bg-[#222] ml-[71px]" />

            <MenuItem icon="shield" title="Privacy Policy" />
          </View>
        </View>

        <View className="h-[100px]" />
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;