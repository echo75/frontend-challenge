import { setupWorker } from 'msw/browser'
import { spaceXHandlers } from './handlers/spacex';


export const worker = setupWorker(...spaceXHandlers)
