<template>
	<Teleport v-if="mount" :to="appendTo">
		<Transition
			name="vm-backdrop-transition"
			:enter-active-class="bgInClass"
			:leave-active-class="bgOutClass"
		>
			<div
				v-show="show"
				:data-vm-backdrop-id="id"
				class="vm-backdrop"
				:class="bgClass"
				:style="{ 'z-index': zIndex - 1 }"
			></div>
		</Transition>
		<Transition
			name="vm-transition"
			:enter-active-class="inClass"
			:leave-active-class="outClass"
			@before-enter="beforeOpen"
			@enter="opening"
			@after-enter="opened"
			@before-leave="beforeClose"
			@leave="closing"
			@after-leave="closed"
		>
			<div
				v-show="show"
				ref="vm-wrapper"
				:data-vm-wrapper-id="id"
				tabindex="-1"
				class="vm-wrapper"
				:class="wrapperClass"
				:style="{
					'z-index': zIndex,
					cursor: enableClose ? 'pointer' : 'default',
				}"
				role="dialog"
				:aria-label="title"
				aria-modal="true"
				:aria-describedby="`${id}-content`"
				:aria-labelledby="`${id}-title`"
				@click="clickOutside($event)"
				@keydown="keydown($event)"
			>
				<div
					ref="vm"
					class="vm"
					:data-vm-id="id"
					:class="modalClass"
					:style="modalStyle"
				>
					<slot name="titlebar">
						<div class="vm-titlebar">
							<h3 :id="`${id}-title`" class="vm-title">
								{{ title }}
							</h3>
							<button
								v-if="enableClose"
								type="button"
								class="vm-btn-close"
								:aria-label="closeLabel"
								@click.prevent="close"
							></button>
						</div>
					</slot>
					<slot name="content">
						<div :id="`${id}-content`" class="vm-content">
							<slot></slot>
						</div>
					</slot>
				</div>
			</div>
		</Transition>
	</Teleport>
</template>

<script>
const TYPE_CSS = {
	type: [String, Object, Array],
	default: "",
};

const FOCUSABLE_ELEMENTS =
	'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])';
let animatingZIndex = 0;

export default {
	name: "VueModal",
	props: {
		name: {
			type: String,
			default: "",
		},
		title: {
			type: String,
			default: "",
		},
		baseZindex: {
			type: Number,
			default: 1051,
		},
		bgClass: TYPE_CSS,
		wrapperClass: TYPE_CSS,
		modalClass: TYPE_CSS,
		modalStyle: TYPE_CSS,
		inClass: Object.assign({}, TYPE_CSS, { default: "vm-fadeIn" }),
		outClass: Object.assign({}, TYPE_CSS, { default: "vm-fadeOut" }),
		bgInClass: Object.assign({}, TYPE_CSS, { default: "vm-fadeIn" }),
		bgOutClass: Object.assign({}, TYPE_CSS, { default: "vm-fadeOut" }),
		appendTo: {
			default: "body",
		},
		live: {
			type: Boolean,
			default: false,
		},
		enableClose: {
			type: Boolean,
			default: true,
		},
		modelValue: {
			type: Boolean,
			default: false,
		},
		closeLabel: {
			type: String,
			default: "Close",
		},
	},
	emits: [
		"before-open",
		"opening",
		"opened",
		"before-close",
		"closing",
		"closed",
		"update:modelValue",
	],
	data() {
		return {
			zIndex: 0,
			id: null,
			show: false,
			mount: false,
			elToFocus: null,
		};
	},
	created() {
		if (this.live) {
			this.mount = true;
		}
	},
	mounted() {
		this.id = "vm-" + this.$.uid;
		const valueToWatch = !this.name
			? "modelValue"
			: `$modal.state.modals.${this.name}`;

		this.$watch(
			valueToWatch,
			(newVal) => {
				if (newVal) {
					this.mount = true;
					this.$nextTick(() => {
						this.show = true;
					});
				} else {
					this.show = false;
				}
			},
			{
				immediate: true,
			},
		);
	},
	beforeUnmount() {
		this.elToFocus = null;
		this.name && this.$modal.hide(this.name);
	},
	methods: {
		close() {
			if (this.enableClose === true) {
				this.$emit("update:modelValue", false);
				this.name && this.$modal.hide(this.name);
			}
		},
		clickOutside(e) {
			if (e.target === this.$refs["vm-wrapper"]) {
				this.close();
			}
		},
		keydown(e) {
			if (e.which === 27 || e.keyCode === 27) {
				this.close();
			}
			if (e.which === 9 || e.keyCode === 9) {
				// Get only visible elements
				const all = [].slice
					.call(
						this.$refs["vm-wrapper"].querySelectorAll(
							FOCUSABLE_ELEMENTS,
						),
					)
					.filter(function (el) {
						return !!(
							el.offsetWidth ||
							el.offsetHeight ||
							el.getClientRects().length
						);
					});

				if (e.shiftKey) {
					if (
						e.target === all[0] ||
						e.target === this.$refs["vm-wrapper"]
					) {
						e.preventDefault();
						all[all.length - 1].focus();
					}
				} else {
					if (e.target === all[all.length - 1]) {
						e.preventDefault();
						all[0].focus();
					}
				}
			}
		},
		getAllVisibleWrappers() {
			return [].slice
				.call(document.querySelectorAll("[data-vm-wrapper-id]"))
				.filter((w) => w.display !== "none");
		},
		getTopZindex() {
			return this.getAllVisibleWrappers().reduce((acc, curr) => {
				return parseInt(curr.style.zIndex) > acc
					? parseInt(curr.style.zIndex)
					: acc;
			}, 0);
		},
		handleFocus(wrapper) {
			const autofocus = wrapper.querySelector("[autofocus]");

			if (autofocus) {
				autofocus.focus();
			} else {
				const focusable = wrapper.querySelectorAll(FOCUSABLE_ELEMENTS);

				focusable.length ? focusable[0].focus() : wrapper.focus();
			}
		},
		beforeOpen() {
			// console.log('beforeOpen');
			this.elToFocus = document.activeElement;
			const lastZindex = this.getTopZindex();

			if (animatingZIndex) {
				this.zIndex = animatingZIndex + 2;
			} else {
				this.zIndex =
					lastZindex === 0 ? this.baseZindex : lastZindex + 2;
			}
			animatingZIndex = this.zIndex;
			this.$emit("before-open");
		},
		opening() {
			// console.log('opening');
			this.$emit("opening");
		},
		opened() {
			// console.log('opened');
			this.handleFocus(this.$refs["vm-wrapper"]);
			this.$emit("opened");
		},
		beforeClose() {
			// console.log('beforeClose');
			this.$emit("before-close");
		},
		closing() {
			// console.log('closing');
			this.$emit("closing");
		},
		closed() {
			// console.log('closed');
			this.zIndex = 0;
			if (!this.live) {
				this.mount = false;
			}
			this.$nextTick(() => {
				window.requestAnimationFrame(() => {
					const lastZindex = this.getTopZindex();

					if (lastZindex > 0) {
						const all = this.getAllVisibleWrappers();

						for (let i = 0; i < all.length; i++) {
							const wrapper = all[i];

							if (parseInt(wrapper.style.zIndex) === lastZindex) {
								if (wrapper.contains(this.elToFocus)) {
									this.elToFocus.focus();
								} else {
									// console.log(wrapper);
									this.handleFocus(wrapper);
								}
								break;
							}
						}
					} else {
						if (document.body.contains(this.elToFocus)) {
							this.elToFocus.focus();
						}
					}
					animatingZIndex = 0;
					this.$emit("closed");
				});
			});
		},
	},
};
</script>

<style>
@reference "#css";

.vm-backdrop {
	@apply fixed inset-0 bg-black/0;
}

.vm-wrapper {
	@apply fixed inset-0 flex;
	@apply overflow-hidden;
	@apply outline-none;
}

.vm {
	@apply m-auto flex flex-col;
	@apply w-fit;
	@apply min-w-27.5 max-w-125;
	@apply max-h-[90dvh];
	@apply overflow-hidden;
	@apply cursor-default;
	@apply border border-accent/30;
	@apply bg-base-200;
	@apply shadow-none;
}

.vm-titlebar {
	@apply shrink-0 overflow-auto;
	@apply border-b-0 hidden;
}

.vm-title {
	@apply mt-0.5 mb-0;
	@apply inline-block;
	@apply text-lg font-normal;
}

.vm-btn-close {
	@apply btn btn-ghost;
	@apply float-right;
	@apply h-auto min-h-0;
	@apply border-0 bg-transparent;
	@apply p-0;
	@apply text-2xl leading-none;
	@apply text-base-content/40;
	@apply shadow-none;
}

.vm-btn-close::before {
	content: "×";
	font-family: Arial;
}

.vm-btn-close:hover,
.vm-btn-close:focus,
.vm-btn-close:focus:hover {
	@apply border-transparent bg-transparent;
	@apply text-base-content/60;
	@apply outline-none;
}

.vm-content {
	@apply flex flex-1;
	@apply min-h-0 w-full;
	@apply items-center flex-col;
	@apply overflow-hidden overflow-y-auto;

	padding-inline: 0;
}

.vm-content .full-hr {
	@apply mx-3.5 my-3.75;
	@apply w-auto;
	@apply border-0 border-t border-base-300;
}

.vm-fadeIn {
	animation-name: vm-fadeIn;
}

.vm-fadeOut {
	animation-name: vm-fadeOut;
}

.vm-fadeIn,
.vm-fadeOut {
	animation-duration: 0.25s;
	animation-fill-mode: both;
}

@keyframes vm-fadeIn {
	from {
		opacity: 0;
	}

	to {
		opacity: 1;
	}
}

@keyframes vm-fadeOut {
	from {
		opacity: 1;
	}

	to {
		opacity: 0;
	}
}
</style>
