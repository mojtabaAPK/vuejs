import { createRouter, createWebHistory } from 'vue-router';

import errorPageImport from '@/views/errorPageImport.vue';

/*
|--------------------------------------------------------------------------
| View Loader
|--------------------------------------------------------------------------
*/

const loadView = (loader) => async () => {
    try {
        return (await loader()).default;
    } catch (e) {
        console.error('Failed to load view:', e);
        return errorPageImport;
    }
};

/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
*/

const routes = [
    {
        path            : '/',
        name            : 'home',
        component        : loadView(() => import('@/views/home.vue'))
    },
    {
        path            : '/test',
        name            : 'test',
        component        : loadView(() => import('@/views/test.vue'))
    },
    {
        path            : '/chart',
        name            : 'chart',
        component        : loadView(() => import('@/views/chart.vue'))
    }
];

/*
|--------------------------------------------------------------------------
| Router
|--------------------------------------------------------------------------
*/

const router = createRouter({
    history : createWebHistory(import.meta.env.VITE_BASE_PATH_Route || "/"),
    routes
});

/*
|--------------------------------------------------------------------------
| Error Handling
|--------------------------------------------------------------------------
*/

router.onError((e, to, from) => {
    console.error('Router Error:', e, {
        from,
        to
    });
});

/*
|--------------------------------------------------------------------------
| Navigation Guards
|--------------------------------------------------------------------------
*/

router.beforeEach((to, from) => {
    document.showLoading();
    document.hideAllDropDown();
});

router.beforeResolve((to, from) => {
    document.hideLoading();
});

/*
|--------------------------------------------------------------------------
| Export
|--------------------------------------------------------------------------
*/

export { router };