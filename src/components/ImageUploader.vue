<!-- src/components/ImageUploader.vue -->
<template>
  <div
    class="relative bg-white rounded-2xl shadow-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden"
    :class="[
      isDragging 
        ? 'border-blue-500 bg-blue-50/50 scale-[1.02]' 
        : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50/50'
    ]"
    @dragover.prevent="handleDragOver"
    @dragleave.prevent="handleDragLeave"
    @drop.prevent="handleDrop"
    @click="triggerFileInput"
  >
    <!-- Hidden file input -->
    <input
      ref="fileInput"
      type="file"
      multiple
      accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
      class="hidden"
      @change="handleFileSelect"
    >

    <!-- Content -->
    <div class="relative p-12 text-center">
      <div class="text-7xl mb-6 transform transition-transform duration-300"
           :class="{ 'scale-110': isDragging }">
        {{ isDragging ? '📂' : '📸' }}
      </div>
      
      <h3 class="text-2xl font-bold text-slate-800 mb-2">
        <span v-if="isDragging">Drop to upload</span>
        <span v-else>Drop images anywhere</span>
      </h3>
      
      <p class="text-slate-500 mb-6">
        or <span class="text-blue-600 font-medium hover:text-blue-700">browse</span> to select files
      </p>
      
      <div class="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
        <span class="flex items-center space-x-1">
          <span class="text-lg">📊</span>
          <span>Max files: {{ maxFiles }}</span>
        </span>
        <span class="flex items-center space-x-1">
          <span class="text-lg">💾</span>
          <span>Max total: {{ maxTotalSizeMB }}MB</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  maxFiles: { type: Number, default: 15 },
  maxTotalSizeMB: { type: Number, default: 75 }
})

const emit = defineEmits(['files-added'])

const fileInput = ref(null)
const isDragging = ref(false)

const handleDragOver = () => {
  isDragging.value = true
}

const handleDragLeave = () => {
  isDragging.value = false
}

const handleDrop = (e) => {
  isDragging.value = false
  const files = Array.from(e.dataTransfer.files)
  processFiles(files)
}

const handleFileSelect = (e) => {
  const files = Array.from(e.target.files)
  processFiles(files)
  e.target.value = ''
}

const processFiles = (files) => {
  // Filter only image files
  const imageFiles = files.filter(file => file.type.startsWith('image/'))
  const nonImageCount = files.length - imageFiles.length
  
  if (nonImageCount > 0) {
    console.warn(`${nonImageCount} non-image file(s) were skipped`)
  }
  
  // Filter by file size - 25MB max per file
  const MAX_FILE_SIZE = 25 * 1024 * 1024 // 25MB
  const validFiles = imageFiles.filter(file => file.size <= MAX_FILE_SIZE)
  
  const tooLargeCount = imageFiles.length - validFiles.length
  if (tooLargeCount > 0) {
    console.warn(`${tooLargeCount} file(s) were too large (max 25MB)`)
  }
  
  // ⚠️ ВАЖНО: MAX_FILES и MAX_TOTAL_SIZE_MB идват от props
  // Нямаме достъп до images.value тук, защото сме в дете компонент
  // Проверките за брой и размер ще се правят в parent компонента
  
  // Emit valid files - parent-ът ще проверява за лимити
  if (validFiles.length > 0) {
    emit('files-added', validFiles)
  }
}

const triggerFileInput = () => {
  fileInput.value?.click()
}
</script>