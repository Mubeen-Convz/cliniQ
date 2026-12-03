import { View } from "react-native";

export default function OnliineStatus({ status }: { status: 'online' | 'away' | 'offline' }) {
    const bgColor = status === 'online' ? 'bg-[#C7EEDD]' : status === 'away' ? 'bg-[#eed4c7]' : 'bg-[#eec7d0]'
    const color = status === 'online' ? 'bg-[#0e8f6b]' : status === 'away' ? 'bg-[#8f330e]' : 'bg-[#8f0e19]'

    return (
        <View className={`items-center justify-center rounded-full relative h-3 w-3 ${bgColor}`}>
            <View className={`absolute h-1.5 w-1.5 rounded-full ${color}`}></View>
        </View>
    )
}