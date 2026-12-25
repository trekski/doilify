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
        const selectedNodes=ref([])
        const simulationIsLive=ref(true)

        //computed

        const allNodes = computed(
            () => stitches.value.reduce(
                (accumulator, currStitch) => accumulator.concat(currStitch._nodes),
                []
            )
        )
        const selectableNodes = computed(
            () => allNodes.value.filter(
                e => (e.isLoopable & !e.isDeleted)
            )
        )
        const unselectedNodes = computed(
            () => selectableNodes.value.filter(
                e => !selectedNodes.value.includes(e)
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
            selectedNodes.value.push(s.getLastLoop())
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

        function makeStitch() {
            let s = CrochetStitchFactory.getNewObject(
                'ch', // TO DO: chagne this to a value from AppState store later!!!!!
                'doily' // TO DO: the stitche's context. not really used. refactor this ?
            )
            s.crochet(
                liveNode.value,
                selectedNodes.value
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

        function toggleNodeSelection (n) {
            if (selectedNodes.value.includes(n)) {
                selectedNodes.value = selectedNodes.value.filter(
                    e => e.id !== n.id
                )
            } else {
                selectedNodes.value.push(n)
            }
            orderSelectedNodes()
        }

        function orderSelectedNodes () {
            let orderedNodes = selectedNodes.value
            orderedNodes.sort(
                (firstNode, secondNode) => {
                    let x1 = firstNode.context.ordinal
                    let x2 = secondNode.context.ordinal
                    if (x1 === undefined || x2 === undefined) return undefined
                    if (x1 !== x2) return (x2 - x1)
                    x1 = firstNode.ordinal
                    x2 = secondNode.ordinal
                    if (x1 === undefined || x2 === undefined) return undefined
                    return (x2 - x1)
                }
            )
            selectedNodes.value = orderedNodes
        }
        
        // we're done

        return {
            // state
            stitches,
            simulation,
            simulationIsLive,
            liveNode,
            selectedNodes,
            // getters
            allNodes,
            selectableNodes,
            unselectedNodes,
            allLinks,
            printableLinks,
            // methods
            initiateGraph,
            refreshSimulation,
            reheatSimulation,
            makeStitch,
            unmakeStitch,
            toggleNodeSelection
        }
    }
    
)