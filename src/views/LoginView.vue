<script setup lang="ts">
const { t: $t } = useI18n();
</script>

<template>
  <div class="border max-w-xl mx-auto p-4">
    <DraggableContainer :header="$t('login.freqtradeBotLogin')">
      <BotLogin ref="loginForm" />
    </DraggableContainer>
  </div>
</template>
