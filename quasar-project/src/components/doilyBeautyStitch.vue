<script setup>

    // IMPORTS

    // vue
    import { defineProps, computed } from 'vue'

    import { Plotter } from '@/engine/misc/graphics.js'

    const props = defineProps({
        link: Object
    })

    const linkSvgPath = computed(
        () => Plotter.getPathTxt(
            props.link.source.getVector(),
            props.link.target.getVector(),
            props.link.pathCommands
        )
    )

</script>

<template>
    <path
        :d="linkSvgPath"
        class="svg_link_glyph"
    />
</template>

<style>
    path.svg_link_glyph {
        stroke-width: 2px;
        stroke: black;
        stroke-linecap:round;
        fill: none;
    }
</style>