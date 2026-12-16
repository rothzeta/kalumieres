<template>
  <section id="services">
    <div class="container">
      <h2 class="mb-5">Nos services</h2>
      <div class="col-12 row gap-2 row-cols-1 row-cols-md-3 row-cols-lg-1 m-0">
        <ServiceCard
          v-for="(service, index) in services"
          :key="service.id"
          :link="service.id"
          :title="service.title"
          :reversed="index % 2 === 1"
          class="text-center"
        >
          <template #image>
            <img
              :src="service.image"
              :alt="service.imageAlt"
              class="ka-lampe"
              width="100"
              height="100"
            >
          </template>
          <ul class="list-group list-group-flush h-100 justify-content-center text-start">
            <li
              v-for="item in service.items"
              :key="item"
              class="list-group-item"
            >
              {{ item }}
            </li>
          </ul>
        </ServiceCard>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import logoLegal from '~/assets/logo/ka-lumieres-logo-legal.svg'
import logoWebsite from '~/assets/logo/ka-lumieres-logo-1.webp'
import logoContracts from '~/assets/logo/ka-lumieres-logo-2.webp'
import logoCompliance from '~/assets/logo/ka-lumieres-logo-3.webp'
import logoAdmin from '~/assets/logo/ka-lumieres-logo-4.webp'
import logoWriting from '~/assets/logo/ka-lumieres-logo-5.webp'

interface ServiceItem {
  id: string
  title: string
  image: string
  imageAlt: string
  items: string[]
}

const services: ServiceItem[] = [
  {
    id: 'legal-services',
    title: 'Prestations juridiques',
    image: logoLegal,
    imageAlt: 'Illustration des prestations juridiques et de la protection des données',
    items: [
      'Juriste / Délégué à la protection des données (DPO) externe',
      'Représentant du responsable du traitement de données personnelles',
      'Audits de conformité',
      'Sessions de sensibilisation et formation',
    ],
  },
  {
    id: 'website-services',
    title: 'Services complets pour sites web',
    image: logoWebsite,
    imageAlt: 'Illustration des services pour sites web',
    items: [
      'Conception du site web',
      'Hébergement et maintenance du site web',
      'Rédaction des mentions légales obligatoires',
      'Création du contenu (texte)',
    ],
  },
  {
    id: 'contract-services',
    title: 'Contrats électroniques ou papiers',
    image: logoContracts,
    imageAlt: 'Illustration des contrats électroniques et papiers',
    items: [
      'Fourniture de modèles de contrats (templates) adaptés à votre activité',
      'Revue de contrats (partenaires, prestataires, clients…)',
    ],
  },
  {
    id: 'compliance-services',
    title: 'Conformité légale et sécurité juridique',
    image: logoCompliance,
    imageAlt: 'Illustration de la conformité légale et sécurité juridique',
    items: [
      'Site internet conforme à toutes les lois',
      'Entreprise conforme à la législation',
      'Relations d’affaires et business sécurisés',
    ],
  },
  {
    id: 'admin-services',
    title: 'Formalités administratives de l’entreprise',
    image: logoAdmin,
    imageAlt: 'Illustration des formalités administratives',
    items: [
      'Dépôt de marque',
      'Création d’entreprise',
      'Autres formalités selon votre secteur d’activité',
    ],
  },
  {
    id: 'writing-services',
    title: 'Rédaction de texte de tout type',
    image: logoWriting,
    imageAlt: 'Illustration de la rédaction de texte',
    items: [
      'Contenu du site web',
      'Slogans',
      'Articles',
      'Etc.',
    ],
  },
]
</script>

<style scoped>
section#services {
  border-color: var(--light-gray);
}
</style>
