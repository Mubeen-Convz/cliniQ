import { WithSkiaWeb } from '@shopify/react-native-skia/lib/module/web';
import { StyleSheet, View } from 'react-native';
import type { EcgWaveformProps } from './ecg-waveform-canvas';

export default function EcgWaveformViewer(props: EcgWaveformProps) {
    return (
        <WithSkiaWeb
            getComponent={() => import('./ecg-waveform-canvas')}
            componentProps={props}
            fallback={<View style={styles.loading} />}
        />
    );
}

const styles = StyleSheet.create({
    loading: {
        width: '100%',
        height: 250,
        backgroundColor: '#111827',
    },
});
