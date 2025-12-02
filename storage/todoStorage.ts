import AsyncStorage from "@react-native-async-storage/async-storage";

const TODO_KEY = "TODOS";

export const saveTodos = async (todos: Array<string>) => {
  try {
    await AsyncStorage.setItem(TODO_KEY, JSON.stringify(todos));
  } catch (e) {
    console.log(`error: ${e}`);
  }
};

export const loadTodos = async () => {
  try {
    const stored = await AsyncStorage.getItem(TODO_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.log("Loading error:", e);
    return [];
  }
};
