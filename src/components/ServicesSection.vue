<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import AppIcon from './AppIcon.vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const selected = ref(0)

// Mobile (une colonne) : le détail suit la carte active. Même seuil que dans main.css.
const media = window.matchMedia('(max-width: 600px)')
const isMobile = ref(media.matches)
const onMedia = (e) => { isMobile.value = e.matches }
onMounted(() => media.addEventListener('change', onMedia))
onBeforeUnmount(() => media.removeEventListener('change', onMedia))

// Carte sous laquelle le détail est placé : mise à jour seulement après le fondu de sortie
const anchor = ref(0)

// Liste à plat (cartes + un seul bloc de détail) : Vue déplace le bloc sans le recréer
const entries = computed(() => {
  const list = t.value.services.items.map((s, i) => ({ key: 'card-' + i, s, i }))
  list.splice(isMobile.value ? anchor.value + 1 : list.length, 0, { key: 'detail' })
  return list
})
const tabIds = computed(() => t.value.services.items.map((_, i) => 'tab-' + i).join(' '))

async function moveDetail() {
  // Un changement de langue rejoue le fondu : ne rien déplacer ni faire défiler
  if (anchor.value === selected.value) return
  anchor.value = selected.value
  if (!isMobile.value) return
  await nextTick()
  // La carte reste visible sous le header, avec son détail juste en dessous
  document.getElementById('tab-' + anchor.value)?.scrollIntoView({ block: 'start', behavior: 'smooth' })
}
</script>

<template>
  <section id="services" aria-labelledby="sv">
    <div class="wrap">
      <div class="shead">
        <div>
          <div class="eye">{{ t.services.eyebrow }}</div>
          <h2 id="sv">{{ t.services.title }}</h2>
        </div>
        <p>{{ t.services.intro }}</p>
      </div>

      <!-- aria-owns : la liste d'onglets ne contient que les cartes, pas le panneau -->
      <div role="tablist" :aria-owns="tabIds"></div>
      <div class="grid">
        <template v-for="e in entries" :key="e.key">
          <button v-if="e.s" :id="'tab-' + e.i" class="card" :class="{ on: selected === e.i }"
                  role="tab" :aria-selected="selected === e.i" aria-controls="detail" @click="selected = e.i">
            <div class="ic"><AppIcon :name="e.s.icon" /></div>
            <h3>{{ e.s.name }}</h3>
            <p>{{ e.s.short }}</p>
            <span class="more">{{ t.services.more }} <AppIcon name="arrow" /></span>
          </button>

          <div v-else class="detail-slot">
            <transition name="fade" mode="out-in" @after-leave="moveDetail">
              <div id="detail" :key="selected + t.services.items[selected].name" class="detail"
                   role="tabpanel" :aria-labelledby="'tab-' + selected" aria-live="polite">
                <h3>{{ t.services.items[selected].name }}</h3>
                <p>{{ t.services.items[selected].long }}</p>
              </div>
            </transition>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>
