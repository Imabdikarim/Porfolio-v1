<script setup>
import { ArrowRight, Briefcase, GitBranch, Mail } from '@lucide/vue';
import PageHero from '../components/PageHero.vue';
import { profile } from '../data/profile.js';
import { vReveal } from '../directives/reveal.js';
</script>

<template>
    <PageHero title="Get in touch"
              description="I’m happy to chat, answer questions or connect. I’m currently working at Yiksi Ltd and not looking for new work." />

    <div class="page-width content-section contact-grid grid gap-4 sm:grid-cols-2">
        <a v-reveal class="detail-card contact-card" :href="`mailto:${profile.email}`">
            <span class="icon-slot"><Mail :size="25" aria-hidden="true" /></span>
            <h2>Email</h2>
            <span class="contact-card-link">{{ profile.email }}</span>
        </a>
        <a v-reveal="100" class="detail-card contact-card" :href="profile.github" target="_blank"
           rel="noopener noreferrer">
            <span class="icon-slot"><GitBranch :size="25" aria-hidden="true" /></span>
            <h2>GitHub</h2>
            <span class="contact-card-link inline-flex flex-wrap items-center gap-2">
                View GitHub profile <ArrowRight :size="19" aria-hidden="true" />
            </span>
        </a>
        <div v-reveal="200" class="detail-card contact-card sm:col-span-2">
            <span class="icon-slot"><Briefcase :size="25" aria-hidden="true" /></span>
            <h2>Currently at Yiksi Ltd</h2>
            <p class="opacity-80">Not looking for new work right now, but feel free to say hello.</p>
        </div>
    </div>
</template>