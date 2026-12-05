
<template>
    <label class="swap w-min">
        <input
            type="checkbox"
            class="w-auto!"
            :checked="modelValue === trueValue"
            @change="onChange"
        />

        <div class="swap-on flex justify-center items-center rounded-md size-8">
            <slot name="on" />
        </div>

        <div class="swap-off flex justify-center items-center rounded-md size-8">
            <slot name="off"/>
        </div>
    </label>
</template>

<script>
export default {
    props: {
        modelValue: {
            default: ''
        },
        trueValue: {
            default: 'true'
        },
        falseValue: {
            default: 'false'
        }
    },

    emits: ['update:modelValue'],

    methods: {
        onChange(event) {
            this.$emit(
                'update:modelValue',
                event.target.checked ? this.trueValue : this.falseValue
            )
        }
    }
}
</script>