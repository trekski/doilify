<script setup>

import { ref } from 'vue'

const columns = ref(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q'])

</script>

<template>
    <g
        v-for="row in 9"
        :key="row"
    >
        <text
          v-for="(col, index) in columns"
          :key="index"
          :y="100*row-500"
          :x="index*100-850"
        >
          {{ col }}:{{ row }}
        </text>
     </g>
    <circle
        cx="0"
        cy="0"
        r="10"
        fill="red"
    />
</template>