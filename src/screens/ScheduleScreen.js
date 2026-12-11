import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { formatTime, WEEKDAYS } from "../dates";
import { useStore } from "../store";
import { Card, DateField, DeleteButton, Empty, FormModal, Input, Screen } from "../ui";

// Monday first.
const ORDER = [1, 2, 3, 4, 5, 6, 0];

const DayPicker = ({ value, onChange }) => (
  <View className="flex-row justify-between mb-3">
    {ORDER.map((day) => (
      <Pressable
        key={day}
        onPress={() => onChange(day)}
        accessibilityRole="button"
        accessibilityState={{ selected: value === day }}
        className={`w-11 h-11 rounded-full items-center justify-center ${value === day ? "bg-brand" : "bg-gray-200"}`}
      >
        <Text className={value === day ? "text-white font-bold" : "text-gray-700"}>
          {WEEKDAYS[day]}
        </Text>
      </Pressable>
    ))}
  </View>
);

const sevenAm = () => new Date(new Date().setHours(7, 30, 0, 0));

export default function ScheduleScreen() {
  const { data, add, remove } = useStore();
  const [day, setDay] = useState(new Date().getDay());
  const [form, setForm] = useState(null);

  const items = data.classes
    .filter((c) => c.day === day)
    .sort((a, b) => a.time.localeCompare(b.time));

  const save = () => {
    add("classes", {
      subject: form.subject.trim(),
      room: form.room.trim(),
      day: form.day,
      time: formatTime(form.time),
    });
    setDay(form.day);
    setForm(null);
  };

  return (
    <Screen
      addLabel="Thêm tiết học"
      onAdd={() => setForm({ subject: "", room: "", day, time: sevenAm() })}
    >
      <DayPicker value={day} onChange={setDay} />
      {!items.length && <Empty icon="calendar-outline" text="Chưa có tiết học nào trong ngày này." />}
      {items.map((c) => (
        <Card key={c.id} className="flex-row items-center">
          <Text className="font-bold text-brand w-16">{c.time}</Text>
          <View className="flex-1">
            <Text className="font-semibold">{c.subject}</Text>
            {!!c.room && <Text className="text-gray-500 text-xs mt-0.5">Phòng {c.room}</Text>}
          </View>
          <DeleteButton name={c.subject} onConfirm={() => remove("classes", c.id)} />
        </Card>
      ))}
      <FormModal
        visible={!!form}
        title="Thêm tiết học"
        onClose={() => setForm(null)}
        onSave={save}
        canSave={!!form?.subject.trim()}
      >
        {form && (
          <>
            <Input placeholder="Môn học" value={form.subject} onChangeText={(subject) => setForm({ ...form, subject })} />
            <Input placeholder="Phòng học" value={form.room} onChangeText={(room) => setForm({ ...form, room })} />
            <DayPicker value={form.day} onChange={(d) => setForm({ ...form, day: d })} />
            <DateField label="Giờ học" mode="time" value={form.time} onChange={(time) => setForm({ ...form, time })} />
          </>
        )}
      </FormModal>
    </Screen>
  );
}
