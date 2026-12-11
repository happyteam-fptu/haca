import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
import { syncReminders } from "./reminders";

const KEY = "haca:data:v1";

// name === null means the welcome screen has not been completed yet.
const EMPTY = {
  name: null,
  reminders: false,
  homework: [],
  classes: [],
  birthdays: [],
};

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [data, setData] = useState(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => raw && setData({ ...EMPTY, ...JSON.parse(raw) }))
      .catch((e) => console.warn(e))
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(console.warn);
    syncReminders(data).catch(console.warn);
  }, [data, ready]);

  const set = (patch) => setData((d) => ({ ...d, ...patch }));
  const add = (key, item) =>
    setData((d) => ({
      ...d,
      [key]: [...d[key], { ...item, id: `${Date.now()}` }],
    }));
  const update = (key, id, patch) =>
    setData((d) => ({
      ...d,
      [key]: d[key].map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }));
  const remove = (key, id) =>
    setData((d) => ({ ...d, [key]: d[key].filter((x) => x.id !== id) }));
  const reset = () => setData(EMPTY);

  return (
    <StoreContext.Provider
      value={{ ready, data, set, add, update, remove, reset }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
