import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Text, TextInput, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useStore } from "../store";

export default function WelcomeScreen() {
  const { set } = useStore();
  const [name, setName] = useState("");

  return (
    <LinearGradient colors={["#E7B181", "#F79122"]} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          className="flex-1 w-full max-w-md self-center justify-center px-8"
        >
          <Image
            source={require("../../assets/logo-app.png")}
            className="w-28 h-28 self-center"
          />
          <Text className="font-extrabold text-white text-4xl text-center mt-5">
            Haca
          </Text>
          <Text className="text-white text-base text-center mt-2 mb-10">
            Sổ tay lớp học: bài tập, thời khóa biểu và sinh nhật bạn bè.
          </Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Tên của bạn (không bắt buộc)"
            placeholderTextColor="#9ca3af"
            maxLength={40}
            className="bg-white rounded-full px-5 py-4 text-center text-gray-900"
          />
          <Pressable
            onPress={() => set({ name: name.trim() })}
            accessibilityRole="button"
            className="bg-gray-900 rounded-full py-4 mt-4 items-center active:opacity-80"
          >
            <Text className="text-white font-bold text-base">Bắt đầu</Text>
          </Pressable>
          <Text className="text-white text-xs text-center mt-4">
            Không cần tài khoản. Dữ liệu chỉ lưu trên thiết bị của bạn.
          </Text>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}
