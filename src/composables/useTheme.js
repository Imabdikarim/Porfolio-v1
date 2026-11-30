import { ref } from 'vue';

const theme = ref(document.documentElement.dataset.theme || 'light');

export function useTheme() {
    function setTheme(value) {
        theme.value = value;
        document.documentElement.dataset.theme = value;

        try {
            localStorage.setItem('abdikarim-theme', value);
        } catch {
            // The theme still works if storage is unavailable.
        }
    }

    return { theme, setTheme };
}
