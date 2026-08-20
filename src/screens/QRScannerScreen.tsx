// import React from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     StatusBar,
//     Image,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// const QRScannerScreen: React.FC = () => {
//     const insets = useSafeAreaInsets();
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
//                 <Text style={styles.logoText}>QR Scanner</Text>
//             </LinearGradient>

//             {/* Scanner Area */}
//             <View style={styles.scannerContainer}>
//                 <View style={styles.scannerFrame}>
//                     {/* Corner Markers */}
//                     <View style={[styles.corner, styles.cornerTL]} />
//                     <View style={[styles.corner, styles.cornerTR]} />
//                     <View style={[styles.corner, styles.cornerBL]} />
//                     <View style={[styles.corner, styles.cornerBR]} />

//                     {/* Center Icon */}
//                    <View style={styles.centerIcon}>
//   <Image 
//     source={require('../images/image.png')}  // 👈 apni image ka path
//     style={{ width: 260, height: 260, opacity: 0.8 }}
//     resizeMode="contain"
//   />
// </View>
//                 </View>

//                 <Text style={styles.scanText}>Align QR code within frame</Text>
//             </View>

//             {/* Controls */}
//             {/* <View style={styles.controls}>
//                 <TouchableOpacity style={styles.controlBtn}>
//                     <Icon name="flashlight" size={24} color="#FFD700" />
//                     <Text style={styles.controlText}>Flash</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.scanButton}>
//                     <View style={styles.scanButtonInner}>
//                         <Icon name="camera" size={35} color="#000" />
//                     </View>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.controlBtn}>
//                     <Icon name="image" size={24} color="#FFD700" />
//                     <Text style={styles.controlText}>Gallery</Text>
//                 </TouchableOpacity>
//             </View> */}

//             <View style={styles.bottomPadding} />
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
//         alignItems: 'center',
//     },
//     logoText: {
//         fontSize: 22,
//         fontWeight: 'bold',
//         color: '#000',
//     },
//     scannerContainer: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         padding: 30,
//     },
//     scannerFrame: {
//         width: 280,
//         height: 280,
//         borderRadius: 20,
//         justifyContent: 'center',
//         alignItems: 'center',
//         position: 'relative',
//         backgroundColor: '#111',
//         borderWidth: 2,
//         borderColor: '#FFD70040',
//     },
//     corner: {
//         position: 'absolute',
//         width: 40,
//         height: 40,
//         borderColor: '#FFD700',
//         borderWidth: 4,
//     },
//     cornerTL: {
//         top: -2,
//         left: -2,
//         borderRightWidth: 0,
//         borderBottomWidth: 0,
//         borderTopLeftRadius: 16,
//     },
//     cornerTR: {
//         top: -2,
//         right: -2,
//         borderLeftWidth: 0,
//         borderBottomWidth: 0,
//         borderTopRightRadius: 16,
//     },
//     cornerBL: {
//         bottom: -2,
//         left: -2,
//         borderRightWidth: 0,
//         borderTopWidth: 0,
//         borderBottomLeftRadius: 16,
//     },
//     cornerBR: {
//         bottom: -2,
//         right: -2,
//         borderLeftWidth: 0,
//         borderTopWidth: 0,
//         borderBottomRightRadius: 16,
//     },
//     centerIcon: {
//         width: 100,
//         height: 100,
//         justifyContent: 'center',
//         alignItems: 'center',
//         borderRadius: 20,
//     },
//     scanText: {
//         marginTop: 30,
//         fontSize: 16,
//         color: '#888',
//     },
//     controls: {
//         flexDirection: 'row',
//         justifyContent: 'space-around',
//         alignItems: 'center',
//         paddingHorizontal: 40,
//         paddingBottom: 20,
//     },
//     controlBtn: {
//         alignItems: 'center',
//         gap: 8,
//     },
//     controlText: {
//         color: '#888',
//         fontSize: 12,
//     },
//     scanButton: {
//         width: 80,
//         height: 80,
//         borderRadius: 40,
//         backgroundColor: '#FFD700',
//         justifyContent: 'center',
//         alignItems: 'center',
//         borderWidth: 4,
//         borderColor: '#000',
//     },
//     scanButtonInner: {
//         width: 70,
//         height: 70,
//         borderRadius: 35,
//         backgroundColor: '#FFD700',
//         justifyContent: 'center',
//         alignItems: 'center',
//         borderWidth: 2,
//         borderColor: '#000',
//     },
//     bottomPadding: {
//         height: 90,
//     },
// });

// export default QRScannerScreen;




import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const QRScannerScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  
  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* Header - Replaced LinearGradient with solid Primary Color */}
      <View
        style={{
          paddingTop: insets.top + 25,
          backgroundColor: '#D4AF37',
        }}
        className="pb-5 px-5 rounded-b-[30px] items-center"
      >
        <Text className="text-[22px] font-bold text-[#0D0D0D]">
          QR Scanner
        </Text>
      </View>

      {/* Scanner Area */}
      <View className="flex-1 justify-center items-center p-[30px]">
        <View className="w-[280px] h-[280px] rounded-[20px] justify-center items-center relative bg-[#111] border-2 border-[#D4AF3740]">
          
          {/* Corner Markers */}
          <View className="absolute w-10 h-10 border-[#D4AF37] top-[-2px] left-[-2px] border-t-4 border-l-4 rounded-tl-[16px]" />
          <View className="absolute w-10 h-10 border-[#D4AF37] top-[-2px] right-[-2px] border-t-4 border-r-4 rounded-tr-[16px]" />
          <View className="absolute w-10 h-10 border-[#D4AF37] bottom-[-2px] left-[-2px] border-b-4 border-l-4 rounded-bl-[16px]" />
          <View className="absolute w-10 h-10 border-[#D4AF37] bottom-[-2px] right-[-2px] border-b-4 border-r-4 rounded-br-[16px]" />

          {/* Center Icon */}
          <View className="w-[100px] h-[100px] justify-center items-center rounded-[20px]">
            <Image
              source={require('../images/image.png')} // 👈 apni image ka path
              style={{ width: 260, height: 260, opacity: 0.8 }}
              resizeMode="contain"
            />
          </View>
        </View>

        <Text className="mt-[30px] text-base text-[#888]">
          Align QR code within frame
        </Text>
      </View>

      {/* Controls (Commented out as in the original file, but converted to Tailwind just in case you uncomment them later) */}
      {/* <View className="flex-row justify-around items-center px-10 pb-5">
        <TouchableOpacity className="items-center gap-2">
          <Icon name="flashlight" size={24} color="#D4AF37" />
          <Text className="text-[#888] text-xs">Flash</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="w-20 h-20 rounded-full bg-[#D4AF37] justify-center items-center border-4 border-black">
          <View className="w-[70px] h-[70px] rounded-full bg-[#D4AF37] justify-center items-center border-2 border-black">
            <Icon name="camera" size={35} color="#0D0D0D" />
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity className="items-center gap-2">
          <Icon name="image" size={24} color="#D4AF37" />
          <Text className="text-[#888] text-xs">Gallery</Text>
        </TouchableOpacity>
      </View> 
      */}

      <View className="h-[90px]" />
    </View>
  );
};

export default QRScannerScreen;