<script setup>
import { GitBranch, Mail } from '@lucide/vue';
import { RouterLink } from 'vue-router';
import { profile } from '../data/profile.js';
</script>

<template>
    <footer class="page-width">
        <div class="site-footer flex flex-wrap items-center justify-between gap-4">
            <RouterLink class="wordmark" :to="{ name: 'work' }">{{ profile.name }}</RouterLink>
            <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
                <a class="footer-link" :href="profile.github" target="_blank" rel="noopener noreferrer">
                    <GitBranch :size="18" aria-hidden="true" /> GitHub
                </a>
                <a class="footer-link" :href="`mailto:${profile.email}`">
                    <Mail :size="18" aria-hidden="true" /> Email
                </a>
            </div>
        </div>
    </footer>
</template>
