<script setup>
import { ArrowRight } from '@lucide/vue';

defineProps({ project: { type: Object, required: true } });
defineEmits(['select']);
</script>

<template>
    <button class="project-card text-left" type="button" :aria-label="'View project: ' + project.title"
            @click="$emit('select', project)">
        <span class="project-art" :class="'project-art--' + project.preview" aria-hidden="true"></span>
        <span class="project-caption flex items-center justify-between gap-4">
            <span>
                <span class="project-name block">{{ project.title }}</span>
                <span class="project-category block">{{ project.category }}</span>
            </span>
            <ArrowRight :size="21" aria-hidden="true" />
        </span>
    </button>
</template>
