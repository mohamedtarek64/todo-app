<template>
  <li class="item" :class="{ 'item--completed': todo.completed }">
    <label class="toggle">
      <input
        :checked="todo.completed"
        class="toggle__checkbox"
        type="checkbox"
        @change="emit('toggle')"
      />
      <span class="toggle__indicator" aria-hidden="true"></span>
    </label>

    <div class="content">
      <template v-if="isEditing">
        <div class="content__form">
          <input
            ref="editField"
            v-model="editableTitle"
            class="content__input"
            type="text"
            placeholder="Update task title"
            @keydown.enter.prevent="commitEdit"
            @keydown.esc.prevent="cancelEdit"
            @blur="commitEdit"
          />
          <div class="content__meta-edit">
            <label class="content__field">
              <span class="content__label">Priority</span>
              <select v-model="editablePriority" class="content__select">
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </label>
            <label class="content__field">
              <span class="content__label">Due</span>
              <input
                v-model="editableDueDate"
                class="content__select"
                type="date"
                :min="today"
              />
            </label>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="content__head">
          <p class="content__title" @dblclick="startEdit">
            {{ todo.title }}
          </p>
          <span class="badge" :class="`badge--${todo.priority}`">
            {{ priorityLabel }}
          </span>
        </div>
        <div class="content__details">
          <time class="content__meta" :datetime="isoDate"> Added {{ addedLabel }} </time>
          <span v-if="todo.dueDate" class="content__due" :class="dueClass">
            Due {{ dueLabel }}
          </span>
        </div>
      </template>
    </div>

    <div class="actions">
      <button
        type="button"
        class="actions__button actions__button--ghost"
        @click="startEdit"
      >
        Edit
      </button>
      <button
        type="button"
        class="actions__button actions__button--danger"
        @click="emit('delete')"
      >
        Delete
      </button>
    </div>
  </li>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import type { Todo } from "./TodoList.vue";

const props = defineProps<{
  todo: Todo;
}>();

const emit = defineEmits<{
  toggle: () => void;
  update: (changes: {
    title?: string;
    priority?: "low" | "medium" | "high";
    dueDate?: string | null;
  }) => void;
  delete: () => void;
}>();

const isEditing = ref(false);
const editableTitle = ref(props.todo.title);
const editField = ref<HTMLInputElement | null>(null);
const editablePriority = ref<"low" | "medium" | "high">(props.todo.priority);
const editableDueDate = ref<string>(props.todo.dueDate ?? "");

watch(
  () => props.todo.title,
  (value: string) => {
    if (!isEditing.value) {
      editableTitle.value = value;
    }
  }
);

watch(
  () => props.todo.priority,
  (value) => {
    if (!isEditing.value) {
      editablePriority.value = value;
    }
  }
);

watch(
  () => props.todo.dueDate,
  (value) => {
    if (!isEditing.value) {
      editableDueDate.value = value ?? "";
    }
  }
);

const isoDate = computed(() => new Date(props.todo.createdAt).toISOString());

const addedLabel = computed(() =>
  new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "numeric",
    day: "numeric",
    month: "short"
  }).format(new Date(props.todo.createdAt))
);

const dueLabel = computed(() => {
  if (!props.todo.dueDate) return "";
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric"
  }).format(new Date(props.todo.dueDate));
});

const priorityLabel = computed(() => {
  switch (props.todo.priority) {
    case "high":
      return "High";
    case "low":
      return "Low";
    default:
      return "Medium";
  }
});

const dueClass = computed(() => {
  if (!props.todo.dueDate) return "";
  const today = new Date();
  const due = new Date(props.todo.dueDate);
  const diff = due.getTime() - today.setHours(0, 0, 0, 0);
  if (diff < 0) return "content__due--overdue";
  if (diff <= 1000 * 60 * 60 * 24) return "content__due--soon";
  return "";
});

const today = computed(() => new Date().toISOString().split("T")[0]);

const anyChanges = () =>
  editableTitle.value.trim() !== props.todo.title ||
  editablePriority.value !== props.todo.priority ||
  normalizeDate(editableDueDate.value) !== props.todo.dueDate;

const normalizeDate = (value: string) => (value && value.length ? value : null);

const emitChanges = () => {
  emit("update", {
    title: editableTitle.value,
    priority: editablePriority.value,
    dueDate: normalizeDate(editableDueDate.value)
  });
};

const startEdit = () => {
  if (isEditing.value) return;
  isEditing.value = true;
  editableTitle.value = props.todo.title;
  editablePriority.value = props.todo.priority;
  editableDueDate.value = props.todo.dueDate ?? "";
  nextTick(() => editField.value?.focus());
};

const cancelEdit = () => {
  editableTitle.value = props.todo.title;
  editablePriority.value = props.todo.priority;
  editableDueDate.value = props.todo.dueDate ?? "";
  isEditing.value = false;
};

const commitEdit = () => {
  const value = editableTitle.value.trim();
  if (!value) {
    emit("delete");
  } else if (anyChanges()) {
    emitChanges();
  }
  isEditing.value = false;
};
</script>

<style scoped>
.item {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1rem;
  align-items: center;
  padding: 0.95rem 1.25rem;
  border-bottom: 1px solid rgba(64, 84, 163, 0.08);
  transition: background 0.2s ease;
}

.item:last-child {
  border-bottom: none;
}

.item:hover {
  background: rgba(236, 244, 255, 0.6);
}

.item--completed .content__title {
  text-decoration: line-through;
  color: rgba(64, 84, 163, 0.5);
}

.toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.toggle__checkbox {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.toggle__indicator {
  width: 1.1rem;
  height: 1.1rem;
  border-radius: 4px;
  border: 2px solid rgba(64, 84, 163, 0.45);
  display: inline-block;
  transition:
    background 0.2s ease,
    border 0.2s ease,
    transform 0.2s ease;
}

.toggle__checkbox:checked + .toggle__indicator {
  background: linear-gradient(135deg, #5b8def, #7cafef);
  border-color: transparent;
  box-shadow: 0 12px 24px rgba(91, 141, 239, 0.25);
  transform: scale(1.05);
}

.content {
  display: grid;
  gap: 0.4rem;
}

.content__head {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.content__title {
  margin: 0;
  font-size: 1.02rem;
  color: #2f3b61;
  cursor: text;
  flex: 1;
}

.badge {
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  background: rgba(224, 233, 255, 0.8);
}

.badge--high {
  background: rgba(248, 106, 106, 0.18);
  background: color-mix(in srgb, var(--priority-high) 18%, white);
  color: var(--priority-high);
}

.badge--medium {
  background: rgba(246, 195, 68, 0.18);
  background: color-mix(in srgb, var(--priority-medium) 18%, white);
  color: #b78416;
}

.badge--low {
  background: rgba(78, 203, 113, 0.18);
  background: color-mix(in srgb, var(--priority-low) 18%, white);
  color: #2c8b4c;
}

.content__details {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
}

.content__meta {
  font-size: 0.78rem;
  color: rgba(47, 59, 97, 0.52);
}

.content__due {
  font-size: 0.78rem;
  font-weight: 600;
  color: #2f3b61;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3rem 0.65rem;
  border-radius: 999px;
  background: rgba(91, 141, 239, 0.12);
}

.content__due::before {
  content: "";
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--accent-primary);
}

.content__due--soon::before {
  background: var(--priority-medium);
}

.content__due--overdue {
  background: rgba(248, 106, 106, 0.16);
  background: color-mix(in srgb, var(--priority-high) 15%, white);
  color: var(--priority-high);
}

.content__due--overdue::before {
  background: var(--priority-high);
}

.content__form {
  display: grid;
  gap: 0.55rem;
}

.content__input {
  border: 1px solid rgba(94, 125, 210, 0.36);
  border-radius: 10px;
  padding: 0.55rem 0.7rem;
  font-size: 1rem;
  color: #2f3b61;
  background: rgba(255, 255, 255, 0.9);
}

.content__input:focus {
  outline: 2px solid rgba(94, 125, 210, 0.36);
}

.content__meta-edit {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.content__field {
  display: grid;
  gap: 0.28rem;
  font-size: 0.8rem;
  color: rgba(47, 59, 97, 0.68);
}

.content__label {
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.content__select {
  border: 1px solid rgba(94, 125, 210, 0.26);
  border-radius: 10px;
  padding: 0.5rem 0.65rem;
  font-size: 0.9rem;
  color: #2f3b61;
  background: rgba(247, 249, 255, 0.92);
  min-width: 140px;
  transition:
    border 0.2s ease,
    box-shadow 0.2s ease;
}

.content__select:focus {
  outline: none;
  border-color: rgba(94, 125, 210, 0.7);
  box-shadow: 0 0 0 1px rgba(94, 125, 210, 0.3);
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.actions__button {
  border: none;
  border-radius: 10px;
  padding: 0.45rem 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.actions__button--ghost {
  background: rgba(224, 233, 255, 0.8);
  color: #2b3b67;
}

.actions__button--ghost:hover {
  box-shadow: 0 10px 16px rgba(94, 125, 210, 0.18);
  transform: translateY(-1px);
}

.actions__button--danger {
  background: linear-gradient(135deg, #f86a6a, #f78a8a);
  color: #fff;
  box-shadow: 0 10px 18px rgba(248, 106, 106, 0.28);
}

.actions__button--danger:hover {
  transform: translateY(-1px);
}

.actions__button:active {
  transform: translateY(0);
  box-shadow: none;
}

@media (max-width: 640px) {
  .item {
    grid-template-columns: auto 1fr;
    grid-template-areas:
      "toggle content"
      "actions actions";
    gap: 0.75rem;
  }

  .actions {
    grid-area: actions;
    justify-content: flex-end;
  }

  .content__meta-edit {
    gap: 0.5rem;
  }

  .content__select {
    min-width: 0;
    width: 100%;
  }
}
</style>
