<script setup>
import { nextTick, ref } from 'vue';
import { ArrowRight, ArrowUpRight, Briefcase, CodeXml, Palette, Server, X } from '@lucide/vue';
import { RouterLink } from 'vue-router';
import PageHero from '../components/PageHero.vue';
import SectionHeading from '../components/SectionHeading.vue';
import ProjectCard from '../components/ProjectCard.vue';
import { projects } from '../data/projects.js';
import meImg from '../assets/me.jpg';
import { vReveal } from '../directives/reveal.js';

const selectedProject = ref(null);
const projectDialog = ref(null);

async function showProject(project) {
    selectedProject.value = project;
    await nextTick();
    projectDialog.value.showModal();
}
</script>

<template>
    <PageHero title="Hi, I’m Abdikarim" accent="Frontend Developer">
        <a class="primary-button mt-6" href="#projects">
            View projects <ArrowRight :size="20" aria-hidden="true" />
        </a>
    </PageHero>

    <section class="page-width content-section" aria-labelledby="intro-title">
        <div v-reveal class="detail-card flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
            <img :src="meImg" alt="Portrait of Abdikarim" width="160" height="160"
                 class="h-40 w-40 shrink-0 rounded-full object-cover" />
            <div>
                <p class="project-category inline-flex items-center gap-2">
                    <Briefcase :size="16" aria-hidden="true" /> Currently at Yiksi Ltd
                </p>
                <h2 id="intro-title">Building interfaces people enjoy using</h2>
                <p class="mt-2 opacity-80">
                    I’m a frontend developer based in Somalia. I work with Vue.js and care about clean,
                    responsive design, smooth motion and a good user experience. I also build the Laravel
                    backends behind my projects.
                </p>
                <RouterLink class="primary-button mt-5" :to="{ name: 'about' }">
                    More about me <ArrowRight :size="19" aria-hidden="true" />
                </RouterLink>
            </div>
        </div>
    </section>

    <section class="page-width content-section" aria-labelledby="do-title">
        <SectionHeading id="do-title" title="What I do" />
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article v-reveal class="detail-card">
                <span class="icon-slot"><CodeXml :size="25" aria-hidden="true" /></span>
                <h3>Frontend development</h3>
                <p class="opacity-80">Fast, accessible interfaces built with Vue.js and Tailwind CSS.</p>
            </article>
            <article v-reveal="100" class="detail-card">
                <span class="icon-slot"><Palette :size="25" aria-hidden="true" /></span>
                <h3>UI/UX and motion</h3>
                <p class="opacity-80">Clean layouts that work on every screen, with smooth, purposeful animation.</p>
            </article>
            <article v-reveal="200" class="detail-card">
                <span class="icon-slot"><Server :size="25" aria-hidden="true" /></span>
                <h3>Laravel backends</h3>
                <p class="opacity-80">Full backends for my projects: admin panels, databases, APIs and image uploads.</p>
            </article>
        </div>
    </section>

    <section id="projects" class="page-width content-section scroll-mt-4" aria-labelledby="work-title">
        <SectionHeading id="work-title" title="Selected work" />
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ProjectCard v-for="(project, i) in projects" :key="project.id" v-reveal="(i % 3) * 100"
                         :project="project" @select="showProject" />
        </div>
        <div class="work-contact">
            <RouterLink class="primary-button" :to="{ name: 'contact' }">
                Get in touch <ArrowRight :size="19" aria-hidden="true" />
            </RouterLink>
        </div>
    </section>

    <dialog ref="projectDialog" class="project-dialog" aria-labelledby="project-dialog-title">
        <div v-if="selectedProject" class="dialog-body">
            <form method="dialog">
                <button class="close-button" type="submit" aria-label="Close project details" autofocus>
                    <X :size="22" aria-hidden="true" />
                </button>
            </form>
            <p class="project-category">{{ selectedProject.category }}</p>
            <h2 id="project-dialog-title">{{ selectedProject.title }}</h2>
            <p>{{ selectedProject.description }}</p>
            <ul class="flex flex-wrap gap-2" aria-label="Technologies">
                <li class="skill-chip" v-for="skill in selectedProject.stack" :key="skill">{{ skill }}</li>
            </ul>
            <a v-if="selectedProject.liveUrl" class="primary-button mt-5" :href="selectedProject.liveUrl"
               target="_blank" rel="noopener noreferrer">
                Open live demo <ArrowUpRight :size="18" aria-hidden="true" />
            </a>
        </div>
    </dialog>
</template>