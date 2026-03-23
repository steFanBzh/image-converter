<!-- src/App.vue -->
<template>
  <div class="min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
    <div class="container mx-auto px-4 py-8 max-w-5xl">
      <!-- Header -->
      <header class="text-center mb-8">
        <div class="flex items-center justify-center space-x-2 mb-4">
          <img 
            src="/logo.png" 
            alt="Bash Lens" 
            class="h-25 w-auto"
          />
          <h1 class="text-3xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Image Converter
          </h1>
        </div>
        <p class="text-slate-600 max-w-2xl mx-auto">
          Convert your images to modern formats directly in your browser. 
          <span class="font-medium text-blue-600">No upload needed</span> - everything stays on your device.
        </p>
      </header>

      <!-- Settings Panel -->
      <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-6 border border-slate-200">
        <h2 class="text-lg font-semibold text-slate-800 mb-4 flex items-center">
          <span class="w-1 h-6 bg-blue-500 rounded-full mr-3"></span>
          Conversion Settings
        </h2>
        
        <div class="grid md:grid-cols-2 gap-6">
          <!-- Format Selection -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-3">
              Output Format
            </label>
            <div class="grid grid-cols-3 gap-3">
              <!-- JPEG -->
              <label class="relative">
                <input
                  type="radio"
                  v-model="format"
                  value="jpeg"
                  class="peer sr-only"
                >
                <div class="w-full p-3 rounded-xl border-2 transition-all cursor-pointer text-center
                            peer-checked:border-blue-500 peer-checked:bg-blue-50
                            border-slate-200 hover:border-slate-300">
                  <span class="text-xl block mb-1">📸</span>
                  <span class="font-medium text-sm">JPEG</span>
                  <p class="text-xs text-slate-500 mt-1">Best compatibility</p>
                </div>
              </label>

              <!-- PNG -->
              <label class="relative">
                <input
                  type="radio"
                  v-model="format"
                  value="png"
                  class="peer sr-only"
                >
                <div class="w-full p-3 rounded-xl border-2 transition-all cursor-pointer text-center
                            peer-checked:border-green-500 peer-checked:bg-green-50
                            border-slate-200 hover:border-slate-300">
                  <span class="text-xl block mb-1">🎨</span>
                  <span class="font-medium text-sm">PNG</span>
                  <p class="text-xs text-slate-500 mt-1">With transparency</p>
                </div>
              </label>

              <!-- WebP -->
              <label class="relative">
                <input
                  type="radio"
                  v-model="format"
                  value="webp"
                  class="peer sr-only"
                >
                <div class="w-full p-3 rounded-xl border-2 transition-all cursor-pointer text-center
                            peer-checked:border-purple-500 peer-checked:bg-purple-50
                            border-slate-200 hover:border-slate-300">
                  <span class="text-xl block mb-1">🌐</span>
                  <span class="font-medium text-sm">WebP</span>
                  <p class="text-xs text-slate-500 mt-1">Best balance</p>
                </div>
              </label>
            </div>
          </div>

          <!-- Quality Slider -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-3">
              Quality: <span class="text-blue-600 font-semibold">{{ quality }}%</span>
            </label>
            <div class="space-y-4">
              <input
                type="range"
                v-model.number="quality"
                min="1"
                max="100"
                class="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer
                       accent-blue-500"
              >
              <div class="flex justify-between text-xs text-slate-500">
                <span>Smaller file</span>
                <span>Better quality</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Input Formats Info - НОВО -->
        <div class="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <h3 class="text-sm font-semibold text-blue-800 mb-2 flex items-center">
            <span class="text-lg mr-2">📥</span>
            Supported Input Formats
          </h3>
          <div class="grid grid-cols-4 gap-2 text-xs">
            <span class="bg-white px-2 py-1 rounded text-slate-700 text-center">JPEG</span>
            <span class="bg-white px-2 py-1 rounded text-slate-700 text-center">PNG</span>
            <span class="bg-white px-2 py-1 rounded text-slate-700 text-center">WebP</span>
            <span class="bg-white px-2 py-1 rounded text-slate-700 text-center">GIF</span>
            <span class="bg-white px-2 py-1 rounded text-slate-700 text-center">BMP</span>
            <span class="bg-white px-2 py-1 rounded text-slate-700 text-center">TIFF</span>
            <span class="bg-white px-2 py-1 rounded text-slate-700 text-center">ICO</span>
            <span class="bg-white px-2 py-1 rounded text-slate-700 text-center">SVG</span>
          </div>
          <p class="text-xs text-slate-500 mt-2">
            * GIFs will be converted to static images (first frame only)
          </p>
        </div>

        <!-- Output Formats Info - ОБНОВЕНО -->
        <div class="mt-4 p-4 bg-purple-50 rounded-xl border border-purple-100">
          <h3 class="text-sm font-semibold text-purple-800 mb-2 flex items-center">
            <span class="text-lg mr-2">📤</span>
            Supported Output Formats
          </h3>
          <div class="grid grid-cols-3 gap-2 text-xs mb-2">
            <div class="bg-white p-2 rounded text-center">
              <span class="font-medium text-blue-600">JPEG</span>
              <p class="text-slate-500 text-xs mt-1">Best for photos</p>
            </div>
            <div class="bg-white p-2 rounded text-center">
              <span class="font-medium text-green-600">PNG</span>
              <p class="text-slate-500 text-xs mt-1">Preserves transparency</p>
            </div>
            <div class="bg-white p-2 rounded text-center">
              <span class="font-medium text-purple-600">WebP</span>
              <p class="text-slate-500 text-xs mt-1">Modern format, smaller files</p>
            </div>
          </div>
          <p class="text-xs text-slate-500 flex items-center">
            <span class="text-green-500 mr-1">✓</span> 
            All input formats can be converted to any output format
          </p>
        </div>

        <!-- Quick Stats -->
        <div v-if="stats.total > 0" class="mt-6 pt-6 border-t border-slate-200">
          <div class="grid grid-cols-4 gap-4 text-center">
            <div class="p-3 bg-slate-50 rounded-lg">
              <p class="text-2xl font-bold text-slate-800">{{ stats.total }}</p>
              <p class="text-xs text-slate-500">Total</p>
            </div>
            <div class="p-3 bg-green-50 rounded-lg">
              <p class="text-2xl font-bold text-green-600">{{ stats.converted }}</p>
              <p class="text-xs text-slate-500">Converted</p>
            </div>
            <div class="p-3 bg-blue-50 rounded-lg">
              <p class="text-2xl font-bold text-blue-600">{{ stats.pending }}</p>
              <p class="text-xs text-slate-500">Pending</p>
            </div>
            <div class="p-3 bg-purple-50 rounded-lg">
              <p class="text-2xl font-bold text-purple-600">{{ stats.savings }}%</p>
              <p class="text-xs text-slate-500">Saved</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Uploader Component -->
      <ImageUploader 
        @files-added="handleFilesAdded"
        :max-files="MAX_FILES"
        :max-total-size-mb="MAX_TOTAL_SIZE_MB"
        class="mb-6"
      />

      <!-- Error Display -->
      <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
        <div class="flex items-center space-x-2">
          <span class="text-xl">⚠️</span>
          <span>{{ error }}</span>
        </div>
      </div>

      <!-- Image List Component -->
      <ImageList 
        v-if="images.length"
        :images="images"
        :is-converting="isConverting"
        :format="format"
        @convert="convertAll"
        @download="downloadImage"
        @download-all="downloadAllAsZip"
        @remove="removeImage"
        @clear="clearAll"
      />

      <!-- Empty State -->
      <div v-if="!images.length" class="text-center py-16">
        <div class="text-6xl mb-4 opacity-30">📸</div>
        <h3 class="text-xl font-medium text-slate-400 mb-2">No images yet</h3>
        <p class="text-slate-400">Drag & drop or click to start converting</p>
      </div>

      <!-- Footer with format info -->
      <footer class="mt-12 text-center text-sm text-slate-400">
        <p>All processing happens in your browser using <span class="font-medium">compressorjs</span>. We never see your images.</p>
        <p class="mt-1">
          <span class="inline-block px-2 py-0.5 bg-slate-100 rounded">📥 JPEG, PNG, WebP, GIF, BMP, TIFF, ICO, SVG</span>
          <span class="mx-2">→</span>
          <span class="inline-block px-2 py-0.5 bg-slate-100 rounded">📤 JPEG, PNG, WebP</span>
        </p>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ImageUploader from './components/ImageUploader.vue'
import ImageList from './components/ImageList.vue'
import { useImageConverter } from './composables/useImageConverter'

const format = ref('webp')
const quality = ref(75)

const {
  images,
  isConverting,
  conversionProgress,
  error,
  addImages,
  convertAll,
  downloadImage,
  downloadAllAsZip,
  removeImage,
  clearAll,
  getStats,
  formatBytes,
  MAX_FILES,
  MAX_TOTAL_SIZE_MB
} = useImageConverter(format, quality)

const handleFilesAdded = (files) => {
  // Проверка за максимален брой файлове
  if (images.value.length + files.length > MAX_FILES) {
    error.value = `Maximum ${MAX_FILES} files allowed (you have ${images.value.length})`
    return
  }
  
  // Проверка за общ размер
  const currentTotal = images.value.reduce((sum, img) => sum + img.file.size, 0)
  const newTotal = files.reduce((sum, f) => sum + f.size, 0)
  const totalMB = (currentTotal + newTotal) / (1024 * 1024)
  
  if (totalMB > MAX_TOTAL_SIZE_MB) {
    error.value = `Total size would exceed ${MAX_TOTAL_SIZE_MB}MB (${totalMB.toFixed(1)}MB)`
    return
  }
  
  // Ако всичко е наред, добавяме файловете
  addImages(files)
  
  // Изчистваме грешката ако е имало такава
  error.value = null
}

const stats = computed(() => getStats())
</script>