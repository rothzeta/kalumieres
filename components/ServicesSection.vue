<template>
  <section id="services">
    <div class="container">
      <h2 class="mb-5">Nos services</h2>
      <div
        ref="track"
        class="services-track"
        role="region"
        aria-roledescription="carrousel"
        aria-label="Nos services"
      >
        <div
          v-for="(service, index) in services"
          :key="service.id"
          class="services-slide"
          role="group"
          aria-roledescription="diapositive"
          :aria-label="`${index + 1} sur ${services.length}`"
        >
          <ServiceCard :link="service.id" :title="service.title">
            <template #image>
              <img
                :src="service.image"
                :alt="service.imageAlt"
                class="ka-lampe"
                width="88"
                height="88"
              >
            </template>
            <ul class="list-group list-group-flush text-start">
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
      <div class="services-dots">
        <button
          v-for="(service, index) in services"
          :key="service.id"
          type="button"
          class="services-dot"
          :class="{ active: index === activeIndex }"
          :aria-label="`Afficher : ${service.title}`"
          :aria-current="index === activeIndex ? 'true' : undefined"
          @click="goTo(index)"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import logoLegal from '~/assets/logo/ka-lumieres-logo-legal.svg'
import logoWebsite from '~/assets/logo/ka-lumieres-logo-website.svg'
import logoContracts from '~/assets/logo/ka-lumieres-logo-contracts.svg'
import logoCompliance from '~/assets/logo/ka-lumieres-logo-compliance.svg'
import logoAdmin from '~/assets/logo/ka-lumieres-logo-admin.svg'
import logoWriting from '~/assets/logo/ka-lumieres-logo-writing.svg'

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

// Mobile carousel: track which slide is centred so the dots stay in sync.
const track = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
let frame = 0

function updateActive() {
  const el = track.value
  if (!el) return
  const centre = el.scrollLeft + el.clientWidth / 2
  let best = 0
  let bestDistance = Infinity
  Array.from(el.children).forEach((child, index) => {
    const slide = child as HTMLElement
    const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - centre)
    if (distance < bestDistance) {
      bestDistance = distance
      best = index
    }
  })
  activeIndex.value = best
}

function onScroll() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(updateActive)
}

function goTo(index: number) {
  const el = track.value
  const slide = el?.children[index] as HTMLElement | undefined
  if (!el || !slide) return
  el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: 'smooth' })
}

onMounted(() => track.value?.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => {
  track.value?.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})
</script>

<style lang="scss" scoped>
section#services {
  border-color: var(--light-gray);
}

.services-track {
  position: relative; /* offsetLeft of slides is measured from the track */
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

.services-dots {
  display: none;
}

.list-group-item {
  background: transparent;
  font-size: 0.975rem;
  line-height: 1.5;
}

@media (max-width: 991.98px) {
  .services-track {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* Mobile: horizontal swipe carousel with snap points */
@media (max-width: 767.98px) {
  .services-track {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: 7.5%;
    padding: 0.5rem 7.5% 1rem;
    margin: 0 -20px;
    scrollbar-width: none;
  }

  .services-track::-webkit-scrollbar {
    display: none;
  }

  .services-slide {
    flex: 0 0 85%;
    scroll-snap-align: center;
  }

  .services-dots {
    display: flex;
    justify-content: center;
    gap: 0.25rem;
    margin-top: 0.25rem;
  }

  /* 1.5rem touch target, small visible dot */
  .services-dot {
    width: 1.5rem;
    height: 1.5rem;
    padding: 0;
    border: none;
    background-color: transparent;
    display: inline-flex;
    align-items: center;
    justify-content: center;

    &::before {
      content: '';
      width: 0.65rem;
      height: 0.65rem;
      border-radius: 50%;
      border: 1px solid var(--brand-gold-text);
      transition: background-color 0.2s ease, transform 0.2s ease;
    }

    &:hover {
      background-color: transparent;
    }

    &:hover::before {
      background-color: var(--brand-gold);
    }

    &.active::before {
      background-color: var(--brand-gold-text);
      transform: scale(1.2);
    }

    &:focus-visible {
      outline: 2px solid var(--brand-gold-text);
      border-radius: 50%;
    }
  }
}
</style>
