import { Canvas, Path, Skia } from '@shopify/react-native-skia';
import { useMemo, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View } from 'react-native';
import { AppText } from '../UI/app-text';

export type EcgGain = 5 | 10 | 20;
export type EcgSpeed = 25 | 50;

export interface EcgWaveformProps {
    hexData: string;
    label: string;
    magnify?: boolean;
    gainMmPerMv?: EcgGain;
    speedMmPerSec?: EcgSpeed;
    sampleRate?: number;
    adu?: number;
    baseline?: number;
}

const BASE_GRID_SPACING_PX = 12; // 1 large ECG grid square = 5 mm
const MM_PER_LARGE_SQUARE = 5;

function decodeHexBinaryToSamples(hexData: string): number[] {
    const cleanHex = hexData.replace(/\s+/g, '');
    if (!cleanHex || cleanHex.length % 4 !== 0 || !/^[\da-f]+$/i.test(cleanHex)) {
        throw new Error('ECG lead data must be a non-empty hexBinary string of 16-bit samples.');
    }

    const samples = new Array<number>(cleanHex.length / 4);
    for (let i = 0; i < samples.length; i++) {
        const value = Number.parseInt(cleanHex.slice(i * 4, i * 4 + 4), 16);
        samples[i] = value > 0x7fff ? value - 0x10000 : value;
    }

    return samples;
}

export default function EcgWaveformCanvas({
    hexData,
    label,
    magnify = false,
    gainMmPerMv = 10,
    speedMmPerSec = 25,
    sampleRate = 500,
    adu = 786.432,
    baseline = 0,
}: EcgWaveformProps) {
    const [canvasWidth, setCanvasWidth] = useState(0);
    const canvasHeight = magnify ? 300 : 150;
    const gridSpacing = magnify ? BASE_GRID_SPACING_PX * 2 : BASE_GRID_SPACING_PX;
    const samples = useMemo(() => decodeHexBinaryToSamples(hexData), [hexData]);

    const ecgPath = useMemo(() => {
        if (canvasWidth === 0 || samples.length === 0) return Skia.Path.Make();
        const pathBuilder = Skia.PathBuilder.Make();

        const pxPerMm = gridSpacing / MM_PER_LARGE_SQUARE;
        const pxPerMv = gainMmPerMv * pxPerMm;
        const effectiveSampleRate = sampleRate > 0 ? sampleRate : 500;
        const effectiveAdu = adu > 0 ? adu : 786.432;
        const pxPerSample = (speedMmPerSec * pxPerMm) / effectiveSampleRate;

        const visibleSampleCount = Math.min(
            samples.length,
            Math.ceil(canvasWidth / pxPerSample) + 1
        );
        const centerY = canvasHeight / 2;

        for (let index = 0; index < visibleSampleCount; index++) {
            const x = index * pxPerSample;
            const mv = (samples[index] - baseline) / effectiveAdu;
            const y = centerY - mv * pxPerMv;

            if (index === 0) {
                pathBuilder.moveTo(x, y);
            } else {
                pathBuilder.lineTo(x, y);
            }
        }

        return pathBuilder.detach();
    }, [
        adu,
        baseline,
        canvasHeight,
        canvasWidth,
        gainMmPerMv,
        gridSpacing,
        sampleRate,
        samples,
        speedMmPerSec,
    ]);

    const gridPath = useMemo(() => {
        const pathBuilder = Skia.PathBuilder.Make();

        for (let x = 0; x <= canvasWidth; x += gridSpacing) {
            pathBuilder.moveTo(x, 0);
            pathBuilder.lineTo(x, canvasHeight);
        }

        for (let y = 0; y <= canvasHeight; y += gridSpacing) {
            pathBuilder.moveTo(0, y);
            pathBuilder.lineTo(canvasWidth, y);
        }

        return pathBuilder.detach();
    }, [canvasWidth, canvasHeight, gridSpacing]);

    const handleLayout = (event: LayoutChangeEvent) => {
        setCanvasWidth(event.nativeEvent.layout.width);
    };

    return (
        <View onLayout={handleLayout} style={[styles.container, magnify ? styles.max : styles.min]}>
            <AppText className='absolute text-xs font-bold top-2 left-1/2'>{label}</AppText>
            {canvasWidth > 0 && (
                <Canvas style={{ width: canvasWidth, height: canvasHeight }}>
                    <Path
                        path={gridPath}
                        color="#E0323C"
                        style="stroke"
                        strokeWidth={0.3}
                    />
                    <Path
                        path={ecgPath}
                        color="#141A26"
                        style="stroke"
                        strokeWidth={0.7}
                    />
                </Canvas>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: '#FFFCF7',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
    },
    min: {
        minHeight: 150,
    },
    max: {
        minHeight: 300,
    }
});
