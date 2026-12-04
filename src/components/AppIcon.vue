<script setup>
import icons from './icons'
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[name]" /></svg>
</template>
