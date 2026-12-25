import type { FeatureUI } from '@openresearcher/contracts'
import { experimentsUI } from '@openresearcher/feature-experiments/renderer'
import { ideasUI } from '@openresearcher/feature-ideas/renderer'
import { literatureUI } from '@openresearcher/feature-literature/renderer'
import { writingUI } from '@openresearcher/feature-writing/renderer'

/** Renderer side of every feature area. Same order as `workerModules`. */
export const uiModules: FeatureUI[] = [literatureUI, ideasUI, writingUI, experimentsUI]
