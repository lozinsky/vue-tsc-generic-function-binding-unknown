<script setup lang="ts">
import Comp from './Comp.vue';

const identity = <T,>(value: T) => value;

function onChange(value: number) {}
</script>

<template>
  <Comp :value="1" :map="identity" :onChange="onChange" />
</template>
