
<template>
    <div class="join w-full">
        <template v-for="(_, name) in $slots" :key="name">
            <slot
                :name="name"
                :type="name"
                :active="modelValue == name"
                :lock="!(modelValue == name) && fixedType"
                :on-click="() => select(name)"
            />
        </template>
    </div>
</template>

<script>
export default {
    props: {
        
        modelValue: {
            default: ''
        },
        fixedType: {
            type: Boolean,
            default: false
        }
    },

    emits: ['update:modelValue'],

    methods: {
        select(value) {
            if (this.fixedType || this.type === value) return;

            this.$emit('update:modelValue', value)
        }
    }
}
</script>