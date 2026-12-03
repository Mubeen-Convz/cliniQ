import Lucide from "@react-native-vector-icons/lucide";
import { View } from "react-native";
import { ProfileBadge } from "./UI/app-profile-badge";
import { AppText } from "./UI/app-text";
import LangChange from "./UI/lang";
import OnliineStatus from "./UI/online-status";

export default function TopBar({title, subtitle} : {title: string, subtitle: string}) {
    return (
        <View className="flex-row items-center justify-between py-4 px-8 border-b border-border">
            <View>
                <AppText className="text-xl font-bold">{title}</AppText>
                <AppText className="text-xs font-semibold text-muted">{subtitle}</AppText>
            </View>
            <View className="flex-row gap-4 items-center">
                <LangChange />
                <View className="flex-row gap-2 items-center bg-bg rounded-3xl border border-border px-3 py-2.5">
                    <OnliineStatus status="online"></OnliineStatus>
                    <Lucide name="bluetooth" />
                    <AppText className="text-sm font-bold">HeartView P12/8 - 82%</AppText>
                </View>
                <View className="flex-row gap-2 items-center bg-bg rounded-3xl border border-border px-3 py-2.5">
                    <OnliineStatus status="online"></OnliineStatus>
                    <AppText className="text-sm font-bold">Online</AppText>
                </View>
                <View className="flex-row gap-2 items-center border border-border rounded-3xl py-1 px-2">
                    <ProfileBadge name="Kovacs Anna" gradient="orange"></ProfileBadge>
                    <View>
                        <AppText className="text-xs font-bold">Dr. Kovács Anna</AppText>
                        <AppText className="text-muted font-semibold text-xs">Háziorvosi Rendelő · Szeged</AppText>
                    </View>
                </View>
            </View>
        </View>
    )
}