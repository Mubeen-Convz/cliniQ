import { useState } from "react";
import { View } from "react-native";
import { AppText } from "./app-text";

export default function LangChange() {
    const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'hu'>('en');

    return (
        <View className="flex-row bg-bg border border-border rounded-[10px] p-1">
            <AppText onPress={() => setSelectedLanguage('en')} className={`py-2 px-3 text-xs font-bold rounded-lg ${selectedLanguage === 'en' ? 'text-black bg-white shadow' : 'text-text2'}`}>EN</AppText>
            <AppText onPress={() => setSelectedLanguage('hu')} className={`py-2 px-3 text-xs font-bold rounded-lg ${selectedLanguage === 'hu' ? 'text-black bg-white shadow' : 'text-text2'}`}>HU</AppText>
        </View>
    )
}