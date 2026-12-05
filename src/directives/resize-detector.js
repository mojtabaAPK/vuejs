const resizeSensor = {
    mounted(el, binding) {
        el._resizeCallback = binding.value;

        el._resizeObserver = new ResizeObserver(([entry]) => {
            el._resizeCallback?.({
                width: entry.contentRect.width,
                height: entry.contentRect.height,
                element: el
            });
        });

        el._resizeObserver.observe(el);
    },

    updated(el, binding) {
        el._resizeCallback = binding.value;
    },

    unmounted(el) {
        el._resizeObserver?.disconnect();
        delete el._resizeObserver;
        delete el._resizeCallback;
    }
}
export { resizeSensor };
