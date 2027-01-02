import { defineStore } from 'pinia'
import { ref } from 'vue'

import { useDoilyGraphStore } from '@/stores/doilyGraph.js'
import { useNodeSelectionStore } from '@/stores/nodeSelection.js'
import { useMakeCrochetSelectionStore } from '@/stores/makeCrochetSelection.js'    

export const useCrochetToolStore = defineStore(
    'crochetTool',
    () => {

        // other stores
        const nodeSelection = useNodeSelectionStore()
        const doilyGraph = useDoilyGraphStore()
        const makeCrochetSelection = useMakeCrochetSelectionStore()

        function createNewStitch() {
            return 0
            // TODO
            // check what type is selcted
            // check if we have nough nodes selected
            // - if possibe:
            //   - make the stitch usind DoilyGraph
            //   - only if LMB:
            //     - clear the seleted stitches quue
            //   - only if RMB
            //     - if selectedqueue.len > 1
            //       - clear queue
            //     - otherwise
            //       pass
            //   - otherwise
            //     - pass
            // - otherwise
            //   - log error / display pop-up using quasar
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