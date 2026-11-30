<script setup>
import { RouterView } from 'vue-router';
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
</script>

<template>
    <div class="flex min-h-screen flex-col">
        <a class="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content" tabindex="-1" class="flex flex-1 flex-col">
            <RouterView />
        </main>
        <SiteFooter />
    </div>
</template>
