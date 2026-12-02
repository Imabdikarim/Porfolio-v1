<script setup>
import { ArrowRight } from "@lucide/vue";

defineProps({
  project: { type: Object, required: true },
});

defineEmits(["select"]);

const illustrationClasses = {
  landing: "[background-size:352%_auto] [background-position:5.9%_87.3%]",
  dashboard: "[background-size:345%_auto] [background-position:51%_88.2%]",
  mobile: "[background-size:346%_auto] [background-position:95.2%_87.3%]",
};
</script>

<template>
  <button
    type="button"
    class="block w-full cursor-pointer overflow-hidden rounded-[0.7rem] border
           border-[var(--line)] bg-[var(--card)] text-left
           transition-[transform,border-color] duration-150
           hover:border-[var(--accent)] motion-safe:hover:-translate-y-[3px]
           focus-visible:outline-[3px] focus-visible:outline-offset-4
           focus-visible:outline-[var(--accent)]"
    :aria-label="`View project: ${project.title}`"
    @click="$emit('select', project)"
  >
    <span
      class="relative block aspect-[1.38] overflow-hidden border-b
             border-[var(--line)] bg-[var(--soft-accent)]"
      aria-hidden="true"
    >
      <img
        v-if="project.image"
        :src="project.image"
        alt=""
        class="absolute inset-0 block h-full w-full object-cover"
        loading="lazy"
      />

      <span
        v-else-if="illustrationClasses[project.preview]"
        class="absolute inset-0 bg-[url('/images/project-illustrations.png')] bg-no-repeat"
        :class="illustrationClasses[project.preview]"
      ></span>

      <span
        v-else
        class="absolute inset-0 grid place-items-center text-sm font-medium
               text-[color:var(--muted)]"
      >
        No preview
      </span>
    </span>

    <span class="flex items-center justify-between gap-4 px-[0.95rem] py-[0.8rem]">
      <span class="min-w-0">
        <span
          class="block text-[clamp(1.05rem,1.6vw,1.4rem)] font-[780]
                 tracking-[-0.025em] text-[color:var(--ink)]"
        >
          {{ project.title }}
        </span>

        <span class="block text-sm text-[color:var(--muted)]">
          {{ project.category }}
        </span>
      </span>

      <ArrowRight
        :size="21"
        class="shrink-0 text-[color:var(--accent)]"
        aria-hidden="true"
      />
    </span>
  </button>
</template>