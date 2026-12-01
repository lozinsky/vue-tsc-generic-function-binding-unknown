<script setup lang="ts" generic="T">
defineProps<{
  value: T;
  map: (value: T) => T;
  onChange: (value: T) => void;
}>();
</script>

<template>
  <div />
</template>
