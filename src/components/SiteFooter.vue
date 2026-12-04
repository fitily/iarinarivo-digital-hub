<script setup>
import AppIcon from './AppIcon.vue'
import { useI18n } from '@/composables/useI18n'
import { SOCIAL } from '@/config/site'

const { t } = useI18n()
</script>

<template>
  <footer>
    <div class="wrap">
      <div class="fi"><b>© {{ new Date().getFullYear() }} - IARINARIVO DIGITAL HUB</b><span>{{ t.footer.tag }}</span></div>
      <div class="soc">
        <a v-if="SOCIAL.facebook" class="fb" :href="SOCIAL.facebook" target="_blank" rel="noopener" :aria-label="t.footer.fbOn">
          <AppIcon name="facebook" />
        </a>
        <span v-else class="fb" :title="t.footer.fb" role="img" :aria-label="t.footer.fb"><AppIcon name="facebook" /></span>
        <a v-if="SOCIAL.linkedin" class="li" :href="SOCIAL.linkedin" target="_blank" rel="noopener" :aria-label="t.footer.liOn">
          <AppIcon name="linkedin" />
        </a>
        <span v-else class="li" :title="t.footer.li" role="img" :aria-label="t.footer.li"><AppIcon name="linkedin" /></span>
      </div>
    </div>
  </footer>
</template>
