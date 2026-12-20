<script setup>
import MockGraph from './components/MockGraph.vue'
// import MainGraph from '../components/MainGraph.vue'

// name ????
///name: 'App',

// componenets ???
// components: {
//     MainMenu: MainMenu,
//     ModalWindow: ModalWindow,
//     // MockGraph: MockGraph
//     MainGraph: MainGraph
// },

// data
// -- NONE --

// methods
// function makeStitch () {
//   this.$refs.MainGraph.$refs.graphDoily.makeStitch()
//   this.$refs.MainGraph.refocus()
// }

// function unmakeStitch () {
//   this.$refs.MainGraph.$refs.graphDoily.unmakeStitch()
//   this.$refs.MainGraph.refocus()
// }

</script>

<template>
  <div id="wrapper">
    <!-- where the doily graph will be displayed -->
    <div style="position: absolute; left: 60px">v. 1.0.0 d</div>

    <!-- <MainGraph
      ref="MainGraph"
      :app-state="appState"
      @stitch-selected="changeSelectedStitch"
    /> -->
    <MockGraph />
  </div>
</template>

<style>
#app {
  outline-offset: -1px;
  margin: 0px;
  padding: 0px;
  height: 100%;
}

html,
body {
  height: 100%;
  margin: 0px;
  font-family: sans-serif;
  --main-accent: orange;
  --main-accent-highlight: gold;
  --text-accent: white;
  --text-accent-highlight: DarkGoldenRod;
}

#wrapper {
  position: relative;
  outline-offset: -1px;
  height: 100vh;
  border: solid 1px black;
}

#wrapper .layer {
  position: absolute;
  top: 0px;
  left: 0px;
  outline-offset: -5px;
  width: 100%;
  height: 100%;
  background: #0005;
}
</style>
