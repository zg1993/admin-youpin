<template>
  <div style="width: 100%;height: 100%">
    <poster-editor />
  </div>
</template>

<script>
  import posterEditor from '../../poster/index'
  export default {
    components: {posterEditor},
    name: "",
    data() {
      return {
        id:0,
      }
    },
    methods: {

    },
  }
</script>

<style scoped>

</style>
