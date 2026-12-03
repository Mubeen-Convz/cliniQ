import { Patient } from "@/app/static/patients";
import Lucide from "@react-native-vector-icons/lucide";
import { Image } from "expo-image";
import { View } from "react-native";
import { AppButton } from "../UI/app-button";
import { ProfileBadge } from "../UI/app-profile-badge";
import AppStatus from "../UI/app-status";
import { AppText } from "../UI/app-text";

export default function RecordECG({ patient, nextPage }: { patient: Patient | null, nextPage: () => void }) {
    if (!patient) {
        return <AppText>Need to select a patient to see this page</AppText>
    }
    const checklist = ['Prepare patiient per approvced clinical protocol', 'Check electrodes per device instructions', 'Confirm lead placement with supplied guide', 'Check signal quality before accepting']
    return (
        <View className="flex-1 min-h-0 flex-row items-stretch bg-bg border-t border-border">
            <View className="w-1/4 h-full border-r border-border gap-4 p-4">
                <AppText className="text-text3 tracking-widest font-semibold text-xs">RECORDING WILL BE FILED TO</AppText>
                <View className="p-4 rounded-xl bg-white border border-border gap-3">
                    <View className="flex-row gap-3 items-center">
                        <ProfileBadge size="sm" gradient={patient.gradient} name={patient.name} />
                        <View className="gap-1">
                            <AppText className="text-sm font-bold">{patient.name}</AppText>
                            <AppText className="text-text2 font-medium text-xs">{patient.age} y - TAJ {patient.taj}</AppText>
                        </View>
                    </View>
                    <View className="flex-row gap-1">
                        <Lucide name="shield-check" />
                        <AppText className="text-xs text-text2 font-medium">Patient ID is bound to the ECG before transfer</AppText>
                    </View>
                </View>
                <AppText className="text-text3 tracking-widest font-semibold text-xs">CHECKLIST</AppText>
                <View>
                    {
                        checklist.map((check, index) => (
                            <View key={index} className="border-b border-border py-3 flex-row items-center gap-2">
                                <View className="items-center justify-center bg-success h-6 w-6 rounded-lg">
                                    <Lucide name="check" color={'#ffffff'} />
                                </View>
                                <AppText className="flex-1 text-sm font-semibold text-text3">{check}</AppText>
                            </View>
                        ))
                    }
                </View>
            </View>
            <View className="w-2/4 h-full bg-white border-r border-border">
                <View className="flex-1 items-center justify-center h-full gap-4">
                    <View className="rounded-full p-16 bg-[#E9F8F2] shadow-sm shadow-[#0e8f6b0f]">
                        <Image style={{ height: 100, width: 100 }} source={require("../../../assets/images/record.svg")} />
                    </View>
                    <AppStatus status="success">Connected - ready to receive</AppStatus>
                    <AppText className="text-3xl font-bold">Follow the device recording instructions</AppText>
                    <AppText className="text-sm max-w-[80%] text-center font-semibold">The exact controls, transfer trigger and patient instructions must be confirmed with the supplied device documentation.</AppText>
                    <AppButton onPress={() => nextPage()} className="mt-4" title="Prototype: simulate REC on device" icon="play" variant="outline" />
                </View>
            </View>
            <View className="w-1/4 h-full bg-white">
            </View>
        </View>
    )
}