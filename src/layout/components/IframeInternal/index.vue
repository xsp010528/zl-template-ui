<template>
   <div>
      <i-frame v-model:src="url"></i-frame>
   </div>
</template>

<script setup>
import iFrame from '@/components/iFrame/index.vue'
import { ref } from 'vue';
import {useRoute} from "vue-router";

const route = useRoute();

const url = ref(import.meta.env.VITE_APP_BASE_API + route.meta.linkUrl);
</script>
