<template>
	<svg viewBox="0 0 800 600" class="error-connect-icon" perspectiveAspectRatio="xMid">
		
		<power-plug />
		<power-plug class="origin-center scale-x-[-1]" />
		<connection/>
		<spark/>
		<spark class="origin-center scale-y-[-1]"/>
	</svg>
</template>

<style>
@reference "#css";
.error-connect-icon{
	@apply size-full;
	@apply **:transition-all **:duration-300;
}

</style>

<script>

import powerPlug     from  "@/components/icons/errorConnect/powerPlug/powerPlug.vue"
import spark         from  "@/components/icons/errorConnect/spark.vue"
import connection    from  "@/components/icons/errorConnect/connection.vue"

export default {
	components: {
		powerPlug,
		spark,
		connection
	}
}

</script>