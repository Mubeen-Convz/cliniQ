import LoginSplash from "@/components/login";
import { AppButton } from "@/components/UI/app-button";
import { AppInput } from "@/components/UI/app-input";
import { AppSlideToggle } from "@/components/UI/app-slide-toggle";
import { AppText } from "@/components/UI/app-text";
import LangChange from "@/components/UI/lang";
import Lucide from "@react-native-vector-icons/lucide";
import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

export default function Index() {
  const [keepSigned, setKeepSigned] = useState<boolean>(false);
  return (
    <View className="flex-row w-full h-full">
      <LoginSplash />
      <View className="flex-1 justify-center px-12 gap-4 bg-white">
        <View className="absolute top-10 right-10">
          <LangChange />
        </View>
        <View className="max-w-md w-full self-center gap-3">
          <AppText className="text-xs uppercase font-bold tracking-widest">Sign in</AppText>
          <AppText className="text-4xl font-bold">Welcome back</AppText>
          <AppText className="text-sm text-muted">Use your TTEKG account from IMS.</AppText>
          <AppInput
            className="border border-slate-300 rounded-lg px-4 py-3"
            placeholder="Username or email"
            autoCapitalize="none"
            keyboardType="email-address"
            icon="users"
            label="Username or e-mail"
          />
          <AppInput
            className="border border-slate-300 rounded-lg px-4 py-3"
            placeholder="Password"
            label="Password"
            icon="lock"
            secureTextEntry
          />
          <View className="flex-row justify-between items-center">
            <View className="flex-row gap-1 items-center">
              <AppSlideToggle value={keepSigned} onValueChange={(e) => setKeepSigned(e)}></AppSlideToggle>
              <AppText className="text-sm">Keep me signed in on this tablet</AppText>
            </View>

            <AppText className="text-primary font-semibold text-sm">Forgot?</AppText>
          </View>

          <AppButton title="Sign in" size="large" textClassName="!text-base" onPress={() => router.push("/device")} />
          <View className="justify-center w-full flex-row gap-2">
            <Lucide name="shield-check" size={12} color={'#8FA2C0'} />
            <AppText className="text-center text-xs font-semibold tracking-wider">
              Encrypted connection v1.0.0 (142) Help: +36 1 555 0100
            </AppText>
          </View>
        </View>
      </View>
    </View>
  );
}
