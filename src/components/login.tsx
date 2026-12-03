import { StyleSheet, View } from "react-native";
import Logo from "./logo";
import { AppText } from "./UI/app-text";


export default function LoginSplash() {
    return (
        <View className="w-1/2 bg-radial" style={radial.Background}>
            <View className="justify-between h-full">
                <View className="gap-12 py-24 px-20">
                    <View className="gap-2 flex-row">
                        <Logo />
                        <View>
                            <AppText className="text-white text-lg font-bold tracking-wider">Mobile CliniQ</AppText>
                            <AppText className="text-text2 text-xs">Professional - TTEKG</AppText>
                        </View>
                    </View>

                    <View className="gap-2">
                        <AppText className="text-white text-5xl font-bold">12-lead ECG.</AppText>
                        <AppText className="text-white text-5xl font-bold">Cardiologist opinion.</AppText>
                        <AppText className="text-[#8EA6FF] text-5xl font-bold">Minutes, not days.</AppText>
                    </View>
                </View>

                <View className="flex-row justify-between py-24 px-20">
                    <View>
                        <AppText className="text-white text-lg font-bold">24/7</AppText>
                        <AppText className="text-xs font-medium text-text2">cardiologists on duty</AppText>
                    </View>
                    <View>
                        <AppText className="text-white text-lg font-bold">~12 min</AppText>
                        <AppText className="text-xs font-medium text-text2">average report time</AppText>
                    </View>
                    <View>
                        <AppText className="text-white text-lg font-bold">Nationwide</AppText>
                        <AppText className="text-xs font-medium text-text2">primary care network</AppText>
                    </View>
                </View>
            </View>
        </View>
    )
}

const radial = StyleSheet.create({
    Background: {
        experimental_backgroundImage: `radial-gradient(120% 80% at 0% 0%, #1D2E4A 0%, #0B1726 60%)`,
        overflow: 'hidden',
        position: 'relative'
    },
})