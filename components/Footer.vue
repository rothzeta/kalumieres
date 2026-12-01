<template>
  <footer class="site-footer w-100 py-3">
    <LogoSection class="d-flex d-lg-none justify-content-center" />
    <div class="conditions-wrapper container d-flex flex-column flex-md-row justify-content-center align-items-center gap-3">
      <a
        class="text-center"
        href="/pdf/mentions-legales-ka-lumieres.pdf"
        target="_blank"
        rel="noopener noreferrer"
      >
        Mentions légales
      </a>
      <span class="text-center mb-0">© Ka Lumières</span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: var(--light-gray);
  color: var(--bs-dark);
}

.conditions-wrapper > a,
.conditions-wrapper > span {
  color: var(--bs-dark);
}

@media (max-width: 767.98px) {
  .conditions-wrapper > a,
  .conditions-wrapper > span {
    font-size: 0.875rem;
  }
}
</style>
