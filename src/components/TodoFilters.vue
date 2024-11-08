<template>
  <section class="filters">
    <nav class="filters__group" aria-label="Status filters">
      <button
        v-for="opt in filterOptions"
        :key="opt.value"
        type="button"
        class="chip"
        :class="{ 'chip--active': opt.value === activeFilter }"
        @click="emit('change-filter', opt.value)"
      >
        {{ opt.label }}
      </button>
    </nav>

    <div class="filters__divider" role="presentation"></div>

    <nav class="filters__group" aria-label="Priority filters">
      <button
        v-for="opt in priorityOptions"
        :key="opt.value"
        type="button"
        class="chip chip--pill"
        :class="[
          `chip--priority-${opt.value}`,
          { 'chip--active': opt.value === priorityFilter }
        ]"
        @click="emit('change-priority', opt.value)"
      >
        <span class="chip__dot" :class="`chip__dot--${opt.value}`"></span>
        {{ opt.label }}
      </button>
    </nav>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  activeFilter: "all" | "active" | "completed";
  priorityFilter: "all" | "low" | "medium" | "high";
}>();

const emit = defineEmits<{
  "change-filter": (_value: "all" | "active" | "completed") => void;
  "change-priority": (_value: "all" | "low" | "medium" | "high") => void;
}>();

const filterOptions = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" }
] as const;

const priorityOptions = [
  { value: "all", label: "Any" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" }
] as const;
</script>

<style scoped>
.filters {
  display: grid;
  gap: 0.85rem;
  justify-items: center;
}

.filters__group {
  display: flex;
  gap: 0.65rem;
  flex-wrap: wrap;
  justify-content: center;
}

.filters__divider {
  width: min(320px, 90%);
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(91, 141, 239, 0.18), transparent);
}

.chip {
  border: none;
  padding: 0.55rem 1.35rem;
  border-radius: 999px;
  background: rgba(224, 233, 255, 0.72);
  color: #2b3b67;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition:
    background 0.2s ease,
    transform 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.chip--pill {
  padding: 0.5rem 1.15rem;
}

.chip__dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.65);
}

.chip__dot--high {
  background: var(--priority-high);
}

.chip__dot--medium {
  background: var(--priority-medium);
}

.chip__dot--low {
  background: var(--priority-low);
}

.chip__dot--all {
  background: var(--accent-primary);
}

.chip--active {
  background: linear-gradient(135deg, #5b8def, #849bff);
  color: #ffffff;
  box-shadow: 0 12px 24px rgba(91, 141, 239, 0.32);
}

.chip:not(.chip--active):hover {
  transform: translateY(-1px);
  background: rgba(207, 220, 255, 0.92);
}

.chip:focus-visible {
  outline: 2px solid rgba(91, 141, 239, 0.45);
  outline-offset: 2px;
}

@media (max-width: 520px) {
  .filters {
    gap: 0.65rem;
  }

  .filters__divider {
    width: 100%;
  }
}
</style>
