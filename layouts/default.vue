<template>
  <div class="bg-balance d-flex flex-column flex-nowrap min-vh-100">
    <Header />
    <main class="flex-grow-1 w-100">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<style>
html,
body,
#__nuxt {
  min-height: 100%;
  width: 100%;
}

.bg-balance {
  background: transparent;
  position: relative;
}

.ka-lampe {
  filter: brightness(1.1);
}
</style>
