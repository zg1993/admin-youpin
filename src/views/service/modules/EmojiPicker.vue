<template>
  <div class="emoji-grid">
    <span
      v-for="(emoji, index) in emojis"
      :key="index"
      @click="$emit('select', emoji)"
      class="emoji-item"
      >{{ emoji }}</span
    >
  </div>
</template>

<script>
export default {
  data() {
    return {
      emojis: [
        "😀",
        "😃",
        "😄",
        "😁",
        "😆",
        "😅",
        "😂",
        "🤣",
        "😊",
        "😇",
        "🙂",
        "🙃",
        "😉",
        "😌",
        "😍",
        "🥰",
        "😘",
        "😗",
        "😙",
        "😚",
        "😋",
        "😛",
        "😝",
        "😜",
        "🤪",
        "🤨",
        "🧐",
        "🤓",
        "😎",
        "🤩",
        "🥳",
        "😏",
      ],
    };
  },
};
</script>

<style scoped>
.emoji-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 5px;
  padding: 10px;
}

.emoji-item {
  font-size: 20px;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s;
}

.emoji-item:hover {
  transform: scale(1.2);
}
</style>
