<template>
  <footer class="footer" aria-live="polite">
    <div class="footer__summary" role="status">
      <span class="footer__count">{{ remaining }}</span>
      <span class="footer__label">
        {{ remaining === 1 ? "task" : "tasks" }} remaining
      </span>
    </div>

    <ul class="footer__stats">
      <li class="footer__stat">
        <div class="footer__stat-row">
          <span class="footer__pill footer__pill--high"></span>
          <span class="footer__value">{{ highPriority }}</span>
        </div>
        <small>High priority</small>
      </li>
      <li class="footer__stat">
        <div class="footer__stat-row">
          <span class="footer__pill footer__pill--due"></span>
          <span class="footer__value">{{ dueSoon }}</span>
        </div>
        <small>Due soon</small>
      </li>
    </ul>

    <button
      class="footer__clear"
      type="button"
      :disabled="!hasCompleted"
      @click="emit('clear-completed')"
    >
      Clear completed
    </button>
  </footer>
</template>

<script setup lang="ts">
defineProps<{
  remaining: number;
  hasCompleted: boolean;
  highPriority: number;
  dueSoon: number;
}>();

const emit = defineEmits<{
  "clear-completed": () => void;
}>();

defineExpose();
</script>

<style scoped>
.footer {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1.1rem;
  align-items: center;
  background: rgba(247, 248, 255, 0.9);
  border-radius: 16px;
  padding: 0.85rem 1.25rem;
  box-shadow: inset 0 0 0 1px rgba(64, 84, 163, 0.08);
}

.footer__summary {
  display: grid;
  gap: 0.25rem;
  color: #2f3b61;
}

.footer__count {
  font-size: 1.35rem;
  font-weight: 700;
}

.footer__label {
  font-size: 0.85rem;
  color: rgba(47, 59, 97, 0.6);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.footer__stats {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  gap: 1rem;
  justify-self: center;
  color: #2f3b61;
  font-weight: 600;
}

.footer__stat {
  display: grid;
  gap: 0.15rem;
  justify-items: start;
  font-size: 0.86rem;
}

.footer__stat-row {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.footer__value {
  font-weight: 700;
  color: #2f3b61;
}

.footer__stat small {
  font-size: 0.75rem;
  color: rgba(47, 59, 97, 0.55);
  font-weight: 500;
}

.footer__pill {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 999px;
  display: inline-block;
  margin-right: 0.35rem;
  position: relative;
}

.footer__pill::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.14;
}

.footer__pill--high {
  background: var(--priority-high);
  color: var(--priority-high);
}

.footer__pill--due {
  background: var(--priority-medium);
  color: var(--priority-medium);
}

.footer__clear {
  border: none;
  border-radius: 12px;
  padding: 0.5rem 1.1rem;
  font-weight: 600;
  background: linear-gradient(135deg, #f4f6ff, #e2e9ff);
  color: #2f3b61;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    opacity 0.2s ease;
}

.footer__clear:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.footer__clear:not(:disabled):hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 20px rgba(64, 84, 163, 0.2);
}

.footer__clear:active {
  transform: translateY(0);
  box-shadow: none;
}

@media (max-width: 520px) {
  .footer {
    grid-template-columns: 1fr;
    justify-items: stretch;
    gap: 0.95rem;
  }

  .footer__stats {
    justify-content: space-between;
  }

  .footer__clear {
    width: 100%;
  }
}
</style>
