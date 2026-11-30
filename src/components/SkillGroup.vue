<script setup>
defineProps({
    title: { type: String, required: true },
    skills: { type: Array, required: true },
});
</script>

<template>
    <section class="detail-card skill-group">
        <h3 class="flex items-center gap-3">
            <span class="icon-slot"><slot /></span>
            {{ title }}
        </h3>
        <ul class="skill-list">
            <li v-for="skill in skills" :key="skill">
                <span class="skill-dot" aria-hidden="true"></span>{{ skill }}
            </li>
        </ul>
    </section>
</template>
