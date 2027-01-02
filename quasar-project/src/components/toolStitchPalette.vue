<script setup>

    // stores
    import { useMakeCrochetSelectionStore } from '@/stores/makeCrochetSelection.js'
    const makeCrochetSelection = useMakeCrochetSelectionStore()
    
    function changeSelection(index, selection) {
      if (selection.isLast || selection.isSelected) {
        alert ('select a new stitch type')
      }
      // TODO try after the news stitch - if it wa succesful , other wise skip that part
      makeCrochetSelection.currentPaletteSelection = index
    }
</script>

<template>
    <q-btn-group>
        <q-btn
            v-for="(s, index) in makeCrochetSelection.getCurrentPalette"
            square
            :label="s.stitchCode"
            :color="s.isSelected?'primary':'white'"
            :text-color="s.isSelected?'':'black'"
            :disable="s.isDisabled"
            size="lg"
            @click="changeSelection(index, s)"
        >
            <q-tooltip v-if="s.isLast">add another stitch type</q-tooltip>
            <q-tooltip v-if="s.isSelected">change selected stitch type</q-tooltip>
        </q-btn>
    </q-btn-group>
</template>