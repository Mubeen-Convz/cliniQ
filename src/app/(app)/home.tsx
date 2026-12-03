import TopBar from "@/components/topbar";
import { AppButton } from "@/components/UI/app-button";
import AppStatus from "@/components/UI/app-status";
import { AppText } from "@/components/UI/app-text";
import OnliineStatus from "@/components/UI/online-status";
import Lucide from "@react-native-vector-icons/lucide";
import { Image } from "expo-image";
import { ScrollView, StyleSheet, View } from "react-native";

export default function Home() {
  const stats = [
    { label: 'Sent today', number: 6, color: 'bg-blue-500', tag: '' },
    { label: 'Awaiting report', number: 1, color: 'bg-warning', tag: '~6 min' },
    { label: 'Reported', number: 4, color: 'bg-green-600', tag: '' },
    { label: 'In outbox', number: 0, color: 'bg-slate-400', tag: 'all sent' }
  ];

  const ecgs = [
    { name: 'Toth Laszio', desc: 'Suspected acute inferior STEMI', date: 'Today 09:41', status: 'Urgent' },
    { name: 'Kiss Maria ', desc: 'Atrial fibrilliation, controlled rate 88/min', date: 'Today 08:12', status: 'Reported' },
    { name: 'Toth Laszio', desc: 'Awaiting cardiologinst - est. 6min', date: 'Today 07:55', status: 'Awaiting' },
    { name: 'Toth Laszio', desc: 'Normal ECG', date: 'Yesterday 16:20', status: 'Reported' },
  ];

  return (
    <View className="flex-1 min-h-0 bg-white shadow rounded-l-xl my-8">
      <View style={styles.topBar}>
        <TopBar title="Home" subtitle="Thursday, 24 September 2026" />
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator
      >
        <View className="w-2/3 gap-8">
          <View className="w-full gap-3 rounded-2xl p-8" style={[styles.background]}>
            {/* <View style={[styles.ImageBackground]}></View> */}
            <AppText className="text-sm font-bold text-muted">Good morning, Anna</AppText>
            <AppText className="text-3xl font-bold text-white">Record a new ECG</AppText>
            <AppText className="text-sm font-bold text-white max-w-[30em]">Find the patient, record on the HeartView, add the clinical picture and send it to the TTEKG centre. Takes about 90 seconds.</AppText>
            <View className="flex-row gap-2 items-center">
              <AppButton title="+ New ECG" size="large" variant="white"></AppButton>
              <View className="flex-row gap-2 text-sm font-semibold items-center bg-white/10 py-2 px-3 rounded-lg">
                <OnliineStatus status="online"></OnliineStatus>
                <AppText className="text-white text-sm">HeartView P12/8 connected · ready</AppText>
              </View>
            </View>
          </View>

          <View className="flex-row justify-between gap-3">
            {
              stats.map((stat, index) => {
                const textColor = 'text-' + stat.color.split('bg-')[1]
                const bgColor = stat.color + '/20';
                return (
                  <View key={index} className="w-[24%] border border-border rounded-xl p-4 gap-4">
                    <AppText className="font-bold text-sm">{stat.label}</AppText>
                    <View className="flex-row items-start justify-between">
                      <View className="gap-4">
                        <AppText className="text-4xl font-bold">{stat.number}</AppText>
                        <View className={`w-20 h-1 rounded-full ${stat.color}`}></View>
                      </View>
                      {stat.tag && <AppText type="status" className={`${bgColor} ${textColor}`}>{stat.tag}</AppText>}
                    </View>
                  </View>
                )
              })
            }
          </View>

          <View className="border border-border p-4 rounded-xl gap-2">
            <View className="flex-row items-center justify-between">
              <AppText className="text-lg font-bold">Recent ECGs</AppText>
              <View className="mt-2 flex-row gap-2 items-center">
                <AppText className="font-bold">See all</AppText>
                <Lucide name="chevron-right" />
              </View>
            </View>

            <View>
              {
                ecgs.map((ecg, index) => {
                  const stat = ecg.status === 'Urgent' ? 'error' : ecg.status === 'Reported' ? 'success' : 'pending'
                  return (
                    <View key={index} className="border-t border-border py-6 flex-row items-center justify-between">
                      <Image style={{ width: 120, height: 40 }} source={require("../../../assets/images/chart.svg")} />
                      <View>
                        <AppText className="text-sm font-bold">{ecg.name}</AppText>
                        <AppText className="text-text2 font-semibold text-xs">{ecg.desc}</AppText>
                      </View>
                      <AppText className="text-xs font-semibold text-muted">{ecg.date}</AppText>
                      <AppStatus status={stat}>{ecg.status}</AppStatus>
                    </View>
                  )
                })
              }
            </View>
          </View>
        </View>

        <View className="w-1/3">
          <View className="border border-border p-4 rounded-xl gap-2">
            <View className="flex-row items-center justify-between">
              <AppText className="text-lg font-bold">Needs your attention</AppText>
              <AppText type="status" className="bg-red-50 text-red-500">1 urgent</AppText>
            </View>
            <View className="bg-red-50 rounded-xl p-4 flex-row items-start justify-between">
              <View className="gap-1 items-start">
                <View className="bg-red-600 flex-row gap-2 items-center py-1 px-2 w-fit rounded-xl">
                  <Lucide color={'#fff'} name="triangle-alert" />
                  <AppText className="text-white font-bold text-sm">URGENT</AppText>
                </View>
                <AppText className="font-bold text-lg">Toth Laszio - 65 y</AppText>
                <AppText className="text-[#8C1D24] text-xs font-bold">Suspected acute inferior STEMI</AppText>
                <View className="mt-2 flex-row gap-2 items-center">
                  <AppText className="text-red-500 font-bold">Open cardiologist report</AppText>
                  <Lucide color={'#ef4444'} name="chevron-right" />
                </View>
              </View>
              <AppText className="text-muted text-sm font-semibold">09:47</AppText>
            </View>
            <View className="border-t border-border py-4 flex-row justify-between items-center">
              <View className="flex-row gap-2 items-center">
                <AppText type="status" className="bg-green-50 text-green-500">Reported</AppText>
                <View>
                  <AppText className="font-bold">Kiss Maria</AppText>
                  <AppText className="text-muted font-semibold text-sm">AF, controlled rate 88/min</AppText>
                </View>
              </View>
              <Lucide name="chevron-right" />
            </View>
            <View className="border-t border-border py-4 flex-row justify-between items-center">
              <View className="flex-row gap-2 items-center">
                <AppText type="status" className="bg-slate-50 text-slate-500">Draft</AppText>
                <View>
                  <AppText className="font-bold">Kiss Maria</AppText>
                  <AppText className="text-muted font-semibold text-sm">Clinical picture incomplete</AppText>
                </View>
              </View>
              <Lucide name="chevron-right" />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexShrink: 0,
  },
  scrollView: {
    flex: 1,
    minHeight: 0,
  },
  scrollContent: {
    flexGrow: 1,
    flexDirection: "row",
    alignItems: "stretch",
    justifyContent: "space-between",
    width: "100%",
    gap: 16,
    padding: 24,
  },
  background: {
    experimental_backgroundImage: 'linear-gradient(120deg, #0B1726 0%, #15294A 55%, #2447F5 140%)',
  },
  ImageBackground: {
    backgroundImage: 'url(`../../../assets/splash-icon.png`)',
    backgroundPosition: 'cover'
  }
});

