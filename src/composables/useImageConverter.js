// src/composables/useImageConverter.js
import { ref } from 'vue'
import * as imageConversion from 'image-conversion'

export function useImageConverter(format, quality) {
  const images = ref([])
  const isConverting = ref(false)
  const conversionProgress = ref(0)
  const error = ref(null)

  const MAX_FILES = 50
  const MAX_TOTAL_SIZE_MB = 750

  // Get MIME type based on selected format
  const getMimeType = (fmt) => {
    switch (fmt) {
      case 'jpeg':
      case 'jpg':
        return 'image/jpeg'
      case 'png':
        return 'image/png'
      case 'webp':
        return 'image/webp'
      default:
        return 'image/webp' // Default to webp
    }
  }

  // Universal converter using image-conversion
  const convertImage = async (image, index, total) => {
    try {
      image.status = 'converting'
      image.progress = 0

      console.log(`Converting ${image.file.name} to ${format.value}...`)

      const qualityValue = quality.value / 100
      const mimeType = getMimeType(format.value)
      
      const convertedBlob = await imageConversion.compress(image.file, {
        quality: qualityValue,
        type: mimeType
      })

      image.convertedBlob = convertedBlob
      image.convertedUrl = URL.createObjectURL(convertedBlob)
      image.convertedSize = convertedBlob.size
      image.status = 'done'
      image.progress = 100

      // Update overall progress
      const completed = images.value.filter(img => img.status === 'done').length
      conversionProgress.value = (completed / total) * 100

      console.log(`Converted: ${(image.originalSize/1024).toFixed(2)}KB → ${(image.convertedSize/1024).toFixed(2)}KB`)

    } catch (err) {
      console.error('Conversion error:', err)
      image.status = 'error'
      image.error = err.message
    }
  }

  const addImages = (files) => {
    const newImages = files.map(file => ({
      id: Math.random().toString(36).substring(7),
      file,
      originalUrl: URL.createObjectURL(file),
      status: 'pending',
      progress: 0,
      originalSize: file.size
    }))
    images.value.push(...newImages)
  }

  const convertAll = async () => {
    isConverting.value = true
    error.value = null
    conversionProgress.value = 0
    
    const pendingImages = images.value.filter(img => img.status === 'pending')
    const total = pendingImages.length

    if (total === 0) {
      isConverting.value = false
      return
    }

    for (let i = 0; i < pendingImages.length; i++) {
      await convertImage(pendingImages[i], i, total)
    }

    isConverting.value = false
    conversionProgress.value = 100
  }

  const downloadImage = (image) => {
    if (!image.convertedBlob) return

    const link = document.createElement('a')
    link.href = URL.createObjectURL(image.convertedBlob)
    link.download = `${image.file.name.split('.')[0]}.${format.value}`
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 100)
  }

  // src/composables/useImageConverter.js

// src/composables/useImageConverter.js

// src/composables/useImageConverter.js

const downloadAllAsZip = async () => {
  try {
    error.value = null
    console.log('Creating ZIP file...')
    
    const JSZip = (await import('jszip')).default
    const zip = new JSZip()
    
    // Филтрираме само конвертираните снимки
    const convertedImages = images.value.filter(img => img.convertedBlob)
    
    console.log(`Found ${convertedImages.length} converted images`)
    
    if (convertedImages.length === 0) {
      error.value = 'No converted images to download'
      return
    }
    
    // Добавяме файловете с оригиналните им имена
    for (let i = 0; i < convertedImages.length; i++) {
      const img = convertedImages[i]
      
      if (!img.convertedBlob) {
        console.warn(`Image ${img.file.name} has no blob, skipping`)
        continue
      }
      
      // Вземаме оригиналното име без разширението
      const baseName = img.file.name.split('.').slice(0, -1).join('.')
      
      // Ако няма точка в името (файл без разширение)
      const finalBaseName = baseName || img.file.name
      
      // Добавяме новото разширение според избрания формат
      const fileName = `${finalBaseName}.${format.value}`
      
      // Добавяме blob-а
      zip.file(fileName, img.convertedBlob, { binary: true })
      
      console.log(`Added ${fileName} to zip (${i+1}/${convertedImages.length})`)
    }
    
    console.log('All files added, generating zip...')
    
    // Генерираме ZIP
    const content = await zip.generateAsync({ 
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 6 }
    })
    
    // Сваляме
    const link = document.createElement('a')
    link.href = URL.createObjectURL(content)
    link.download = `converted-images-${new Date().toISOString().slice(0,10)}.zip`
    link.click()
    
    setTimeout(() => URL.revokeObjectURL(link.href), 100)
    
    console.log('ZIP download started')
    
  } catch (err) {
    console.error('ZIP creation error:', err)
    error.value = 'Failed to create ZIP file'
  }
}

  const removeImage = (id) => {
    const index = images.value.findIndex(img => img.id === id)
    if (index !== -1) {
      const img = images.value[index]
      if (img.originalUrl) URL.revokeObjectURL(img.originalUrl)
      if (img.convertedUrl) URL.revokeObjectURL(img.convertedUrl)
      images.value.splice(index, 1)
    }
  }

  const clearAll = () => {
    images.value.forEach(img => {
      if (img.originalUrl) URL.revokeObjectURL(img.originalUrl)
      if (img.convertedUrl) URL.revokeObjectURL(img.convertedUrl)
    })
    images.value = []
    error.value = null
    conversionProgress.value = 0
  }

  const getStats = () => {
    const total = images.value.length
    const converted = images.value.filter(img => img.status === 'done').length
    const pending = images.value.filter(img => img.status === 'pending').length
    const failed = images.value.filter(img => img.status === 'error').length
    const totalOriginalSize = images.value.reduce((sum, img) => sum + img.originalSize, 0)
    const totalConvertedSize = images.value
      .filter(img => img.convertedSize)
      .reduce((sum, img) => sum + img.convertedSize, 0)
    const savings = totalOriginalSize ? ((totalOriginalSize - totalConvertedSize) / totalOriginalSize * 100).toFixed(1) : 0

    return { total, converted, pending, failed, savings }
  }

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return {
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
  }
}