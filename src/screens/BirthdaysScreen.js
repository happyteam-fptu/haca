import { useState } from "react";
import { Text, View } from "react-native";
import { daysUntil, formatDate, nextBirthday } from "../dates";
import { useStore } from "../store";
import { Card, DateField, DeleteButton, Empty, FormModal, Input, Screen } from "../ui";

export default function BirthdaysScreen() {
  const { data, add, remove } = useStore();
  const [form, setForm] = useState(null);

  const items = data.birthdays
    .map((b) => ({ ...b, days: daysUntil(nextBirthday(b.date)) }))
    .sort((a, b) => a.days - b.days);

  const save = () => {
    add("birthdays", { name: form.name.trim(), date: form.date.toISOString() });
    setForm(null);
  };

  return (
    <Screen
      addLabel="Thêm sinh nhật"
      onAdd={() => setForm({ name: "", date: new Date(2005, 0, 1) })}
    >
      {!items.length && <Empty icon="gift-outline" text="Chưa có sinh nhật nào. Bấm + để thêm bạn bè." />}
      {items.map((b) => (
        <Card key={b.id} className="flex-row items-center">
          <View className="flex-1">
            <Text className="font-semibold">{b.name}</Text>
            <Text className="text-gray-500 text-xs mt-0.5">{formatDate(b.date)}</Text>
          </View>
          <Text className={b.days === 0 ? "text-brand font-bold" : "text-gray-500"}>
            {b.days === 0 ? "Hôm nay 🎉" : `${b.days} ngày nữa`}
          </Text>
          <DeleteButton name={b.name} onConfirm={() => remove("birthdays", b.id)} />
        </Card>
      ))}
      <FormModal
        visible={!!form}
        title="Thêm sinh nhật"
        onClose={() => setForm(null)}
        onSave={save}
        canSave={!!form?.name.trim()}
      >
        {form && (
          <>
            <Input placeholder="Tên bạn bè" value={form.name} onChangeText={(name) => setForm({ ...form, name })} />
            <DateField label="Ngày sinh" value={form.date} maximumDate={new Date()} onChange={(date) => setForm({ ...form, date })} />
          </>
        )}
      </FormModal>
    </Screen>
  );
}
