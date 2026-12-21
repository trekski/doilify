<script setup>
import MainGraph from './components/MainGraph.vue'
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

function reset() {
    alert('a')
}
</script>

<template>
  <div id="wrapper">
    <div style="position: absolute; right: 10px">v. 1.0.0</div>
    <MainGraph />

    <q-btn style ="position: absolute; bottom: 10px; left: 10px;" label="reset" color="primary" @click="reset"/>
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
