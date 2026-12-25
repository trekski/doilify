<script setup>

// vue
import { onMounted} from 'vue'

// stores
import { useDoilyGraphStore } from '@/stores/doilyGraph.js'
const doilyGraph = useDoilyGraphStore()

// HOOKS

onMounted(
   () =>{
    doilyGraph.initiateGraph()
    doilyGraph.makeStitch()
    doilyGraph.makeStitch()
    doilyGraph.makeStitch()
    doilyGraph.makeStitch()
    doilyGraph.initiateGraph()
  }
)

</script>

<template>
    <g id="technical_layer">
      <line 
        v-for="(link, index) in doilyGraph.allLinks"
        :key="index"
        :x1="link.source.x"
        :y1="link.source.y"
        :x2="link.target.x"
        :y2="link.target.y"
        stroke="lightgray"
        stroke-width="1px"
      />
      <circle
        v-for="(node, index) in doilyGraph.allNodes"
        :key="index"
        :cx="node.x"
        :cy="node.y"
        r="1"
        fill="green"
      />
    </g>

</template>

