import { useState } from "react";
import { View } from "react-native";
import { AppButton } from "../UI/app-button";
import { AppSlideToggle } from "../UI/app-slide-toggle";
import { AppText } from "../UI/app-text";
import ChipSelect from "../UI/chips-select";

export default function ClinicalPicture() {
    const indications = ['Chest pain', 'Palpitations', 'Dysponea', 'Syncope / dizziness', 'Pre-operative', 'Medication control', 'Check-up', 'Other'];
    const compliant = ['No complaint', '< 1h', '1 - 6 h', '6 - 24 h', '> 24 h'];
    const symptoms = ['Irregular heartbeat', 'Pressing chest pain', 'Radiating to arm / jaw', 'Sweating', 'Nausea', 'Shortness of breath'];
    const comorbidities = ['Hypertension', 'Diabetes', 'Known CAD', 'Prior MII', 'Prior PCI / CABG0', 'Atrial fibrillation', 'Heart failure', 'CKD', 'Smoker'];

    const [urgent, setUrgent] = useState(false);

    return (
        <View className="flex-1 flex-row gap-4 h-full items-stretch bg-bg relative border-t border-border">
            <View className="w-[70%] h-full bg-white border-r border-border p-4">
                <View className="gap-3 border-b border-border pb-4">
                    <View className="flex-row items-center justify-between">
                        <AppText className="text-sm font-bold">Indication *</AppText>
                        <AppText className="text-xs text-muted font-medium">choose one</AppText>
                    </View>
                    <ChipSelect type="single" array={indications} defaultOption={'Palpitations'} />
                </View>

                <View className="gap-3 border-b border-border py-4">
                    <View className="flex-row items-center justify-between">
                        <AppText className="text-sm font-bold">Complaint onset</AppText>
                        <AppText className="text-xs text-muted font-medium">choose one</AppText>
                    </View>
                    <ChipSelect type="single" array={compliant} defaultOption={'No complaint'} />
                </View>

                <View className="gap-3 border-b border-border py-4">
                    <View className="flex-row items-center justify-between">
                        <AppText className="text-sm font-bold">Symptoms</AppText>
                        <AppText className="text-xs text-muted font-medium">select all that apply</AppText>
                    </View>
                    <ChipSelect array={symptoms} type="multiple" defaultOption={['Irregular heartbeat', 'Pressing chest pain']} />
                </View>

                <View className="gap-3 py-4">
                    <View className="flex-row items-center justify-between">
                        <AppText className="text-sm font-bold">Comorbidities</AppText>
                        <AppText className="text-xs text-muted font-medium">from patient record - editable</AppText>
                    </View>
                    <ChipSelect array={comorbidities} type="multiple" defaultOption={['Hypertension', 'Diabetes']} />
                </View>
            </View>

            <View className="p-6 flex-1">
                <View className={`rounded-xl items-center justify-between flex-row gap-3 p-4 border ${urgent ? 'border-error bg-red-100' : 'border-border'}`}>
                    <View className="flex-1 min-w-0 gap-1">
                        <AppText className={`font-bold text-sm ${urgent ? 'text-error' : 'text-text3'}`}>Mark as urgent</AppText>
                        <AppText className="text-text3 font-medium leading-6 text-xs">Requested priority; actual triage and routing require confirmation from IMS.</AppText>
                    </View>
                    <AppSlideToggle className="shrink-0" trackColor={{true : '#E0323C'}} value={urgent} onValueChange={(val) => setUrgent(val)} />
                </View>
            </View>

            <View className="absolute bottom-0 w-full bg-white border border-border flex-row justify-between items-center rounded-xl py-6 px-4">
                <AppButton title="Back to ECG" icon="rotate-cw" variant="outline" />
                <AppButton title="Review & send" icon="chevron-right" iconPosition="right" />
            </View>
        </View>
    )
}