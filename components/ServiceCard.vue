<template>
  <!-- Card for individual service -->
  <article class="card service-card h-100 shadow-sm">
    <div class="card-body d-flex flex-column">
      <div class="d-flex justify-content-center mb-2">
        <slot name="image">
          <img src="~/assets/img/ka-lumieres-lampe-only.png" alt="" class="ka-lampe" width="88" height="88">
        </slot>
      </div>
      <h3 :id="link" class="card-title text-center">{{ title }}</h3>
      <hr class="service-divider">
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  link: string
  title: string
}>()
</script>

<style lang="scss" scoped>
.service-card {
  border: 1px solid var(--brand-gold);
  border-radius: 0.75rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  .card-body {
    background: transparent;
    padding: 1.5rem 1.25rem;
  }

  .card-title {
    font-size: 1.75rem;
    line-height: 1.2;
    min-height: 2.4em;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .service-divider {
    width: 3rem;
    margin: 0.75rem auto 1rem;
    border-top: 2px solid var(--brand-gold);
    opacity: 1;
  }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .service-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.12) !important;
  }
}
</style>
