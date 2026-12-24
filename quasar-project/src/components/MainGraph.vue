<script setup>

// IMPORTS

// vue
import { ref, onMounted} from 'vue'

// components
import MockGraph from '@/components/MockGraph.vue'

// stores
import { useGraphPositionStore } from '@/stores/graphPosition'
const graphPositionStore = useGraphPositionStore()

// const shiftX = ref(0)
// const shiftY =  ref(0)
// const scaleFactor =  ref(0)
// const rotateFactor =  ref(0)
// const baseShiftX = ref(document.documentElement.clientWidth / 2)
// const baseShiftY = ref(document.documentElement.clientHeight / 2)
// const isDragged = ref(false);

// computed
// const graphScale = computed(
//     () => 2 ** (scaleFactor.value / 100)
// )
// const graphRotate = computed(
//   () => rotateFactor.value / 10
// )

// STATE

const showDebug = ref(false) // show the debug graph or not?

// METHODS

function dragStart () {
  graphPositionStore.isDragged = true
}
function dragStop () {
  graphPositionStore.isDragged = false
}
function dragPan (e) {
  if (!graphPositionStore.isDragged) return
  executePan(e.movementX, e.movementY)
}
function executePan (deltaX, deltaY) {
  // to apply correct shifts, we need to transfortm pointer coords.
  // into the SVG-after-transformation coords.
  deltaX /= graphPositionStore.graphScale
  deltaY /= graphPositionStore.graphScale
  const rads = graphPositionStore.graphRotate / 360 * 2 * Math.PI
  graphPositionStore.shiftX += deltaX * Math.cos(rads) + deltaY * Math.sin(rads)
  graphPositionStore.shiftY += -deltaX * Math.sin(rads) + deltaY * Math.cos(rads)
}
function scrollZoom (e) {
  let newZoom = graphPositionStore.scaleFactor
  newZoom += e.wheelDeltaY / 4
  newZoom = Math.min(400, Math.max(-400, newZoom))
  graphPositionStore.scaleFactor = newZoom
}

function dragPivot (e) {
      if (!graphPositionStore.isDragged) return
      const H = e.clientX - graphPositionStore.baseShiftX
      const V = e.clientY - graphPositionStore.baseShiftY
      const R = Math.sqrt(H * H + V * V)
      let deltaRotate
      if (Math.abs(H) > Math.abs(V)) {
        // dragging happened closer to horizontal mid-axis
        deltaRotate = (H > 0) ? e.movementY : -e.movementY
      } else {
        // dragging happened closer to vertival mid-axis
        deltaRotate = (V > 0) ? -e.movementX : e.movementX
      }
      deltaRotate = deltaRotate * 650 / R
      let newRotate =  graphPositionStore.rotateFactor + deltaRotate
      newRotate = newRotate % 3600
      graphPositionStore.rotateFactor = newRotate
}

function scrollPivot (e) {
  let newRotate = graphPositionStore.rotateFactor
  newRotate += e.wheelDeltaY
  newRotate = newRotate % 3600
  graphPositionStore.rotateFactor = newRotate
}

function adjsutBase() {
  graphPositionStore.baseShiftX = document.documentElement.clientWidth / 2
  graphPositionStore.baseShiftY = document.documentElement.clientHeight / 2
}

function startTrackMouse () {
  graphPositionStore.isMouseOver = true
  console.log("start track")
}

function endTrackMouse () {
  graphPositionStore.isMouseOver = false
  console.log("end track")
}

function trackMouse(e) {
  // const screenX =  e.offsetX - graphPositionStore.baseShiftX 
  // const ScreenY= e.offsetY - graphPositionStore.baseShiftY
  // const rads = graphPositionStore.graphRotate / 360 * 2 * Math.PI
  // let graphX = screenX * Math.cos(rads) + ScreenY * Math.sin(rads)
  // let graphY = - screenX * Math.sin(rads) + ScreenY * Math.cos(rads)
  // graphX /= graphPositionStore.graphScale
  // graphY /= graphPositionStore.graphScale
  // graphPositionStore.mouseX = graphX
  // graphPositionStore.mouseY = graphY
  graphPositionStore.mouseScreenX = e.offsetX
  graphPositionStore.mouseScreenY = e.offsetY
}
// HOOKS

onMounted(
   () => {window.addEventListener('resize', adjsutBase)}
)

</script>

<template>
  <svg
    id="graph"
    ref="defaultFocus"
    tabindex="0"
    
    @mousedown="dragStart"
    @mouseup="dragStop"

    @mousemove.exact="dragPan"
    @mousemove="trackMouse"
    @mousemove.shift="dragPivot"

    @mousewheel.exact="scrollZoom"
    @wheel.exact="scrollZoom"
    @mousewheel.shift="scrollPivot"
    @wheel.shift="scrollPivot"

    @mouseover="startTrackMouse"
    @mouseleave="endTrackMouse"

  >
    <!--- items included in graphMover will follow the pan/zoom/pivot commands-->
    <g
      id="graphMover"
      :transform="`
        translate(
          ${graphPositionStore.baseShiftX}
          ${graphPositionStore.baseShiftY}
          )
        ,scale(${graphPositionStore.graphScale})
        ,rotate(${graphPositionStore.graphRotate})
        ,translate(
          ${graphPositionStore.shiftX}
          ${graphPositionStore.shiftY}
        )
      `"
    >
      <g v-if="showDebug">
        <circle v-if="graphPositionStore.isMouseOver"
          :cx="graphPositionStore.mouseGraphX - 10"
          :cy="graphPositionStore.mouseGraphY - 10"
          r="10"
          fill="lime"
        />
       <MockGraph />
      </g>
    </g>
    <!-- items shown on top of the Mover will be fixed to screen-->
    <g v-if="showDebug" id="debug">
      <circle
        :cx="graphPositionStore.baseShiftX"
        :cy="graphPositionStore.baseShiftY"
        r="5"
        fill="blue"
      />
      <text
        x="100"
        y="100"
        style=" fill: #aaa"
        v-if="showDebug"
      >
        <tspan x="100">debug</tspan>
        <tspan x="100" dy="25">{{ graphPositionStore.mouseScreenX }} : {{ graphPositionStore.mouseScreenY }}</tspan>
        <tspan x="100" dy="25">graph
        {{ graphPositionStore.mouseGraphX }}</tspan>
      </text>
    </g>
  </svg>
</template>


<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>

  #graph {
    outline: solid 1px red;
    outline-offset: -1px;
    width: 100%;
    height: 100%;
    position: absolute;
    touch-action: none;
  }

  #graph text {
    font: bold 30px sans-serif;
    font-family: courier;
    fill: gray;
    stroke-width: 0px;
    -webkit-user-select: none; /* Safari */
    -moz-user-select: none; /* Firefox */
    -ms-user-select: none; /* IE10+/Edge */
    user-select: none; /* Standard */
  }

</style>
