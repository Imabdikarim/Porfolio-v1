<script setup>
import { ArrowRight, GitBranch, Mail } from '@lucide/vue';
import PageHero from '../components/PageHero.vue';
import { profile } from '../data/profile.js';
</script>

<template>
    <PageHero title="Let’s work together" accent="Have a project in mind? Get in touch." />

    <div class="page-width content-section contact-grid grid gap-4 sm:grid-cols-2">
        <a class="detail-card contact-card" :href="`mailto:${profile.email}`">
            <span class="icon-slot"><Mail :size="25" aria-hidden="true" /></span>
            <h2>Email</h2>
            <span class="contact-card-link">{{ profile.email }}</span>
        </a>
        <a class="detail-card contact-card" :href="profile.github" target="_blank" rel="noopener noreferrer">
            <span class="icon-slot"><GitBranch :size="25" aria-hidden="true" /></span>
            <h2>GitHub</h2>
            <span class="contact-card-link inline-flex flex-wrap items-center gap-2">
                View GitHub profile <ArrowRight :size="19" aria-hidden="true" />
            </span>
        </a>
    </div>
</template>
