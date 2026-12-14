<template>
  <div>
    <vue-finder id='vuefinder' :url='baseUrl' locale="sk" fullscreen :options="options"></vue-finder>
  </div>
</template>

<script setup>
/* global curoParams */
import {ref} from "vue";

let params = window.curoParams || {}
if (!params.baseUrl) params.baseUrl = 'http://localhost:3000/api/attachments/vuefinder/index'
const baseUrl = ref(params.baseUrl)

const options = {
  toolbar: {
    fullscreen: false,
    archive: false,
    darkMode: false
  },
  contextMenu: {
    archive: false
  },
  statusbar: {
    storage: false,
    locale: false,
    about: false
  }
}
</script>
