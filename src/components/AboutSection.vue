<script setup>
import AppIcon from './AppIcon.vue'
import { useI18n } from '@/composables/useI18n'
import boy from '@/assets/images/boy.jpg'

const { t } = useI18n()
</script>

<template>
  <section id="about" aria-labelledby="ab">
    <div class="wrap about">
      <div class="intro">
        <img class="intro-bg" :src="boy" :alt="t.alt.boy" loading="lazy" width="1600" height="900" />
        <div class="intro-text">
          <div class="eye">{{ t.about.eyebrow }}</div>
          <h2 id="ab">{{ t.about.title }}</h2>
          <p class="t">{{ t.about.text }}</p>
        </div>
      </div>
      <div class="pill">
        <div v-for="p in t.about.pillars" :key="p.icon" class="pi">
          <div class="ic"><AppIcon :name="p.icon" /></div>
          <div><h3>{{ p.title }}</h3><p>{{ p.text }}</p></div>
        </div>
      </div>
    </div>
  </section>
</template>
