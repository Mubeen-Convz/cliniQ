import XmlReader from "@/components/helpers/xmlreader";
import { AppButton } from "@/components/UI/app-button";
import { AppText } from "@/components/UI/app-text";
import { View } from "react-native";

export default function NewECG({nextPage} : {nextPage: () => void;}) {
    return (
        <View className="flex-1 flex-row gap-4 h-full items-stretch bg-bg relative border-t border-border">
            <View className="w-[70%] h-full bg-white border-r border-border">
                <XmlReader />
            </View>
            <View className="p-6 flex-1">
                <View className="bg-orange-100 p-4 rounded-xl gap-2">
                    <View className="flex-row justify-between items-center">
                        <AppText className="text-xs font-bold">Signal quality</AppText>
                        <AppText className="text-xs font-semibold text-amber-700">check 1 lead</AppText>
                    </View>
                    <View>
                        <AppText className="text-xs leading-6 text-amber-600 font-medium">
                            <AppText className="font-bold">V4 appears noisy.</AppText>
                            Inspect the electrode and consider another recording under the approved protocol. A display filter alone must not be used to approve unsuitable data.</AppText>
                    </View>
                </View>
            </View>
            <View className="absolute bottom-0 w-full bg-white border border-border flex-row justify-between items-center rounded-xl py-6 px-4">
                <View>
                    <AppButton title="Reject & re-record" icon="rotate-cw" variant="outline" />
                </View>
                <View className="flex-row gap-3 items-center">
                    <AppText className="text-sm text-text3">Saved on this tablet</AppText>
                    <AppButton onPress={() => nextPage()} title="Accept ECG" icon="chevron-right" iconPosition="right" />
                </View>
            </View>
        </View>
    )
}