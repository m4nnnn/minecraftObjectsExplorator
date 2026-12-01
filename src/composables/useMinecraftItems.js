import { ref, onMounted, watch } from 'vue'

const DATA_URL = 'https://raw.githubusercontent.com/PrismarineJS/minecraft-data/master/data/pc/1.21.4/items.json'
const ASSETS_BASE = 'https://raw.githubusercontent.com/PrismarineJS/minecraft-assets/master/data/1.21.4'

export function useMinecraftItems() {
const items = ref([])
const isLoading = ref(true)
const error = ref(null)
const favorites = ref(JSON.parse(localStorage.getItem('mc_favorites') || '[]'))

watch(favorites, (newVal) => {
    localStorage.setItem('mc_favorites', JSON.stringify(newVal))
}, { deep: true })

onMounted(async () => {
    try {
        const response = await fetch(DATA_URL)
        if (!response.ok) throw new Error(`Erreur HTTP : ${response.status}`)
        items.value = await response.json()
    } catch (err) {
        error.value = err.message
    } finally {
        isLoading.value = false
    }
})

const getItemImage = (name) => `${ASSETS_BASE}/items/${name}.png`

const handleImageError = (event, name) => {
    const img = event.target
        if (!img.dataset.triedBlock) {
        img.dataset.triedBlock = 'true'
        img.src = `${ASSETS_BASE}/blocks/${name}.png`
    } else {
        img.style.visibility = 'hidden'
    }
}

const isFavorite = (id) => favorites.value.includes(id)

const toggleFavorite = (id) => {
    if (isFavorite(id)) {
        favorites.value = favorites.value.filter((favId) => favId !== id)
    } else {
            favorites.value.push(id)
    }
}

return {
    items,
    isLoading,
    error,
    favorites,
    getItemImage,
    handleImageError,
    isFavorite,
    toggleFavorite
    }
}