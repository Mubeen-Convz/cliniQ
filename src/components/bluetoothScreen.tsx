import { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Button,
    FlatList,
    PermissionsAndroid,
    Platform,
    StyleSheet,
    Text,
    View,
    type ListRenderItem,
} from 'react-native';

// import type { Device } from 'react-native-ble-plx';
import type { BluetoothDevice } from 'react-native-bluetooth-classic';

import {
    startScan,
    stopScan,
} from '../services/bluetoothService';

export default function BluetoothScreen() {
    const [devices, setDevices] = useState<BluetoothDevice[]>([]);
    const [isScanning, setIsScanning] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const devicesRef = useRef<Map<string, BluetoothDevice>>(new Map());
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            stopScan();

            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    async function requestBluetoothPermissions(): Promise<boolean> {
        if (Platform.OS !== 'android') {
            return true;
        }

        const permissions =
            Platform.Version >= 31
                ? [
                    PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
                    PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
                ]
                : [
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                ];

        const result =
            await PermissionsAndroid.requestMultiple(permissions);

        return permissions.every(
            (permission) =>
                result[permission] === PermissionsAndroid.RESULTS.GRANTED
        );
    }

    async function handleScan(): Promise<void> {
        setError('');

        const hasPermission = await requestBluetoothPermissions();

        if (!hasPermission) {
            setError('Bluetooth permission is required.');
            return;
        }

        setDevices([]);
        devicesRef.current.clear();

        setIsScanning(true);

        try {
            startScan(
                (device: BluetoothDevice) => {
                    devicesRef.current.set(device.id, device);

                    setDevices(
                        Array.from(devicesRef.current.values())
                    );
                },
                (scanError: Error) => {
                    setError(scanError.message);
                    setIsScanning(false);
                }
            );

            timeoutRef.current = setTimeout(() => {
                stopScan();
                setIsScanning(false);
            }, 10000);
        } catch (scanError: unknown) {
            setError(
                scanError instanceof Error
                    ? scanError.message
                    : 'An unexpected Bluetooth error occurred.'
            );

            setIsScanning(false);
        }
    }

    function handleStopScan(): void {
        stopScan();

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        setIsScanning(false);
    }

    function handleDevicePress(device: BluetoothDevice): void {
        console.log('Selected device:', device);

        // Next step: connect to the selected ECG machine.
    }

    const renderDevice: ListRenderItem<BluetoothDevice> = ({ item }) => (
        <View style={styles.device}>
            <View style={styles.deviceInfo}>
                <Text style={styles.deviceName}>
                    {item.name || 'Unknown device'}
                </Text>

                <Text style={styles.deviceId}>
                    {item.id}
                </Text>
            </View>

            <Button
                title="Select"
                onPress={() => handleDevicePress(item)}
            />
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Connect to your ECG machine
            </Text>

            <Text style={styles.description}>
                Turn on your ECG machine and make sure it is
                discoverable before scanning.
            </Text>

            <View style={styles.button}>
                <Button
                    title={isScanning ? 'Scanning...' : 'Scan for devices'}
                    onPress={handleScan}
                    disabled={isScanning}
                />
            </View>

            {isScanning && (
                <View style={styles.scanning}>
                    <ActivityIndicator size="small" />

                    <Text>
                        Searching for Bluetooth devices...
                    </Text>

                    <Button
                        title="Stop scanning"
                        onPress={handleStopScan}
                    />
                </View>
            )}

            {!!error && (
                <Text style={styles.empty}>
                    {error}
                </Text>
            )}

            <Text style={styles.sectionTitle}>
                Available devices ({devices.length})
            </Text>

            <FlatList<BluetoothDevice>
                data={devices}
                keyExtractor={(item) => item.id}
                renderItem={renderDevice}
                ListEmptyComponent={
                    <Text style={styles.empty}>
                        {isScanning
                            ? 'Looking for devices...'
                            : 'No devices found. Tap Scan to try again.'}
                    </Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 60,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    description: {
        fontSize: 15,
        color: '#666',
        marginBottom: 20,
    },
    button: {
        marginBottom: 20,
    },
    scanning: {
        alignItems: 'center',
        gap: 12,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    empty: {
        color: '#888',
        paddingVertical: 20,
    },
    device: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        marginBottom: 10,
    },
    deviceInfo: {
        flex: 1,
        marginRight: 10,
    },
    deviceName: {
        fontSize: 16,
        fontWeight: '600',
    },
    deviceId: {
        fontSize: 12,
        color: '#888',
        marginTop: 5,
    },
});