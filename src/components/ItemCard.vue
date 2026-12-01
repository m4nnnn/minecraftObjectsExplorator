<script setup>
defineProps({
  item: Object,
  imageUrl: String,
  favorite: Boolean
})

const emit = defineEmits(['select', 'toggle-favorite', 'image-error'])
</script>

<template>
    <article class="card" @click="emit('select', item)">
    <button
        type="button"
        class="fav-btn"
        :class="{ active: favorite }"
        :title="favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'"
        @click.stop="emit('toggle-favorite', item.id)"
    >
        ★
    </button>

    <div class="slot card-slot">
        <img
        :src="imageUrl"
        :alt="item.displayName"
        loading="lazy"
        @error="emit('image-error', $event, item.name)"
        />
    </div>

    <h2 class="item-title">{{ item.displayName }}</h2>
    <code class="item-id">minecraft:{{ item.name }}</code>

    <div class="card-footer">
        <span>ID #{{ item.id }}</span>
        <span>Stack: {{ item.stackSize }}</span>
    </div>
    </article>
</template>

<style scoped>
.card {
    position: relative;
    background-color: #212529;
    border: 2px solid #343a40;
    padding: 1.25rem 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    cursor: pointer;
    transition: border-color 0.15s ease, transform 0.15s ease;
}

.card:hover {
    border-color: #52b736;
    transform: translateY(-2px);
}

.fav-btn {
    position: absolute;
    top: 0.5rem;
    right: 0.6rem;
    background: none;
    border: none;
    color: #5c636a;
    font-size: 1.25rem;
    cursor: pointer;
}

.fav-btn.active {
    color: #f4c430;
}

.card-slot {
    margin-bottom: 0.85rem;
}

.item-title {
    font-size: 1rem;
    font-weight: 600;
    color: #ffffff;
    margin-bottom: 0.3rem;
}

.item-id {
    font-size: 0.78rem;
    color: #8ce99a;
    background-color: #181a1b;
    padding: 0.2rem 0.45rem;
    margin-bottom: 0.85rem;
    word-break: break-all;
}

.card-footer {
    margin-top: auto;
    width: 100%;
    display: flex;
    justify-content: space-between;
    font-size: 0.78rem;
    color: #adb5bd;
    border-top: 1px solid #343a40;
    padding-top: 0.6rem;
}
</style>