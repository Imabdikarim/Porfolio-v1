<script setup>
import { CodeXml, Wrench } from '@lucide/vue';
import PageHero from '../components/PageHero.vue';
import SectionHeading from '../components/SectionHeading.vue';
import SkillGroup from '../components/SkillGroup.vue';
import { profile } from '../data/profile.js';
</script>

<template>
    <PageHero title="About me"
              description="I’m Abdikarim, a frontend developer based in Somalia. I build clean, responsive web interfaces with Vue.js, with a focus on UI/UX." />

    <section class="page-width content-section" aria-labelledby="stack-title">
        <SectionHeading id="stack-title" title="Tech stack" />
        <div class="grid gap-4 sm:grid-cols-2">
            <SkillGroup title="Frontend" :skills="profile.skills.frontend">
                <CodeXml :size="24" aria-hidden="true" />
            </SkillGroup>
            <SkillGroup title="Tools" :skills="profile.skills.tools">
                <Wrench :size="23" aria-hidden="true" />
            </SkillGroup>
        </div>
        <p class="about-note">I enjoy adding smooth motion to interfaces.</p>
    </section>
</template>
