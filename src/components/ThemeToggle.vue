<script setup>
import { Moon, Sun } from '@lucide/vue';
import { useTheme } from '../composables/useTheme.js';

const { theme, setTheme } = useTheme();
</script>

<template>
    <div class="theme-toggle" role="group" aria-label="Color theme">
        <button type="button" aria-label="Light mode" :aria-pressed="theme === 'light'" @click="setTheme('light')">
            <Sun :size="16" aria-hidden="true" />
        </button>
        <button type="button" aria-label="Dark mode" :aria-pressed="theme === 'dark'" @click="setTheme('dark')">
            <Moon :size="16" aria-hidden="true" />
        </button>
    </div>
</template>
