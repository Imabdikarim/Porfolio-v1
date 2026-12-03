<script setup>
import { Briefcase, CodeXml, Server, Wrench } from '@lucide/vue';
import PageHero from '../components/PageHero.vue';
import SectionHeading from '../components/SectionHeading.vue';
import SkillGroup from '../components/SkillGroup.vue';
import { profile } from '../data/profile.js';
import meImg from '../assets/me.jpg';
import { vReveal } from '../directives/reveal.js';
</script>

<template>
    <PageHero title="About me"
              description="I’m Abdikarim, a frontend developer based in Somalia. I build clean, responsive web interfaces with Vue.js, with a focus on UI/UX." />

    <section class="page-width content-section" aria-labelledby="story-title">
        <SectionHeading id="story-title" title="My story" />
        <div v-reveal class="detail-card flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
            <img :src="meImg" alt="Portrait of Abdikarim" width="192" height="192"
                 class="h-48 w-48 shrink-0 rounded-2xl object-cover" />
            <div class="space-y-3">
                <p>
                    I’m a frontend developer who enjoys turning ideas into interfaces that feel simple and
                    smooth to use. I work with Vue.js and Tailwind CSS, and I like adding motion that makes
                    a page feel alive without getting in the way.
                </p>
                <p>
                    I don’t stop at the frontend. I build the Laravel backend for my projects too, so I
                    understand how the whole thing fits together, from the database to the screen.
                </p>
            </div>
        </div>
    </section>

    <section class="page-width content-section" aria-labelledby="work-title">
        <SectionHeading id="work-title" title="What I’m doing now" />
        <div class="grid gap-4 sm:grid-cols-2">
            <article v-reveal class="detail-card">
                <span class="icon-slot"><Briefcase :size="25" aria-hidden="true" /></span>
                <h3>Working at Yiksi Ltd</h3>
                <p class="opacity-80">
                    I’m part of the team at Yiksi Ltd, building and shipping real products for real users.
                </p>
            </article>
            <article v-reveal="100" class="detail-card">
                <span class="icon-slot"><Server aria-hidden="true" :size="25" /></span>
                <h3>Full-stack projects</h3>
                <p class="opacity-80">
                    I built the whole backend for the projects shown here, and worked through the tricky
                    problems along the way until everything ran properly.
                </p>
            </article>
        </div>
    </section>

    <section class="page-width content-section" aria-labelledby="stack-title">
        <SectionHeading id="stack-title" title="Tech stack" />
        <div class="grid gap-4 sm:grid-cols-2">
            <SkillGroup v-reveal title="Frontend" :skills="profile.skills.frontend">
                <CodeXml :size="24" aria-hidden="true" />
            </SkillGroup>
            <SkillGroup v-reveal="100" title="Tools" :skills="profile.skills.tools">
                <Wrench :size="23" aria-hidden="true" />
            </SkillGroup>
        </div>
        <p class="about-note">I enjoy adding smooth motion to interfaces.</p>
    </section>
</template>