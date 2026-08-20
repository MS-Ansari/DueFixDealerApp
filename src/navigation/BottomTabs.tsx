// // import React from 'react';
// // import { View, StyleSheet, TouchableOpacity } from 'react-native';
// // import { createBottomTabNavigator, BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
// // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// // // Screens
// // import DashboardScreen from '../screens/DashboardScreen';
// // import UsersStack from './UsersStack';
// // import DevicesScreen from '../screens/DevicesScreen';
// // import QRScannerScreen from '../screens/QRScannerScreen';
// // import ProfileScreen from '../screens/ProfileScreen';

// // const Tab = createBottomTabNavigator();

// // const CustomTabBarButton = ({ children, onPress }: BottomTabBarButtonProps) => (
// //     <TouchableOpacity
// //         style={{
// //             top: -20,
// //             justifyContent: 'center',
// //             alignItems: 'center',
// //             ...styles.shadow,
// //         }}
// //         onPress={onPress}
// //         activeOpacity={0.8}
// //     >
// //         <View
// //             style={{
// //                 width: 65,
// //                 height: 65,
// //                 borderRadius: 35,
// //                 backgroundColor: '#FFD700',
// //                 justifyContent: 'center',
// //                 alignItems: 'center',
// //                 borderWidth: 3,
// //                 borderColor: '#000',
// //             }}
// //         >
// //             {children}
// //         </View>
// //     </TouchableOpacity>
// // );

// // const BottomTabs: React.FC = () => {
// //     return (
// //         <Tab.Navigator
// //             screenOptions={{
// //                 headerShown: false,
// //                 tabBarShowLabel: true,
// //                 tabBarStyle: {
// //                     position: 'absolute',
// //                     bottom: 0,
// //                     left: 0,
// //                     right: 0,
// //                     backgroundColor: '#111',
// //                     borderTopWidth: 1,
// //                     borderTopColor: '#FFD70030',
// //                     elevation: 0,
// //                     height: 85,
// // paddingBottom: 14,
// // paddingTop: 8,
// //                 },
// //                 tabBarActiveTintColor: '#FFD700',
// //                 tabBarInactiveTintColor: '#666',
// //                 tabBarLabelStyle: {
// //                     fontSize: 11,
// //                     fontWeight: '600',
// //                     marginTop: 10,
// //                 },
// //             }}
// //         >
// //             <Tab.Screen
// //                 name="Dashboard"
// //                 component={DashboardScreen}
// //                 options={{
// //                     tabBarIcon: ({ color, size, focused }) => (
// //                         <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
// //                             <Icon name="view-dashboard" size={24} color={color} />
// //                         </View>
// //                     ),
// //                 }}
// //             />
// //             <Tab.Screen
// //                 name="Users"
// //                 component={UsersStack}
// //                 options={{
// //                     tabBarIcon: ({ color, size, focused }) => (
// //                         <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
// //                             <Icon name="account-group" size={24} color={color} />
// //                         </View>
// //                     ),
// //                 }}
// //             />
// //             <Tab.Screen
// //                 name="QRScanner"
// //                 component={QRScannerScreen}
// //                 options={{
// //                     tabBarIcon: ({ color, size }) => (
// //                         <Icon name="qrcode-scan" size={30} color="#000" />
// //                     ),
// //                     tabBarButton: (props) => (
// //                         <CustomTabBarButton {...props} />
// //                     ),
// //                     tabBarLabel: () => null,
// //                 }}
// //             />
// //             <Tab.Screen
// //                 name="Devices"
// //                 component={DevicesScreen}
// //                 options={{
// //                     tabBarIcon: ({ color, size, focused }) => (
// //                         <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
// //                             <Icon name="cellphone-lock" size={24} color={color} />
// //                         </View>
// //                     ),
// //                 }}
// //             />
// //             <Tab.Screen
// //                 name="Profile"
// //                 component={ProfileScreen}
// //                 options={{
// //                     tabBarIcon: ({ color, size, focused }) => (
// //                         <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
// //                             <Icon name="account-circle" size={24} color={color} />
// //                         </View>
// //                     ),
// //                 }}
// //             />
// //         </Tab.Navigator>
// //     );
// // };

// // const styles = StyleSheet.create({
// //    iconContainer: {
// //     width: 40,
// //     height: 40,
// //     borderRadius: 10,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: 2,
// // },
// //     activeIconContainer: {
// //         backgroundColor: '#FFD70020',
// //         borderWidth: 1,
// //         borderColor: '#FFD700',
// //     },
// //     shadow: {
// //         shadowColor: '#FFD700',
// //         shadowOffset: {
// //             width: 0,
// //             height: 5,
// //         },
// //         shadowOpacity: 0.5,
// //         shadowRadius: 8,
// //         elevation: 8,
// //     },
// // });

// // export default BottomTabs;



// import React from 'react';
// import {View, TouchableOpacity} from 'react-native';
// import {
//   createBottomTabNavigator,
//   BottomTabBarButtonProps,
// } from '@react-navigation/bottom-tabs';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// // Screens
// import DashboardScreen from '../screens/DashboardScreen';
// import UsersStack from './UsersStack';
// import DevicesScreen from '../screens/DevicesScreen';
// import QRScannerScreen from '../screens/QRScannerScreen';
// import ProfileScreen from '../screens/ProfileScreen';

// const Tab = createBottomTabNavigator();

// const CustomTabBarButton = ({
//   children,
//   onPress,
// }: BottomTabBarButtonProps) => (
//   <TouchableOpacity
//     className="justify-center items-center"
//     style={{
//       top: -20,
//       shadowColor: '#FFD700',
//       shadowOffset: {
//         width: 0,
//         height: 5,
//       },
//       shadowOpacity: 0.5,
//       shadowRadius: 8,
//       elevation: 8,
//     }}
//     onPress={onPress}
//     activeOpacity={0.8}>
//     <View className="w-[65px] h-[65px] rounded-full bg-[#FFD700] justify-center items-center border-3 border-black">
//       {children}
//     </View>
//   </TouchableOpacity>
// );

// const BottomTabs: React.FC = () => {
//   return (
//     <Tab.Navigator
//       screenOptions={{
//         headerShown: false,
//         tabBarShowLabel: true,

//         tabBarStyle: {
//           position: 'absolute',
//           bottom: 0,
//           left: 0,
//           right: 0,
//           backgroundColor: '#111',
//           borderTopWidth: 1,
//           borderTopColor: '#FFD70030',
//           elevation: 0,
//           height: 85,
//           paddingBottom: 14,
//           paddingTop: 8,
//         },

//         tabBarActiveTintColor: '#FFD700',
//         tabBarInactiveTintColor: '#666',

//         tabBarLabelStyle: {
//           fontSize: 11,
//           fontWeight: '600',
//           marginTop: 10,
//         },
//       }}>
//       <Tab.Screen
//         name="Dashboard"
//         component={DashboardScreen}
//         options={{
//           tabBarIcon: ({color, focused}) => (
//             <View
//               className={`w-10 h-10 rounded-[10px] justify-center items-center mt-[2px] ${
//                 focused
//                   ? 'bg-[#FFD70020] border border-[#FFD700]'
//                   : ''
//               }`}>
//               <Icon name="view-dashboard" size={24} color={color} />
//             </View>
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="Users"
//         component={UsersStack}
//         options={{
//           tabBarIcon: ({color, focused}) => (
//             <View
//               className={`w-10 h-10 rounded-[10px] justify-center items-center mt-[2px] ${
//                 focused
//                   ? 'bg-[#FFD70020] border border-[#FFD700]'
//                   : ''
//               }`}>
//               <Icon name="account-group" size={24} color={color} />
//             </View>
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="QRScanner"
//         component={QRScannerScreen}
//         options={{
//           tabBarIcon: () => (
//             <Icon name="qrcode-scan" size={30} color="#000" />
//           ),

//           tabBarButton: props => (
//             <CustomTabBarButton {...props} />
//           ),

//           tabBarLabel: () => null,
//         }}
//       />

//       <Tab.Screen
//         name="Devices"
//         component={DevicesScreen}
//         options={{
//           tabBarIcon: ({color, focused}) => (
//             <View
//               className={`w-10 h-10 rounded-[10px] justify-center items-center mt-[2px] ${
//                 focused
//                   ? 'bg-[#FFD70020] border border-[#FFD700]'
//                   : ''
//               }`}>
//               <Icon name="cellphone-lock" size={24} color={color} />
//             </View>
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="Profile"
//         component={ProfileScreen}
//         options={{
//           tabBarIcon: ({color, focused}) => (
//             <View
//               className={`w-10 h-10 rounded-[10px] justify-center items-center mt-[2px] ${
//                 focused
//                   ? 'bg-[#FFD70020] border border-[#FFD700]'
//                   : ''
//               }`}>
//               <Icon name="account-circle" size={24} color={color} />
//             </View>
//           ),
//         }}
//       />
//     </Tab.Navigator>
//   );
// };

// export default BottomTabs;



import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import {
  createBottomTabNavigator,
  BottomTabBarButtonProps,
} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Screens
import DashboardScreen from '../screens/DashboardScreen';
import UsersStack from './UsersStack';
import DevicesScreen from '../screens/DevicesScreen';
import QRScannerScreen from '../screens/QRScannerScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const CustomTabBarButton = ({
  children,
  onPress,
}: BottomTabBarButtonProps) => (
  <TouchableOpacity
    className="justify-center items-center"
    style={{
      top: -20,
      shadowColor: '#D4AF37',
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: 0.5,
      shadowRadius: 8,
      elevation: 8,
    }}
    onPress={onPress}
    activeOpacity={0.8}>
    <View className="w-[65px] h-[65px] rounded-full bg-[#D4AF37] justify-center items-center border-[3px] border-[#0D0D0D]">
      {children}
    </View>
  </TouchableOpacity>
);

const BottomTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,

        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: '#111',
          borderTopWidth: 1,
          borderTopColor: '#D4AF3730',
          elevation: 0,
          height: 85,
          paddingBottom: 14,
          paddingTop: 8,
        },

        tabBarActiveTintColor: '#D4AF37',
        tabBarInactiveTintColor: '#666',

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 10,
        },
      }}>
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <View
              className={`w-10 h-10 rounded-[10px] justify-center items-center mt-[2px] ${
                focused
                  ? 'bg-[#D4AF3720] border border-[#D4AF37]'
                  : ''
              }`}>
              <Icon name="view-dashboard" size={24} color={color} />
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="Users"
        component={UsersStack}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <View
              className={`w-10 h-10 rounded-[10px] justify-center items-center mt-[2px] ${
                focused
                  ? 'bg-[#D4AF3720] border border-[#D4AF37]'
                  : ''
              }`}>
              <Icon name="account-group" size={24} color={color} />
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="QRScanner"
        component={QRScannerScreen}
        options={{
          tabBarIcon: () => (
            <Icon name="qrcode-scan" size={30} color="#0D0D0D" />
          ),

          tabBarButton: props => (
            <CustomTabBarButton {...props} />
          ),

          tabBarLabel: () => null,
        }}
      />

      <Tab.Screen
        name="Devices"
        component={DevicesScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <View
              className={`w-10 h-10 rounded-[10px] justify-center items-center mt-[2px] ${
                focused
                  ? 'bg-[#D4AF3720] border border-[#D4AF37]'
                  : ''
              }`}>
              <Icon name="cellphone-lock" size={24} color={color} />
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <View
              className={`w-10 h-10 rounded-[10px] justify-center items-center mt-[2px] ${
                focused
                  ? 'bg-[#D4AF3720] border border-[#D4AF37]'
                  : ''
              }`}>
              <Icon name="account-circle" size={24} color={color} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;