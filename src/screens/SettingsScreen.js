import Constants from "expo-constants";
import { Alert, Linking, Pressable, Switch, Text, View } from "react-native";
import { requestReminderPermission } from "../reminders";
import { useStore } from "../store";
import { Card, Input, Screen } from "../ui";

export default function SettingsScreen() {
  const { data, set, reset } = useStore();

  const toggleReminders = async (on) => {
    if (on && !(await requestReminderPermission())) {
      Alert.alert(
        "Chưa được cấp quyền",
        "Hãy bật thông báo cho Haca trong Cài đặt của máy.",
        [
          { text: "Để sau", style: "cancel" },
          { text: "Mở Cài đặt", onPress: () => Linking.openSettings() },
        ]
      );
      return;
    }
    set({ reminders: on });
  };

  const confirmReset = () =>
    Alert.alert("Xóa toàn bộ dữ liệu?", "Thao tác này không thể hoàn tác.", [
      { text: "Hủy", style: "cancel" },
      { text: "Xóa", style: "destructive", onPress: reset },
    ]);

  return (
    <Screen>
      <Card>
        <Text className="font-semibold mb-2">Tên của bạn</Text>
        <Input value={data.name ?? ""} onChangeText={(name) => set({ name })} maxLength={40} placeholder="Tên của bạn" />
      </Card>
      <Card className="flex-row items-center">
        <View className="flex-1 pr-3">
          <Text className="font-semibold">Nhắc nhở</Text>
          <Text className="text-gray-500 text-xs mt-0.5">
            20:00 trước ngày nộp bài và 08:00 ngày sinh nhật.
          </Text>
        </View>
        <Switch value={data.reminders} onValueChange={toggleReminders} trackColor={{ true: "#F79122" }} />
      </Card>
      <Card>
        <Text className="font-semibold">Quyền riêng tư</Text>
        <Text className="text-gray-600 mt-1">
          Haca không yêu cầu tài khoản, không thu thập và không gửi dữ liệu của
          bạn đi đâu. Mọi thông tin chỉ được lưu trên thiết bị này.
        </Text>
      </Card>
      <Pressable onPress={confirmReset} accessibilityRole="button">
        <Card className="items-center">
          <Text className="text-red-500 font-semibold">Xóa toàn bộ dữ liệu</Text>
        </Card>
      </Pressable>
      <Text className="text-center text-gray-400 text-xs mt-2">
        Haca v{Constants.expoConfig?.version} · Happy Team
      </Text>
    </Screen>
  );
}
