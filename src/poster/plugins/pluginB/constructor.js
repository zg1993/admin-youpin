import { Widget } from 'poster/widgetConstructor'
import _merge from 'lodash/merge'
import { createHtmlStr } from 'poster/utils'

function codeGen(config) {
    return createHtmlStr({
        tag: 'div',
        style: {
            ...Widget.getPositionStyle(config.dragInfo), backgroundColor: 'rgba(255, 255, 255, 0)'
        },
        children: [
            {
                tag: 'input',
                value: config.wState.value,
                style: {
                    ...config.wState.style
                },
                attrs: config.wState.attrs
            }
        ]
    })
}

export default class PluginB extends Widget {
    constructor(configs) {
        const config = _merge({
            type: 'input',
            typeLabel: '输入',
            componentName: 'plugin-input',
            icon: 'el-icon-star-off',
            replicable: false,
            wState: {
                value: null,
                equalRatio:false,
                placeholderStyle: {
                    fontSize: '14',
                    letterSpacing: '0px',
                    color: '#888',
                    paddingLeft: '0px',
                    paddingTop: '0px',
                    fontStyle: '',
                },
                attrs: {
                    key: '',
                    placeholder: '这里是提示文字',
                    class: 'form' + Date.now(),
                    relName: '',
                },
                enCheck: true,
                isCheck: false,
                style: {
                    margin: '10px',
                    wordBreak: 'break-all',
                    color: '#000',
                    textAlign: 'center',
                    fontSize: '14px', // px
                    padding: 0, // px
                    borderColor: '#00000000',
                    borderWidth: 0, // px
                    outline: 'none',
                    width: 'calc(100% - 20px)',
                    height: 'calc(100% - 20px)',
                    borderStyle: 'solid',
                    lineHeight: '100%', // %
                    letterSpacing: 0, // %
                    backgroundColor: '#fff',
                    fontWeight: '',
                    fontStyle: '',
                    textDecoration: ''
                }
            },
            dragInfo: { w: 100, h: 40, x: 0, y: 0, rotateZ: 0 }, // 组件的位置、大小、旋转角度
        }, configs)
        console.log(configs)
        super(config)
        this._codeGen = codeGen
    }
}
