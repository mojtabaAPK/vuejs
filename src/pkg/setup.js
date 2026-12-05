import { encode, decode } from "@msgpack/msgpack";
import mitt from "mitt";
import { v4 as uuidv4 } from 'uuid';

document.uuidv4 = uuidv4();
document.event = mitt();

if (!String.prototype.format) {
    String.prototype.format = function () {
        var args = arguments;
        return this.replace(/{(\d+)}/g, function (match, number) {
            return typeof args[number] != "undefined" ? args[number] : match;
        });
    };
};

if (!document.__proto__.request) {
    document.__proto__.request = (url, onSuccess, onError, body={}, method="POST") => {
        const option = {
            method:method,
            headers: {
                "Content-Type": "application/json",
            },
            
        };
        if(method=='POST')
        {
            
        }
        return fetch(
            url,
            option
        )
        .then(r => r.arrayBuffer())
        .then(buffer => decode(new Uint8Array(buffer)))
        .then(onSuccess)
        .catch(onError);
    }
}

if (!document.__proto__.sleep) {
    document.__proto__.sleep = (ms) => {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

if (!document.__proto__.cssVar) {
    document.__proto__.cssVar = (name, value) => {
        if (value) document.documentElement.style.setProperty(name, value);
        return getComputedStyle(document.documentElement).getPropertyValue(name);
    }
}

if (!document.__proto__.getTheme) {
    document.__proto__.getTheme = () => {
        return localStorage.getItem("theme");
    }
}
if (!document.__proto__.setTheme) {
    const themeChange = new Event("themeChange");
    document.__proto__.setTheme = (name) => {
        document.documentElement.setAttribute("data-theme", name);
        localStorage.setItem("theme", name);
        themeChange.data = {name};
        document.dispatchEvent(themeChange);
    }
}

document.setTheme(document.getTheme() || 'light');

if (!document.__proto__.showLoading) {
    const showLoading = new Event("showLoading");
    
    document.__proto__.showLoading = () => {
        document.dispatchEvent(showLoading);
    }
}

if (!document.__proto__.hideLoading) {
    const hideLoading = new Event("hideLoading");
    document.__proto__.hideLoading = () => {
        document.dispatchEvent(hideLoading);
    }
}

if (!document.__proto__.hideAllDropDown) {
    document.__proto__.hideAllDropDown = () => {
        const els = document.getElementsByClassName("dropdown");
        Array.from(els).forEach((v, k, arr) => {
            var all_elem = v.getElementsByTagName("*");
            Array.from(all_elem).forEach((vv, kk, arrr) => {
                setTimeout(
                    () => {
                        vv.blur();
                    }, 500
                )
            })

        })
    }
}


Storage.prototype.setObject = function (key, value) {
    this.setItem(key, JSON.stringify(value));
}

Storage.prototype.getObject = function (key) {
    var value = this.getItem(key);
    return value && JSON.parse(value);
}