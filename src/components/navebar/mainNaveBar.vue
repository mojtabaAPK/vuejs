<template>

	<div class="main-navebar">
		<div class="megamenu">
			<span class="megamenu-active"></span>

			<links/>
		</div>
        <toggle-theme class="ml-auto"/>
	</div>
</template>

<script>
import Links from "@/components/navebar/links.vue";
import toggleTheme from "@/components/navebar/toggleTheme.vue";

export default {
	components: {
		Links,
		toggleTheme,
	},
};
</script>

<style scoped>
@reference "#css";

.main-navebar {
	@apply navbar bg-chartBG items-stretch;
	@apply transition-all duration-300;
	@apply p-0 px-2 min-h-auto;
    @apply flex flex-row items-center;
}

</style>
