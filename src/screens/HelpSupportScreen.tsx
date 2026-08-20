// // import React from 'react';
// // import {
// //     View,
// //     Text,
// //     StyleSheet,
// //     TouchableOpacity,
// //     ScrollView,
// //     StatusBar,
// //     Linking,
// // } from 'react-native';
// // import LinearGradient from 'react-native-linear-gradient';
// // import { useSafeAreaInsets } from 'react-native-safe-area-context';
// // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // import { useNavigation } from '@react-navigation/native';

// // const SupportItem = ({ icon, title, subtitle, onPress }: { icon: string; title: string; subtitle?: string; onPress?: () => void }) => (
// //     <TouchableOpacity style={styles.supportItem} onPress={onPress}>
// //         <View style={styles.supportIcon}>
// //             <Icon name={icon} size={24} color="#FFD700" />
// //         </View>
// //         <View style={styles.supportContent}>
// //             <Text style={styles.supportTitle}>{title}</Text>
// //             {subtitle && <Text style={styles.supportSubtitle}>{subtitle}</Text>}
// //         </View>
// //         <Icon name="open-in-new" size={20} color="#666" />
// //     </TouchableOpacity>
// // );

// // const HelpSupportScreen: React.FC = () => {
// //     const insets = useSafeAreaInsets();
// //     const navigation = useNavigation();

// //     const handleCall = () => Linking.openURL('tel:+911234567890');
// //     const handleEmail = () => Linking.openURL('mailto:support@payblock.com');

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
// //                     <Text style={styles.logoText}>Help & Support</Text>
// //                     <View style={{ width: 28 }} />
// //                 </View>
// //             </LinearGradient>

// //             <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
// //                 {/* Support Card */}
// //                 <View style={styles.supportCard}>
// //                     <View style={styles.supportIconLarge}>
// //                         <Icon name="headset" size={50} color="#000" />
// //                     </View>
// //                     <Text style={styles.supportTitleMain}>24/7 Support</Text>
// //                     <Text style={styles.supportDesc}>We're here to help you with any issues</Text>
// //                 </View>

// //                 {/* Contact Options */}
// //                 <View style={styles.section}>
// //                     <Text style={styles.sectionTitle}>Contact Us</Text>
// //                     <View style={styles.card}>
// //                         <SupportItem
// //                             icon="phone"
// //                             title="Call Support"
// //                             subtitle="+91 12345 67890"
// //                             onPress={handleCall}
// //                         />
// //                         <View style={styles.divider} />
// //                         <SupportItem
// //                             icon="email"
// //                             title="Email Support"
// //                             subtitle="support@payblock.com"
// //                             onPress={handleEmail}
// //                         />
// //                         <View style={styles.divider} />
// //                         <SupportItem
// //                             icon="chat"
// //                             title="Live Chat"
// //                             subtitle="Available 9 AM - 6 PM"
// //                         />
// //                     </View>
// //                 </View>

// //                 {/* FAQs */}
// //                 <View style={styles.section}>
// //                     <Text style={styles.sectionTitle}>FAQs</Text>
// //                     <View style={styles.card}>
// //                         <TouchableOpacity style={styles.faqItem}>
// //                             <Text style={styles.faqText}>How to lock/unlock devices?</Text>
// //                             <Icon name="chevron-right" size={22} color="#666" />
// //                         </TouchableOpacity>
// //                         <View style={styles.divider} />
// //                         <TouchableOpacity style={styles.faqItem}>
// //                             <Text style={styles.faqText}>How to add new users?</Text>
// //                             <Icon name="chevron-right" size={22} color="#666" />
// //                         </TouchableOpacity>
// //                         <View style={styles.divider} />
// //                         <TouchableOpacity style={styles.faqItem}>
// //                             <Text style={styles.faqText}>How to reset password?</Text>
// //                             <Icon name="chevron-right" size={22} color="#666" />
// //                         </TouchableOpacity>
// //                         <View style={styles.divider} />
// //                         <TouchableOpacity style={styles.faqItem}>
// //                             <Text style={styles.faqText}>How to generate QR codes?</Text>
// //                             <Icon name="chevron-right" size={22} color="#666" />
// //                         </TouchableOpacity>
// //                     </View>
// //                 </View>

// //                 {/* Resources */}
// //                 <View style={styles.section}>
// //                     <Text style={styles.sectionTitle}>Resources</Text>
// //                     <View style={styles.card}>
// //                         <SupportItem
// //                             icon="file-document"
// //                             title="User Guide"
// //                             subtitle="Complete documentation"
// //                         />
// //                         <View style={styles.divider} />
// //                         <SupportItem
// //                             icon="video"
// //                             title="Video Tutorials"
// //                             subtitle="Step by step guides"
// //                         />
// //                         <View style={styles.divider} />
// //                         <SupportItem
// //                             icon="web"
// //                             title="Visit Website"
// //                             subtitle="www.payblock.com"
// //                         />
// //                     </View>
// //                 </View>

// //                 <View style={{ height: 40 }} />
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
// //     supportCard: {
// //         backgroundColor: '#111',
// //         borderRadius: 20,
// //         padding: 30,
// //         alignItems: 'center',
// //         borderWidth: 1,
// //         borderColor: '#FFD700',
// //         marginTop: 15,
// //         marginBottom: 25,
// //     },
// //     supportIconLarge: {
// //         width: 100,
// //         height: 100,
// //         borderRadius: 50,
// //         backgroundColor: '#FFD700',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         marginBottom: 15,
// //     },
// //     supportTitleMain: {
// //         fontSize: 22,
// //         fontWeight: 'bold',
// //         color: '#FFF',
// //         marginBottom: 8,
// //     },
// //     supportDesc: {
// //         fontSize: 14,
// //         color: '#888',
// //         textAlign: 'center',
// //     },
// //     section: {
// //         marginBottom: 20,
// //     },
// //     sectionTitle: {
// //         fontSize: 14,
// //         fontWeight: 'bold',
// //         color: '#888',
// //         marginBottom: 10,
// //         marginLeft: 5,
// //         textTransform: 'uppercase',
// //         letterSpacing: 1,
// //     },
// //     card: {
// //         backgroundColor: '#111',
// //         borderRadius: 16,
// //         borderWidth: 1,
// //         borderColor: '#FFD70040',
// //     },
// //     supportItem: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         padding: 16,
// //     },
// //     supportIcon: {
// //         width: 45,
// //         height: 45,
// //         borderRadius: 12,
// //         backgroundColor: '#1A1A1A',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //     },
// //     supportContent: {
// //         flex: 1,
// //         marginLeft: 15,
// //     },
// //     supportTitle: {
// //         color: '#FFF',
// //         fontSize: 15,
// //         fontWeight: '600',
// //     },
// //     supportSubtitle: {
// //         color: '#666',
// //         fontSize: 12,
// //         marginTop: 2,
// //     },
// //     divider: {
// //         height: 1,
// //         backgroundColor: '#222',
// //         marginLeft: 76,
// //     },
// //     faqItem: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         justifyContent: 'space-between',
// //         padding: 18,
// //     },
// //     faqText: {
// //         color: '#FFF',
// //         fontSize: 15,
// //         flex: 1,
// //     },
// // });

// // export default HelpSupportScreen;






// import React from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ScrollView,
//   StatusBar,
//   Linking,
// } from 'react-native';

// import LinearGradient from 'react-native-linear-gradient';

// import {useSafeAreaInsets} from 'react-native-safe-area-context';

// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// import {useNavigation} from '@react-navigation/native';

// const SupportItem = ({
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
//     className="flex-row items-center p-4"
//     onPress={onPress}>
//     <View className="w-[45px] h-[45px] rounded-xl bg-[#1A1A1A] justify-center items-center">
//       <Icon name={icon} size={24} color="#FFD700" />
//     </View>

//     <View className="flex-1 ml-[15px]">
//       <Text className="text-white text-[15px] font-semibold">
//         {title}
//       </Text>

//       {subtitle && (
//         <Text className="text-[#666] text-xs mt-[2px]">
//           {subtitle}
//         </Text>
//       )}
//     </View>

//     <Icon
//       name="open-in-new"
//       size={20}
//       color="#666"
//     />
//   </TouchableOpacity>
// );

// const HelpSupportScreen: React.FC = () => {
//   const insets = useSafeAreaInsets();

//   const navigation = useNavigation();

//   const handleCall = () =>
//     Linking.openURL('tel:+911234567890');

//   const handleEmail = () =>
//     Linking.openURL('mailto:support@payblock.com');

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

//           <Text className="text-[22px] font-bold text-black">
//             Help & Support
//           </Text>

//           <View className="w-7" />
//         </View>
//       </LinearGradient>

//       <ScrollView
//         className="flex-1 px-4"
//         contentContainerStyle={{
//           paddingBottom: 100,
//         }}
//         showsVerticalScrollIndicator={false}>
//         {/* Support Card */}
//         <View className="bg-[#111] rounded-[20px] p-[30px] items-center border border-[#FFD700] mt-[15px] mb-[25px]">
//           <View className="w-[100px] h-[100px] rounded-full bg-[#FFD700] justify-center items-center mb-[15px]">
//             <Icon
//               name="headset"
//               size={50}
//               color="#000"
//             />
//           </View>

//           <Text className="text-[22px] font-bold text-white mb-2">
//             24/7 Support
//           </Text>

//           <Text className="text-sm text-[#888] text-center">
//             We're here to help you with any issues
//           </Text>
//         </View>

//         {/* Contact Options */}
//         <View className="mb-5">
//           <Text className="text-sm font-bold text-[#888] mb-[10px] ml-[5px] uppercase tracking-[1px]">
//             Contact Us
//           </Text>

//           <View className="bg-[#111] rounded-2xl border border-[#FFD70040]">
//             <SupportItem
//               icon="phone"
//               title="Call Support"
//               subtitle="+91 12345 67890"
//               onPress={handleCall}
//             />

//             <View className="h-[1px] bg-[#222] ml-[76px]" />

//             <SupportItem
//               icon="email"
//               title="Email Support"
//               subtitle="support@payblock.com"
//               onPress={handleEmail}
//             />

//             <View className="h-[1px] bg-[#222] ml-[76px]" />

//             <SupportItem
//               icon="chat"
//               title="Live Chat"
//               subtitle="Available 9 AM - 6 PM"
//             />
//           </View>
//         </View>

//         {/* FAQs */}
//         <View className="mb-5">
//           <Text className="text-sm font-bold text-[#888] mb-[10px] ml-[5px] uppercase tracking-[1px]">
//             FAQs
//           </Text>

//           <View className="bg-[#111] rounded-2xl border border-[#FFD70040]">
//             <TouchableOpacity className="flex-row items-center justify-between p-[18px]">
//               <Text className="text-white text-[15px] flex-1">
//                 How to lock/unlock devices?
//               </Text>

//               <Icon
//                 name="chevron-right"
//                 size={22}
//                 color="#666"
//               />
//             </TouchableOpacity>

//             <View className="h-[1px] bg-[#222] ml-[76px]" />

//             <TouchableOpacity className="flex-row items-center justify-between p-[18px]">
//               <Text className="text-white text-[15px] flex-1">
//                 How to add new users?
//               </Text>

//               <Icon
//                 name="chevron-right"
//                 size={22}
//                 color="#666"
//               />
//             </TouchableOpacity>

//             <View className="h-[1px] bg-[#222] ml-[76px]" />

//             <TouchableOpacity className="flex-row items-center justify-between p-[18px]">
//               <Text className="text-white text-[15px] flex-1">
//                 How to reset password?
//               </Text>

//               <Icon
//                 name="chevron-right"
//                 size={22}
//                 color="#666"
//               />
//             </TouchableOpacity>

//             <View className="h-[1px] bg-[#222] ml-[76px]" />

//             <TouchableOpacity className="flex-row items-center justify-between p-[18px]">
//               <Text className="text-white text-[15px] flex-1">
//                 How to generate QR codes?
//               </Text>

//               <Icon
//                 name="chevron-right"
//                 size={22}
//                 color="#666"
//               />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Resources */}
//         <View className="mb-5">
//           <Text className="text-sm font-bold text-[#888] mb-[10px] ml-[5px] uppercase tracking-[1px]">
//             Resources
//           </Text>

//           <View className="bg-[#111] rounded-2xl border border-[#FFD70040]">
//             <SupportItem
//               icon="file-document"
//               title="User Guide"
//               subtitle="Complete documentation"
//             />

//             <View className="h-[1px] bg-[#222] ml-[76px]" />

//             <SupportItem
//               icon="video"
//               title="Video Tutorials"
//               subtitle="Step by step guides"
//             />

//             <View className="h-[1px] bg-[#222] ml-[76px]" />

//             <SupportItem
//               icon="web"
//               title="Visit Website"
//               subtitle="www.payblock.com"
//             />
//           </View>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default HelpSupportScreen;



import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const SupportItem = ({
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
    className="flex-row items-center p-4"
    onPress={onPress}>
    <View className="w-[45px] h-[45px] rounded-xl bg-[#1A1A1A] justify-center items-center">
      <Icon name={icon} size={24} color="#D4AF37" />
    </View>

    <View className="flex-1 ml-[15px]">
      <Text className="text-white text-[15px] font-semibold">
        {title}
      </Text>

      {subtitle && (
        <Text className="text-[#666] text-xs mt-[2px]">
          {subtitle}
        </Text>
      )}
    </View>

    <Icon
      name="open-in-new"
      size={20}
      color="#666"
    />
  </TouchableOpacity>
);

const HelpSupportScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const handleCall = () =>
    Linking.openURL('tel:+911234567890');

  const handleEmail = () =>
    Linking.openURL('mailto:support@payblock.com');

  return (
    <View className="flex-1 bg-black">
      <StatusBar
        barStyle="light-content"
        backgroundColor="#000"
      />

      {/* Header - Replaced LinearGradient with Solid Primary Color */}
      <View
        style={{
          paddingTop: insets.top + 25,
          backgroundColor: '#D4AF37',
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

          <Text className="text-[22px] font-bold text-[#0D0D0D]">
            Help & Support
          </Text>

          <View className="w-7" />
        </View>
      </View>

      <ScrollView
        className="flex-1 px-4"
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}>
        
        {/* Support Card */}
        <View className="bg-[#111] rounded-[20px] p-[30px] items-center border border-[#D4AF37] mt-[15px] mb-[25px]">
          <View className="w-[100px] h-[100px] rounded-full bg-[#D4AF37] justify-center items-center mb-[15px]">
            <Icon
              name="headset"
              size={50}
              color="#0D0D0D"
            />
          </View>

          <Text className="text-[22px] font-bold text-white mb-2">
            24/7 Support
          </Text>

          <Text className="text-sm text-[#888] text-center">
            We're here to help you with any issues
          </Text>
        </View>

        {/* Contact Options */}
        <View className="mb-5">
          <Text className="text-sm font-bold text-[#888] mb-[10px] ml-[5px] uppercase tracking-[1px]">
            Contact Us
          </Text>

          <View className="bg-[#111] rounded-2xl border border-[#D4AF3740]">
            <SupportItem
              icon="phone"
              title="Call Support"
              subtitle="+91 12345 67890"
              onPress={handleCall}
            />

            <View className="h-[1px] bg-[#222] ml-[76px]" />

            <SupportItem
              icon="email"
              title="Email Support"
              subtitle="support@payblock.com"
              onPress={handleEmail}
            />

            <View className="h-[1px] bg-[#222] ml-[76px]" />

            <SupportItem
              icon="chat"
              title="Live Chat"
              subtitle="Available 9 AM - 6 PM"
            />
          </View>
        </View>

        {/* FAQs */}
        <View className="mb-5">
          <Text className="text-sm font-bold text-[#888] mb-[10px] ml-[5px] uppercase tracking-[1px]">
            FAQs
          </Text>

          <View className="bg-[#111] rounded-2xl border border-[#D4AF3740]">
            <TouchableOpacity className="flex-row items-center justify-between p-[18px]">
              <Text className="text-white text-[15px] flex-1">
                How to lock/unlock devices?
              </Text>

              <Icon
                name="chevron-right"
                size={22}
                color="#666"
              />
            </TouchableOpacity>

            <View className="h-[1px] bg-[#222] ml-[76px]" />

            <TouchableOpacity className="flex-row items-center justify-between p-[18px]">
              <Text className="text-white text-[15px] flex-1">
                How to add new users?
              </Text>

              <Icon
                name="chevron-right"
                size={22}
                color="#666"
              />
            </TouchableOpacity>

            <View className="h-[1px] bg-[#222] ml-[76px]" />

            <TouchableOpacity className="flex-row items-center justify-between p-[18px]">
              <Text className="text-white text-[15px] flex-1">
                How to reset password?
              </Text>

              <Icon
                name="chevron-right"
                size={22}
                color="#666"
              />
            </TouchableOpacity>

            <View className="h-[1px] bg-[#222] ml-[76px]" />

            <TouchableOpacity className="flex-row items-center justify-between p-[18px]">
              <Text className="text-white text-[15px] flex-1">
                How to generate QR codes?
              </Text>

              <Icon
                name="chevron-right"
                size={22}
                color="#666"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Resources */}
        <View className="mb-5">
          <Text className="text-sm font-bold text-[#888] mb-[10px] ml-[5px] uppercase tracking-[1px]">
            Resources
          </Text>

          <View className="bg-[#111] rounded-2xl border border-[#D4AF3740]">
            <SupportItem
              icon="file-document"
              title="User Guide"
              subtitle="Complete documentation"
            />

            <View className="h-[1px] bg-[#222] ml-[76px]" />

            <SupportItem
              icon="video"
              title="Video Tutorials"
              subtitle="Step by step guides"
            />

            <View className="h-[1px] bg-[#222] ml-[76px]" />

            <SupportItem
              icon="web"
              title="Visit Website"
              subtitle="www.payblock.com"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default HelpSupportScreen;