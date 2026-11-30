<script setup>
defineProps({
    title: { type: String, required: true },
    accent: { type: String, default: '' },
    description: { type: String, default: '' },
});
</script>

<template>
    <section class="page-hero" aria-labelledby="page-title">
        <div class="hero-waves" aria-hidden="true">
            <span class="wave wave-back"></span>
            <span class="wave wave-middle"></span>
            <span class="wave wave-front"></span>
        </div>
        <div class="page-width hero-inner">
            <h1 id="page-title">{{ title }}</h1>
            <p v-if="accent" class="hero-accent">{{ accent }}</p>
            <p v-if="description" class="hero-description">{{ description }}</p>
            <slot />
        </div>
    </section>
</template>
