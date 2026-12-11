import { Image, Pressable, Text, View } from "react-native";
import { daysUntil, dueLabel, nextBirthday, WEEKDAYS } from "../dates";
import { useStore } from "../store";
import { Card, Screen } from "../ui";

const Section = ({ title, empty, onPress, children }) => (
  <Pressable onPress={onPress} accessibilityRole="button">
    <Card>
      <View className="flex-row justify-between mb-2">
        <Text className="font-semibold text-lg">{title}</Text>
        <Text className="text-gray-500">Xem tất cả</Text>
      </View>
      {children.length ? children : <Text className="text-gray-500">{empty}</Text>}
    </Card>
  </Pressable>
);

const Row = ({ left, right }) => (
  <View className="flex-row justify-between py-1">
    <Text numberOfLines={1} className="flex-1 pr-3">{left}</Text>
    <Text className="text-gray-500">{right}</Text>
  </View>
);

export default function HomeScreen({ navigation }) {
  const { data } = useStore();
  const today = new Date().getDay();

  const classes = data.classes
    .filter((c) => c.day === today)
    .sort((a, b) => a.time.localeCompare(b.time));
  const homework = data.homework
    .filter((h) => !h.done)
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, 3);
  const birthdays = data.birthdays
    .map((b) => ({ ...b, days: daysUntil(nextBirthday(b.date)) }))
    .sort((a, b) => a.days - b.days)
    .slice(0, 3);

  return (
    <Screen>
      <View
        className="w-full rounded-2xl overflow-hidden mb-3"
        style={{ aspectRatio: 1324 / 567 }}
      >
        <Image
          source={require("../../assets/team-art/cover.jpg")}
          style={{ width: "100%", height: "100%" }}
          resizeMode="cover"
        />
      </View>
      <Card>
        <Text className="font-bold text-lg">
          Xin chào{data.name ? `, ${data.name}` : ""}!
        </Text>
        <Text className="text-gray-600 mt-1">
          Mỗi ngày mới là một cơ hội để thay đổi bản thân bạn.
        </Text>
      </Card>
      <Section
        title={`Lịch học hôm nay (${WEEKDAYS[today]})`}
        empty="Hôm nay không có lịch học."
        onPress={() => navigation.navigate("Schedule")}
      >
        {classes.map((c) => (
          <Row key={c.id} left={c.subject} right={[c.time, c.room].filter(Boolean).join(" · ")} />
        ))}
      </Section>
      <Section
        title="Bài tập cần làm"
        empty="Chưa có bài tập nào."
        onPress={() => navigation.navigate("Homework")}
      >
        {homework.map((h) => (
          <Row key={h.id} left={h.title} right={dueLabel(h.due)} />
        ))}
      </Section>
      <Section
        title="Sinh nhật sắp tới"
        empty="Thêm sinh nhật bạn bè để được nhắc."
        onPress={() => navigation.navigate("Birthdays")}
      >
        {birthdays.map((b) => (
          <Row key={b.id} left={b.name} right={b.days === 0 ? "Hôm nay 🎉" : `${b.days} ngày nữa`} />
        ))}
      </Section>
    </Screen>
  );
}
