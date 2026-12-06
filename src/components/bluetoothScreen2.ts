import { Buffer } from 'buffer';
import RNBluetoothClassic, {
    BluetoothDevice,
} from 'react-native-bluetooth-classic';

const START_CMD_HEX = '7D81A10000000000'; // Replace with Red hex bytes from Wireshark (or leave empty if device auto-streams)
const SYNC_BYTE = 0xaa;                   // Replace with the repeating frame header byte from Blue hex in Wireshark

export async function connectClassicEkg(
  onSamples: (samples: number[]) => void
) {
  // 1. Get already-paired devices from Android Bluetooth settings
  const paired: BluetoothDevice[] =
    await RNBluetoothClassic.getBondedDevices();

  // Match your EKG machine by name or MAC address
  const ekgDevice = paired.find((d) =>
    d.name?.toLowerCase().includes('ekg') || d.name?.toLowerCase().includes('ecg')
  );

  if (!ekgDevice) {
    throw new Error('EKG machine not found. Pair it in Android Bluetooth settings first.');
  }

  // 2. Open RFCOMM SPP socket (use binary/base64 mode so raw bytes aren't corrupted as UTF-8 text)
  const connected = await ekgDevice.connect({
    connectorType: 'rfcomm',
    DELIMITER: '',
    charset: 'base64',
  });

  if (!connected) {
    throw new Error('Failed to open SPP connection');
  }

  // 3. Listen to incoming raw serial chunks
  let rxBuffer = Buffer.alloc(0);

  const subscription = ekgDevice.onDataReceived((event) => {
    // Convert incoming chunk into raw bytes and append to rolling buffer
    const chunk = Buffer.from(event.data, 'base64');
    rxBuffer = Buffer.concat([rxBuffer, chunk]);

    // Slice complete frames starting at your SYNC_BYTE
    while (rxBuffer.length >= 10) {
      const startIndex = rxBuffer.indexOf(SYNC_BYTE);
      if (startIndex === -1) {
        rxBuffer = Buffer.alloc(0);
        break;
      }
      if (startIndex > 0) {
        rxBuffer = rxBuffer.subarray(startIndex);
      }

      const packetLength = 10; // Replace with your exact frame byte length from Wireshark
      if (rxBuffer.length < packetLength) break;

      const frame = rxBuffer.subarray(0, packetLength);
      rxBuffer = rxBuffer.subarray(packetLength);

      // Decode 16-bit signed samples starting after header (e.g., byte 2)
      const samples: number[] = [];
      for (let i = 2; i < frame.length - 1; i += 2) {
        samples.push(frame.readInt16LE(i));
      }

      onSamples(samples);
    }
  });

  // 4. Send startup hex command (if Red bytes appeared in Wireshark Follow Stream)
  if (START_CMD_HEX) {
    const cmdBase64 = Buffer.from(START_CMD_HEX, 'hex').toString('base64');
    await ekgDevice.write(cmdBase64, 'base64');
  }

  return () => {
    subscription.remove();
    ekgDevice.disconnect();
  };
}