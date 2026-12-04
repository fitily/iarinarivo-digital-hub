<script setup>
import AppIcon from './AppIcon.vue'
import { useI18n } from '@/composables/useI18n'
import { scrollToId } from '@/utils/scroll'
import landscape from '@/assets/images/landscape.jpg'

const { t } = useI18n()
</script>

<template>
  <section class="hero" aria-labelledby="h1">
    <!-- Photo d'arrière-plan (décorative) + voile bleu pour la lisibilité -->
    <img class="hero-bg" :src="landscape" alt="" width="1600" height="759" fetchpriority="high" />
    <div class="hero-overlay" aria-hidden="true"></div>

    <div class="wrap hero-content">
      <div>
        <h1 id="h1">{{ t.hero.l1 }}<span>{{ t.hero.l2 }}</span></h1>
        <p>{{ t.hero.text }}</p>
        <div class="btns">
          <button class="btn f" @click="scrollToId('services')">{{ t.hero.cta1 }} <AppIcon name="arrow" /></button>
          <button class="btn" @click="scrollToId('about')">{{ t.hero.cta2 }} <AppIcon name="down" /></button>
        </div>
      </div>
    </div>
  </section>
</template>