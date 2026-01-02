import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Todo } from '../types';
import TodoItem from './TodoItem';
interface TodoListProps {
  todoList: Todo[];
  onRemoveTodo: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onEditTodo: (id: string, newText: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({
  todoList,
  onRemoveTodo,
  onToggleComplete,
  onEditTodo,
}) => {
  return (
    <ScrollView style={styles.container}>
      {todoList.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onRemoveTodo={onRemoveTodo}
          onToggleComplete={onToggleComplete}
          onEditTodo={onEditTodo}
        />
      ))}
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
export default TodoList;
