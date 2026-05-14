import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const QRScannerScreen: React.FC = () => {
    const insets = useSafeAreaInsets();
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
                <Text style={styles.logoText}>QR Scanner</Text>
            </LinearGradient>

            {/* Scanner Area */}
            <View style={styles.scannerContainer}>
                <View style={styles.scannerFrame}>
                    {/* Corner Markers */}
                    <View style={[styles.corner, styles.cornerTL]} />
                    <View style={[styles.corner, styles.cornerTR]} />
                    <View style={[styles.corner, styles.cornerBL]} />
                    <View style={[styles.corner, styles.cornerBR]} />

                    {/* Center Icon */}
                   <View style={styles.centerIcon}>
  <Image 
    source={require('../images/image.png')}  // 👈 apni image ka path
    style={{ width: 260, height: 260, opacity: 0.8 }}
    resizeMode="contain"
  />
</View>
                </View>

                <Text style={styles.scanText}>Align QR code within frame</Text>
            </View>

            {/* Controls */}
            {/* <View style={styles.controls}>
                <TouchableOpacity style={styles.controlBtn}>
                    <Icon name="flashlight" size={24} color="#FFD700" />
                    <Text style={styles.controlText}>Flash</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.scanButton}>
                    <View style={styles.scanButtonInner}>
                        <Icon name="camera" size={35} color="#000" />
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.controlBtn}>
                    <Icon name="image" size={24} color="#FFD700" />
                    <Text style={styles.controlText}>Gallery</Text>
                </TouchableOpacity>
            </View> */}

            <View style={styles.bottomPadding} />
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
        alignItems: 'center',
    },
    logoText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
    },
    scannerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30,
    },
    scannerFrame: {
        width: 280,
        height: 280,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        backgroundColor: '#111',
        borderWidth: 2,
        borderColor: '#FFD70040',
    },
    corner: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: '#FFD700',
        borderWidth: 4,
    },
    cornerTL: {
        top: -2,
        left: -2,
        borderRightWidth: 0,
        borderBottomWidth: 0,
        borderTopLeftRadius: 16,
    },
    cornerTR: {
        top: -2,
        right: -2,
        borderLeftWidth: 0,
        borderBottomWidth: 0,
        borderTopRightRadius: 16,
    },
    cornerBL: {
        bottom: -2,
        left: -2,
        borderRightWidth: 0,
        borderTopWidth: 0,
        borderBottomLeftRadius: 16,
    },
    cornerBR: {
        bottom: -2,
        right: -2,
        borderLeftWidth: 0,
        borderTopWidth: 0,
        borderBottomRightRadius: 16,
    },
    centerIcon: {
        width: 100,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
    },
    scanText: {
        marginTop: 30,
        fontSize: 16,
        color: '#888',
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingBottom: 20,
    },
    controlBtn: {
        alignItems: 'center',
        gap: 8,
    },
    controlText: {
        color: '#888',
        fontSize: 12,
    },
    scanButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#FFD700',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#000',
    },
    scanButtonInner: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#FFD700',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#000',
    },
    bottomPadding: {
        height: 90,
    },
});

export default QRScannerScreen;
