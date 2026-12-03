import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../pages/HomePage.vue';
import WorkPage from '../pages/WorkPage.vue';
import AboutPage from '../pages/AboutPage.vue';
import ContactPage from '../pages/ContactPage.vue';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', name: 'home', component: HomePage, meta: { title: 'Frontend Developer' } },
        { path: '/', name: 'work', component: WorkPage, meta: { title: 'Frontend Developer' } },
        { path: '/about', name: 'about', component: AboutPage, meta: { title: 'About' } },
        { path: '/contact', name: 'contact', component: ContactPage, meta: { title: 'Contact' } },
    ],
    scrollBehavior(to, from, savedPosition) {
        return savedPosition || (to.hash ? { el: to.hash } : { top: 0 });
    },
});

router.afterEach((to) => {
    document.title = `Abdikarim · ${to.meta.title || 'Portfolio'}`;
});

export default router;
