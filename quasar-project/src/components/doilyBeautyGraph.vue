<script setup>

    // stores
    import { useStitchDisplayStore } from '@/stores/stitchDisplay.js'
    const stitchDisplay = useStitchDisplayStore()

    // components
    import DoilyBeautyStitch from '@/components/doilyBeautyStitch.vue';

</script>

<template>

    <g>
        <line
            v-for="(link, index) in stitchDisplay.printableLinks"
            v-if="false"
            :key="index"
            :x1="link.source.x"
            :y1="link.source.y"
            :x2="link.target.x"
            :y2="link.target.y"
            class="basic_link_glyph"
        />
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