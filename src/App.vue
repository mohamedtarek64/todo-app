<template>
  <div class="layout">
    <div class="shell">
      <todo-header />
      <todo-input @add-todo="addTodo" />

      <todo-filters
        :active-filter="filter"
        :priority-filter="priorityFilter"
        @change-filter="setFilter"
        @change-priority="setPriorityFilter"
      />

      <todo-list
        :todos="filteredTodos"
        @toggle="toggleTodo"
        @update="updateTodo"
        @delete="deleteTodo"
      />

      <todo-footer
        :remaining="remainingCount"
        :has-completed="hasCompleted"
        :high-priority="highPriorityCount"
        :due-soon="dueSoonCount"
        @clear-completed="clearCompleted"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import TodoHeader from "./components/TodoHeader.vue";
import TodoInput from "./components/TodoInput.vue";
import TodoFilters from "./components/TodoFilters.vue";
import TodoList from "./components/TodoList.vue";
import TodoFooter from "./components/TodoFooter.vue";
import { useTodos } from "./composables/useTodos";

const {
  filter,
  priorityFilter,
  filteredTodos,
  hasCompleted,
  remainingCount,
  addTodo,
  toggleTodo,
  updateTodo,
  deleteTodo,
  clearCompleted,
  setFilter,
  setPriorityFilter
} = useTodos();

const highPriorityCount = computed(
  () =>
    filteredTodos.value.filter((todo) => !todo.completed && todo.priority === "high")
      .length
);

const dueSoonCount = computed(() => {
  const now = new Date();
  const today = now.setHours(0, 0, 0, 0);
  return filteredTodos.value.filter((todo) => {
    if (todo.completed || !todo.dueDate) return false;
    const due = new Date(todo.dueDate).getTime();
    const diff = due - today;
    return diff >= 0 && diff <= 1000 * 60 * 60 * 24;
  }).length;
});
</script>

<style scoped>
.layout {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fbff, #e3f1fe 40%, #f3f7ff);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(1.5rem, 5vw, 3rem);
}

.shell {
  width: min(720px, 100%);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(24px);
  border-radius: 24px;
  box-shadow: 0 24px 48px rgba(49, 72, 110, 0.16);
  padding: clamp(2rem, 4vw, 3rem);
  display: grid;
  gap: 1.75rem;
}

@media (max-width: 640px) {
  .shell {
    border-radius: 20px;
    padding: 1.75rem 1.5rem 2rem;
    gap: 1.25rem;
  }
}
</style>
