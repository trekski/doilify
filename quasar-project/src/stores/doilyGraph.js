import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { CrochetStitchFactory } from '@/engine/stitches/stitchFactory.js'
import * as d3 from 'd3'

export const useGraphPositionStore = defineStore(
    'graphPosition',
    () => {

        //state
        
        const stitches = ref([])
        const simulation = ref(d3
            .forceSimulation()
            .velocityDecay(0.05)
            .alphaMin(0.00000001)
            .force(
            'charge',
            d3.forceManyBody()
                .strength(-0.2)
                .distanceMin(5)
                .distanceMax(50)
            )
        )
        const liveNode =ref(Object)
        const selectedNodes=ref([])
        const simulationIsLive=ref(true)

        //computed

        const allNodes = computed(
            () => stitches.value.reduce(
                (accumulator, currStitch) => accumulator.concat(currStitch._nodes),
                []
            )
        )
        const allLinks = computed(
            () => stitches.value.reduce(
                (accumulator, currStitch) => accumulator.concat(currStitch._links),
                []
            )
        )
        const printableLinks = computed( 
            () => allLinks.value.filter(
                e => (e.isPrintable & !e.isDeleted)
            )
        )
        const selectableNodes = computed(
            allNodes.value.filter(
                e => (e.isLoopable & !e.isDeleted)
            )
        )
        const unselectedNodes = computed(
            selectableNodes.value.filter(
                e => !selectedNodes.value.includes(e)
            )
        )

        //setterss

        function initiateGraph() {
            if (stitches.value.length > 0) return
            let s = CrochetStitchFactory.getNewObject('origin', 'doily')
            s.crochet()
            stitches.value.push(s)
            refreshSimulation()
            liveNode.value = s.getLastLoop()
            selectedNodes.value.push(s.getLastLoop())
        }

        function refreshSimulation () {
            if (simulationLive !== true) return
            simulation.value
                .nodes(allNodes.value)
                .force(
                    'link',
                    d3.forceLink(allLinks.value)
                    .distance(d => d.getLen())
                )
            .alpha(1)
            .restart()
        }
        
        // we're done

        return {
            stitches,
            simulation,
            simulationIsLive,
            liveNode,
            allNodes,
            selectableNodes,
            selectedNodes,
            unselectedNodes,
            allLinks,
            printableLinks,
            initiateGraph,
            refreshSimulation
        }
    }
    
)