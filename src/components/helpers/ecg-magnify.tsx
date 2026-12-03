import Lucide from "@react-native-vector-icons/lucide";
import { Pressable, StyleSheet, View } from "react-native";
import { AppButton } from "../UI/app-button";
import { AppText } from "../UI/app-text";
import type { EcgGain, EcgSpeed } from "./ecg-waveform-canvas";
import EcgWaveformViewer from "./render_ecg";
import { EcgInfoMeta, HexDataModel } from "./xmlreader";

interface magnifyProps {
    current: HexDataModel | null,
    events: HexDataModel[],
    onClose: () => void,
    gainMmPerMv?: EcgGain,
    speedMmPerSec?: EcgSpeed,
    ecgMeta?: EcgInfoMeta,
}

export default function ECGMagnify({
    current,
    events,
    onClose,
    gainMmPerMv = 10,
    speedMmPerSec = 25,
    ecgMeta,
}: magnifyProps) {
    if (!current) {
        return <AppText>Data not found</AppText>
    }

    return (
        <View style={styles.backdrop}>
            <View style={styles.card}>
                <View className="flex-row items-center justify-between">
                    <View className="flex-row gap-4">
                        <AppText className="text-3xl font-bold">{current.key}</AppText>
                        <AppText type="status" className="bg-bg border border-border">
                            {`${speedMmPerSec} mm/s · ${gainMmPerMv} mm/mV`}
                        </AppText>
                    </View>
                    <View className="flex-row gap-4 items-center">
                        <AppButton variant="outline" title="V3" icon="chevron-left" />
                        <AppButton variant="outline" title="V5" icon="chevron-right" iconPosition="right" />
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel="Close ECG detail"
                            hitSlop={12}
                            onPress={onClose}
                        >
                            <Lucide name="x" size={20} />
                        </Pressable>
                    </View>
                </View>

                <View className='w-full h-[50dvh] rounded-xl border border-border overflow-hidden'>
                    <EcgWaveformViewer
                        magnify
                        label={current.key}
                        hexData={current.hexBinary}
                        gainMmPerMv={gainMmPerMv}
                        speedMmPerSec={speedMmPerSec}
                        sampleRate={ecgMeta?.sampleRate}
                        adu={ecgMeta?.adu}
                        baseline={ecgMeta?.baseline}
                    />
                </View>
                <View className="flex-row items-center gap-1">
                    <Lucide name="ruler" />
                    <AppText className="text-xs font-semibold text-text3">
                        Drag the blue callipers to measure intervals - Pinch to zoom - swipe for next lead
                    </AppText>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    card: {
        width: "100%",
        maxWidth: 900,
        gap: 16,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
    },
});