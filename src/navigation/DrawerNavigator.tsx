// import React from 'react';

// import {
//   View,
//   Text,
//   TouchableOpacity,
// } from 'react-native';

// import {useSafeAreaInsets} from 'react-native-safe-area-context';

// import {
//   createDrawerNavigator,
//   DrawerContentScrollView,
//   DrawerItemList,
//   DrawerContentComponentProps,
// } from '@react-navigation/drawer';

// import LinearGradient from 'react-native-linear-gradient';

// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// import BottomTabs from './BottomTabs';

// import {
//   useAppSelector,
//   useAppDispatch,
// } from '../hooks';

// import {logout} from '../store/slices';

// // Screens for Drawer Items
// import SettingsScreen from '../screens/SettingsScreen';

// import HelpSupportScreen from '../screens/HelpSupportScreen';

// const Drawer = createDrawerNavigator();

// const CustomDrawerContent: React.FC<
//   DrawerContentComponentProps
// > = props => {
//   const insets = useSafeAreaInsets();

//   const dispatch = useAppDispatch();

//   const dealer = useAppSelector(
//     state => state.auth.dealer,
//   );

//   const handleLogout = () => {
//     dispatch(logout());
//   };

//   return (
//     <View className="flex-1 bg-black">
//       {/* Header with Gradient */}
//       <LinearGradient
//         colors={['#FFF3B0', '#FFD700', '#C5A100']}
//         start={{x: 0, y: 0}}
//         end={{x: 1, y: 1}}
//         style={{
//           paddingTop: insets.top + 20,
//         }}
//         className="pb-[30px] px-5 rounded-b-[25px]">
//         <View className="mb-[15px]">
//           <View className="w-[70px] h-[70px] rounded-full bg-[rgba(0,0,0,0.2)] justify-center items-center border-2 border-black">
//             <Icon
//               name="account"
//               size={40}
//               color="#000"
//             />
//           </View>
//         </View>

//         <Text className="text-[20px] font-bold text-black">
//           {dealer?.name || 'Dealer'}
//         </Text>

//         <Text className="text-sm text-[#3a2f00] mt-[2px]">
//           {dealer?.firm || ''}
//         </Text>

//         <Text className="text-xs text-[#3a2f00] mt-1">
//           {dealer?.email || ''}
//         </Text>
//       </LinearGradient>

//       {/* Drawer Items */}
//       <DrawerContentScrollView
//         {...props}
//         className="flex-1 mt-[10px]">
//         <DrawerItemList {...props} />
//       </DrawerContentScrollView>

//       {/* Footer */}
//       <View className="p-5 border-t border-[#222]">
//         <TouchableOpacity
//           className="flex-row items-center py-3 px-[15px] rounded-xl bg-[#111] border border-[#FFD700] mb-[15px]"
//           onPress={handleLogout}>
//           <Icon
//             name="logout"
//             size={22}
//             color="#FFD700"
//           />

//           <Text className="text-[#FFD700] text-base font-bold ml-[15px]">
//             Logout
//           </Text>
//         </TouchableOpacity>

//         <Text className="text-[#555] text-xs text-center">
//           Version 1.0.0
//         </Text>
//       </View>
//     </View>
//   );
// };

// const DrawerNavigator: React.FC = () => {
//   return (
//     <Drawer.Navigator
//       drawerContent={props => (
//         <CustomDrawerContent {...props} />
//       )}
//       screenOptions={{
//         headerShown: false,

//         drawerStyle: {
//           backgroundColor: '#000000',
//           width: 300,
//         },

//         drawerActiveBackgroundColor: '#FFD70020',

//         drawerActiveTintColor: '#FFD700',

//         drawerInactiveTintColor: '#888',

//         drawerItemStyle: {
//           marginHorizontal: 10,
//           marginVertical: 4,
//           borderRadius: 12,
//         },

//         drawerLabelStyle: {
//           fontSize: 15,
//           fontWeight: '600',
//         },
//       }}>
//       <Drawer.Screen
//         name="HomeMain"
//         component={BottomTabs}
//         options={{
//           title: 'Home',

//           drawerIcon: ({color, size}) => (
//             <Icon
//               name="home"
//               size={size}
//               color={color}
//             />
//           ),
//         }}
//       />

//       <Drawer.Screen
//         name="Settings"
//         component={SettingsScreen}
//         options={{
//           title: 'Settings',

//           drawerIcon: ({color, size}) => (
//             <Icon
//               name="cog"
//               size={size}
//               color={color}
//             />
//           ),
//         }}
//       />

//       <Drawer.Screen
//         name="HelpSupport"
//         component={HelpSupportScreen}
//         options={{
//           title: 'Help & Support',

//           drawerIcon: ({color, size}) => (
//             <Icon
//               name="help-circle"
//               size={size}
//               color={color}
//             />
//           ),
//         }}
//       />
//     </Drawer.Navigator>
//   );
// };

// export default DrawerNavigator;



import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import BottomTabs from './BottomTabs';

import {
  useAppSelector,
  useAppDispatch,
} from '../hooks';

import { logout, clearPinVerification } from '../store/slices';

// Screens for Drawer Items
import SettingsScreen from '../screens/SettingsScreen';
import HelpSupportScreen from '../screens/HelpSupportScreen';

const Drawer = createDrawerNavigator();

const CustomDrawerContent: React.FC<
  DrawerContentComponentProps
> = props => {
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const dealer = useAppSelector(state => state.auth.dealer);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearPinVerification());
  };

  return (
    <View className="flex-1 bg-black">
      {/* Header - Replaced LinearGradient with Solid Primary Color */}
      <View
        style={{
          paddingTop: insets.top + 20,
          backgroundColor: '#D4AF37',
        }}
        className="pb-[30px] px-5 rounded-b-[25px]">
        <View className="mb-[15px]">
          <View className="w-[70px] h-[70px] rounded-full bg-[rgba(0,0,0,0.15)] justify-center items-center border-2 border-[#0D0D0D]">
            <Icon
              name="account"
              size={40}
              color="#0D0D0D"
            />
          </View>
        </View>

        <Text className="text-[20px] font-bold text-[#0D0D0D]">
          {dealer?.name || 'Dealer'}
        </Text>

        <Text className="text-sm text-[#1A1A1A] mt-[2px] font-medium">
          {dealer?.firm || ''}
        </Text>

        <Text className="text-xs text-[#1A1A1A] mt-1">
          {dealer?.email || ''}
        </Text>
      </View>

      {/* Drawer Items */}
      <DrawerContentScrollView
        {...props}
        className="flex-1 mt-[10px]"
        showsVerticalScrollIndicator={false}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* Footer */}
      <View className="p-5 border-t border-[#222]">
        <TouchableOpacity
          className="flex-row items-center py-3 px-[15px] rounded-xl bg-[#111] border border-[#D4AF37] mb-[15px]"
          onPress={handleLogout}>
          <Icon
            name="logout"
            size={22}
            color="#D4AF37"
          />

          <Text className="text-[#D4AF37] text-base font-bold ml-[15px]">
            Logout
          </Text>
        </TouchableOpacity>

        <Text className="text-[#555] text-xs text-center">
          Version 1.0.0
        </Text>
      </View>
    </View>
  );
};

const DrawerNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      drawerContent={props => (
        <CustomDrawerContent {...props} />
      )}
      screenOptions={{
        headerShown: false,

        drawerStyle: {
          backgroundColor: '#000000',
          width: 300,
        },

        drawerActiveBackgroundColor: '#D4AF3720',

        drawerActiveTintColor: '#D4AF37',

        drawerInactiveTintColor: '#888',

        drawerItemStyle: {
          marginHorizontal: 10,
          marginVertical: 4,
          borderRadius: 12,
        },

        drawerLabelStyle: {
          fontSize: 15,
          fontWeight: '600',
        },
      }}>
      <Drawer.Screen
        name="HomeMain"
        component={BottomTabs}
        options={{
          title: 'Home',

          drawerIcon: ({ color, size }) => (
            <Icon
              name="home"
              size={size}
              color={color}
            />
          ),
        }}
      />

      

      <Drawer.Screen
        name="HelpSupport"
        component={HelpSupportScreen}
        options={{
          title: 'Help & Support',

          drawerIcon: ({ color, size }) => (
            <Icon
              name="help-circle"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;