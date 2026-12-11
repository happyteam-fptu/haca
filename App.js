import "./global.css";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { StoreProvider, useStore } from "./src/store";
import BirthdaysScreen from "./src/screens/BirthdaysScreen";
import HomeScreen from "./src/screens/HomeScreen";
import HomeworkScreen from "./src/screens/HomeworkScreen";
import ScheduleScreen from "./src/screens/ScheduleScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, primary: "#F79122", background: "#f3f4f6" },
};

const TABS = [
  ["Home", HomeScreen, "Trang chủ", "home"],
  ["Homework", HomeworkScreen, "Bài tập", "book"],
  ["Schedule", ScheduleScreen, "Lịch học", "calendar"],
  ["Birthdays", BirthdaysScreen, "Sinh nhật", "gift"],
  ["Settings", SettingsScreen, "Cài đặt", "settings"],
];

function Tabs() {
  return (
    <Tab.Navigator>
      {TABS.map(([name, component, title, icon]) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{
            title,
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? icon : `${icon}-outline`}
                size={size}
                color={color}
              />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

function Root() {
  const { ready, data } = useStore();
  if (!ready) return null;

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {data.name === null ? (
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
        ) : (
          <Stack.Screen name="Tabs" component={Tabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <StatusBar style="dark" />
        <Root />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
