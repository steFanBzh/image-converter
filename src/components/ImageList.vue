<!-- src/components/ImageList.vue -->
<template>
  <div class="bg-white rounded-xl shadow-lg p-6">
    <!-- Header with stats and action buttons -->
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-semibold text-gray-800">
        Uploaded Images ({{ images.length }})
      </h2>
      
      <div class="space-x-2">
        <!-- Convert button - shown only if there are unconverted images -->
        <button
          v-if="hasConvertibleImages"
          @click="$emit('convert')"
          :disabled="isConverting"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {{ isConverting ? 'Converting...' : 'Convert All' }}
        </button>
        
        <!-- Download all as ZIP button -->
        <button
          v-if="hasConvertedImages"
          @click="$emit('download-all')"
          class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Download All (ZIP)
        </button>
        
        <!-- Clear button - resets the list -->
        <button
          v-if="images.length"
          @click="$emit('clear')"
          class="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
        >
          Clear All
        </button>
      </div>
    </div>

    <!-- Empty state -->
    <div v-if="!images.length" class="text-center py-12 text-gray-500">
      No images uploaded yet
    </div>

    <!-- Image list -->
    <div v-else class="space-y-4">
      <div
        v-for="image in images"
        :key="image.id"
        class="border rounded-lg p-4 hover:shadow-md transition-shadow"
      >
        <div class="flex items-start space-x-4">
          <!-- Thumbnail preview -->
          <div class="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
            <img
              v-if="image.originalUrl"
              :src="image.originalUrl"
              class="w-full h-full object-cover"
              :alt="image.file.name"
            />
            <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
              📷
            </div>
          </div>

          <!-- Image details -->
          <div class="flex-1 min-w-0">
            <!-- Filename -->
            <p class="font-medium text-gray-800 truncate">
              {{ image.file.name }}
            </p>
            
            <!-- Size information -->
            <div class="text-sm text-gray-500 space-y-1 mt-2">
              <p>Original: {{ formatBytes(image.originalSize) }}</p>
              <p v-if="image.convertedSize">
                Converted: {{ formatBytes(image.convertedSize) }}
                <span class="text-green-600 ml-2">
                  -{{ calculateSavings(image) }}%
                </span>
              </p>
            </div>
            
            <!-- Progress bar (shown during conversion) -->
            <div v-if="image.status === 'converting'" class="mt-2">
              <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  class="h-full bg-blue-500 transition-all duration-300"
                  :style="{ width: `${image.progress}%` }"
                />
              </div>
            </div>
            
            <!-- Error message -->
            <p v-if="image.status === 'error'" class="text-sm text-red-600 mt-2">
              ❌ Conversion failed
            </p>
          </div>
          
          <!-- Action buttons -->
          <div class="flex items-center space-x-2">
            <!-- Download individual image -->
            <button
              v-if="image.convertedUrl"
              @click="$emit('download', image)"
              class="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-full transition-colors"
              title="Download"
            >
              ⬇️
            </button>
            
            <!-- Remove individual image -->
            <button
              @click="$emit('remove', image.id)"
              class="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
              title="Remove"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// Props definition with TypeScript-like comments
const props = defineProps({
  // Array of image objects to display
  images: {
    type: Array,
    required: true
  },
  // Flag indicating if conversion is in progress
  isConverting: {
    type: Boolean,
    default: false
  }
})

// Events that this component can emit
const emit = defineEmits([
  'convert',     // Trigger conversion of all images
  'download',    // Download a single image
  'download-all', // Download all converted images as ZIP
  'clear',       // Clear the entire list
  'remove'       // Remove a specific image by ID
])

// Computed property: Are there any images that need conversion?
const hasConvertibleImages = computed(() => {
  return props.images.some(img => img.status === 'pending')
})

// Computed property: Are there any successfully converted images?
const hasConvertedImages = computed(() => {
  return props.images.some(img => img.status === 'done' && img.convertedUrl)
})

// Helper: Format bytes to human readable format (KB, MB)
const formatBytes = (bytes) => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// Helper: Calculate compression savings percentage
const calculateSavings = (image) => {
  if (!image.convertedSize) return 0
  const savings = ((image.originalSize - image.convertedSize) / image.originalSize) * 100
  return savings.toFixed(1)
}
</script>