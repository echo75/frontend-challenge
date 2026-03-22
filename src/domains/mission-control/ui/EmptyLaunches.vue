<script setup lang="ts">
const emit = defineEmits<{
  (e: 'reload'): void;
}>();

const handleReload = () => {
  emit('reload');
};
</script>

<template>
  <section class="empty-launches" aria-label="Empty launches state">
    <img
      class="empty-launches__image"
      src="https://via.placeholder.com/160x160?text=No+Launches"
      alt="No launches illustration"
    />

    <h2 class="empty-launches__title">No launches found</h2>

    <p class="empty-launches__description">
      Your filters might be too narrow. Try adjusting them to see more launches.
    </p>

    <button class="empty-launches__button" type="button" @click="handleReload">
      Reload Launches
    </button>
  </section>
</template>

<style scoped>
.empty-launches {
  display: flex;
  min-height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  text-align: center;
}

.empty-launches__image {
  width: 160px;
  height: 160px;
  object-fit: contain;
}

.empty-launches__title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.empty-launches__description {
  margin: 0;
  max-width: 32rem;
  color: #666;
  line-height: 1.5;
}

.empty-launches__button {
  border: 0;
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  font: inherit;
  cursor: pointer;
}
</style>