import leftSide from './leftSide'
import widget from './widget'
import PluginB from './constructor'
import widgetControl from './widgetControl'
import bottomBar from './bottomBar'
import extendSideBar from './extendSideBar'

export default {
    leftSide: {
        icon: 'el-icon-edit-outline',
        name: '表单控件',
        component: leftSide
    },
    widget: {
        component: widget,
        constructor: PluginB
    },
    controlPanel: {
        component: widgetControl
    },
    bottomBar: {
        component: bottomBar
    },
    extendSideBar: {
        // icon: 'el-icon-edit-outline',
        // name: '表单控件',
        component: extendSideBar
    }
}
