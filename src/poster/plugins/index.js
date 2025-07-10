import { usePlugin } from './helpers'
export { pluginMap, pluginWrap, pluginConstructorMap } from './helpers'

import pluginA from './pluginA'
import pluginB from './pluginB'

// usePlugin('pluginA', pluginA)
usePlugin('pluginB', pluginB)

