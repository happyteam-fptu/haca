import * as Notifications from "expo-notifications";
import { nextBirthday } from "./dates";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestReminderPermission() {
  const { granted } = await Notifications.requestPermissionsAsync();
  return granted;
}

// iOS keeps at most 64 pending local notifications.
const MAX_PENDING = 60;

let queue = Promise.resolve();

// Serialised so that two quick edits can't interleave and schedule duplicates.
export function syncReminders(data) {
  queue = queue.catch(() => {}).then(() => reschedule(data));
  return queue;
}

async function reschedule({ reminders, homework, birthdays }) {
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!reminders) return;

  const now = new Date();
  const upcoming = [
    ...homework
      .filter((h) => !h.done)
      .map((h) => {
        const at = new Date(h.due);
        at.setDate(at.getDate() - 1);
        at.setHours(20, 0, 0, 0);
        return { at, title: "Sắp đến hạn nộp bài", body: h.title };
      }),
    ...birthdays.map((b) => {
      const at = nextBirthday(b.date);
      at.setHours(8, 0, 0, 0);
      return {
        at,
        title: "🎂 Sinh nhật hôm nay",
        body: `Đừng quên chúc mừng ${b.name}!`,
      };
    }),
  ]
    .filter((n) => n.at > now)
    .sort((a, b) => a.at - b.at)
    .slice(0, MAX_PENDING);

  for (const { at, title, body } of upcoming) {
    await Notifications.scheduleNotificationAsync({
      content: { title, body },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: at,
      },
    });
  }
}
