<script setup>
import { ref, computed } from 'vue'
import { useMinecraftItems } from './composables/useMinecraftItems'
import AppHeader from './components/AppHeader.vue'
import SearchControls from './components/SearchControls.vue'
import ItemCard from './components/ItemCard.vue'
import ItemModal from './components/ItemModal.vue'

const {
  items,
  isLoading,
  error,
  favorites,
  getItemImage,
  handleImageError,
  isFavorite,
  toggleFavorite
} = useMinecraftItems()

const searchQuery = ref('')
const stackFilter = ref('all')
const showFavoritesOnly = ref(false)
const selectedItem = ref(null)

const allMatchingItems = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return items.value.filter((item) => {
    const matchesSearch =
      !query ||
      item.displayName.toLowerCase().includes(query) ||
      item.name.toLowerCase().includes(query)

    const matchesStack =
      stackFilter.value === 'all' || item.stackSize === Number(stackFilter.value)

    const matchesFavorite =
      !showFavoritesOnly.value || favorites.value.includes(item.id)

    return matchesSearch && matchesStack && matchesFavorite
  })
})

const displayedItems = computed(() => allMatchingItems.value.slice(0, 80))
</script>

<template>
  <div class="app">
    <AppHeader
      :ready="!isLoading && !error"
      :total-matches="allMatchingItems.length"
      :favorites-count="favorites.length"
    />

    <main class="container">
      <SearchControls
        v-if="!isLoading && !error"
        v-model:search-query="searchQuery"
        v-model:stack-filter="stackFilter"
        :show-favorites-only="showFavoritesOnly"
        :favorites-count="favorites.length"
        @toggle-favorites="showFavoritesOnly = !showFavoritesOnly"
      />

      <div v-if="isLoading" class="status-box">
        Chargement des objets depuis PrismarineJS...
      </div>

      <div v-else-if="error" class="status-box error">
        Impossible de charger les données : {{ error }}
      </div>

      <div v-else-if="displayedItems.length === 0" class="status-box">
        Aucun objet ne correspond à ta recherche.
      </div>

      <section v-else class="grid">
        <ItemCard
          v-for="item in displayedItems"
          :key="item.id"
          :item="item"
          :image-url="getItemImage(item.name)"
          :favorite="isFavorite(item.id)"
          @select="selectedItem = $event"
          @toggle-favorite="toggleFavorite"
          @image-error="handleImageError"
        />
      </section>

      <p v-if="!isLoading && allMatchingItems.length > 80" class="limit-note">
        Affichage limité aux 80 premiers résultats sur {{ allMatchingItems.length }}. Affine ta recherche pour voir plus d'objets.
      </p>
    </main>

    <ItemModal
      :item="selectedItem"
      :image-url="selectedItem ? getItemImage(selectedItem.name) : ''"
      :favorite="selectedItem ? isFavorite(selectedItem.id) : false"
      @close="selectedItem = null"
      @toggle-favorite="toggleFavorite"
      @image-error="handleImageError"
    />
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.status-box {
  background-color: #212529;
  border: 2px solid #343a40;
  padding: 2rem;
  text-align: center;
  color: #adb5bd;
}

.status-box.error {
  border-color: #d9534f;
  color: #ff6b6b;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}

.limit-note {
  text-align: center;
  color: #9ba1a6;
  font-size: 0.85rem;
  margin-top: 1.5rem;
}
</style>