import Lucide from "@react-native-vector-icons/lucide";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { AppText } from "./app-text";

export interface ChipProps {
    type?: 'single' | 'multiple';
    array: string[];
    defaultOption?: string | string[];
}

export default function ChipSelect({ type = 'single', array, defaultOption }: ChipProps) {
    const [singleOption, setSingleOption] = useState<string>(
        typeof defaultOption === 'string' ? defaultOption : ''
    );
    const [multipleOption, setMultipleOption] = useState<string[]>(
        Array.isArray(defaultOption) ? defaultOption : []
    );

    if (type === 'single') {
        return (
            <View className="flex-row flex-wrap items-center gap-3">
                {array.map((opt) => {
                    const selected = singleOption === opt;
                    return (
                        <Pressable
                            key={opt}
                            accessibilityRole="button"
                            accessibilityState={{ selected }}
                            onPress={() => setSingleOption(opt)}
                            className={`py-1.5 px-2.5 rounded-lg border ${selected ? 'bg-black border-black' : 'border-border'}`}
                        >
                            <AppText className={`text-sm font-semibold ${selected ? 'text-white' : 'text-black'}`}>
                                {opt}
                            </AppText>
                        </Pressable>
                    );
                })}
            </View>
        );
    }

    const toggleMultipleOption = (opt: string) => {
        setMultipleOption((prev) =>
            prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt]
        );
    };

    return (
        <View className="flex-row flex-wrap items-center gap-3">
            {array.map((opt) => {
                const selected = multipleOption.includes(opt);
                return (
                    <Pressable
                        key={opt}
                        accessibilityRole="button"
                        accessibilityState={{ selected }}
                        onPress={() => toggleMultipleOption(opt)}
                        className={`py-1.5 px-2.5 rounded-lg flex-row items-center gap-2 border ${selected ? 'bg-bgprimary border-primary' : 'border-border'}`}
                    >
                        {selected && <Lucide name="check" size={14} color="#2447F5" />}
                        <AppText className={`text-sm font-semibold ${selected ? 'text-primary' : 'text-text3'}`}>
                            {opt}
                        </AppText>
                    </Pressable>
                );
            })}
        </View>
    );
}