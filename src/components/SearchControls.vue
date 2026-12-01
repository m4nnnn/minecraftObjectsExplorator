<script setup>
defineProps({
    searchQuery: String,
    stackFilter: String,
    showFavoritesOnly: Boolean,
    favoritesCount: Number
})

const emit = defineEmits([
    'update:searchQuery',
    'update:stackFilter',
    'toggle-favorites'
])
</script>

<template>
    <section class="controls">
    <input
        :value="searchQuery"
        type="text"
        placeholder="Rechercher un objet (ex: diamond, sword, oak, potion...)"
        class="input-search"
        @input="emit('update:searchQuery', $event.target.value)"
    />

    <select
        :value="stackFilter"
        class="select-stack"
        @change="emit('update:stackFilter', $event.target.value)"
    >
        <option value="all">Tous les stacks</option>
        <option value="64">Stack de 64</option>
        <option value="16">Stack de 16</option>
        <option value="1">Non stackable (1)</option>
    </select>

    <button
        type="button"
        class="btn-fav-filter"
        :class="{ active: showFavoritesOnly }"
        @click="emit('toggle-favorites')"
    >
        ★ Favoris ({{ favoritesCount }})
        </button>
    </section>
</template>

<style scoped>
.controls {
    display: flex;
    gap: 0.75rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
}

.input-search {
    flex: 1;
    min-width: 240px;
    padding: 0.75rem 1rem;
    background-color: #212529;
    border: 2px solid #343a40;
    color: #ffffff;
    font-size: 0.95rem;
}

.input-search:focus,
.select-stack:focus {
    outline: none;
    border-color: #3c8527;
}

.select-stack,
.btn-fav-filter {
    padding: 0.75rem 1rem;
    background-color: #212529;
    border: 2px solid #343a40;
    color: #e6e8ea;
    font-size: 0.95rem;
    cursor: pointer;
}

.btn-fav-filter.active {
    background-color: #3c8527;
    border-color: #52b736;
    color: #ffffff;
}
</style>