<script setup>

    // stores
    import { useStitchDisplayStore } from '@/stores/stitchDisplay.js'
    const stitchDisplay = useStitchDisplayStore()

    // components
    import DoilyBeautyStitch from '@/components/doilyBeautyStitch.vue';

</script>

<template>

    <g>
        <DoilyBeautyStitch
            v-for="(link, index) in stitchDisplay.printableLinks"
            :key="index"
            :link="link"
        />
    </g>

</template>

<style>
    line.basic_link_glyph {
        stroke-width: 3px;
        stroke: black;
        stroke-linecap:round;
    }
</style>