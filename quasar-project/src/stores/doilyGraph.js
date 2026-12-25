import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import CrochetStitchFactory from '../engine/stitches/stitchFactory'
import * as d3 from 'd3'

export const useDoilyGraphStore = defineStore(
    'doilyGraph',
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

        //setters

        function initiateGraph() {
            if (stitches.value.length > 0) return
            let s = CrochetStitchFactory.getNewObject('origin', 'doily')
            s.crochet()
            stitches.value.push(s)
            refreshSimulation()
            liveNode.value = s.getLastLoop()
        }

        function refreshSimulation() {
            if (simulationIsLive.value !== true) return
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

        function reheatSimulation() {
            simulation.value.alpha(1).restart()
        }

        function makeStitch(targetLoops = []) {
            let s = CrochetStitchFactory.getNewObject(
                'ch', // TO DO: chagne this to a value from AppState store later!!!!!
                'doily' // TO DO: the stitche's context. not really used. refactor this ?
            )
            s.crochet(
                liveNode.value,
                targetLoops
            )
            stitches.value.push(s)
            liveNode.value = s.getLastLoop()
            refreshSimulation()
        }

        function unmakeStitch() {
            if (stitches.value.length <= 1) return
            simulation.value.stop()
            let s = stitches.value.pop()
            liveNode.value = stitches.value.at(-1).getLastLoop()
            refreshSimulation()
            s.apoptose()
        }
        
        // we're done

        return {
            // state
            stitches,
            simulation,
            simulationIsLive,
            liveNode,
            // getters
            allNodes,
            allLinks,
            printableLinks,
            // methods
            initiateGraph,
            refreshSimulation,
            reheatSimulation,
            makeStitch,
            unmakeStitch
        }
    }
    
)