// bluetoothService.js

import { BleManager } from 'react-native-ble-plx';
import { NativeModules, Platform } from 'react-native';

let bleManager;

function getBleManager() {
    if (Platform.OS === 'web') {
        throw new Error('Bluetooth scanning is only available in native iOS and Android builds.');
    }

    if (!NativeModules.BlePlx) {
        throw new Error(
            'The Bluetooth native module is unavailable. Install a development build that includes react-native-ble-plx.'
        );
    }

    if (!bleManager) {
        bleManager = new BleManager();
    }

    return bleManager;
}

export function startScan(onDeviceFound, onError) {
    getBleManager().startDeviceScan(
        null,
        null,
        (error, device) => {
            if (error) {
                stopScan();
                onError(error);
                return;
            }

            if (device) {
                onDeviceFound(device);
            }
        }
    );
}

export function stopScan() {
    bleManager?.stopDeviceScan();
}