<script setup>

import { ref, computed } from 'vue'

import Vec2d from '../engine/misc/vector.js'

//data
const columns = ref(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q'])
const shiftX = ref(0)
const shiftY =  ref(0)
const scaleFactor =  ref(0)
const rotateFactor =  ref(0)
const baseShiftX = ref(document.documentElement.clientWidth / 2)
const baseShiftY = ref(document.documentElement.clientHeight / 2)
const isDragged = ref(false);

// computed
const graphScale = computed(
    () => 2 ** (scaleFactor.value / 100)
)
const graphRotate = computed(
  () => rotateFactor.value / 10
)

//methods
function dragStart () {
  isDragged.value = true
}
function dragStop () {
  isDragged.value = false
}
function dragPan (e) {
  if (!isDragged.value) return
  executePan(e.movementX, e.movementY)
}
function executePan (deltaX, deltaY) {
  // to apply correct shifts, we need to transfortm pointer coords
  // into the SVG-after-transformation coords.
  deltaX /= graphScale.value
  deltaY /= graphScale.value
  const rads = graphRotate.value / 360 * 2 * Math.PI
  shiftX.value += deltaX * Math.cos(rads) + deltaY * Math.sin(rads)
  shiftY.value += -deltaX * Math.sin(rads) + deltaY * Math.cos(rads)
}
function executeZoom (e) {
  let newZoom = scaleFactor.value
  newZoom += e.wheelDeltaY / 4
  newZoom = Math.min(400, Math.max(-400, newZoom))
  scaleFactor.value = newZoom
}

function dragPivot (e) {
      if (!isDragged.value) return
      const H = e.clientX - baseShiftX.value
      const V = e.clientY - baseShiftY.value
      const R = Math.sqrt(H * H + V * V)
      let deltaRotate = 0
      if (Math.abs(H) > Math.abs(V)) {
        // dragging happened closer to horizontal mid-axis
        deltaRotate = (H > 0) ? e.movementY : -e.movementY
      } else {
        // dragging happened closer to vertival mid-axis
        deltaRotate = (V > 0) ? -e.movementX : e.movementX
      }
      deltaRotate = deltaRotate * 650 / R
      let newRotate =  rotateFactor.value + deltaRotate
      newRotate = newRotate % 3600
      rotateFactor.value = newRotate
}
function executePivot (e) {
  let newRotate = rotateFactor.value
  newRotate += e.wheelDeltaY / 2
  rotateFactor.value = newRotate
}
</script>

<template>
  <svg
    id="graph"
    ref="defaultFocus"
    tabindex="0"
    @mousedown.middle="dragStart"
    @mouseup.middle="dragStop"
    @mouseleave="dragStop"
    @mousemove.exact="dragPan"
    @mousemove.shift="dragPivot"
    @mousewheel.exact="executeZoom"
    @mousewheel.shift="executePivot"
  >
    <g
      id="graphMover"
      :transform="`translate(${baseShiftX} ${baseShiftY}), scale(${graphScale}), rotate(${graphRotate}), translate(${shiftX} ${shiftY})`"
      @keydown="k"
    >
      <g
        v-for="row in 9"
        :key="row"
        @keydown="k"
      >
        <text
          v-for="(col, index) in columns"
          :key="index"
          :y="100*row-500"
          :x="index*100-850"
          @keydown="k"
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
    </g>
    <circle
      :cx="baseShiftX"
      :cy="baseShiftY"
      r="5"
      fill="blue"
    />
    <text
      x="100"
      y="100"
      style=" fill: #F00"
    >
  
    </text>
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
