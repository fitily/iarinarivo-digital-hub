<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import AppIcon from './AppIcon.vue'
import { useI18n } from '@/composables/useI18n'
import { LANGUAGES } from '@/i18n'
import { scrollToId } from '@/utils/scroll'
import logo from '@/assets/images/logo.jpg'

const { lang, t, setLang } = useI18n()
const open = ref(false)
const active = ref('')
const links = ['about', 'services', 'contact']

const go = (id) => { open.value = false; scrollToId(id) }

const onKey = (e) => { if (e.key === 'Escape') open.value = false }

let io
onMounted(() => {
  window.addEventListener('keydown', onKey)
  io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) active.value = e.target.id }),
    { rootMargin: '-45% 0px -50% 0px' }
  )
  links.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  if (io) io.disconnect()
})
</script>

<template>
  <header>
    <div class="wrap bar">
      <a class="logo" href="#app" aria-label="IARINARIVO DIGITAL HUB" @click.prevent="go('app')">
        <img :src="logo" alt="IARINARIVO DIGITAL HUB" width="46" height="46" />
        <span aria-hidden="true">IARINARIVO DIGITAL HUB</span>
      </a>
      <nav id="menu" :class="{ open }" aria-label="Navigation">
        <a v-for="id in links" :key="id" class="l" :class="{ on: active === id }"
           :href="'#' + id" @click.prevent="go(id)">{{ t.nav[id] }}</a>
      </nav>
      <div class="lang" role="group" aria-label="Langue / Language">
        <button v-for="l in LANGUAGES" :key="l.code" :class="{ on: lang === l.code }"
                :aria-pressed="lang === l.code" :title="l.name" @click="setLang(l.code)">
          {{ l.label }}
        </button>
      </div>
      <button class="burger" :aria-expanded="open" :aria-label="t.menu" aria-controls="menu" @click="open = !open">
        <AppIcon :name="open ? 'close' : 'menu'" />
      </button>
    </div>
  </header>
</template>
