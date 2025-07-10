import store from '@/store'
import { saveAs } from 'file-saver'
import { createDom, domToImg, base64ToBlob } from 'poster/utils'
import {refused} from "../../api/order/order";

/**
 * 0 H5 ， 1 支付宝， 2微信
 * @param type
 */
function getUrl(channelId,type = 1){
  //0拉黑，1 审核拒绝并拉黑
  var form = {};
  refused(this.form).then(res => {
    console.log(res.data.data)
    this.$message("驳回成功")
    this.isShow = false
  });
}

/**
 * @returns {WidgetItem[]}
 */
function getAllWidgets() {
    return store.state.poster.posterItems
}

function createH5() {
    const channelCode = store.state.poster.channelCode;
    const allWidgets = getAllWidgets()
    const background = store.state.poster.background
    const backgroundHtml = background._codeGen(background)
    const canvasSize = store.state.poster.canvasSize
    let bodyInnerHtml = ''
    console.log(allWidgets)
    let classInfo = ''
    let jsMethod = ''
    allWidgets.forEach(item => {
        if (!item.visible) {
            return
        }
        if (item.wState?.attrs?.class) {
            classInfo = classInfo + '\r\n .' + item.wState.attrs.class + '::-webkit-input-placeholder{color: ' + item?.wState.placeholderStyle?.color + ' !important;\n' +
                'font-size: ' + item?.wState.placeholderStyle?.fontSize + 'px !important;}'
        }
        if (item._codeGen) {
            bodyInnerHtml += item._codeGen(item, 'h5') || ''
        } else if (process.env.NODE_ENV !== 'production') {
            console.warn(`类型为${item.type}的组件的构造函数未实现"_codeGen"方法`)
        }
        var par = [];
        if (item.wState?.interaction && item.wState?.interaction.isLink && item.wState?.interaction.linkUrl) {
            if(item.wState?.interaction.params) {
                for (const param of item.wState?.interaction.params) {
                    if (param.wState?.isCheck) {
                        par.push(param.wState.attrs.class)
                    }
                }
            }
            jsMethod = jsMethod + "\r\n go('" + item.wState?.attrs?.class + "','" + item.wState?.interaction.linkUrl + "'," + JSON.stringify(par) + ')';
        }
    })
    var html = (background?.wState.isSolid) ? bodyInnerHtml : (backgroundHtml) + bodyInnerHtml
    var appid = process.env.VUE_APP_APP_ID;
    html = html + '<div id="channelCode" data="'+channelCode+'"></div><div id="appid" data="'+appid+'"></div>'
    var finalHtmlCode = htmlTemplate
        .replace(
            '#{containerPaddingTop}#',
            `${canvasSize.height * 100 / canvasSize.width}%`
        )
        .replace(
            '#{containerInnerHtml}#',
            html
        )
    if (background?.wState.isSolid && background?.wState.style?.backgroundColor) {
        finalHtmlCode = finalHtmlCode.replace('#{bodyStyle}#', 'body{background-color: ' + background?.wState.style?.backgroundColor + '}')
    }

    if (classInfo.length > 0) {
        finalHtmlCode = finalHtmlCode.replace('#{viewStyle}#', classInfo)
    }
    finalHtmlCode = finalHtmlCode.replace('#{js}#', jsMethod)
    return finalHtmlCode;
}

const htmlTemplate = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>`+process.env.VUE_APP_TITLE+`</title><style>*{ padding:0;margin:0;}.cursor{cursor:pointer;}#container{overflow:hidden;width:100%;height:0;position:absolute;padding-top:#{containerPaddingTop}#}#{bodyStyle}##{viewStyle}#</style></head>
<body><div id="container">#{containerInnerHtml}#</div></body>
<script type="text/javascript" src="//leytton.gitee.io/simjq/releases/simJQ-2.2.min.js"></script>
<script type="text/javascript">
function go(clazz,url,params){
if(!url){
alert("跳转链接为空");
}
$('.'+clazz).click(function() {
   var parmDatas = ''
   for(param of params) {
        var data = $('.'+param).val();
        var key = $('.'+param).attr('key');
        if (!data||data==''||data.length == 0){
            var name = $('.'+param).attr('relname');
            alert("请填写"+name)
            return;
        }
        if(key){
            parmDatas = parmDatas + "&";
            parmDatas = parmDatas+key+"="+data
        }
    }
   var channelCode = $('#channelCode').attr('data');
   var appid = $('#appid').attr('data');
   window.location.href="alipays://platformapi/startapp?appId="+appid+"&page=pages/home/home&query="+encodeURIComponent("code="+channelCode+(parmDatas.length>1?parmDatas:''));
});
}
</script>
<script type="text/javascript">#{js}#</script></html>`

export default class ExportService {

    static createH5() {
        return createH5();
    }

    static exportH5() {
        var h = createH5();
        const htmlBolb = new Blob([h], { type: 'text/html' })
        saveAs(htmlBolb, 'index.html')
    }

    static exportPoster() {
        const allWidgets = getAllWidgets()
        const background = store.state.poster.background
        const backgroundHtml = background._codeGen(background, 'poster')
        const canvasSize = store.state.poster.canvasSize
        let bodyInnerHtml = ''
        allWidgets.forEach(item => {
            if (!item.visible) {
                return
            }
            if (item._codeGen) {
                bodyInnerHtml += item._codeGen(item) || ''
            } else if (process.env.NODE_ENV !== 'production') {
                console.warn(`类型为${item.type}的组件的构造函数未实现"_codeGen"方法`)
            }
        })
        const containerNode = createDom({
            tag: 'div',
            style: {
                position: 'absolute',
                width: canvasSize.width + 'px',
                height: canvasSize.height + 'px'
            }
        })
        const backgroundNode = document.createElement('div')
        const bodyInnerNode = document.createElement('div')
        backgroundNode.innerHTML = backgroundHtml
        bodyInnerNode.innerHTML = bodyInnerHtml
        containerNode.appendChild(backgroundNode)
        containerNode.appendChild(bodyInnerNode)
        // document.body.appendChild(containerNode)
        domToImg(containerNode, { width: canvasSize.width, height: canvasSize.height }).then(res => {
            saveAs(base64ToBlob(res.src), 'poster.png')
        })
    }
}
