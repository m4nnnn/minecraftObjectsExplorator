<script setup>
defineProps({
    totalMatches: Number,
    favoritesCount: Number,
    ready: Boolean
})
</script>

<template>
    <header class="header">
        <div class="header-inner">
        <div>
            <h1>Minecraft Object Explorer</h1>
            <p class="subtitle">Base de données PrismarineJS — Version 1.21.4</p>
        </div>
        <div class="stats" v-if="ready">
            <span>{{ totalMatches }} résultat(s)</span>
            <span class="badge-fav">★ {{ favoritesCount }} favori(s)</span>
        </div>
    </div>
    </header>
</template>

<style scoped>
.header {
    background-color: #212529;
    border-bottom: 3px solid #3c8527;
    padding: 1.5rem 2rem;
}

.header-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
}

h1 {
    font-size: 1.6rem;
    color: #ffffff;
}

.subtitle {
    color: #9ba1a6;
    font-size: 0.9rem;
    margin-top: 0.25rem;
}

.stats {
    display: flex;
    gap: 1rem;
    align-items: center;
    font-size: 0.9rem;
}

.badge-fav {
    background-color: #2c3136;
    border: 1px solid #495057;
    padding: 0.35rem 0.7rem;
    color: #f4c430;
}
</style>