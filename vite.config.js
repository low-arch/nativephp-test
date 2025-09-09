import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import laravel from 'laravel-vite-plugin'
import vue from '@vitejs/plugin-vue'
//import manifestSRI from 'vite-plugin-manifest-sri'
//import i18n from 'laravel-vue-i18n/vite'
//import crypto from 'crypto'

function generateHash (length = 8) {
    return crypto.randomBytes(length).toString('hex');
}

// const removeCommentRules = (root: any) => {
//     root.walkComments((comment: any) => {
//         comment.remove()
//     })
// }


export default defineConfig({
    plugins: [
        tailwindcss(),
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),
//        i18n(),
//        manifestSRI(), // SRI plugin runs after CSS is fully processed
    ],

    build: {
        cssCodeSplit: true,
        rollupOptions: {
            output: {
                // Randomize chunk names
                // chunkFileNames: () => {
                //     return `assets/js/${generateHash()}-[hash].js`;
                // },
                // // Randomize entry points
                // entryFileNames: () => {
                //     return `assets/js/${generateHash()}-[hash].js`;
                // },
                // // Randomize asset names
                // assetFileNames: (assetInfo) => {
                //     const extType = assetInfo.name.split('.')[1];
                //     if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType)) {
                //         return `assets/images/${generateHash()}-[hash][extname]`;
                //     }
                //     if (/css/i.test(extType)) {
                //         return `assets/css/${generateHash()}-[hash][extname]`;
                //     }
                //     return `assets/[ext]/${generateHash()}-[hash][extname]`;
                // },
                manualChunks (id) {
                    // console.log('id', id);
                    if (id.includes('draglist')) {
                        // return `${generateHash()}`;
                        return 'DragList';
                    }
                    // if (id.includes('wayfinder')) {
                    //     // return `${generateHash()}`;
                    //     return 'Wayfinder';
                    // }
                    // if (id.includes('sortable-dnd')) {
                    //     // return `${generateHash()}`;
                    //     return 'SortableDnD';
                    // }
                    if (id.includes('inertia')) {
                        // return `${generateHash()}`;
                        return 'Inertia';
                    }
                    if (id.includes('reka')) {
                        // return `${generateHash()}`;
                        return 'Reka';
                    }
                    if (id.includes('cropper')) {
                        // return `${generateHash()}`;
                        return 'Cropper';
                    }
                    if (id.includes('pinia')) {
                        // return `${generateHash()}`;
                        return 'Pinia';
                    }
                    if (id.includes('compiler')) {
                        // return `${generateHash()}`;
                        return 'Compiler';
                    }
                    // if (id.includes('vite')) {
                    //     // return `${generateHash()}`;
                    //     return 'Vite';
                    // }
                    if (id.includes('vueuse')) {
                        // return `${generateHash()}`;
                        return 'VueUse';
                    }
                    if (id.includes('vue-i18n')) {
                        // return `${generateHash()}`;
                        return 'Vue-i18n';
                    }
                    if (id.includes('core-base')) {
                        // return `${generateHash()}`;
                        return 'Core-base';
                    }
                    if (id.includes('message-compiler')) {
                        // return `${generateHash()}`;
                        return 'Message-compiler';
                    }
                    if (id.includes('shared')) {
                        // return `${generateHash()}`;
                        return 'Shared';
                    }
                    // if (id.includes('vite')) {
                    //     return 'vite';
                    // }
                    // if (id.includes('ziggy')) {
                    //     // return `${generateHash()}`;
                    //     return 'Ziggy';
                    // }
                    if (id.includes('picker')) {
                        // return `${generateHash()}`;
                        return 'Picker';
                    }

                    if (id.includes('@vue/reactivity') || id.includes('@vue/runtime-core') || id.includes('@vue/runtime-dom')) {
                        // return `${generateHash()}`;
                        return 'Vue';
                    }
                    if (id.includes('nprogress')) {
                        // return `${generateHash()}`;
                        return 'Nprogress';
                    }
                    if (id.includes('carousel')) {
                        // return `${generateHash()}`;
                        return 'Carousel';
                    }
                    if (id.includes('icon')) {
                        // return `${generateHash()}`;
                        return 'Icon';
                    }
                    // if (id.includes('user')) {
                    //     return `${generateHash()}`;
                    //     // return 'Auth';
                    // }

                    // if (id.includes('components/')) {
                    //     const name = id.split('components/')[1].split('/')[0]
                    //     if (name.includes('forgot') || name.includes('reset') || name.includes('verify') || name.includes('login') || name.includes('register')) {
                    //         return 'Auth';
                    //     }
                    // }
                    // if (id.includes('components/')) {
                    //     const name = id.split('components/')[1].split('/')[0]
                    //     return `component-${name}`
                    // }
                    // if (id.includes('node_modules')) {
                    //     return 'vendor';
                    // }
                }
            },
        },
    },
});