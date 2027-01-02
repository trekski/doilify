<script setup>

// IMPORTS

// compnents
import MainGraph from './components/MainGraph.vue'
import toolStitchPalette from '@/components/toolStitchPalette.vue'

// stores
import { useGraphPositionStore } from '@/stores/graphPosition'
const graphPositionStore = useGraphPositionStore()

// METHODS

// function makeStitch () {
//   this.$refs.MainGraph.$refs.graphDoily.makeStitch()
//   this.$refs.MainGraph.refocus()
// }

// function unmakeStitch () {
//   this.$refs.MainGraph.$refs.graphDoily.unmakeStitch()
//   this.$refs.MainGraph.refocus()
// }

function resetGraph() {
    graphPositionStore.resetGraph()
}

</script>

<template>

  <div id="wrapper">
    <div style="position: absolute; right: 10px">v. 1.0.0</div>
    <MainGraph />

    <q-btn style ="position: absolute; bottom: 10px; left: 10px;" label="reset" color="primary" @click="resetGraph"/>

    <toolStitchPalette style="position: absolute; bottom: 20px; right: 50%; translate: 50% 0%"/>
  </div>

</template>

<style>

#app {
  outline-offset: -1px;
  margin: 0px;
  padding: 0px;
  height: 100%;
}

#wrapper {
  position: relative;
  outline-offset: -1px;
  height: 100vh;
  border: solid 1px black;
}

</style>
