<template>
	<div class="size-full flex flex-col items-center">
		<div class="flex flex-col items-center">
			<toggle-btn
				:true-value="true"
				:falseValue="false"
				v-model="tog"
				class="rounded-md"
			>
				<template #on>
					<global-icon class="stroke-accent" />
				</template>

				<template #off>
					<global-icon class="stroke-current" />
				</template>
			</toggle-btn>

			<joinToggle v-model="jointog" :fixed-type="jointog_fixed">
				<template #ok="{ active, onClick, type, lock }">
					<button
						@click="onClick"
						class="btn join-item flex-1 py-2"
						:class="{
							'btn-color-success': active,
							'cursor-not-allowed': lock,
						}"
					>
						{{ type }}
					</button>
				</template>

                <template #warn="{ active, onClick, type, lock }">
					<button
						@click="onClick"
						class="btn join-item flex-1 py-2"
						:class="{
							'btn-color-warning': active,
							'cursor-not-allowed': lock,
						}"
					>
						{{ type }}
					</button>
				</template>

				<template #error="{ active, onClick, type, lock }">
					<button
						@click="onClick"
						class="btn join-item flex-1 py-2"
						:class="{
							'btn-color-error': active,
							'cursor-not-allowed': lock,
						}"
					>
						{{ type }}
					</button>
				</template>
			</joinToggle>
		</div>
	</div>
</template>

<script>
import toggleBtn from "@/components/buttons/toggle.vue";
import joinToggle from "@/components/buttons/join-toggle.vue";
import globalIcon from "@/components/icons/global.vue";

export default {
	data() {
		return {
			tog: true,
			jointog: "error",
            jointog_fixed:false
		};
	},
	components: {
		toggleBtn,
		joinToggle,
		globalIcon,
	},
};
</script>
