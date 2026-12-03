const hidden = ['opacity-0', 'translate-y-6'];
const transition = ['transition-all', 'duration-700', 'ease-out'];

export const vReveal = {
    mounted(el, binding) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce || !('IntersectionObserver' in window)) return;

        const delay = Number(binding.value) || 0;
        el.classList.add(...transition, ...hidden);
        el.style.transitionDelay = `${delay}ms`;

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            el.classList.remove(...hidden);
            observer.disconnect();
            // remove the slow transition afterwards so hover effects stay snappy
            setTimeout(() => {
                el.classList.remove(...transition);
                el.style.transitionDelay = '';
            }, 700 + delay);
        }, { threshold: 0.15 });

        observer.observe(el);
    },
};