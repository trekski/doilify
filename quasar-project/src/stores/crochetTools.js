import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import { useDoilyGraphStore } from '@/stores/doilyGraph.js'
import { useNodeSelectionStore } from '@/stores/nodeSelection.js'
    

export const useCrochetToolStore = defineStore(
    'crochetTool',
    () => {

        // other stores
        const nodeSelection = useNodeSelectionStore()
        const doilyGraph = useDoilyGraphStore()

        function createNewStitch() {
            return 0
        }

        // state
        const stitchType = ref('ch')

        return {
            // state
            stitchType,
            // methods
            createNewStitch
        }
    }
)