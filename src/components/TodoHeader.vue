<template>
  <header class="header">
    <div>
      <p class="eyebrow">Today</p>
      <h1 class="title">Plan your day</h1>
    </div>
    <time class="date" :datetime="isoDate">{{ friendlyDate }}</time>
  </header>
</template>

<script setup lang="ts">
import { computed } from "vue";

const now = new Date();

const friendlyDate = computed(() =>
  now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric"
  })
);

const isoDate = computed(() => now.toISOString().split("T")[0]);
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.28em;
  color: rgba(41, 53, 82, 0.56);
  font-weight: 600;
  font-size: 0.75rem;
  margin: 0 0 0.25rem;
}

.title {
  margin: 0;
  font-size: clamp(1.75rem, 3.6vw, 2.6rem);
  color: #293552;
  letter-spacing: -0.02em;
}

.date {
  font-size: 0.95rem;
  color: rgba(41, 53, 82, 0.7);
  background: linear-gradient(135deg, #edf4ff, #f5fdff);
  padding: 0.6rem 1rem;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px rgba(41, 53, 82, 0.08);
}

@media (max-width: 520px) {
  .header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
}
</style>
