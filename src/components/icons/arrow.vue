<template>

<svg viewBox="0 0 15 15" width="15" height="15">
    <path v-bind="{up,right,left,down}" class="item" fill="currentColor" d="M3.5 5.58c.24-.28.65-.3.92-.07L7.5 8.14l3.08-2.63a.65.65 0 1 1 .84.98L7.5 9.86 3.58 6.49a.65.65 0 0 1-.07-.91z"></path>
</svg>

</template>

<style>

.item {
    &[left]{
        @apply rotate-90 origin-center;
    }

    &[right]{
        @apply -rotate-90 origin-center;
    }

    &[up]{
        @apply rotate-180 origin-center;
    }

    &[down]{
        @apply rotate-0 origin-center;
    }
}

</style>

<script>

export default {
    props:{
        up:false,
        down:false,
        right:false,
        left:false,
    }
}

</script>