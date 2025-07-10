import { NofityTypeEnum } from "@/const/enum.js";

// let notificationAudio = null;
// let notificationAudioOrder = null;

const fileDict = {
  [NofityTypeEnum.ORDER]: require("@/assets/mp3/notice.mp3"),
  [NofityTypeEnum.TELE]: require("@/assets/mp3/notice-common.ogg"),
};

const audioDict = {
  [NofityTypeEnum.ORDER]: null,
  [NofityTypeEnum.TELE]: null,
};

// 初始化音频（必须在用户交互后调用）
export function initAudio(msgType) {
  if (!audioDict[msgType]) {
    const audioSrc = fileDict[msgType];
    audioDict[msgType] = new Audio(audioSrc);

    audioDict[msgType].volume = 0.5; // 设置默认音量
  }
}

export async function preloadAudio() {
  Object.values(NofityTypeEnum).forEach(async (val) => {
    await preload(val);
  });
}
// 预加载音频（静音播放一次）
async function preload(msgType) {
  // let audioEle = audioDict[msgType];
  // console.log("---audio preload", msgType);
  if (!audioDict[msgType]) initAudio(msgType);
  try {
    audioDict[msgType].volume = 0; // 静音
    // console.log(notificationAudio);
    await audioDict[msgType].play();
    audioDict[msgType].pause();
    audioDict[msgType].currentTime = 0; // 重置播放位置
    audioDict[msgType].volume = 1; // 恢复音量
  } catch (err) {
    console.warn("音频预加载失败:", msgType, err);
    console.warn("音频预加载失败 audioEle:", audioDict[msgType]);
    audioDict[msgType].volume = 1;
  }
}

// 播放通知音
export function playNotificationSound(msgType) {
  //   console.log("-playNotificationSound: ", notificationAudio?.volume);
  // console.log("-playNotificationSound: ", msgType);
  // console.log("-----play sound:", audioDict[msgType]);
  if (!audioDict[msgType]) initAudio(msgType);
  try {
    audioDict[msgType].currentTime = 0; // 确保每次重新播放
    audioDict[msgType].play().catch((err) => {
      console.warn("播放失败，可能需要用户交互:", err);
    });
  } catch (err) {
    console.error("播放出错:", err);
  }
}
