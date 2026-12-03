import { Image } from "expo-image";
import { View } from "react-native";


export default function Logo() {
    return (
        <View className="bg-primary rounded-xl p-2">
            <Image
                style={{ width: 25, height: 25 }}
                source={require("../../assets/icon.svg")}
            />
        </View>
    )
}