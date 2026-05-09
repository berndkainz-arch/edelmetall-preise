// template
  import { isLiquidGlassAvailable } from "expo-glass-effect";
  import { Tabs } from "expo-router";
  import { NativeTabs, Icon, Label } from "expo-router/unstable-native-tabs";
  import { BlurView } from "expo-blur";
  import { SymbolView } from "expo-symbols";
  import { Platform, StyleSheet, useColorScheme } from "react-native";
  import React from "react";

  import Colors from "@/constants/colors";

  //IMPORTANT: iOS 26 Exists, feel free to use NativeTabs for native tabs with liquid glass support.
  function NativeTabLayout() {
    return (
      <NativeTabs>
        <NativeTabs.Trigger name="index">
          <Icon sf={{ default: "chart.line.uptrend.xyaxis", selected: "chart.line.uptrend.xyaxis.fill" }} />
          <Label>Preise</Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    );
  }

  function ClassicTabLayout() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    return (
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#D4AF37",
          tabBarInactiveTintColor: "#999",
          headerShown: true,
          headerStyle: {
            backgroundColor: isDark ? "#000" : "#FFF",
          },
          headerTitleStyle: {
            fontFamily: "Inter_600SemiBold",
          },
          tabBarStyle: {
            position: "absolute",
            backgroundColor: Platform.select({
              ios: "transparent",
              android: isDark ? "#000" : "#fff",
            }),
            borderTopWidth: 0,
            elevation: 0,
          },
          tabBarBackground: () =>
            Platform.OS === "ios" ? (
              <BlurView
                intensity={100}
                tint={isDark ? "dark" : "light"}
                style={StyleSheet.absoluteFill}
              />
            ) : null,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Edelmetall Preise",
            tabBarIcon: ({ color }) => (
              <SymbolView name="chart.line.uptrend.xyaxis" tintColor={color} size={24} />
            ),
          }}
        />
      </Tabs>
    );
  }

  export default function TabLayout() {
    if (isLiquidGlassAvailable()) {
      return <NativeTabLayout />;
    }
    return <ClassicTabLayout />;
  }
  