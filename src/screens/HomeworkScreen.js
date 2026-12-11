import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { dueLabel, formatDate } from "../dates";
import { useStore } from "../store";
import { Card, DateField, DeleteButton, Empty, FormModal, Input, Screen } from "../ui";

const tomorrow = () => new Date(Date.now() + 86400000);

export default function HomeworkScreen() {
  const { data, add, update, remove } = useStore();
  const [form, setForm] = useState(null);

  const items = [...data.homework].sort(
    (a, b) => Number(a.done) - Number(b.done) || a.due.localeCompare(b.due)
  );

  const save = () => {
    add("homework", {
      title: form.title.trim(),
      subject: form.subject.trim(),
      due: form.due.toISOString(),
      done: false,
    });
    setForm(null);
  };

  return (
    <Screen
      addLabel="Thêm bài tập"
      onAdd={() => setForm({ title: "", subject: "", due: tomorrow() })}
    >
      {!items.length && <Empty icon="book-outline" text="Chưa có bài tập nào. Bấm + để thêm." />}
      {items.map((h) => (
        <Card key={h.id} className="flex-row items-center">
          <Pressable
            hitSlop={10}
            onPress={() => update("homework", h.id, { done: !h.done })}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: h.done }}
            accessibilityLabel={h.title}
          >
            <Ionicons
              name={h.done ? "checkmark-circle" : "ellipse-outline"}
              size={28}
              color={h.done ? "#16a34a" : "#9ca3af"}
            />
          </Pressable>
          <View className="flex-1 ml-3">
            <Text className={`font-semibold ${h.done ? "line-through text-gray-400" : ""}`}>
              {h.title}
            </Text>
            <Text className="text-gray-500 text-xs mt-0.5">
              {[h.subject, formatDate(h.due), !h.done && dueLabel(h.due)].filter(Boolean).join(" · ")}
            </Text>
          </View>
          <DeleteButton name={h.title} onConfirm={() => remove("homework", h.id)} />
        </Card>
      ))}
      <FormModal
        visible={!!form}
        title="Thêm bài tập"
        onClose={() => setForm(null)}
        onSave={save}
        canSave={!!form?.title.trim()}
      >
        {form && (
          <>
            <Input placeholder="Nội dung bài tập" value={form.title} onChangeText={(title) => setForm({ ...form, title })} />
            <Input placeholder="Môn học" value={form.subject} onChangeText={(subject) => setForm({ ...form, subject })} />
            <DateField label="Hạn nộp" value={form.due} onChange={(due) => setForm({ ...form, due })} />
          </>
        )}
      </FormModal>
    </Screen>
  );
}
