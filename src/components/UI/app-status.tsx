import { Text, TextProps, View } from "react-native"

type StatusTypes = 'error' | 'pending' | 'success'

export type StatusProps = TextProps & {
    status: StatusTypes,
    type?: 'dot' | 'plain'
}

export default function AppStatus({status, type = 'dot', ...rest}: StatusProps){
    const bgColor = status === 'error' ? 'bg-error/20' : status === 'pending' ? 'bg-warning/20' : 'bg-success/20'
    const dotColor = status === 'error' ? 'bg-error' : status === 'pending' ? 'bg-warning' : 'bg-success'
    const color = status === 'error' ? 'text-error' : status === 'pending' ? 'text-warning' : 'text-success'

    return(
        <View className={`flex-row gap-2 items-center rounded-xl py-1.5 px-3 ${bgColor}`}>
            <View className={`w-2 h-2 rounded-full ${dotColor}`}></View>
            <Text {...rest} className={`text-xs ${color}`} />
        </View>
    )
}