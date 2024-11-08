import { computed, ref, watch } from "vue";

const STORAGE_KEY = "todo-app-vue-state";

/**
 * @typedef {"all" | "active" | "completed"} TodoFilter
 * @typedef {"low" | "medium" | "high"} TodoPriority
 * @typedef {{
 *  id: number;
 *  title: string;
 *  completed: boolean;
 *  priority: TodoPriority;
 *  dueDate: string | null;
 *  createdAt: number;
 *  updatedAt: number;
 * }} Todo
 */

/**
 * @returns {{
 *  filter: import("vue").Ref<TodoFilter>;
 *  priorityFilter: import("vue").Ref<TodoPriority | "all">;
 *  filteredTodos: import("vue").ComputedRef<Todo[]>;
 *  hasCompleted: import("vue").ComputedRef<boolean>;
 *  remainingCount: import("vue").ComputedRef<number>;
 *  addTodo: (payload: string | { title: string; priority?: TodoPriority; dueDate?: string | null }) => void;
 *  toggleTodo: (id: number) => void;
 *  updateTodo: (id: number, changes: Partial<Pick<Todo, "title" | "priority" | "dueDate">>) => void;
 *  deleteTodo: (id: number) => void;
 *  clearCompleted: () => void;
 *  setFilter: (next: TodoFilter) => void;
 *  setPriorityFilter: (next: TodoPriority | "all") => void;
 * }}
 */
export const useTodos = () => {
  const savedState = loadState();
  const todos = ref(savedState.todos);
  const filter = ref(savedState.filter);
  const priorityFilter = ref(savedState.priorityFilter);

  const priorityRank = {
    high: 3,
    medium: 2,
    low: 1
  };

  const filteredTodos = computed(() => {
    let list = [...todos.value];

    switch (filter.value) {
      case "active":
        list = list.filter((todo) => !todo.completed);
        break;
      case "completed":
        list = list.filter((todo) => todo.completed);
        break;
      default:
        break;
    }

    if (priorityFilter.value !== "all") {
      list = list.filter((todo) => todo.priority === priorityFilter.value);
    }

    return list.sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      if (a.priority !== b.priority) {
        return priorityRank[b.priority] - priorityRank[a.priority];
      }
      if (a.dueDate && b.dueDate) {
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;
      return b.updatedAt - a.updatedAt;
    });
  });

  const hasCompleted = computed(() => todos.value.some((todo) => todo.completed));

  const remainingCount = computed(
    () => todos.value.filter((todo) => !todo.completed).length
  );

  const addTodo = (payload) => {
    const normalized = typeof payload === "string" ? { title: payload } : payload;

    const trimmed = normalized.title.trim();
    if (!trimmed) return;

    const due = normalizeDueDate(normalized.dueDate);
    const now = Date.now();

    todos.value = [
      {
        id: now,
        title: trimmed,
        completed: false,
        priority: normalizePriority(normalized.priority),
        dueDate: due,
        createdAt: now,
        updatedAt: now
      },
      ...todos.value
    ];
  };

  const toggleTodo = (id) => {
    todos.value = todos.value.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            completed: !todo.completed,
            updatedAt: Date.now()
          }
        : todo
    );
  };

  const updateTodo = (id, changes) => {
    todos.value = todos.value
      .map((todo) => {
        if (todo.id !== id) return todo;

        const nextTitle =
          typeof changes.title === "string" ? changes.title.trim() : todo.title;

        if (!nextTitle) {
          return null;
        }

        return {
          ...todo,
          title: nextTitle,
          priority:
            changes.priority !== undefined
              ? normalizePriority(changes.priority)
              : todo.priority,
          dueDate:
            changes.dueDate !== undefined
              ? normalizeDueDate(changes.dueDate)
              : todo.dueDate,
          updatedAt: Date.now()
        };
      })
      .filter(Boolean);
  };

  const deleteTodo = (id) => {
    todos.value = todos.value.filter((todo) => todo.id !== id);
  };

  const clearCompleted = () => {
    todos.value = todos.value.filter((todo) => !todo.completed);
  };

  /**
   * @param {TodoFilter} next
   */
  const setFilter = (next) => {
    filter.value = next;
  };

  /**
   * @param {TodoPriority | "all"} next
   */
  const setPriorityFilter = (next) => {
    priorityFilter.value = next;
  };

  watch(
    [todos, filter, priorityFilter],
    () => {
      saveState({
        todos: todos.value,
        filter: filter.value,
        priorityFilter: priorityFilter.value
      });
    },
    { deep: true }
  );

  return {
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
  };
};

const defaultState = {
  todos: [],
  filter: "all",
  priorityFilter: "all"
};

function loadState() {
  if (typeof window === "undefined") {
    return clone(defaultState);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return clone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      todos: Array.isArray(parsed.todos)
        ? parsed.todos.map((todo) => normalizeTodoRecord(todo))
        : [],
      filter: isValidFilter(parsed.filter) ? parsed.filter : "all",
      priorityFilter: isValidPriorityFilter(parsed.priorityFilter)
        ? parsed.priorityFilter
        : "all"
    };
  } catch (error) {
    console.warn("[useTodos] Failed to load state:", error);
    return clone(defaultState);
  }
}

/**
 * @param {{ todos: Todo[]; filter: TodoFilter; priorityFilter: TodoPriority | "all" }} state
 */
function saveState(state) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("[useTodos] Failed to persist state:", error);
  }
}

/**
 * @param {unknown} value
 * @returns {value is TodoFilter}
 */
function isValidFilter(value) {
  return value === "all" || value === "active" || value === "completed";
}

/**
 * @param {unknown} value
 * @returns {value is TodoPriority | "all"}
 */
function isValidPriorityFilter(value) {
  return value === "all" || value === "low" || value === "medium" || value === "high";
}

/**
 * @param {unknown} value
 * @returns {TodoPriority}
 */
function normalizePriority(value) {
  if (value === "high" || value === "low" || value === "medium") {
    return value;
  }
  return "medium";
}

/**
 * @param {unknown} value
 * @returns {string | null}
 */
function normalizeDueDate(value) {
  if (typeof value === "string" && value.length) {
    return value;
  }
  return null;
}

function clone(state) {
  return JSON.parse(JSON.stringify(state));
}

/**
 * @param {any} record
 * @returns {Todo}
 */
function normalizeTodoRecord(record) {
  const now = Date.now();
  const createdAt = typeof record?.createdAt === "number" ? record.createdAt : now;
  const updatedAt = typeof record?.updatedAt === "number" ? record.updatedAt : createdAt;

  return {
    id: typeof record?.id === "number" ? record.id : now,
    title: typeof record?.title === "string" ? record.title : "Untitled task",
    completed: Boolean(record?.completed),
    priority: normalizePriority(record?.priority),
    dueDate: normalizeDueDate(record?.dueDate),
    createdAt,
    updatedAt
  };
}
