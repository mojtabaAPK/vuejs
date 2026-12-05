<template>
    <div class="size-full flex flex-col">
        <errorConnect class="size-full"/>
        <button @click="reload">reload</button>
    </div>
</template>

<script>

import errorConnect from '@/components/icons/errorConnect/errorConnect.vue';

export default {
    components:{
        errorConnect
    },
    methods: {
        reload() {
            console.log("reload")
        }
    }
}

</script>