import { ResizeSensor } from "css-element-queries"

const resizeSensor = {

    mounted(el, binding, vnode) {
        if (binding.arg == "event") {
            el.resize_sensor = new ResizeSensor(el, (e) => binding.value(e));
        }
    },
    
    unmounted(el, binding, vnode) {
        if(el.resize_sensor)
        {
            el.resize_sensor.detach();
        }
    }
}

export { resizeSensor }