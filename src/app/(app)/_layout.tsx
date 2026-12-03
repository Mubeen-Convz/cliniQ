import { ProfileBadge } from "@/components/UI/app-profile-badge";
import { AppText } from "@/components/UI/app-text";
import Lucide from "@react-native-vector-icons/lucide";
import { router, Tabs } from "expo-router";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, StyleSheet, View } from "react-native";
import Logo from "../../components/logo";

function AppSidebar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  return (
    <View
      style={[
        styles.sidebar,
        {
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 16,
        },
      ]}
    >
      <Logo />
      <Pressable className="items-center justify-center gap-1 mt-8" onPress={() => router.replace('/(app)/patients')}>
        <View className="bg-primary h-14 w-14 rounded-2xl shadow-xl shadow-primary items-center justify-center">
          <Lucide name="plus" color={'#fff'} size={32} />
        </View>
        <AppText className="text-primary text-xs font-semibold">New ECG</AppText>
      </Pressable>

      <View style={styles.navigation}>
        {state.routes.map((route, index) => {
          const options = descriptors[route.key].options;
          if (options.hidden) {
            return null;
          }

          const focused = state.index === index;
          const color = focused
            ? options.tabBarActiveTintColor ?? "#208AEF"
            : options.tabBarInactiveTintColor ?? "#64748B";
          const title = options.title ?? route.name;
          const label = options.tabBarLabel ?? title;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityLabel={options.tabBarAccessibilityLabel ?? title}
              accessibilityState={{ selected: focused }}
              testID={options.tabBarButtonTestID}
              onPress={() => {
                const event = emitter.emit({
                  type: "tabPress",
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!focused && !event.defaultPrevented) {
                  navigateToTab(route.key);
                }
              }}
              onLongPress={() => {
                emitter.emit({ type: "tabLongPress", target: route.key });
              }}
              style={[styles.tabButton, focused && styles.tabButtonFocused]}
            >
              {options.tabBarIcon?.({ focused, color, size: 20 })}
              {options.tabBarShowLabel !== false &&
                (typeof label === "function" ? (
                  label({ focused, color, position: "below-icon", children: title })
                ) : (
                  <AppText
                    className="text-center text-[10px] font-semibold"
                    style={[styles.label, { color }, options.tabBarLabelStyle]}
                  >
                    {label}
                  </AppText>
                ))}
            </Pressable>
          );
        })}
      </View>
      <ProfileBadge name="Kovacs Anna" gradient="orange" />
    </View>
  );
}

export default function AppTabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <AppSidebar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarPosition: "left",
        tabBarActiveTintColor: "#208AEF",
        tabBarInactiveTintColor: "#64748B",
        tabBarVariant: "material",
        tabBarLabelPosition: "below-icon",
        tabBarItemStyle: {
          width: 90,
          paddingVertical: 12,
        },
      }}
    >
      <Tabs.Screen name="home"
        options={{
          tabBarIcon: (props) => (
            <Lucide name="home" size={20} color={props.color} />
          ),
          title: "Home"
        }} />
      <Tabs.Screen name="patients"
        options={{
          tabBarIcon: (props) => (
            <Lucide name="users" size={20} color={props.color} />
          ),
          title: "Patients"
        }} />
      <Tabs.Screen name="history"
        options={{
          tabBarIcon: (props) => (
            <Lucide name="rotate-ccw" size={20} color={props.color} />
          ),
          title: "History"
        }} />
      <Tabs.Screen name="outbox"
        options={{
          tabBarIcon: (props) => (
            <Lucide name="cloud-upload" size={20} color={props.color} />
          ),
          title: "Outbox"
        }} />
      <Tabs.Screen name="help"
        options={{
          tabBarIcon: (props) => (
            <Lucide name="circle-question-mark" size={20} color={props.color} />
          ),
          title: "Help"
        }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    alignItems: "center",
    gap: 10,
    borderRightColor: "#E2E8F0",
    backgroundColor: 'inherit',
  },
  navigation: {
    width: 90,
    flex: 1,
    justifyContent: "center",
    gap: 6,
  },
  tabButton: {
    width: "100%",
    minHeight: 62,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    gap: 6,
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  tabButtonFocused: {
    backgroundColor: "#E5F0FF",
  },
  label: {
    fontSize: 10,
  },
});
