<template>
  <section id="home">
    <div class="consent-wrapper">
      <RGdprConsent />
    </div>
    <div class="vstack home-content text-center justify-content-around">
      <h1 class="fw-bolder home-title">Bienvenue !</h1>
      <div class="d-flex align-items-center flex-column flex-md-row home-section">
        <div class="home-logo-container">
          <img
            src="~/assets/img/ka-lumieres-lampe-only.png"
            class="img-fluid d-none d-lg-block home-logo"
            alt="Logo Ka Lumières"
          >
        </div>
        <div class="home-copy p-lg-3">
          <p class="home-text lead mb-0">
            Basée à Paris et à Kinshasa, l’entreprise Ka Lumières est le prestataire idéal pour assurer votre présence numérique en toute conformité.
          </p>
          <!-- Calls to action: desktop/tablet only -->
          <div class="home-cta d-none d-md-flex justify-content-center gap-3 mt-4">
            <a href="#services" class="cta cta-primary">Nos services</a>
            <a href="#contact" class="cta cta-secondary">Nous contacter</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
section#home {
  position: relative;
  background: url('~/assets/img/ka-lumieres-home-bg.jpg') no-repeat center center;
  background-size: cover;
  color: white;
  padding: 0;
  margin-top: 90px;
}

section#home::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.55);
  z-index: 1;
}

.home-content {
  position: relative;
  z-index: 2;
  padding: 50px 15px;
  min-height: 450px;
}

.consent-wrapper {
  position: relative;
  z-index: 3;
}

/* Desktop: move the cookie notice to the bottom of the banner */
@media (min-width: 768px) {
  .consent-wrapper {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
  }

  .home-content {
    padding-bottom: 90px;
  }
}

section#home .cta {
  display: inline-block;
  padding: 0.7rem 1.6rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 1rem;
  letter-spacing: 0.02em;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

section#home .cta-primary {
  background-color: var(--brand-gold);
  border: 2px solid var(--brand-gold);
  color: var(--text-dark);
}

section#home .cta-primary:hover,
section#home .cta-primary:focus-visible {
  background-color: #f0a42c;
  border-color: #f0a42c;
}

section#home .cta-secondary {
  background-color: transparent;
  border: 2px solid #fff;
  color: #fff;
}

section#home .cta-secondary:hover,
section#home .cta-secondary:focus-visible {
  background-color: #fff;
  color: var(--text-dark);
}

section#home .cta:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

.home-title {
  font-size: xxx-large;
  color: white;
}

.home-logo-container {
  min-width: 96px;
  width: 100%;
  max-width: 360px;
  flex-shrink: 1;
  flex-grow: 0;
  padding: 0 1rem;
}

.home-logo {
  height: auto;
  width: auto;
}

@media (max-width: 768px) {
  section#home {
    margin-top: 0;
  }
}
</style>
