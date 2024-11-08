<template>
  <section v-if="todos.length" class="list">
    <transition-group name="todo" tag="ul" class="list__items">
      <todo-item
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle="emit('toggle', todo.id)"
        @update="(changes) => emit('update', todo.id, changes)"
        @delete="emit('delete', todo.id)"
      />
    </transition-group>
  </section>
  <p v-else class="empty">No tasks here yet — add something to get started.</p>
</template>

<script setup lang="ts">
import TodoItem from "./TodoItem.vue";

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  createdAt: number;
  updatedAt: number;
}

const props = defineProps<{
  todos: Todo[];
}>();

const emit = defineEmits<{
  toggle: (_id: number) => void;
  update: (
    _id: number,
    changes: Partial<Pick<Todo, "title" | "priority" | "dueDate">>
  ) => void;
  delete: (_id: number) => void;
}>();

defineExpose({ props });
</script>

<style scoped>
.list {
  background: linear-gradient(180deg, rgba(247, 248, 255, 0.9), #ffffff);
  border-radius: 18px;
  padding: 0.75rem 0;
  box-shadow: inset 0 0 0 1px rgba(64, 84, 163, 0.08);
}

.list__items {
  margin: 0;
  padding: 0;
  list-style: none;
}

.empty {
  margin: 0;
  padding: 1.5rem;
  text-align: center;
  color: rgba(63, 73, 116, 0.68);
  background: rgba(247, 248, 255, 0.85);
  border-radius: 16px;
  border: 1px dashed rgba(103, 121, 199, 0.32);
}

.todo-enter-active,
.todo-leave-active {
  transition: all 160ms ease;
}

.todo-enter-from,
.todo-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
}
</style>
