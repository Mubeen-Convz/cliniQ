import BluetoothScreen from "@/components/bluetoothScreen";
import { ProfileBadge } from "@/components/UI/app-profile-badge";
import { AppText } from "@/components/UI/app-text";
import LangChange from "@/components/UI/lang";
import Lucide from "@react-native-vector-icons/lucide";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

const devices = [
  { label: 'Háziorvosi Rendelő · Szeged', detail: 'Tisza Lajos krt. 12, 6720 Szeged · code HR-06-114', device: 1, date: 'Today 08:41' },
  { label: 'Központi Ügyelet · Hódmezővásárhely', detail: 'Dr. Imre József u. 2, 6800 Hódmezővásárhely · code UG-06-021', device: 2, date: '19 Sep' }
];

export default function DeviceSelection() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-50 px-8">
      <View className="absolute top-10 right-10">
        <LangChange />
      </View>

      <BluetoothScreen />
      
      <View className="w-full max-w-2xl gap-8">
        <View className="flex-row gap-4 items-center">
          <ProfileBadge name="Kovacs Anna" gradient="orange"></ProfileBadge>
          <View>
            <AppText className="text-xs uppercase font-bold tracking-widest">SIGNED IN AS</AppText>
            <View className="flex-row gap-1 items-baseline">
              <AppText className="text-lg font-bold">Dr. Kovács Anna -</AppText>
              <AppText className="text-muted text-xs">General practitioner - stamp no. 54871</AppText>
            </View>
          </View>
        </View>

        <View className="gap-1">
          <AppText className="text-3xl font-bold text-slate-900">Where are you working today?</AppText>
          <Text className="text-muted">ECGs, patients and history are kept separate for each practice. You can switch later from your profile.</Text>
        </View>

        <View className="gap-3">
          {devices.map((device, index) => (
            <Pressable
              key={index}
              className="shadow bg-white rounded-2xl px-5 py-4 flex-row justify-between items-center"
              onPress={() => router.replace("/(app)/home")}
            >
              <View className="flex-row gap-4">
                <View className="w-12 h-12 rounded-2xl bg-bg flex items-center justify-center">
                  <Lucide name="building" size={20} color={'#8FA2C0'} />
                </View>
                <View className="gap-1">
                  <AppText className="text-sm font-bold">{device.label}</AppText>
                  <AppText className="text-muted text-xs">{device.detail}</AppText>
                </View>
              </View>

              <View className="flex-row items-center gap-4">
                <View className="gap-1">
                  <AppText className="text-muted text-xs text-right">{device.device} device(s)</AppText>
                  <AppText className="text-muted text-xs text-right">Last used {device.date}</AppText>
                </View>
                <Lucide name="chevron-right" size={20} color={'#8FA2C0'} />
              </View>
            </Pressable>
          ))}
          <View className="w-full flex-row gap-2">
            <Lucide name="info" size={12} color={'#8FA2C0'} />
            <AppText className="text-xs font-semibold tracking-wider">
              Practices come from your IMS contract. Missing one? Contact IMS support.
            </AppText>
          </View>
        </View>
      </View>
    </View>
  );
}
