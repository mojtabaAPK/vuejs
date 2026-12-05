<template>
	<Modal
		v-model="modal"
		:append-to="appendTo"
		@before-open="beforeOpen"
		@before-close="beforeClose"
		v-if="ready"
	>
		<div class="contents">
			<slot />
		</div>
	</Modal>
</template>

<script>
import Modal from "@/components/modals/modal.vue";
import bodyScroll from "body-scroll-freezer";

export default {
	name: "BasicModal",

	components: {
		Modal,
	},

	props: {
		modelValue: {
			type: Boolean,
			default: false,
		},
		appendTo: {
			type: [String, Object],
			default: "body",
		},
		title: {
			type: Boolean,
			default: false,
		},
	},

	emits: ["update:modelValue"],

	data() {
		return {
			scrollLocked: false,
			ready:false
		};
	},

	computed: {
		modal: {
			get() {
				return this.modelValue;
			},

			set(value) {
				this.$emit("update:modelValue", value);
			},
		},
	},

	methods: {
		beforeOpen() {
			if (this.scrollLocked) return;

			document.chartData ??= {};

			const count = document.chartData.modalCount ?? 0;

			if (count === 0) {
				bodyScroll.freeze();
			}

			document.chartData.modalCount = count + 1;

			this.scrollLocked = true;
		},

		beforeClose() {
			if (!this.scrollLocked) return;

			const count = document.chartData?.modalCount ?? 0;

			document.chartData.modalCount = Math.max(0, count - 1);

			if (document.chartData.modalCount === 0) {
				bodyScroll.unfreeze();
			}

			this.scrollLocked = false;
		},
	},

	mounted(){
		this.$nextTick().then(
			()=>{
				this.ready = true;
			}
		);
	},

	beforeUnmount() {
		this.beforeClose();
	},
};
</script>