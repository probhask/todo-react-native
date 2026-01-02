/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StyleSheet, Text, View } from 'react-native';
import TodoInput from './src/components/TodoInput';
import { useState, useEffect } from 'react';
import TodoList from './src/components/TodoList';
import { Todo } from './src/types';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@todo_list';

function App(): React.JSX.Element {
  const [todoList, setTodoList] = useState<Todo[]>([]);

  // Load todos from AsyncStorage on mount
  useEffect(() => {
    const loadTodos = async () => {
      try {
        const storedTodos = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedTodos) {
          setTodoList(JSON.parse(storedTodos));
        }
      } catch (error) {
        console.error('Failed to load todos:', error);
      }
    };
    loadTodos();
  }, []);

  // Save todos to AsyncStorage whenever the list changes
  useEffect(() => {
    const saveTodos = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todoList));
      } catch (error) {
        console.error('Failed to save todos:', error);
      }
    };
    saveTodos();
  }, [todoList]);

  const handleAddTodo = (text: string) => {
    setTodoList([
      ...todoList,
      { id: Date.now().toString(), text, completed: false },
    ]);
  };
  const handleRemoveTodo = (id: string) => {
    setTodoList(todoList.filter(todo => todo.id !== id));
  };
  const toggleCompleteTodo = (id: string) => {
    setTodoList(
      todoList.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };
  const handleEditTodo = (id: string, newText: string) => {
    const todo = todoList.find(t => t.id === id);
    if (!todo) return;
    if (todo.completed) return;
    setTodoList(
      todoList.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo,
      ),
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Todo App</Text>
      <TodoInput onAddTodo={handleAddTodo} />
      <TodoList
        todoList={todoList}
        onRemoveTodo={handleRemoveTodo}
        onToggleComplete={toggleCompleteTodo}
        onEditTodo={handleEditTodo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});

export default App;
