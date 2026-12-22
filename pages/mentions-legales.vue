<template>
  <article class="legal container">
    <header class="legal-header text-center">
      <h1>Mentions légales</h1>
      <p class="legal-date mb-0">Janvier 2026</p>
    </header>

    <p>
      <strong>Bienvenue</strong> sur le site <NuxtLink to="/">kalumieres.fr</NuxtLink>&nbsp;!
    </p>
    <p>
      Le site web kalumieres.fr est édité par l’entreprise Ka Lumières. Vous trouverez
      ci-après les mentions légales correspondantes&nbsp;:
    </p>

    <h2>Éditeur</h2>
    <address class="mb-3">
      Ka Lumières<br>
      61 rue de Lyon<br>
      75012 Paris<br>
      France
    </address>
    <p>EI, n° SIRET&nbsp;: 91952456100025</p>
    <p><a href="mailto:contact@kalumieres.fr">contact@kalumieres.fr</a></p>
    <p><strong>Directeur de la publication</strong>&nbsp;: Jocelyne K.</p>
    <p><strong>Hébergeur</strong>&nbsp;: OVH (France).</p>

    <h2>Propriété intellectuelle</h2>
    <p>
      L’utilisation de la marque et du contenu du site ou autres plateformes appartenant à
      Ka Lumières sans autorisation écrite préalable de la société Ka Lumières, sur tout
      support et à toutes fins, notamment à des fins commerciales, est interdite sous peine
      de poursuites pénales et civiles.
    </p>

    <h2>Protection des données à caractère personnel</h2>
    <p>
      Le présent site n’utilise que des cookies nécessaires à son bon fonctionnement et ne
      nécessitant pas de choix du visiteur. Aucun traitement de données à caractère
      personnel n’est réalisé sur ce site.
    </p>

    <p class="legal-pdf mt-5 mb-0">
      <a href="/pdf/mentions-legales-ka-lumieres.pdf" download>Télécharger la version PDF</a>
    </p>
  </article>
</template>

<script setup lang="ts">
useHead({
  title: 'Mentions légales – Ka Lumières',
  link: [{ rel: 'canonical', href: 'https://kalumieres.fr/mentions-legales' }],
})
</script>

<style scoped>
.legal {
  max-width: 760px;
  margin-top: 90px;
  padding: 2.5rem 1.25rem 3rem;
  color: var(--text-dark);
}

@media (max-width: 768px) {
  .legal {
    margin-top: 0;
  }
}

.legal-header {
  margin-bottom: 2.5rem;
}

.legal h1 {
  color: var(--brand-gold-text);
  font-size: 2.75rem;
}

.legal-date {
  color: var(--brand-gold-text);
  font-weight: 600;
}

.legal h2 {
  font-family: inherit;
  font-size: 1.2rem;
  font-weight: 700;
  margin: 2rem 0 0.75rem;
  padding-bottom: 0.35rem;
  border-bottom: 2px solid var(--brand-gold);
}

.legal p {
  margin-bottom: 0.5rem;
}

.legal address {
  font-style: normal;
}

.legal a {
  color: var(--brand-gold-text);
}

.legal a:hover,
.legal a:focus-visible {
  color: var(--brand-gold-hover);
}
</style>
