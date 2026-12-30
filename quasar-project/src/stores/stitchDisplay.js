import { defineStore } from 'pinia'
import { computed } from 'vue'

import { useDoilyGraphStore } from '@/stores/doilyGraph.js'

export const useStitchDisplayStore = defineStore(
    'stitchDisplay',
    () => {

        // other stores

        const doilyGraph = useDoilyGraphStore()

        const printableLinks = computed(
            () => doilyGraph.allLinks.filter(
                e => (e.isPrintable & !e.isDeleted)
            )
        )
        
        return {
            printableLinks
        }

    }
)