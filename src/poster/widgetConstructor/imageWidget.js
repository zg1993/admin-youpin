import Widget from './widget'
import _merge from 'lodash/merge'
import { createHtmlStr } from 'poster/utils'

function codeGen(config) {
    var isLink = false
    if (config?.wState?.interaction?.isLink) {
        isLink = true
    }
    var conf = {
        tag: 'image',
        attrs: {
            ...config.wState.attrs, src: config.wState.src
        },
        style: {
            ...Widget.getPositionStyle(config.dragInfo)
        }
    }
    console.log(conf)
    if (isLink){
        if (conf.attrs.class){
            conf.attrs.class = conf.attrs.class + ' cursor';
        }else{
            conf.attrs.class = 'cursor';
        }
    }
    return createHtmlStr(conf)
}

// 图片Widget
export default class ImageWidget extends Widget {
    constructor(config) {
        config = _merge({
            type: 'image',
            typeLabel: '图片',
            componentName: 'image-widget',
            icon: 'el-icon-picture',
            lock: false,
            visible: true,
            wState: {
                equalRatio: false,
                rate: 0,
                attrs: {
                    class: 'rect' + Date.now()
                },
                interaction: {
                    isLink: false,
                    linkUrl: '',
                    linkPlaceholder: '请输入url',
                    params: []
                },
                src: ''
            }
        }, config)
        super(config)
        this._codeGen = codeGen
    }
}
