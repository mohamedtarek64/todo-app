<template>
  <form class="input" @submit.prevent="submit">
    <div class="input__primary">
      <input
        v-model="draft"
        class="field"
        type="text"
        name="todo"
        autocomplete="off"
        placeholder="Add a new task..."
      />
      <div class="input__meta">
        <label class="select">
          <span class="select__label">Priority</span>
          <select v-model="priority" class="select__control">
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </label>

        <label class="date">
          <span class="date__label">Due</span>
          <input v-model="dueDate" type="date" class="date__control" :min="today" />
        </label>
      </div>
    </div>

    <button class="button" type="submit" :disabled="!draft.trim()">Add</button>
  </form>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const emit = defineEmits<{
  "add-todo": (payload: {
    title: string;
    priority: "low" | "medium" | "high";
    dueDate: string | null;
  }) => void;
}>();

const draft = ref("");
const priority = ref<"low" | "medium" | "high">("medium");
const dueDate = ref<string>("");

const today = computed(() => new Date().toISOString().split("T")[0]);

const submit = () => {
  const title = draft.value.trim();
  if (!title) return;
  emit("add-todo", {
    title,
    priority: priority.value,
    dueDate: dueDate.value && dueDate.value.length ? dueDate.value : null
  });
  draft.value = "";
  priority.value = "medium";
  dueDate.value = "";
};
</script>

<style scoped>
.input {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  background: rgba(247, 248, 255, 0.95);
  border-radius: 16px;
  padding: 0.85rem;
  box-shadow: inset 0 0 0 1px rgba(64, 84, 163, 0.14);
  align-items: flex-end;
}

.input__primary {
  flex: 1 1 220px;
  display: grid;
  gap: 0.6rem;
}

.field {
  border: none;
  background: rgba(255, 255, 255, 0.72);
  font-size: 1rem;
  padding: 0.55rem 0.85rem;
  color: #2f3b61;
  border-radius: 12px;
  box-shadow: inset 0 0 0 1px rgba(64, 84, 163, 0.12);
  transition: box-shadow 0.2s ease;
}

.field::placeholder {
  color: rgba(47, 59, 97, 0.42);
}

.field:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(91, 141, 239, 0.25);
}

.input__meta {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.select,
.date {
  display: grid;
  gap: 0.25rem;
  font-size: 0.85rem;
  color: rgba(47, 59, 97, 0.75);
}

.select__control,
.date__control {
  border: none;
  border-radius: 12px;
  padding: 0.5rem 0.75rem;
  background: rgba(235, 240, 255, 0.9);
  color: #2f3b61;
  font-weight: 600;
  min-width: 130px;
  box-shadow: inset 0 0 0 1px rgba(64, 84, 163, 0.12);
  transition: box-shadow 0.2s ease;
}

.select__control:focus,
.date__control:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(91, 141, 239, 0.25);
}

.button {
  background: linear-gradient(135deg, #5b8def, #7cafef);
  border: none;
  color: #ffffff;
  font-weight: 600;
  padding: 0.7rem 1.85rem;
  border-radius: 12px;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
  box-shadow: none;
}

.button:not(:disabled):hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 24px rgba(91, 141, 239, 0.36);
}

.button:not(:disabled):active {
  transform: translateY(0);
  box-shadow: none;
}

@media (max-width: 680px) {
  .input {
    gap: 0.7rem;
  }

  .button {
    flex: 1 1 100%;
  }

  .select__control,
  .date__control {
    width: 100%;
  }
}

@media (max-width: 520px) {
  .input__meta {
    width: 100%;
    gap: 0.5rem;
  }
}
</style>
