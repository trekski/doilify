import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useGraphPositionStore = defineStore(
    'graphPosition',
    () => {

        //state
        const shiftX = ref(0)
        const shiftY =  ref(0)
        const scaleFactor = ref(140)
        const rotateFactor = ref(0)
        const baseShiftX = ref(document.documentElement.clientWidth / 2)
        const baseShiftY = ref(document.documentElement.clientHeight / 2)
        const isDragged = ref(false)
        const isMouseOver = ref(false)
        const mouseScreenX = ref(0)
        const mouseScreenY = ref(0)

        // computed
        const graphScale = computed(
            () => 2 ** (scaleFactor.value / 100)
        )
        const graphRotate = computed(
            () => rotateFactor.value / 10
        )
        const graphRotateRad = computed(
            () => rotateFactor.value / 3600 * 2 * Math.PI
        )
        const screenToGraph = computed(
            () => {
                let sx = mouseScreenX.value
                let sy = mouseScreenY.value
                sx -= baseShiftX.value
                sy -= baseShiftY.value 
                let x = sx * Math.cos(graphRotateRad.value)
                    + sy * Math.sin(graphRotateRad.value)
                let y = -sx * Math.sin(graphRotateRad.value)
                    + sy * Math.cos(graphRotateRad.value)
                x /= graphScale.value
                y /= graphScale.value
                x -= shiftX.value
                y -= shiftY.value
                return [x, y]
            }
        )
        const mouseGraphX = computed (
            () => screenToGraph.value[0]
        )
        const mouseGraphY = computed(
            () => screenToGraph.value[1]
        )

        // setters
        function resetGraph() {
            shiftX.value = 0
            shiftY.value = 0
            scaleFactor.value = 140
            rotateFactor.value = 0
            isDragged.value = false
            isMouseOver.value = false
        }

        return {
            shiftX,
            shiftY,
            scaleFactor,
            rotateFactor,
            baseShiftX,
            baseShiftY,
            isDragged,
            graphScale,
            graphRotate,
            graphRotateRad,
            isMouseOver,
            mouseScreenX,
            mouseScreenY,
            mouseGraphX,
            mouseGraphY,
            resetGraph 
        }
    }
)