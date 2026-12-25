<script setup>

// stores
import { useNodeSelectionStore   } from '@/stores/nodeSelection.js'
const nodeSelection = useNodeSelectionStore()

</script>

<template>
    <g id="node_selection_layer">
        <circle
            v-for="(node, index) in nodeSelection.selectableNodes"
            :key="index"
            :cx="node.x"
            :cy="node.y"
            class="nodeSelector"
            :class="{selected : nodeSelection.selectedNodes.includes(node)}"
            r="4"
            @click="nodeSelection.toggleNodeSelection(node)"
        />
    </g>
</template>

<style scoped>
    circle.nodeSelector {fill: gray; fill-opacity: 0%; stroke-width: 2px; stroke: blue; stroke-opacity: 0%;}
    circle:hover {stroke: cyan;  stroke-opacity: 100%;     }
    circle.selected {fill :blue; fill-opacity: 70%; stroke-opacity: 0%;}
    circle.selected:hover {fill :cyan; fill-opacity: 70%;}
</style>