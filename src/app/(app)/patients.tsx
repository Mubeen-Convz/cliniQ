import ClinicalPicture from "@/components/patients/clinical-picture";
import PatientSearch from "@/components/patients/patient-search";
import RecordECG from "@/components/patients/record";
import TopBar from "@/components/topbar";
import { ProfileBadge } from "@/components/UI/app-profile-badge";
import { AppText } from "@/components/UI/app-text";
import Lucide from "@react-native-vector-icons/lucide";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Patient } from "../static/patients";
import NewECG from "./new_ecg";

export default function Patients() {
  const stepsArray = [
    { label: 'Patient', step: 1, title: 'New ECG', description: 'Choose the patient' },
    { label: 'Record', step: 2, title: 'Record ECG', description: 'ECG device via Bluetooth - moel to confirm' },
    { label: 'Review ECG', step: 3, title: 'Review ECG', description: 'Check quality before sending' },
    { label: 'Clinical picture', step: 4, title: 'Clinical picture', description: 'What should the cardiologist know?' },
    { label: 'Send', step: 5, title: 'Review & Send', description: 'Final Check' }
  ];

  const [steps, setSteps] = useState(stepsArray[0]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)

  const goToNext = (patient: Patient) => {
    setSelectedPatient(patient)
    setSteps(stepsArray[1])
  }
  return (
    <View className="flex-1 min-h-0 bg-white shadow rounded-l-xl my-8">
      <View style={styles.topBar}>
        <TopBar title={steps.title} subtitle={`Step ${steps.step} of 5 - ${steps.description}`} />
      </View>

      <View className="bg-bg py-4 px-8 flex-row justify-between items-center">
        <View className="flex-row items-center gap-2">
          {
            stepsArray.map((step, index) => {
              const isCurrent = step.step === steps.step;
              const isCompleted = step.step < steps.step;
              return (
                <View key={index} className="text-sm font-bold flex-row items-center gap-2">
                  <View>
                    {
                      isCurrent ?
                        <View className={`items-center justify-center rounded-full p-1 bg-[#2447F51a]`}>
                          <AppText className={`px-2 py-1 rounded-full bg-[#2447F5] text-xs font-bold text-white`}>{step.step}</AppText>
                        </View> : isCompleted ?
                          <View className="items-center justify-center bg-success px-1.5 py-1.5 rounded-full">
                            <Lucide name="check" color={'#ffffff'} />
                          </View> :
                          <View className="items-center justify-center bg-white border border-border rounded-full">
                            <AppText className={`px-2 py-1 rounded-full text-xs font-bold`}>{step.step}</AppText>
                          </View>
                    }
                  </View>
                  <AppText className={`text-sm font-bold ${isCurrent ? 'text-black' : 'text-muted'}`}>{step.label}</AppText>
                  {step.step !== 5 && <View className={`w-10 h-0.5 rounded-lg ${isCompleted ? 'bg-success' : 'bg-border'}`}></View>}
                </View>
              )
            })
          }
        </View>

        <View>
          {
            selectedPatient &&

            <View className="flex-row items-center gap-2">
              <ProfileBadge size="sm" gradient={selectedPatient.gradient} name={selectedPatient.name} />
              <AppText className="text-xs font-bold">{selectedPatient.name}</AppText>
              <AppText className="text-xs text-muted">{selectedPatient.gender.charAt(0)} · {selectedPatient.age} y · TAJ {selectedPatient.taj} </AppText>
            </View>
          }

        </View>
      </View>

      {
        steps.step === 1 ?
          <PatientSearch nextPage={(patient) => goToNext(patient)} /> :
          steps.step === 2 ?
            <RecordECG patient={selectedPatient} nextPage={() => setSteps(stepsArray[2])} /> :
            steps.step === 3 ?
              <NewECG nextPage={() => setSteps(stepsArray[3])} /> :
              <ClinicalPicture />
      }

    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexShrink: 0,
  },
});