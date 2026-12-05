<script setup>
import { RouterLink } from 'vue-router';
import ThemeToggle from './ThemeToggle.vue';
import { profile } from '../data/profile.js';

const links = [
    { name: 'home', label: 'Home' },
    { name: 'work', label: 'Work' },
    { name: 'about', label: 'About' },
    { name: 'contact', label: 'Contact' },
];
</script>

<template>
    <header class="site-header">
        <div class="page-width header-row">
            <RouterLink class="wordmark" :to="{ name: 'work' }">{{ profile.name }}</RouterLink>
            <div class="header-actions">
                <nav class="site-nav" aria-label="Main navigation">
                    <RouterLink v-for="link in links" :key="link.name" :to="{ name: link.name }">
                        {{ link.label }}
                    </RouterLink>
                </nav>
                <span class="header-divider" aria-hidden="true"></span>
                <ThemeToggle />
            </div>
        </div>
    </header>
</template>
