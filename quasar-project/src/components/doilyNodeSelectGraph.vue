<script setup>

// stores
import { useNodeSelectionStore } from '@/stores/nodeSelection.js'
const nodeSelection = useNodeSelectionStore()

</script>

<template>
    <g id="node_selection_layer">
        <circle
            v-for="node in nodeSelection.selectableNodes"
            :key="node.id"
            :cx="node.x"
            :cy="node.y"
            class="nodeSelector"
            :class="{selected : nodeSelection.selectedNodes.includes(node)}"
            r="4"
            @click="nodeSelection.toggleNodeSelection(node)"
        />
        <circle
            :key="nodeSelection.liveNode.id"
            :cx="nodeSelection.liveNode.x"
            :cy="nodeSelection.liveNode.y"
            class="nodeDeleter"
            r=4
            @click="nodeSelection.deleteLastStitch()"
        />
    </g>
</template>

<style scoped>
    circle.nodeSelector {
        fill-opacity: 0%;
        stroke-width: 2px;
        stroke-opacity: 0%;
    }
    circle.nodeSelector:hover {
        stroke: cyan;
        stroke-opacity: 100%;
    }
    circle.selected {
        fill :blue;
        fill-opacity: 70%;
        stroke-opacity: 0%;
    }
    circle.selected:hover {
        fill :cyan;
        fill-opacity: 70%;
    }
    circle.nodeDeleter {
        fill-opacity: 0%;
        stroke-width: 2px;
        stroke-opacity: 0%;
    }
    circle.nodeDeleter:hover {
        fill :red;
        fill-opacity: 70%;
    }
</style>