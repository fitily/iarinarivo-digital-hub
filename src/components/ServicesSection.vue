<script setup>
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const selected = ref(0)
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

      <div class="grid" role="tablist">
        <button v-for="(s, i) in t.services.items" :key="i" class="card" :class="{ on: selected === i }"
                role="tab" :aria-selected="selected === i" aria-controls="detail" @click="selected = i">
          <div class="ic"><AppIcon :name="s.icon" /></div>
          <h3>{{ s.name }}</h3>
          <p>{{ s.short }}</p>
          <span class="more">{{ t.services.more }} <AppIcon name="arrow" /></span>
        </button>
      </div>

      <transition name="fade" mode="out-in">
        <div id="detail" :key="selected + t.services.items[selected].name" class="detail"
             role="tabpanel" aria-live="polite">
          <h3>{{ t.services.items[selected].name }}</h3>
          <p>{{ t.services.items[selected].long }}</p>
        </div>
      </transition>
    </div>
  </section>
</template>
