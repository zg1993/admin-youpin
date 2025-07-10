<template>
  <fragment v-if="type == 'orderNo'">
    <div class="one_line">
      <el-tag
        size="mini"
        style="font-size: 10px"
        v-if="order.parentId"
        effect="dark"
        type="danger"
      >
        续
      </el-tag>
      <el-tag
        size="mini"
        style="margin-right: 2px"
        :effect="order.platform == 1 ? 'danger' : 'warning'"
      >
        {{ platforms[order.platform] }}
      </el-tag>
      订单编号：
      <span
        v-copy="order.orderNo"
        class="hand name-color"
        :class="order.orderNo"
        >{{ order.orderNo }}
      </span>
    </div>
    <div style="font-size: 12px" v-if="order.startRentTime">
      创建时间：{{ order.createTime }}
    </div>
  </fragment>
  <fragment v-else-if="type == 'userInfo'">
    <div v-if="order.isAuth == 1 && order.idAuth == 1">
      <el-popover placement="top-start" width="300" trigger="hover">
        <div>
          <div>定位地址：{{ order.orderAddress }}</div>
          <div>收货地址：{{ order.sendUserAddress }}</div>
        </div>
        <span class="hand" slot="reference" style="color: #1e9fff"
          >{{ order.userName }}
        </span>
      </el-popover>
      {{ order.phone }}
      性别：{{ order.idCard ? getSex(order.idCard) : "未认证" }} 年龄：{{
        order.idCard ? getAge(order.idCard) : "未认证"
      }}
    </div>
    <div v-else>未认证</div>
    <div style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">
      {{ order.idCardAddress }}
    </div>
  </fragment>
  <fragment v-else-if="type == 'waitCollectionUserInfo'">
    <div>
      <span slot="reference">{{ order.name }} </span>
      ({{ order.sex }}) {{ order.phone }}
    </div>
    <div>{{ order.sendUserAddress }}</div>
  </fragment>
  <fragment v-else-if="type == 'collectionUserInfo'">
    <span class="hand" style="color: #1e9fff; margin-right: 10px"
      >{{ order.name }}
    </span>
    {{ order.phone }}
  </fragment>
  <fragment v-else-if="type == 'orders'">
    <div class="one_line">
      待审核<span style="color: #dd6161; font-size: 16px">{{
        order.examineOrders
      }}</span
      >单/已拒绝<span style="color: #dd6161; font-size: 16px">{{
        order.refuseOrders
      }}</span
      >单
    </div>
    <div class="one_line">
      <span
        >分期中<span style="color: #dd6161; font-size: 16px">{{
          order.rentingOrders
        }}</span
        >单</span
      >
      <span
        class="hand"
        style="color: #1e9fff; font-size: 13px; margin-left: 10px"
        @click="orderList(order)"
        >总订单{{ order.allOrders }}</span
      >
    </div>
  </fragment>
  <fragment v-else-if="type == 'goodsInfo'">
    <div class="one_line">
      <el-tag
        size="mini"
        style="margin-right: 5px"
        :effect="order.secondHand == 100 ? 'dark' : 'warning'"
        >{{ getSecondHandleTitle(order.secondHand) }}</el-tag
      >
      <el-popover
        placement="top-start"
        trigger="hover"
        :offset="100"
        popper-class="custom-popover"
      >
        <div style="display: flex; align-items: center; padding-right: 8px">
          <el-image
            v-if="order.photoCover"
            :src="compatibleUrl(order.photoCover)"
            style="height: 80px; width: 80px; margin-right: 4px"
          ></el-image>

          <span>{{ order.goodsTitle }}</span>
        </div>
        <span class="hand name-color" slot="reference" @click="goodsInfo"
          >{{ order.goodsTitle }}
        </span>
      </el-popover>
    </div>
    <div class="one_line">{{ order.specificationsTitle }}</div>
  </fragment>
  <fragment v-else-if="type == 'rentInfo'">
    <div>
      <!-- <el-tag
        size="mini"
        style="margin-right: 5px"
        effect="dark"
        :type="order.rentType == 1 ? '' : 'success'"
      >
        {{ order.rentInfoName }}
      </el-tag> -->
      <span style="margin-right: 5px">商品总价格: {{ order.totalPrice }}</span>
      <span>分期期数：</span
      ><span style="margin-right: 5px">{{ order.installmentsNumber }}</span>
      <span>每期金额：</span><span>{{ order.ismFirstMoney }}</span>
    </div>
    <div>
      <span style="margin-right: 5px"
        >每期周期：{{
          order.installmentsInterval == "month"
            ? "一个月"
            : order.installmentsInterval + "天"
        }}</span
      >
      <span style="margin-right: 5px"
        >增值服务费：{{ order.extraService }}</span
      >
    </div>
  </fragment>
  <fragment v-else-if="type == 'waitCollectionRentInfo'">
    <div>
      {{ getRentTypeTitle(order.goodsCombinationJson) }}
    </div>
    <div>
      <div class="one_line">
        {{ getSecondHandleTitle(order.secondHand) }}
        <span class="hand name-color" slot="reference" @click="goodsInfo"
          >{{ order.goodsTitle }}
        </span>
      </div>
      <div class="one_line">
        {{ getCombinationTitle(order.goodsCombinationJson) }}
      </div>
    </div>
  </fragment>
  <fragment v-else-if="type == 'depositMoney'">
    <div>
      <span
        >冻结额度：{{ order.amount }} 评估额度：{{
          order.assessmentAmount
        }}</span
      >
    </div>
    <div>
      <span
        >免押额度：{{ order.depositMoneyFree }} 二次押金：{{
          order.depositMoneySecond
        }}</span
      >
    </div>
  </fragment>
  <fragment v-else-if="type == 'note'">
    <div class="hand">
      <el-popover
        placement="top-start"
        title="最新备注"
        width="200"
        trigger="click"
      >
        <p>{{ order.note }}</p>
        <div style="text-align: center">
          <el-button type="primary" size="mini" @click="showNoteList(order)"
            >查看更多</el-button
          >
        </div>
        <span slot="reference">
          <el-link type="primary" class="note">{{ order.note }}</el-link>
        </span>
      </el-popover>
    </div>
  </fragment>
  <fragment v-else-if="type == 'danger'">
    <div>
      <span>风控：</span>
      <span
        :style="{
          color:
            order.verifyRecomment != ''
              ? order.verifyRecomment == '拒绝'
                ? 'red'
                : 'green'
              : '#666',
        }"
      >
        <span v-if="order.verifyRecomment != ''">
          {{ order.verifyRecomment }}
        </span>
        <span v-else> 暂无 </span>
        <el-popover
          v-if="order.verifyRecomment"
          placement="top-start"
          width="150"
          title="布尔风控建议"
          trigger="hover"
        >
          <div>
            <div>分值：{{ order.scoreNormExplain }}</div>
            <div>审核建议：{{ order.verifyRecomment }}</div>
            <div>押金建议：{{ order.suggestCash }}</div>
          </div>
          <span
            class="hand"
            slot="reference"
            :style="{
              color: order.verifyRecomment == '拒绝' ? 'red' : 'green',
            }"
          >
            <i
              class="el-icon-warning"
              style="font-size: 16px; margin-left: 2px"
            ></i>
          </span>
        </el-popover>
      </span>
      <span style="margin-left: 5px">征信：</span>
      <span
        :style="{
          color: ruleStatus != 0 ? (ruleStatus == 2 ? 'red' : 'green') : '#666',
        }"
      >
        <span v-if="ruleStatus != 0">
          建议{{ ruleStatus == 1 ? "通过" : "拒绝" }}
        </span>
        <span v-else> 暂无 </span>
        <el-popover
          v-if="ruleStatus != 0"
          placement="top-start"
          width="300"
          title="征信建议"
          trigger="hover"
        >
          <div>
            <div>分值：{{ order.score }}</div>
            <div>审核建议：{{ order.rules }}</div>
            <div>押金建议：{{ order.modelType }}</div>
          </div>
          <span class="hand" slot="reference" style="color: red">
            <i
              class="el-icon-warning"
              style="font-size: 16px; margin-left: 2px"
            ></i>
          </span>
        </el-popover>
      </span>
    </div>
    <div>
      <span>三址：</span>
      <span
        :style="{
          color: checkAddress()
            ? checkAddress() == 2
              ? 'green'
              : 'orange'
            : 'red',
        }"
      >
        {{
          checkAddress()
            ? checkAddress() == 2
              ? "低风险"
              : "中风险"
            : "高风险"
        }}
        <el-popover
          placement="top-start"
          width="400"
          title="三地风险"
          trigger="hover"
        >
          <div>
            <div>认证地址：{{ order.idCardAddress }}</div>
            <div>定位地址：{{ order.orderAddress }}</div>
            <div>收货地址：{{ order.sendUserAddress }}</div>
          </div>
          <span
            class="hand"
            slot="reference"
            :style="{
              color: checkAddress()
                ? checkAddress() == 2
                  ? 'green'
                  : 'orange'
                : 'red',
            }"
          >
            <i
              class="el-icon-warning"
              style="font-size: 16px; margin-left: 2px"
            ></i>
          </span>
        </el-popover>
      </span>
    </div>
  </fragment>
  <fragment v-else-if="type == 'distribute'">
    <div>
      <el-tag
        size="mini"
        style="margin-right: 5px"
        effect="dark"
        :type="order.examineFirst == 2 ? 'success' : 'danger'"
      >
        {{ order.examineFirst == 2 ? "一审已分配" : "一审未分配" }} </el-tag
      ><span>{{ showexamines(order.examine, 1) }}</span>
    </div>
    <div>
      <el-tag
        size="mini"
        style="margin-right: 5px"
        effect="dark"
        :type="order.examineSecond == 2 ? 'success' : 'danger'"
      >
        {{ order.examineSecond == 2 ? "二审已分配" : "二审未分配" }} </el-tag
      ><span>{{ showexamines(order.examine, 2) }}</span>
    </div>
  </fragment>
  <fragment v-else-if="type == 'sendUser'">
    <div>
      <span class="hand" style="color: #1e9fff">{{ order.sendUserName }} </span>
      <span>{{ order.sendUserPhone }} </span>
    </div>
    <div class="one_line">
      <span>收件地址：</span>
      <el-popover placement="top-start" trigger="hover">
        <div>
          {{ order.sendUserAddress }}
        </div>
        <span slot="reference">
          <span
            v-copy="order.sendUserAddress"
            class="hand name-color"
            :class="order.no + 'class'"
            >{{ order.sendUserAddress }}
          </span>
        </span>
      </el-popover>
    </div>
  </fragment>
  <fragment v-else-if="type == 'sendStatus'">
    <div style="display: flex; flex-direction: column">
      <div style="display: inline">
        <el-tag
          size="mini"
          style="margin-right: 5px"
          v-if="order.status == 5"
          type="danger"
          >待发货</el-tag
        >
        <el-tag
          size="mini"
          style="margin-right: 5px"
          v-else-if="order.status == 6"
          type="warning"
          >待收货</el-tag
        >
        <el-tag size="mini" style="margin-right: 5px" v-else>已收货</el-tag>
        <span v-if="order.status == 5"> 发货时间：{{ order.sendTime }}</span>
        <span v-else-if="order.status > 6"
          >签收时间：{{ order.receivingTime }}</span
        >
      </div>
      <div style="display: inline">
        <span v-if="order.status > 5" style="margin-right: 5px">{{
          order.sendExpressCompany
        }}</span>
        <span
          v-if="order.status > 5"
          class="hand"
          style="color: #1e9fff"
          @click="express(order.id)"
          >{{ order.sendExpressNo }} (点击查看物流)</span
        >
      </div>
    </div>
  </fragment>
  <fragment v-else-if="type == 'goodsSn'">
    <div style="display: flex; flex-direction: column">
      <span v-if="order.status >= 6">SN/IME: {{ order.goodsSn }}</span
      ><span v-if="order.goodsIme">/{{ order.goodsIme }}</span>
    </div>
  </fragment>
  <fragment v-else-if="type == 'remarks'">
    <el-popover
      placement="top-start"
      width="200"
      title="用户备注"
      trigger="hover"
    >
      <div>
        {{ order.remarks }}
      </div>
      <div
        slot="reference"
        class="hand"
        style="
          color: #1e9fff;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        "
      >
        {{ order.remarks }}
      </div>
    </el-popover>
  </fragment>
  <fragment v-else-if="type == 'statusInfo'">
    <div>
      应收第<span>{{ order.noPayOrderNumber }}</span
      >期<span
        v-if="
          order.statusOverdue == 1 &&
          order.days > 0 &&
          (order.billStatus == 1 || order.billStatus == 3)
        "
        >(<span style="color: red">已逾期{{ order.days }}天</span>)</span
      >
      账期：{{ order.noPayStartTime }} ~ {{ order.noPayEndTime }}
    </div>
    <div v-if="diffDayNumber(order.noPayStartTime) > 2">
      <span style="font-size: 16px; color: red; margin-right: 10px"
        >{{ diffDayNumber(order.noPayStartTime) - 1 }}天后到期</span
      >
      距离下期收租<span
        style="margin-left: 6px"
        v-html="diffDay(order.noPayStartTime)"
      ></span>
    </div>
    <div v-else-if="diffDayNumber(order.noPayStartTime) == 2">
      <span style="font-size: 16px; color: red; margin-right: 10px"
        >明日到期</span
      >
      距离下期收租
      <span
        style="margin-left: 2px"
        v-html="diffDay(order.noPayStartTime)"
      ></span>
    </div>
    <div v-else-if="diffDayNumber(order.noPayStartTime) == 1">
      <span style="font-size: 16px; color: red; margin-right: 10px"
        >今日到期</span
      >
      距离下期收租
      <span
        style="margin-left: 2px"
        v-html="diffDay(order.noPayStartTime)"
      ></span>
    </div>
    <div v-else-if="diffDayNumber(order.noPayStartTime) == 0">
      <span style="font-size: 16px; color: red; margin-right: 10px"
        >今日收租</span
      >
      距离下期收租
      <span
        style="margin-left: 2px"
        v-html="diffDay(order.noPayStartTime)"
      ></span>
    </div>
    <div v-else style="font-size: 16px; color: red">已逾期</div>
  </fragment>
  <fragment v-else-if="type == 'waitCollectionStatusInfo1'">
    <div>
      应收期数：第
      <span v-if="order.orderNumber > 0" style="font-weight: bold">{{
        order.orderNumber
      }}</span>
      <span v-else>{{ order.orderNumber }}</span>
      期&nbsp;&nbsp;&nbsp;&nbsp;收租时间：{{ order.startTime }}
    </div>
    <div>账单周期：{{ order.startTime }}~{{ order.endTime }}</div>
    <div>
      本次逾期：
      <span v-if="order.nowDays > 0" style="color: red; font-weight: bold">{{
        order.nowDays
      }}</span>
      <span v-else>{{ order.nowDays }}</span>
      天&nbsp;&nbsp;&nbsp;&nbsp;累计逾期：
      <span v-if="order.oldestDays > 0" style="color: red; font-weight: bold">{{
        order.oldestDays
      }}</span>
      <span v-else>0</span>
      天
    </div>
    <div>
      在租数量：
      <span v-if="order.rentingOrders > 0" style="font-weight: bold">{{
        order.rentingOrders
      }}</span>
      <span v-else>{{ order.rentingOrders }}</span>
      个&nbsp;&nbsp;&nbsp;&nbsp;本期租金：
      <span style="font-weight: bold">{{ order.money }}</span>
    </div>
  </fragment>
  <fragment v-else-if="type == 'waitCollectionStatusInfo'">
    <div>
      应收期数：第
      <span v-if="order.noPayNumber > 0" style="font-weight: bold">{{
        order.noPayNumber
      }}</span>
      <span v-else>{{ order.noPayNumber }}</span>
      期&nbsp;&nbsp;&nbsp;&nbsp;收租时间：{{ order.startTime }}
    </div>
    <div>账单周期：{{ order.startTime }}~{{ order.endTime }}</div>
    <div>
      本次逾期：
      <span v-if="order.nowDays > 0" style="color: red; font-weight: bold">{{
        order.nowDays
      }}</span>
      <span v-else>{{ order.nowDays }}</span>
      天&nbsp;&nbsp;&nbsp;&nbsp;累计逾期：
      <span v-if="order.oldestDays > 0" style="color: red; font-weight: bold">{{
        order.oldestDays
      }}</span>
      <span v-else>0</span>
      天
    </div>
    <div>
      在租数量：
      <span v-if="order.rentingOrders > 0" style="font-weight: bold">{{
        order.rentingOrders
      }}</span>
      <span v-else>{{ order.rentingOrders }}</span>
      个&nbsp;&nbsp;&nbsp;&nbsp;本期租金：
      <span style="font-weight: bold">{{ order.money }}</span>
    </div>
  </fragment>
  <fragment v-else-if="type == 'collectionRecordInfo'">
    <span v-if="order.noteTime">{{ order.noteTime }}：{{ order.note }}</span>
    <div v-if="order.noteTime">
      <el-button type="text" @click="showRecordList(order)"
        >更多催收记录</el-button
      >
    </div>
  </fragment>
  <fragment v-else-if="type == 'lease'">
    <span
      >{{
        Number.parseInt(order.noPayNumber) == 0
          ? order.lease
          : Number.parseInt(order.noPayNumber) - 1
      }}-{{ order.lease }}</span
    >
  </fragment>

  <fragment v-else-if="type == 'balanceDue'">
    <div v-if="order?.billOverdueDetail?.length > 0" class="balance_table">
      <table>
        <tr>
          <td>期数</td>
          <td>扣款时间</td>
          <td>已逾期天数</td>
          <td>欠款金额</td>
        </tr>
        <tr v-for="(item, index) in [...order?.billOverdueDetail]" :key="index">
          <td>第{{ item.orderNumber }}期</td>
          <td>{{ item.payTime }}</td>
          <td>
            <span class="red">{{ item.overdueDay }}</span> 天
          </td>
          <td>
            <span class="red">{{ formatMoney(item.overdueAmount) }}</span> 元
          </td>
        </tr>
      </table>
      <!-- <span>
          第<span style="color: red">{{ item.orderNumber }}</span
          >期（扣款日期：{{ item.payTime
          }}<span style="color: red"> 已逾期{{ item.overdueDay }}天</span>）
        </span>
        <br />
        <span
          >欠款金额：
          <span style="color: red">{{ formatMoney(item.overdueAmount) }}</span>
          元</span
        > -->
    </div>
    <!-- <div v-if="order.oldestOrderNumber">
      <span
        >从第<span style="color: red">{{ order.oldestOrderNumber }}</span
        >期开始(开始时间：{{ order.oldestTime }}
        <span style="color: red">已逾期{{ order.oldestDays }}天</span>)</span
      >
    </div>
    <div v-if="order.oldestOrderNumber">
      金额欠款：<span style="color: red">{{ order.noPayRentMoney }}</span>
      沟通<span style="color: red">{{ order.collN ? order.collN : 0 }}</span
      >次 <span v-if="order.lastTime">{{ order.collN }}催过</span>
    </div> -->
    <div v-else>暂无欠费</div>
  </fragment>
  <fragment v-else-if="type == 'collectNote'">
    <div>
      {{ order.lastNote }}
    </div>
    <div v-if="order.lastVoucher && order.lastVoucher != ''">
      <el-image-viewer
        v-if="showViewer"
        :on-close="
          () => {
            showViewer = false;
          }
        "
        :url-list="srcList"
      >
      </el-image-viewer>
      <span style="color: #1e9fff" class="hand" @click="viewImage()">
        查看催收附件
      </span>
    </div>
  </fragment>

  <fragment v-else-if="type == 'returnUser'">
    <div>
      <span class="hand" style="color: #1e9fff">{{ order.userName }} </span>
      <span>{{ order.phone }} </span>
    </div>
    <div class="one_line">
      <span>地址：</span>
      <el-popover placement="top-start" trigger="hover">
        <div>
          {{ order.idCardAddress }}
        </div>
        <span slot="reference">
          <span
            v-copy="order.idCardAddress"
            class="hand name-color"
            :class="order.no + 'class'"
            >{{ order.idCardAddress }}
          </span>
        </span>
      </el-popover>
    </div>
  </fragment>
  <fragment v-else-if="type == 'returnStatus'">
    <div style="display: flex; flex-direction: column">
      <div style="display: inline">
        <el-tag
          size="mini"
          style="margin-right: 5px"
          v-if="order.receivedStatus == 4"
          effect="warning"
          >待收货</el-tag
        >
        <el-tag size="mini" style="margin-right: 5px" v-else>已收货</el-tag>
        <span v-if="order.returnSendTime"
          >发货时间：{{ order.returnSendTime }}</span
        >
      </div>
      <div style="display: inline">
        <span v-if="order.status > 5" style="margin-right: 5px">{{
          order.receiveExpressCompany
        }}</span>
        <span
          v-if="order.status > 5"
          class="hand"
          style="color: #1e9fff"
          @click="express(order.id)"
          >{{ order.receiveExpressNo }} (点击查看物流)</span
        >
      </div>
    </div>
  </fragment>
  <fragment v-else-if="type == 'checkGoods'">
    <div style="display: flex; flex-direction: column">
      <div style="display: inline">
        <el-tag
          size="mini"
          style="margin-right: 5px"
          v-if="order.receivedStatus == 4"
          type="warning"
          effect="dark"
          >待收货</el-tag
        >
        <el-tag
          size="mini"
          style="margin-right: 5px"
          v-if="order.receivedStatus == 5"
          type="success"
          effect="dark"
          >已收货</el-tag
        >
        <el-tag
          size="mini"
          style="margin-right: 5px"
          v-if="order.receivedStatus == 6"
          type="danger"
          effect="dark"
          >拒收</el-tag
        >
        <span v-if="order.receivedStatus == 5"
          >签收时间：{{ order.receivedTime }}</span
        >
        <span v-if="order.receivedStatus == 6"
          >拒收时间：{{ order.receivedTime }}</span
        >
      </div>
      <div style="display: inline">
        <span
          v-if="
            (order.receiveSn != order.goodsSn ||
              order.goodsIme != order.receiveIme) &&
            order.receivedStatus == 6
          "
          style="color: #dd6161"
          ><i class="el-icon-warning"></i
        ></span>
        <span v-if="order.receivedStatus == 5 || order.receivedStatus == 6"
          >签收SN码：{{ order.receiveSn }}/{{ order.receiveIme }}</span
        >
      </div>
    </div>
  </fragment>
  <fragment v-else-if="type == 'channelName'">
    <div>
      {{ order.channelName }}
    </div>
  </fragment>
  <fragment v-else-if="type == 'status'">
    <div>
      <span
        style="color: red"
        v-if="
          (order.status == 2 || order.status == 3) &&
          order.rejectReason &&
          order.rejectReason != ''
        "
      >
        审核拒绝：{{ reason(order.rejectReason) }}
      </span>
      <span v-else>{{ statusInfo() }}</span>
    </div>
  </fragment>
  <fragment v-else-if="type == 'receivedNo'">
    <div
      class="one_line"
      v-if="order.receivedStatus == 5 || order.receivedStatus == 6"
    >
      <el-popover placement="top-start" trigger="hover">
        <div>
          <div>{{ order.receivedNo }}</div>
          <el-table
            :data="tableData"
            border
            style="width: 380px; margin-top: 10px"
          >
            <el-table-column prop="where" label="受损部位" width="120">
            </el-table-column>
            <el-table-column prop="info" label="详细描述" width="120">
            </el-table-column>
            <el-table-column prop="image" width="100" label="查看图片">
              <template slot-scope="scope">
                <div>
                  <el-button
                    size="mini"
                    type="primary"
                    v-if="scope.row.image"
                    style="margin-right: 5px"
                    icon="el-icon-view"
                    @click="viewImage2()"
                    >查看附件</el-button
                  >
                  <el-image-viewer
                    class="imageview"
                    v-if="showViewer2"
                    :on-close="
                      () => {
                        showViewer2 = false;
                      }
                    "
                    :url-list="[scope.row.image]"
                  >
                  </el-image-viewer>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div slot="reference" style="color: #1e9fff" class="hand">
          {{ order.receivedNo }}
        </div>
      </el-popover>
    </div>
  </fragment>
</template>

<script>
import { getAge, getGenderByIdNumber, formatMoney } from "../../util/util";
import {
  combinationTitle,
  packageName,
  leaseTypeTitle,
  secondHandTitle,
} from "../../util/order";
import {
  collection_record_list,
  order_express,
  order_list,
  order_note_list,
} from "./order_dialog";
import {
  calculateOrderBuyoutMoney,
  checkThreeAddress,
  examines,
} from "../../util/order";
import ElImageViewer from "element-ui/packages/image/src/image-viewer";
import { compatibleUrl } from "@/util/util";

export default {
  name: "orderListItem",
  props: {
    order: Object,
    scope: Object,
    type: String,
  },
  components: {
    ElImageViewer,
  },
  data() {
    return {
      formatMoney,
      compatibleUrl,
      tableData: [],
      ruleStatus: 0,
      showViewer: false,
      srcList: null,
      showViewer2: false,
      srcList2: null,
      platforms: { 1: "H5", 2: "支", 3: "平台", 4: "微", 5: "APP" },
    };
  },
  mounted() {
    this.order.rules = this.order.rules
      ? this.order.rules.replaceAll("REJECT", "拒绝")
      : "";
    this.ruleStatus = 0;
    if (this.order.rules && this.order.rules.length > 0) {
      this.ruleStatus = 1;
      if (this.order.rules.indexOf("拒绝") != -1) {
        this.ruleStatus = 2;
      }
    }
    if (this.order.json) {
      this.tableData = JSON.parse(this.order.json);
      console.log(this.tableData);
    }
  },
  methods: {
    reason(reason) {
      var data = reason.split(" =");
      if (data.length == 2) {
        if (this.strIsJSON(data[1])) {
          let obj = JSON.parse(data[1]);
          return obj.rspMsg + " 打分" + obj.score;
        }
        return data[1];
      } else {
        if (this.strIsJSON(reason)) {
          let obj = JSON.parse(reason);
          return obj.rspMsg + " 打分" + obj.score;
        }
      }
      return reason;
    },
    strIsJSON(str) {
      // 判断是否为字符串//
      if (typeof str == "string") {
        try {
          var obj = JSON.parse(str);
          if (typeof obj == "object") {
            return true;
          } else {
            return false;
          }
        } catch (e) {
          return false;
        }
      }
    },
    diffDayNumber(startTime) {
      var startDate = new Date();
      startDate.setHours(0);
      startDate.setMinutes(0);
      startDate.setSeconds(0);
      var endDate = new Date(startTime);
      endDate.setHours(0);
      endDate.setMinutes(0);
      endDate.setSeconds(0);
      var days =
        (endDate.getTime() - startDate.getTime()) / (1 * 24 * 60 * 60 * 1000);
      console.log(endDate, startDate, days);
      return Number.parseInt(Math.round(days));
    },
    diffDay(startTime) {
      let day = this.diffDayNumber(startTime);
      if (day > 0) {
        return (
          '还剩<span style="font-size: 16px;color: red">' + day + "</span>天"
        );
      }
      if (day == 0) {
        return (
          '还剩<span style="font-size: 16px;color: red">' + day + "</span>天"
        );
      }
      if (day < 0) {
        return (
          '已过去<span style="font-size: 16px;color: red">' +
          day * -1 +
          "</span>天"
        );
      }
    },
    statusInfo() {
      if (this.scope && this.scope.label) {
        return this.scope.label;
      }
      return "";
    },
    viewImage() {
      var Lists = this.order.lastVoucher.split(",");
      var list = [];
      for (const item of Lists) {
        list.push(this.order.domain + item);
      }
      this.srcList = list;
      this.showViewer = true;
    },
    viewImage2() {
      var list = [];
      list.push(this.tableData.image);
      this.srcList2 = list;
      this.showViewer2 = true;
    },
    getSex(cardNo) {
      return getGenderByIdNumber(cardNo);
    },
    getAge(cardNo) {
      return getAge(cardNo);
    },
    getSecondHandleTitle(val) {
      return secondHandTitle(val);
    },
    getCombinationTitle(val) {
      return combinationTitle(val);
    },
    getRentTypeTitle(val) {
      return packageName(val);
    },
    getLeaseTypeTitle(val, billingCycle) {
      var ss = leaseTypeTitle(val, billingCycle);
      return ss;
    },
    calculateOrderBuyoutMoney(order) {
      return calculateOrderBuyoutMoney(order);
    },
    showNoteList(order) {
      var fn = { start: this.start, end: this.end };
      order_note_list({ data: order, fn: fn });
    },
    showRecordList(order) {
      var fn = { start: this.start, end: this.end };
      collection_record_list({ data: order, fn: fn });
    },
    orderList(order) {
      var fn = { start: this.start, end: this.end };
      order_list({ data: order, key: "orderlst", fn: fn });
    },
    checkAddress() {
      return checkThreeAddress(this.order);
    },
    /**
     * 查看物流
     * @param order
     */
    express(orderId) {
      order_express({ data: orderId, key: "orderExpress", fn: null });
    },
    showexamines(data, type) {
      const examinesArray = examines(data);
      if (type == 1 && examinesArray.hasOwnProperty("1")) {
        return (
          "审核人：" +
          examinesArray["1"].userName +
          " " +
          examinesArray["1"].status
        );
      }
      if (type == 2 && examinesArray.hasOwnProperty("2")) {
        return (
          "审核人：" +
          examinesArray["2"].userName +
          " " +
          examinesArray["2"].status
        );
      }
      return "";
    },

    goodsInfo() {
      this.$router.push({
        path: "/goods/view/index",
        query: {
          goodsId: this.order.goodsId,
        },
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.one_line {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.note {
  text-overflow: -o-ellipsis-lastline;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
/* .custom-popover {
  margin-left: -180px;
} */
.balance_table {
  table {
    border-collapse: collapse;
    width: 100%;
    text-align: center;
    .red {
      color: red;
    }
    // 解决avue-crud插槽table元素hover时背景色问题
    tr {
      background: transparent;
    }
  }
}
</style>
