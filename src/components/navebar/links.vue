<template>
	<router-link :to="{ name: 'home' }" class="menu-item">
		<home />
	</router-link>
	<router-link :to="{ name: value }" v-for="(value, key) in links" class="menu-item">
		{{ key }}
	</router-link>
</template>

<style scoped>
@reference "#css";
.menu-item {
    @apply relative z-1 flex items-center justify-center;
    
    @apply text-base;
    @apply px-3 py-3 h-min;
	@apply rounded-none;
	@apply after:content-none;
    
	@apply active-link:border-b-neutral-content! border-0 border-b-4!;
}


</style>

<script>
import home from "@/components/icons/home.vue";

export default {
	components: {
		home,
	},
	data() {
		return {
			links: {
				//text:to_link_name
				test: "test",
				chart:'chart'
			},
		};
	},
};
</script>
