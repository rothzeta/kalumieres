<template>
  <section id="about">
    <div class="container">
      <h2 class="mb-4">À propos</h2>
      <div class="row align-items-center g-4 g-lg-5">
        <div class="col-12 col-lg-5 text-center">
          <img
            src="~/assets/img/ka-lumieres-about-bg.jpg"
            alt=""
            class="about-illustration img-fluid"
            width="1280"
            height="1153"
            loading="lazy"
          >
        </div>
        <div class="col-12 col-lg-7">
          <p class="about-intro">
            Fondée par Jocelyne Kalume, juriste spécialisée en droit des affaires et conformité, l’entreprise Ka Lumières est le prestataire idéal pour vous assurer une présence numérique en toute conformité.
          </p>
          <p>Pour ce faire, l’équipe de Ka Lumières se compose des professionnels suivants&nbsp;:</p>
          <ul class="team-list row row-cols-1 row-cols-sm-2 g-3 list-unstyled mb-0">
            <li v-for="member in team" :key="member.role" class="col">
              <div class="team-card h-100">
                <svg
                  class="team-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path v-for="d in member.icon" :key="d" :d="d" />
                </svg>
                <span>{{ member.role }}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Each icon is a list of SVG path definitions (24×24 line icons).
const team = [
  {
    role: 'Juriste en droit des affaires et conformité',
    icon: ['M12 3v18M7 21h10M5 7h14', 'M5 7l-3 7a3.5 3.5 0 0 0 6 0L5 7z', 'M19 7l-3 7a3.5 3.5 0 0 0 6 0l-3-7z'],
  },
  {
    role: 'Juriste en droit économique, e-commerce, droit du numérique (NTIC) et protection des données à caractère personnel',
    icon: ['M12 3l8 3v5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-3z', 'M10 11h4a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z', 'M10 11V9.5a2 2 0 0 1 4 0V11'],
  },
  {
    role: 'Auteur et écrivain public',
    icon: ['M20 4c-6 0-11 4-13 11l-2 5M7 15h6c3 0 6-5 7-11', 'M9 11h5'],
  },
  {
    role: 'Développeur web',
    icon: ['M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14'],
  },
]
</script>

<style scoped>
/* Explicit colours: this section no longer sits at an even position. */
section#about {
  background-color: #fff;
}

section#about h2 {
  color: var(--brand-gold-text);
}

.about-illustration {
  max-height: 380px;
  width: auto;
}

.about-intro {
  font-size: 1.15rem;
}

.team-card {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.9rem 1rem;
  border: 1px solid rgba(214, 133, 12, 0.35);
  border-left: 4px solid var(--brand-gold);
  border-radius: 0.5rem;
  background-color: var(--light-gray);
  font-size: 0.95rem;
  line-height: 1.45;
}

.team-icon {
  flex-shrink: 0;
  color: var(--brand-gold-text);
  display: inline-flex;
}

@media (max-width: 991.98px) {
  .about-illustration {
    max-height: 260px;
  }
}
</style>
