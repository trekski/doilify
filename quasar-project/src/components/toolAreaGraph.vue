<script setup>

    // stores
    import { useNodeSelectionStore } from '@/stores/nodeSelection.js'
    const nodeSelection = useNodeSelectionStore()
    import { useDoilyGraphStore } from '@/stores/doilyGraph.js'
    const doilyGraph = useDoilyGraphStore()

</script>

<template>
    <g id="subLayer">
        <circle
            :cx="nodeSelection.liveNode.x"
            :cy="nodeSelection.liveNode.y"
           r = "25"
           fill="fuchsia"
           @click="doilyGraph.makeStitch([])"
        />
    </g>
</template>