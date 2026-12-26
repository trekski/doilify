import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import { useDoilyGraphStore } from '@/stores/doilyGraph.js'

export const useNodeSelectionStore = defineStore(
    'nodeSelection',
    () => {
        
        // other stores

        const doilyGraph = useDoilyGraphStore()

        //state

        const selectedNodes = ref([])
    
        //gettters

        const selectableNodes = computed(
            () => doilyGraph.allNodes.filter(
                e => (e.id != liveNode.value.id & e.isLoopable & !e.isDeleted)
            )
        )
        const unselectedNodes = computed(
            () => selectableNodes.value.filter(
                e => !selectedNodes.value.includes(e)
            )
        )
        
        const liveNode = computed(
            () => (
                doilyGraph.liveNode
            )
        )
        // setters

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
        function removeNodeSelection(n) {
            let nodes = selectedNodes.value.filter(
                e => e.id != n.id
            )
            selectedNodes.value = nodes
            orderSelectedNodes()
        }   
        function deleteLastStitch() {
            let s = doilyGraph.liveNode.context
            s._nodes.forEach(
                e => {
                    removeNodeSelection(e)
                }
            )
            doilyGraph.unmakeStitch()
            s = doilyGraph.liveNode.context
            s._nodes.forEach(
                e => {
                    removeNodeSelection(e)
                }
            )   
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
            //state
            selectedNodes,
            // getters
            selectableNodes,
            unselectedNodes,
            liveNode,
            //setters
            toggleNodeSelection,
            orderSelectedNodes,
            removeNodeSelection,
            deleteLastStitch
        }

    }
)