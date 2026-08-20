// import React from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     ScrollView,
//     StatusBar,
//     Switch,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { useNavigation } from '@react-navigation/native';

// const SettingItem = ({ icon, title, value, onPress, isSwitch }: { icon: string; title: string; value?: string; onPress?: () => void; isSwitch?: boolean }) => {
//     const [isEnabled, setIsEnabled] = React.useState(false);

//     return (
//         <TouchableOpacity style={styles.settingItem} onPress={onPress} disabled={isSwitch}>
//             <View style={styles.settingIcon}>
//                 <Icon name={icon} size={22} color="#FFD700" />
//             </View>
//             <Text style={styles.settingTitle}>{title}</Text>
//             {isSwitch ? (
//                 <Switch
//                     value={isEnabled}
//                     onValueChange={setIsEnabled}
//                     trackColor={{ false: '#333', true: '#FFD70060' }}
//                     thumbColor={isEnabled ? '#FFD700' : '#666'}
//                 />
//             ) : (
//                 <View style={styles.valueContainer}>
//                     {value && <Text style={styles.settingValue}>{value}</Text>}
//                     <Icon name="chevron-right" size={22} color="#666" />
//                 </View>
//             )}
//         </TouchableOpacity>
//     );
// };

// const SettingsScreen: React.FC = () => {
//     const insets = useSafeAreaInsets();
//     const navigation = useNavigation();

//     return (
//         <View style={styles.container}>
//             <StatusBar barStyle="light-content" backgroundColor="#000" />

//             {/* Header */}
//             <LinearGradient
//                 colors={['#FFF3B0', '#FFD700', '#C5A100']}
//                 start={{ x: 0, y: 0 }}
//                 end={{ x: 1, y: 1 }}
//                 style={[styles.header, { paddingTop: insets.top + 25 }]}
//             >
//                 <View style={styles.headerTop}>
//                     <TouchableOpacity onPress={() => navigation.goBack()}>
//                         <Icon name="arrow-left" size={28} color="#000" />
//                     </TouchableOpacity>
//                     <Text style={styles.logoText}>Settings</Text>
//                     <View style={{ width: 28 }} />
//                 </View>
//             </LinearGradient>

//             <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
//                 {/* General Section */}
//                 <View style={styles.section}>
//                     <Text style={styles.sectionTitle}>General</Text>
//                     <View style={styles.settingsCard}>
//                         <SettingItem icon="bell" title="Notifications" isSwitch />
//                         <View style={styles.divider} />
//                         <SettingItem icon="theme-light-dark" title="Dark Mode" isSwitch />
//                         <View style={styles.divider} />
//                         <SettingItem icon="translate" title="Language" value="English" />
//                     </View>
//                 </View>

//                 {/* Security Section */}
//                 <View style={styles.section}>
//                     <Text style={styles.sectionTitle}>Security</Text>
//                     <View style={styles.settingsCard}>
//                         <SettingItem icon="fingerprint" title="Biometric Login" isSwitch />
//                         <View style={styles.divider} />
//                         <SettingItem icon="lock" title="Change Password" />
//                         <View style={styles.divider} />
//                         <SettingItem icon="pin" title="Change PIN" />
//                     </View>
//                 </View>

//                 {/* Data Section */}
//                 <View style={styles.section}>
//                     <Text style={styles.sectionTitle}>Data & Storage</Text>
//                     <View style={styles.settingsCard}>
//                         <SettingItem icon="cache" title="Clear Cache" value="50 MB" />
//                         <View style={styles.divider} />
//                         <SettingItem icon="download" title="Auto Download" isSwitch />
//                         <View style={styles.divider} />
//                         <SettingItem icon="backup-restore" title="Backup Data" />
//                     </View>
//                 </View>

//                 {/* About Section */}
//                 <View style={styles.section}>
//                     <Text style={styles.sectionTitle}>About</Text>
//                     <View style={styles.settingsCard}>
//                         <SettingItem icon="information" title="Version" value="1.0.0" />
//                         <View style={styles.divider} />
//                         <SettingItem icon="update" title="Check for Updates" />
//                         <View style={styles.divider} />
//                         <SettingItem icon="help-circle" title="Help & Support" />
//                     </View>
//                 </View>

//                 <View style={{ height: 40 }} />
//             </ScrollView>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#000000',
//     },
//     header: {
//         paddingBottom: 20,
//         paddingHorizontal: 20,
//         borderBottomLeftRadius: 30,
//         borderBottomRightRadius: 30,
//     },
//     headerTop: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//     },
//     logoText: {
//         fontSize: 22,
//         fontWeight: 'bold',
//         color: '#000',
//     },
//     content: {
//         flex: 1,
//         paddingHorizontal: 16,
//     },
//     section: {
//         marginTop: 20,
//     },
//     sectionTitle: {
//         fontSize: 14,
//         fontWeight: 'bold',
//         color: '#888',
//         marginBottom: 10,
//         marginLeft: 5,
//         textTransform: 'uppercase',
//         letterSpacing: 1,
//     },
//     settingsCard: {
//         backgroundColor: '#111',
//         borderRadius: 16,
//         borderWidth: 1,
//         borderColor: '#FFD70040',
//     },
//     settingItem: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         padding: 16,
//     },
//     settingIcon: {
//         width: 40,
//         height: 40,
//         borderRadius: 12,
//         backgroundColor: '#1A1A1A',
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     settingTitle: {
//         flex: 1,
//         color: '#FFF',
//         fontSize: 15,
//         fontWeight: '600',
//         marginLeft: 15,
//     },
//     valueContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: 8,
//     },
//     settingValue: {
//         color: '#888',
//         fontSize: 14,
//     },
//     divider: {
//         height: 1,
//         backgroundColor: '#222',
//         marginLeft: 71,
//     },
// });

// export default SettingsScreen;



import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Switch,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';

import {useSafeAreaInsets} from 'react-native-safe-area-context';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {useNavigation} from '@react-navigation/native';

const SettingItem = ({
  icon,
  title,
  value,
  onPress,
  isSwitch,
}: {
  icon: string;
  title: string;
  value?: string;
  onPress?: () => void;
  isSwitch?: boolean;
}) => {
  const [isEnabled, setIsEnabled] = React.useState(false);

  return (
    <TouchableOpacity
      className="flex-row items-center p-4"
      onPress={onPress}
      disabled={isSwitch}>
      <View className="w-10 h-10 rounded-xl bg-[#1A1A1A] justify-center items-center">
        <Icon name={icon} size={22} color="#FFD700" />
      </View>

      <Text className="flex-1 text-white text-[15px] font-semibold ml-[15px]">
        {title}
      </Text>

      {isSwitch ? (
        <Switch
          value={isEnabled}
          onValueChange={setIsEnabled}
          trackColor={{
            false: '#333',
            true: '#FFD70060',
          }}
          thumbColor={isEnabled ? '#FFD700' : '#666'}
        />
      ) : (
        <View className="flex-row items-center">
          {value && (
            <Text className="text-[#888] text-sm mr-2">
              {value}
            </Text>
          )}

          <Icon
            name="chevron-right"
            size={22}
            color="#666"
          />
        </View>
      )}
    </TouchableOpacity>
  );
};

const SettingsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();

  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-black">
      <StatusBar
        barStyle="light-content"
        backgroundColor="#000"
      />

      {/* Header */}
      <LinearGradient
        colors={['#FFF3B0', '#FFD700', '#C5A100']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={{
          paddingTop: insets.top + 25,
        }}
        className="pb-5 px-5 rounded-b-[30px]">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => navigation.goBack()}>
            <Icon
              name="arrow-left"
              size={28}
              color="#000"
            />
          </TouchableOpacity>

          <Text className="text-[22px] font-bold text-black">
            Settings
          </Text>

          <View className="w-7" />
        </View>
      </LinearGradient>

      <ScrollView
        className="flex-1 px-4"
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}>
        {/* General Section */}
        <View className="mt-5">
          <Text className="text-sm font-bold text-[#888] mb-[10px] ml-[5px] uppercase tracking-[1px]">
            General
          </Text>

          <View className="bg-[#111] rounded-2xl border border-[#FFD70040]">
            <SettingItem
              icon="bell"
              title="Notifications"
              isSwitch
            />

            <View className="h-[1px] bg-[#222] ml-[71px]" />

            <SettingItem
              icon="theme-light-dark"
              title="Dark Mode"
              isSwitch
            />

            <View className="h-[1px] bg-[#222] ml-[71px]" />

            <SettingItem
              icon="translate"
              title="Language"
              value="English"
            />
          </View>
        </View>

        {/* Security Section */}
        <View className="mt-5">
          <Text className="text-sm font-bold text-[#888] mb-[10px] ml-[5px] uppercase tracking-[1px]">
            Security
          </Text>

          <View className="bg-[#111] rounded-2xl border border-[#FFD70040]">
            <SettingItem
              icon="fingerprint"
              title="Biometric Login"
              isSwitch
            />

            <View className="h-[1px] bg-[#222] ml-[71px]" />

            <SettingItem
              icon="lock"
              title="Change Password"
            />

            <View className="h-[1px] bg-[#222] ml-[71px]" />

            <SettingItem icon="pin" title="Change PIN" />
          </View>
        </View>

        {/* Data Section */}
        <View className="mt-5">
          <Text className="text-sm font-bold text-[#888] mb-[10px] ml-[5px] uppercase tracking-[1px]">
            Data & Storage
          </Text>

          <View className="bg-[#111] rounded-2xl border border-[#FFD70040]">
            <SettingItem
              icon="cache"
              title="Clear Cache"
              value="50 MB"
            />

            <View className="h-[1px] bg-[#222] ml-[71px]" />

            <SettingItem
              icon="download"
              title="Auto Download"
              isSwitch
            />

            <View className="h-[1px] bg-[#222] ml-[71px]" />

            <SettingItem
              icon="backup-restore"
              title="Backup Data"
            />
          </View>
        </View>

        {/* About Section */}
        <View className="mt-5">
          <Text className="text-sm font-bold text-[#888] mb-[10px] ml-[5px] uppercase tracking-[1px]">
            About
          </Text>

          <View className="bg-[#111] rounded-2xl border border-[#FFD70040]">
            <SettingItem
              icon="information"
              title="Version"
              value="1.0.0"
            />

            <View className="h-[1px] bg-[#222] ml-[71px]" />

            <SettingItem
              icon="update"
              title="Check for Updates"
            />

            <View className="h-[1px] bg-[#222] ml-[71px]" />

            <SettingItem
              icon="help-circle"
              title="Help & Support"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default SettingsScreen;