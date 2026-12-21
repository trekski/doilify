import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useGraphPositionStore = defineStore(
    'graphPosition',
    () => {

        //state
        const shiftX = ref(0)
        const shiftY =  ref(0)
        const scaleFactor =  ref(0)
        const rotateFactor =  ref(0)
        const baseShiftX = ref(document.documentElement.clientWidth / 2)
        const baseShiftY = ref(document.documentElement.clientHeight / 2)
        const isDragged = ref(false)

        // computed
        const graphScale = computed(
            () => 2 ** (scaleFactor.value / 100)
        )
        const graphRotate = computed(
            () => rotateFactor.value / 10
        )

        return {
            shiftX,
            shiftY,
            scaleFactor,
            rotateFactor,
            baseShiftX,
            baseShiftY, 
            isDragged,
            graphScale,
            graphRotate     
        }
    }
)