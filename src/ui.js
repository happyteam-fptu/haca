import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { formatDate, formatTime } from "./dates";

export const Screen = ({ children, onAdd, addLabel }) => (
  <View className="flex-1">
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 96 }}>
      <View className="w-full max-w-xl self-center">{children}</View>
    </ScrollView>
    {onAdd && (
      <Pressable
        onPress={onAdd}
        accessibilityRole="button"
        accessibilityLabel={addLabel}
        className="absolute right-5 bottom-5 w-14 h-14 rounded-full bg-brand items-center justify-center active:opacity-80"
      >
        <Ionicons name="add" size={30} color="white" />
      </Pressable>
    )}
  </View>
);

export const Card = ({ children, className = "" }) => (
  <View className={`bg-white rounded-2xl p-4 mb-3 ${className}`}>
    {children}
  </View>
);

export const Empty = ({ icon, text }) => (
  <View className="items-center py-16 px-8">
    <Ionicons name={icon} size={52} color="#d1d5db" />
    <Text className="text-gray-500 text-center mt-3">{text}</Text>
  </View>
);

export const confirmDelete = (name, onConfirm) =>
  Alert.alert("Xóa mục này?", name, [
    { text: "Hủy", style: "cancel" },
    { text: "Xóa", style: "destructive", onPress: onConfirm },
  ]);

export const DeleteButton = ({ name, onConfirm }) => (
  <Pressable
    hitSlop={10}
    onPress={() => confirmDelete(name, onConfirm)}
    accessibilityRole="button"
    accessibilityLabel={`Xóa ${name}`}
    className="pl-3"
  >
    <Ionicons name="trash-outline" size={20} color="#9ca3af" />
  </Pressable>
);

export const Button = ({ title, onPress, disabled }) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    accessibilityRole="button"
    className={`rounded-xl py-4 items-center bg-brand active:opacity-80 ${
      disabled ? "opacity-40" : ""
    }`}
  >
    <Text className="text-white font-semibold text-base">{title}</Text>
  </Pressable>
);

export const Input = (props) => (
  <TextInput
    placeholderTextColor="#9ca3af"
    className="bg-gray-100 rounded-xl px-4 py-3.5 mb-3 text-gray-900"
    {...props}
  />
);

export function DateField({ label, value, onChange, mode = "date", ...rest }) {
  const [open, setOpen] = useState(false);
  const ios = Platform.OS === "ios";
  const picker = (
    <DateTimePicker
      value={value}
      mode={mode}
      display={ios ? "compact" : "default"}
      locale="vi-VN"
      themeVariant="light"
      onChange={(_, next) => {
        setOpen(false);
        if (next) onChange(next);
      }}
      {...rest}
    />
  );
  return (
    <View className="flex-row items-center justify-between mb-3 min-h-[40px]">
      <Text className="text-gray-700">{label}</Text>
      {ios ? (
        picker
      ) : (
        <Pressable onPress={() => setOpen(true)}>
          <Text className="text-brand font-semibold">
            {mode === "time" ? formatTime(value) : formatDate(value)}
          </Text>
        </Pressable>
      )}
      {!ios && open && picker}
    </View>
  );
}

export const FormModal = ({
  visible,
  title,
  onClose,
  onSave,
  canSave,
  children,
}) => (
  <Modal
    visible={visible}
    animationType="slide"
    presentationStyle="pageSheet"
    onRequestClose={onClose}
  >
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-white"
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 20 }}
      >
        <View className="flex-row justify-between items-center mb-5">
          <Text className="text-xl font-bold">{title}</Text>
          <Pressable
            hitSlop={10}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Đóng"
          >
            <Ionicons name="close" size={28} color="#374151" />
          </Pressable>
        </View>
        {children}
        <View className="mt-3">
          <Button title="Lưu" onPress={onSave} disabled={!canSave} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </Modal>
);
