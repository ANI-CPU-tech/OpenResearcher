import type { FeatureModule } from '@openresearcher/contracts'
import { experimentsModule } from '@openresearcher/feature-experiments/worker'
import { ideasModule } from '@openresearcher/feature-ideas/worker'
import { literatureModule } from '@openresearcher/feature-literature/worker'
import { writingModule } from '@openresearcher/feature-writing/worker'

/** Worker side of every feature area. Never import this from the renderer: it reaches the database. */
export const workerModules: FeatureModule[] = [
  literatureModule,
  ideasModule,
  writingModule,
  experimentsModule,
]
