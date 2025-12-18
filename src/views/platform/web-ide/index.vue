<template>
  <iframe :src="ideUrl" width="100%" height="100%" frameborder="0"></iframe>
</template>

<script>
import {getToken} from "@/utils/auth";

export default {
  data() {
    return {
      ideUrl: ''
    };
  },
  mounted() {
    this.ideUrl = import.meta.env.VITE_APP_BASE_API + '/web-ide/index.html?token=' + getToken()
  },
  methods: {}
}
</script>
<style scoped>
iframe {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
}
</style>

