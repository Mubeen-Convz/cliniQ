import Lucide from '@react-native-vector-icons/lucide';
import { Asset } from 'expo-asset';
import { XMLParser } from 'fast-xml-parser';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppText } from '../UI/app-text';
import ECGMagnify from './ecg-magnify';
import type { EcgGain, EcgSpeed } from './ecg-waveform-canvas';
import EcgWaveformViewer from './render_ecg';

type EcgXmlField = {
    '@_Value'?: string | number;
};

type EcgInfoXml = {
    SRate?: EcgXmlField;
    ADU?: EcgXmlField;
    Multiplier?: EcgXmlField;
    Baseline?: EcgXmlField;
    HighPassFilter?: EcgXmlField;
    LowPassFilter?: EcgXmlField;
    NotchFilter?: EcgXmlField;
};

type EcgEvent = {
    ECGData?: Record<string, EcgXmlField | undefined>;
    ECGInfo?: EcgInfoXml;
};

type EcgDocument = {
    ECG?: {
        Events?: {
            Event?: EcgEvent | EcgEvent[];
        };
        DeviceInfo?: unknown;
    };
};

export interface HexDataModel {
    key: string;
    hexBinary: string;
}

export interface EcgInfoMeta {
    sampleRate: number;
    adu: number;
    baseline: number;
    highPassFilter: string;
    lowPassFilter: string;
    notchFilter: string;
}

export type EcgGridLayout = '3x4' | '6x2';

const DEFAULT_ECG_META: EcgInfoMeta = {
    sampleRate: 500,
    adu: 786.432,
    baseline: 0,
    highPassFilter: '0.05',
    lowPassFilter: '150',
    notchFilter: '',
};

const ECG_LEAD_ORDER_3X4 = [
    'I', 'aVR', 'V1', 'V4',
    'II', 'aVL', 'V2', 'V5',
    'III', 'aVF', 'V3', 'V6',
];

const ECG_LEAD_ORDER_6X2 = [
    'I', 'V1',
    'II', 'V2',
    'III', 'V3',
    'aVR', 'V4',
    'aVL', 'V5',
    'aVF', 'V6',
];

function parsePositiveNumber(value: string | number | undefined, fallback: number): number {
    const parsed = typeof value === 'number' ? value : Number.parseFloat(String(value ?? ''));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseNumberOrDefault(value: string | number | undefined, fallback: number): number {
    const parsed = typeof value === 'number' ? value : Number.parseFloat(String(value ?? ''));
    return Number.isFinite(parsed) ? parsed : fallback;
}

function parseEcgMeta(info?: EcgInfoXml): EcgInfoMeta {
    if (!info) return DEFAULT_ECG_META;

    const multiplier = parsePositiveNumber(info.Multiplier?.['@_Value'], 0);
    const aduFallback = multiplier > 0 ? 1000 / multiplier : DEFAULT_ECG_META.adu;

    return {
        sampleRate: parsePositiveNumber(info.SRate?.['@_Value'], DEFAULT_ECG_META.sampleRate),
        adu: parsePositiveNumber(info.ADU?.['@_Value'], aduFallback),
        baseline: parseNumberOrDefault(info.Baseline?.['@_Value'], DEFAULT_ECG_META.baseline),
        highPassFilter: String(info.HighPassFilter?.['@_Value'] || DEFAULT_ECG_META.highPassFilter),
        lowPassFilter: String(info.LowPassFilter?.['@_Value'] || DEFAULT_ECG_META.lowPassFilter),
        notchFilter: String(info.NotchFilter?.['@_Value'] ?? '').trim(),
    };
}

export default function XmlReader() {

    const [device, setDeviceData] = useState<unknown>(null);
    const [events, setHexEvents] = useState<HexDataModel[]>([]);
    const [ecgMeta, setEcgMeta] = useState<EcgInfoMeta>(DEFAULT_ECG_META);
    const [eventClicked, setEventClicked] = useState<HexDataModel | null>(null);
    const [openModal, setOpenModal] = useState<boolean>(false);

    const [gridType, setGridType] = useState<EcgGridLayout>('3x4');
    const [voltage, setVoltage] = useState<EcgGain>(10);
    const [speed, setSpeed] = useState<EcgSpeed>(25);

    const [hexData, setHexData] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function loadXml() {
            try {
                const asset = Asset.fromModule(require('../../../assets/test_file.xml'));
                await asset.downloadAsync();

                let xmlText: string;
                if (Platform.OS === 'web') {
                    const response = await fetch(asset.uri);
                    if (!response.ok) {
                        throw new Error(`Unable to load ECG XML asset (${response.status}).`);
                    }
                    xmlText = await response.text();
                } else {
                    if (!asset.localUri) {
                        throw new Error('ECG XML asset did not resolve to a local file.');
                    }
                    const { File } = await import('expo-file-system');
                    xmlText = await new File(asset.localUri).text();
                }

                const parser = new XMLParser({ ignoreAttributes: false });
                const document = parser.parse(xmlText) as EcgDocument;
                const event = document.ECG?.Events?.Event;
                const firstEvent = Array.isArray(event) ? event[0] : event;
                const ecgData = firstEvent?.ECGData;
                const leadIIHexData = ecgData?.II?.['@_Value'];

                if (typeof leadIIHexData !== 'string' || leadIIHexData.length === 0) {
                    throw new Error('ECG XML is missing the hexBinary value for lead II.');
                }

                const hexes: HexDataModel[] = ecgData
                    ? Object.entries(ecgData)
                        .filter((entry): entry is [string, EcgXmlField & { '@_Value': string }] =>
                            typeof entry[1]?.['@_Value'] === 'string' && entry[1]['@_Value'].length > 0
                        )
                        .map(([key, field]) => ({
                            key,
                            hexBinary: field['@_Value'],
                        }))
                    : [];

                if (isMounted) {
                    setDeviceData(document.ECG?.DeviceInfo ?? null);
                    setEcgMeta(parseEcgMeta(firstEvent?.ECGInfo));
                    setHexEvents(hexes);
                    setHexData(leadIIHexData);
                }
            } catch (error) {
                if (isMounted) {
                    setErrorMessage(
                        error instanceof Error ? error.message : 'Unable to load ECG data.'
                    );
                }
            }
        }

        void loadXml();
        return () => {
            isMounted = false;
        };
    }, []);

    const displayedEvents = useMemo(() => {
        const order = gridType === '6x2' ? ECG_LEAD_ORDER_6X2 : ECG_LEAD_ORDER_3X4;
        const byKey = new Map(events.map((item) => [item.key, item]));
        const ordered = order
            .map((key) => byKey.get(key))
            .filter((item): item is HexDataModel => item !== undefined);
        const remaining = events.filter((item) => !order.includes(item.key));
        return [...ordered, ...remaining];
    }, [events, gridType]);

    const clickedEvent = (event: HexDataModel) => {
        setEventClicked(event);
        setOpenModal(true);
    };

    const closeClickedEvent = () => {
        setEventClicked(null);
        setOpenModal(false);
    };

    const notchSummary = ecgMeta.notchFilter ? `${ecgMeta.notchFilter} Hz notch` : '50 Hz notch';

    return (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
            {errorMessage && <Text accessibilityRole="alert">{errorMessage}</Text>}
            {!errorMessage && !hexData && <ActivityIndicator />}

            {displayedEvents.length ?
                <View className='gap-2'>
                    <Filters
                        device={device}
                        gridType={gridType}
                        onGridTypeChange={setGridType}
                        voltage={voltage}
                        onVoltageChange={setVoltage}
                        speed={speed}
                        onSpeedChange={setSpeed}
                    />
                    <View className='flex-row flex-wrap items-stretch rounded-xl border border-border overflow-hidden'>
                        {displayedEvents.map((ev) => (
                            <View className={gridType === '6x2' ? 'w-1/2' : 'w-1/4'} key={ev.key}>
                                <Pressable onPress={() => clickedEvent(ev)}>
                                    <EcgWaveformViewer
                                        label={ev.key}
                                        hexData={ev.hexBinary}
                                        gainMmPerMv={voltage}
                                        speedMmPerSec={speed}
                                        sampleRate={ecgMeta.sampleRate}
                                        adu={ecgMeta.adu}
                                        baseline={ecgMeta.baseline}
                                    />
                                </Pressable>
                            </View>
                        ))}
                    </View>
                    <View className='flex-row flex-wrap justify-between items-center gap-2'>
                        <AppText className="text-xs font-semibold text-text3 tracking-widest">
                            {`${speed} mm/s · ${voltage} mm/mV · ${ecgMeta.highPassFilter}–${ecgMeta.lowPassFilter} Hz · ${notchSummary}`}
                        </AppText>
                        <View className="flex-row items-center gap-1">
                            <Lucide name="zoom-in" />
                            <AppText className="text-xs font-semibold text-text3">
                                Tap any lead to magnify · simulated trace · hardware to confirm
                            </AppText>
                        </View>
                    </View>
                </View>
                : null
            }
            <Modal
                transparent
                animationType="fade"
                visible={openModal}
                onRequestClose={closeClickedEvent}
            >
                <ECGMagnify
                    current={eventClicked}
                    events={displayedEvents}
                    onClose={closeClickedEvent}
                    gainMmPerMv={voltage}
                    speedMmPerSec={speed}
                    ecgMeta={ecgMeta}
                />
            </Modal>
        </ScrollView>
    );
}

interface FilterOptionGroupProps<T extends string | number> {
    options: readonly T[];
    value: T;
    onChange: (value: T) => void;
    unit?: string;
}

function FilterOptionGroup<T extends string | number>({
    options,
    value,
    onChange,
    unit,
}: FilterOptionGroupProps<T>) {
    return (
        <View className='flex-row gap-2 items-center'>
            <View className="flex-row bg-bg border border-border rounded-[10px] p-1">
                {options.map((option) => {
                    const isActive = value === option;
                    return (
                        <Pressable
                            key={String(option)}
                            accessibilityRole="button"
                            accessibilityState={{ selected: isActive }}
                            onPress={() => onChange(option)}
                            style={isActive ? filterStyles.activeOptionShadow : undefined}
                            className={`py-2 px-3 rounded-lg ${isActive ? 'bg-white' : ''}`}
                        >
                            <AppText className={`text-xs font-bold ${isActive ? 'text-black' : 'text-text2'}`}>
                                {String(option)}
                            </AppText>
                        </Pressable>
                    );
                })}
            </View>
            {unit ? <AppText className='text-xs font-bold'>{unit}</AppText> : null}
        </View>
    );
}

interface FiltersProps {
    device?: unknown;
    gridType: EcgGridLayout;
    onGridTypeChange: (layout: EcgGridLayout) => void;
    voltage: EcgGain;
    onVoltageChange: (gain: EcgGain) => void;
    speed: EcgSpeed;
    onSpeedChange: (speed: EcgSpeed) => void;
}

const GRID_LAYOUT_OPTIONS: readonly EcgGridLayout[] = ['3x4', '6x2'];
const VOLTAGE_OPTIONS: readonly EcgGain[] = [5, 10, 20];
const SPEED_OPTIONS: readonly EcgSpeed[] = [25, 50];

export function Filters({
    gridType,
    onGridTypeChange,
    voltage,
    onVoltageChange,
    speed,
    onSpeedChange,
}: FiltersProps) {
    return (
        <View className='flex-row flex-wrap gap-x-6 gap-y-2 items-center'>
            <FilterOptionGroup
                options={GRID_LAYOUT_OPTIONS}
                value={gridType}
                onChange={onGridTypeChange}
            />
            <FilterOptionGroup
                options={VOLTAGE_OPTIONS}
                value={voltage}
                onChange={onVoltageChange}
                unit="mm/mV"
            />
            <FilterOptionGroup
                options={SPEED_OPTIONS}
                value={speed}
                onChange={onSpeedChange}
                unit="mm/s"
            />
        </View>
    );
}

const filterStyles = StyleSheet.create({
    activeOptionShadow: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
});