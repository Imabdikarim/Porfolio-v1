<script setup>
import { nextTick, ref } from 'vue';
import { ArrowRight, ArrowUpRight, X } from '@lucide/vue';
import { RouterLink } from 'vue-router';
import PageHero from '../components/PageHero.vue';
import SectionHeading from '../components/SectionHeading.vue';
import ProjectCard from '../components/ProjectCard.vue';
import { projects } from '../data/projects.js';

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

    <section id="projects" class="page-width content-section scroll-mt-4" aria-labelledby="work-title">
        <SectionHeading id="work-title" title="Selected work" />
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ProjectCard v-for="project in projects" :key="project.id" :project="project" @select="showProject" />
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
