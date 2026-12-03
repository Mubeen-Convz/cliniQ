import { Patient, PATIENTS } from "@/app/static/patients";
import { Image } from "expo-image";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { AppInput } from "../UI/app-input";
import { ProfileBadge } from "../UI/app-profile-badge";
import { AppText } from "../UI/app-text";

import { AppButton } from "../UI/app-button";

export default function PatientSearch({nextPage} : {nextPage: (patient: Patient) => void}) {
    type Sort = 'Name' | 'TAJ Number' | 'Date of birth' | "Mother's name";

    const [sortType, setSortType] = useState<Sort>('Name');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

    const visiblePatients = useMemo(() => {
        const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
        const filteredPatients = normalizedQuery
            ? PATIENTS.filter((patient) => {
                const searchableValues: Record<Sort, string> = {
                    Name: patient.name,
                    'TAJ Number': patient.taj,
                    'Date of birth': patient.dob,
                    "Mother's name": patient.maidenName,
                };

                return searchableValues[sortType].toLocaleLowerCase().includes(normalizedQuery);
            })
            : [...PATIENTS];

        return filteredPatients.sort((firstPatient, secondPatient) => {
            switch (sortType) {
                case 'TAJ Number':
                    return firstPatient.taj.localeCompare(secondPatient.taj);
                case 'Date of birth':
                    return firstPatient.dob.localeCompare(secondPatient.dob);
                case "Mother's name":
                    return firstPatient.maidenName.localeCompare(secondPatient.maidenName);
                case 'Name':
                default:
                    return firstPatient.name.localeCompare(secondPatient.name);
            }
        });
    }, [searchQuery, sortType]);

    const next = () => {
        selectedPatient && nextPage(selectedPatient)
    }

    return (
        <View className="flex-1 min-h-0 flex-row gap-4 items-stretch bg-bg">
            <View className="w-[70%] h-full bg-white">
                <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
                    <View className="gap-4">
                        <View className="flex-row self-start bg-bg border border-border rounded-[10px] p-1">
                            <AppText onPress={() => setSortType('Name')} className={`py-2 px-3 text-xs font-bold rounded-lg ${sortType === 'Name' ? 'text-black bg-white shadow' : 'text-text2'}`}>Name</AppText>
                            <AppText onPress={() => setSortType('TAJ Number')} className={`py-2 px-3 text-xs font-bold rounded-lg ${sortType === 'TAJ Number' ? 'text-black bg-white shadow' : 'text-text2'}`}>TAJ Number</AppText>
                            <AppText onPress={() => setSortType('Date of birth')} className={`py-2 px-3 text-xs font-bold rounded-lg ${sortType === 'Date of birth' ? 'text-black bg-white shadow' : 'text-text2'}`}>Date of birth</AppText>
                            <AppText onPress={() => setSortType("Mother's name")} className={`py-2 px-3 text-xs font-bold rounded-lg ${sortType === "Mother's name" ? 'text-black bg-white shadow' : 'text-text2'}`}>{"Mother's Name"}</AppText>
                        </View>
                        <AppInput
                            className="border border-slate-300 rounded-lg px-8 py-3"
                            placeholder={
                                sortType === 'Name'
                                    ? 'Search by surname and given name'
                                    : sortType === 'TAJ Number'
                                        ? 'Search by TAJ number'
                                        : sortType === 'Date of birth'
                                            ? 'Search by date of birth'
                                            : 'Search by mother\'s name'
                            }
                            autoCapitalize="none"
                            icon="search"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />

                        <View className="gap-2">
                            <AppText className="text-xs font-semibold text-muted">{visiblePatients.length} patients</AppText>
                            <View className="gap-1 w-full">
                                {
                                    visiblePatients.map((patient) => {
                                        return (
                                            <Pressable onPress={() => setSelectedPatient(patient)} key={patient.taj} className={`flex-row justify-between items-center p-4 rounded-xl ${selectedPatient === patient ? 'bg-bgprimary border border-primary' : ''}`}>
                                                <View className="flex-row gap-3 items-center flex-1">
                                                    <ProfileBadge size="sm" gradient={patient.gradient} name={patient.name} />
                                                    <View className="flex-1">
                                                        <AppText className="font-bold">{patient.name}</AppText>
                                                        <View className="flex-row gap-1a items-center">
                                                            <AppText className="text-muted text-xs font-medium">{patient.dob} · </AppText>
                                                            <AppText className="text-muted text-xs font-medium">{patient.age} y · </AppText>
                                                            <AppText className="text-muted text-xs font-medium">{patient.gender} · </AppText>
                                                            <AppText className="text-muted text-xs font-medium">TAJ {patient.taj} · </AppText>
                                                            <AppText className="text-muted text-xs font-medium">Mother: {patient.maidenName}</AppText>
                                                        </View>
                                                    </View>
                                                </View>

                                                <View>
                                                    <AppText className="text-muted text-xs text-right font-medium">{patient.ecgs} ECGs</AppText>
                                                    <AppText className="text-muted text-xs font-medium">last {patient.lastECG}</AppText>
                                                </View>
                                            </Pressable>
                                        )
                                    })
                                }
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>

            <View className="flex-1 min-w-0 p-8 justify-between">
                {
                    selectedPatient ?
                        <View className="gap-4">
                            <View className="flex-row items-center gap-4">
                                <ProfileBadge gradient={selectedPatient.gradient} name={selectedPatient.name} />
                                <View className="flex-1">
                                    <AppText className="font-bold text-lg">{selectedPatient.name}</AppText>
                                    <View className="flex-row gap-1a items-center">
                                        <AppText className="text-muted text-xs font-medium">{selectedPatient.gender} · </AppText>
                                        <AppText className="text-muted text-xs font-medium">{selectedPatient.age} years · </AppText>
                                        <AppText className="text-muted text-xs font-medium">Mother: {selectedPatient.location}</AppText>
                                    </View>
                                </View>
                            </View>

                            <View className="bg-white rounded-xl p-4 w-full ">
                                <View className="flex-row items-center justify-between py-3 border-b border-border">
                                    <AppText className="text-text2 font-medium text-sm">TAJ number</AppText>
                                    <AppText className="font-bold text-sm">{selectedPatient.taj}</AppText>
                                </View>
                                <View className="flex-row items-center justify-between py-3 border-b border-border">
                                    <AppText className="text-text2 font-medium text-sm">Date of birth</AppText>
                                    <AppText className="font-bold text-sm">{selectedPatient.dob}</AppText>
                                </View>
                                <View className="flex-row items-center justify-between py-3 border-b border-border">
                                    <AppText className="text-text2 font-medium text-sm">{`Mother's name`}</AppText>
                                    <AppText className="font-bold text-sm">{selectedPatient.maidenName}</AppText>
                                </View>
                                <View className="flex-row items-center justify-between py-3">
                                    <AppText className="text-text2 font-medium text-sm">ECGs on file</AppText>
                                    <AppText className="font-bold text-sm">{selectedPatient.ecgs}</AppText>
                                </View>
                            </View>

                            <View className="gap-1">
                                <AppText className="text-xs tracking-widest font-semibold">PREVIOUS ECG · {selectedPatient.lastECG}</AppText>
                                <Image style={{ height: 60 }} source={require("../../../assets/images/chart.svg")} />
                                <AppText className="text-xs font-semibold text-muted">It will be available for comparison in the report</AppText>
                            </View>

                        </View> : <AppText className="text-center">Selected patient records will be displayed here</AppText>
                }

                <AppButton
                    onPress={() => next()}
                    title={selectedPatient ? `Continue with ${selectedPatient.name.split(' ')[1]}` : 'Continue'}
                    icon="chevron-right"
                    iconPosition="right"
                    size="large"
                    className="w-full"
                    disabled={!selectedPatient}
                />

            </View>
        </View>
    )
}