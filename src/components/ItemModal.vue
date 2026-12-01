    <script setup>
    import { ref } from 'vue'

    const props = defineProps({
    item: Object,
    imageUrl: String,
    favorite: Boolean
    })

    const emit = defineEmits(['close', 'toggle-favorite', 'image-error'])

    const copiedCommand = ref(false)

    const copyGiveCommand = async () => {
    await navigator.clipboard.writeText(`/give @p minecraft:${props.item.name} 1`)
    copiedCommand.value = true
    setTimeout(() => {
        copiedCommand.value = false
    }, 1500)
    }
    </script>

    <template>
    <div v-if="item" class="modal-backdrop" @click.self="emit('close')">
        <div class="modal">
        <div class="modal-header">
            <h2>{{ item.displayName }}</h2>
            <button type="button" class="close-btn" @click="emit('close')">✕</button>
        </div>

        <div class="modal-body">
            <div class="slot large">
            <img
                :src="imageUrl"
                :alt="item.displayName"
                @error="emit('image-error', $event, item.name)"
            />
            </div>

            <ul class="specs">
            <li><strong>Identifiant :</strong> <code>minecraft:{{ item.name }}</code></li>
            <li><strong>ID numérique :</strong> #{{ item.id }}</li>
            <li><strong>Taille max du stack :</strong> {{ item.stackSize }}</li>
            </ul>

            <div class="modal-actions">
            <button type="button" class="btn-primary" @click="copyGiveCommand">
                {{ copiedCommand ? 'Commande copiée !' : 'Copier /give' }}
            </button>

            <button type="button" class="btn-secondary" @click="emit('toggle-favorite', item.id)">
                {{ favorite ? '★ Retirer des favoris' : '☆ Ajouter aux favoris' }}
            </button>
            </div>
        </div>
        </div>
    </div>
    </template>

    <style scoped>
    .modal-backdrop {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.75);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    z-index: 100;
    }

    .modal {
    background-color: #212529;
    border: 3px solid #3c8527;
    width: 100%;
    max-width: 440px;
    padding: 1.5rem;
    }

    .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #343a40;
    padding-bottom: 0.75rem;
    margin-bottom: 1.25rem;
    }

    .close-btn {
    background: none;
    border: none;
    color: #adb5bd;
    font-size: 1.2rem;
    cursor: pointer;
    }

    .slot.large {
    width: 96px;
    height: 96px;
    margin: 0 auto 1.25rem;
    }

    .slot.large img {
    width: 68px;
    height: 68px;
    }

    .specs {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    margin-bottom: 1.5rem;
    font-size: 0.92rem;
    }

    .specs code {
    color: #8ce99a;
    }

    .modal-actions {
    display: flex;
    gap: 0.75rem;
    }

    .btn-primary,
    .btn-secondary {
    flex: 1;
    padding: 0.7rem;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    border: 2px solid transparent;
    }

    .btn-primary {
    background-color: #3c8527;
    border-color: #52b736;
    color: #ffffff;
    }

    .btn-secondary {
    background-color: #2c3136;
    border-color: #495057;
    color: #e6e8ea;
    }
    </style>