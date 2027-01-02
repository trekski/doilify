import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import CrochetStitchFactory from '../engine/stitches/stitchFactory'

export const useMakeCrochetSelectionStore = defineStore(
    'makeCrochetSelection',
    () => {

        const selectedPalette = ref(['ch', 'sc', 'dc', 'slst'])

        const maxPaletteLen = 8

        const validSttichSypes =  CrochetStitchFactory.getAvailableClasses()

        const currentPaletteSelection = ref(0)

        function addToPalette(stitchCode = '', order = -1) {
            if (stitchCode == '' || order < 0 || order > maxPaletteLen) {
                console.log('cannot add this selection to palette')
                console.log('stitchCode : "' + stitchCode + '"')
                console.log('order : ' + order)
                return
            }
            if (!validSttichSypes.includes(stitchCode)) {
                console.log('cannot add this selection to palette')
                console.log('stitchCode : "' + stitchCode + '"')
                return
            }
            let i = selectedPalette.value.indexOf(stitchCode)
            if (i < 0) {
                selectedPalette.value[order] = stitchCode
                currentPaletteSelection.value = order
            } else {
                currentPaletteSelection.value = i
            }
        }

        const getCurrentPalette = computed(
            () => Array.from(
                { length: maxPaletteLen },
                (element, index) => {
                    return {
                        stitchCode : selectedPalette.value[index] || (index == selectedPalette.value.length ? '+' : '...'),
                        isSelected: index == currentPaletteSelection.value ,
                        isLast : index == selectedPalette.value.length,
                        isDisabled : index > selectedPalette.value.length
                    }
                }
            )
        )

        return {
            // state
            selectedPalette,
            currentPaletteSelection,
            // setters
            addToPalette,
            // getters
            getCurrentPalette
        }
    }
)