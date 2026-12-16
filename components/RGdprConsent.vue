<template>
  <div data-role="rgpd-banner" class="container-fluid text-light bg-dark shadow text-center custom-margin">
    <div class="row h-100 justify-content-center">
      <div class="col-12 alert-wrapper">
        <div class="alert mb-0" role="alert">
          <p class="mb-0 smaller">
            Ce site n'utilise que des cookies nécessaires à son bon fonctionnement
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-dark {
  --bs-bg-opacity: 0.65;
}

/* Mobile: keep the notice on a single line, scaling the text with the screen width */
@media (max-width: 767.98px) {
  .alert {
    padding: 0.6rem 0.25rem;
  }

  .smaller {
    font-size: min(0.8rem, calc((100vw - 2.5rem) / 29.5));
    white-space: nowrap;
  }
}
</style>
