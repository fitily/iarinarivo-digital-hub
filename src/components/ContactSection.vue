<script setup>
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { useI18n } from '@/composables/useI18n'
import { CONTACT as c } from '@/config/site'

const { t } = useI18n()
const maps = computed(() => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.mapsQuery))
</script>

<template>
  <section id="contact" aria-labelledby="ct">
    <div class="wrap cgrid">
      <div>
        <div class="eye">{{ t.contact.eyebrow }}</div>
        <h2 id="ct">{{ t.contact.title }}</h2>
      </div>
      <div class="ct">
        <a class="c" :href="maps" target="_blank" rel="noopener" :title="t.contact.map">
          <div class="ic"><AppIcon name="pin" /></div><b>{{ t.contact.address }}</b><span class="v">{{ c.address }}</span>
        </a>
        <a class="c" :href="'tel:' + c.phone">
          <div class="ic"><AppIcon name="phone" /></div><b>{{ t.contact.phone }}</b><span class="v">{{ c.phoneLabel }}</span>
        </a>
        <a class="c" :href="'mailto:' + c.email">
          <div class="ic"><AppIcon name="mail" /></div><b>{{ t.contact.email }}</b><span class="v">{{ c.email }}</span>
        </a>
        <a class="c" :href="'https://wa.me/' + c.whatsapp" target="_blank" rel="noopener">
          <div class="ic"><AppIcon name="chat" /></div><b>{{ t.contact.wa }}</b><span class="v">{{ c.phoneLabel }}</span>
        </a>
      </div>
    </div>
  </section>
</template>
