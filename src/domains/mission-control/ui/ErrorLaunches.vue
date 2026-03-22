<script setup lang="ts">
const emit = defineEmits<{
  (e: 'reload'): void;
}>();

const handleReload = () => {
  emit('reload');
};
</script>

<template>
  <section class="error-launches" aria-label="Error launches state">
    <img
      class="error-launches__image"
      src="https://via.placeholder.com/160x160?text=Error"
      alt="Error illustration"
    />

    <h2 class="error-launches__title">Error loading the Launches</h2>

    <p class="error-launches__description">Try reloading the Launches</p>

    <button class="error-launches__button" type="button" @click="handleReload">
      Reload Launches
    </button>
  </section>
</template>

<style scoped>
.error-launches {
  display: flex;
  min-height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  text-align: center;
}

.error-launches__image {
  width: 160px;
  height: 160px;
  object-fit: contain;
}

.error-launches__title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.error-launches__description {
  margin: 0;
  color: #666;
  line-height: 1.5;
}

.error-launches__button {
  border: 0;
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  font: inherit;
  cursor: pointer;
}
</style>