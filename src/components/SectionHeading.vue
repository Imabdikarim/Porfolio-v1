<script setup>
defineProps({
    id: { type: String, required: true },
    title: { type: String, required: true },
});
</script>

<template>
    <h2 :id="id" class="section-heading">{{ title }}</h2>
</template>
