import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Todo } from '../types';
import TodoEdit from './TodoEdit';

interface TodoItemProps {
  todo: Todo;
  onRemoveTodo: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onEditTodo: (id: string, newText: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onRemoveTodo,
  onToggleComplete,
  onEditTodo,
}) => {
  const [editing, setEditing] = React.useState(false);
  if (editing) {
    return (
      <TodoEdit
        todo={todo}
        onSave={(text: string) => {
          if (!text.trim()) return;
          onEditTodo(todo.id, text);
          setEditing(false);
        }}
        onCancel={() => setEditing(false)}
      />
    );
  }
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.todoText}
        onPress={() => onToggleComplete(todo.id)}
      >
        <Text style={[styles.text, todo?.completed && styles.completed]}>
          {todo.text}
        </Text>
      </TouchableOpacity>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.editBtn, todo.completed && styles.disabled]}
          onPress={() => setEditing(true)}
          disabled={todo.completed}
        >
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.deleteBtn]}
          onPress={() => onRemoveTodo(todo.id)}
        >
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#CCCCCC',
  },
  todoText: {
    flex: 1,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#888888',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  disabled: {
    opacity: 0.5,
  },
  editBtn: {
    backgroundColor: '#007aFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  deleteBtn: {
    backgroundColor: '#ff3b30',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 15,
  },
});

export default TodoItem;
