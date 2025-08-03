//_        ALERT
//!        ALERT
//~        ALERT
//?        NOTICE
//>        NOTICE
//<        NOTICE
//^        NOTICE
//$        NOTICE
//-        NOTICE
//* ████████████████████████████████████  ISOLATE
//^        SPINNER

window.addEventListener("load", function () {
    const loader = document.querySelector(".loader-wrapper");
    const content = document.querySelector(".content");

    // Start the fade-out by setting opacity to 0
    loader.style.opacity = "0";

    // Listen for the end of the transition
    loader.addEventListener(
        "transitionend",
        function () {
            // Hide the loader completely after the transition finishes
            loader.style.display = "none";
        },
        { once: true }
    ); // Use { once: true } to automatically remove the listener

    // Show the main content
    content.style.display = "block";
});

//?        RANDOM

document.addEventListener("DOMContentLoaded", function () {
    function random(min, max) {
        // 2.0, accepts single value for 1-x
        if (max === undefined) {
            max = min;
            min = 1;
        }
        const randomNumber =
            min - 1 + Math.ceil(Math.random() * (max + 1 - min));
        return randomNumber;
    }

    //<        COLOR CLASS

    class Color {
        constructor(name, kind, amt) {
            this.name = name;
            this.kind = kind;
            this.amt = amt;
            this.rRGB = 0;
            this.gRGB = 0;
            this.bRGB = 0;
            this.hHSL = 0;
            this.sHSL = 0;
            this.lHSL = 0;
            this.hHSB = 0;
            this.sHSB = 0;
            this.bHSB = 0;
            this.rgbColorCSS = "";
            this.hslColorCSS = "";
            this.hsbColorCSS = "";
            this.elements = null;
        }

        //^        SERVING METHODS

        assignRGBWords() {
            this.rgbColorCSS = `rgb(${this.rRGB}, ${this.gRGB}, ${this.bRGB})`;
        }

        assignHSLWords() {
            this.hslColorCSS = `hsl(${this.hHSL}, ${this.sHSL}%, ${this.lHSL}%)`;
        }

        assignCSSHTML() {
            this.elements = document.querySelectorAll(`.${this.name}`);

            switch (this.kind) {
                case "both":
                    this.elements.forEach((element) => {
                        element.style.color = this.rgbColorCSS;
                        element.textContent = this.rgbColorCSS;
                    });
                    break;

                case "text":
                    this.elements.forEach((element) => {
                        element.textContent = this.rgbColorCSS;
                    });
                    break;

                case "background":
                    this.elements.forEach((element) => {
                        element.style.backgroundColor = this.rgbColorCSS;
                    });
                    break;

                case "contrast":
                    this.elements.forEach((element) => {
                        element.style.color = this.getContrastingTextColor(
                            this.rgbColorCSS
                        );
                        element.textContent = this.rgbColorCSS;
                        element.style.backgroundColor = this.rgbColorCSS;
                    });
                    break;
            }
        }

        getContrastingTextColor(rgbColor) {
            const rgb = rgbColor.match(/\d+/g).map(Number);
            const luminance = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
            return luminance > 149 ? "black" : "white";
        }

        rgbToHSL() {
            let r = this.rRGB / 255;
            let g = this.gRGB / 255;
            let b = this.bRGB / 255;
            console.log(g);

            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);

            let h = 0,
                s = 0,
                l = (max + min) / 2;

            if (max === min) {
                h = s = 0; // achromatic
            } else {
                const d = max - min;
                s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

                switch (max) {
                    case r:
                        h = (g - b) / d + (g < b ? 6 : 0);
                        break;
                    case g:
                        h = (b - r) / d + 2;
                        break;
                    case b:
                        h = (r - g) / d + 4;
                        break;
                }
                h /= 6;
            }

            this.hHSL = Math.round(h * 360);
            this.sHSL = Math.round(s * 100);
            this.lHSL = Math.round(l * 100);
            this.assignHSLWords(); // Correctly call the method on the instance
            return this.hslColorCSS;
        }

        hslToRGB() {
            // Converts the instance's HSL values to RGB
            let h = this.hHSL;
            let s = this.sHSL / 100;
            let l = this.lHSL / 100;
            let r, g, b;

            if (s === 0) {
                r = g = b = l; // achromatic
            } else {
                const hue2rgb = (p, q, t) => {
                    if (t < 0) t += 1;
                    if (t > 1) t -= 1;
                    if (t < 1 / 6) return p + (q - p) * 6 * t;
                    if (t < 1 / 2) return q;
                    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
                    return p;
                };

                const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
                const p = 2 * l - q;
                r = hue2rgb(p, q, h / 360 + 1 / 3);
                g = hue2rgb(p, q, h / 360);
                b = hue2rgb(p, q, h / 360 - 1 / 3);
            }

            this.rRGB = Math.round(r * 255);
            this.gRGB = Math.round(g * 255);
            this.bRGB = Math.round(b * 255);
        }
        //^        MAIN METHODS

        bright() {
            this.rRGB = random(86, 255);
            this.gRGB = random(86, 255);
            this.bRGB = random(86, 255);
            this.assignRGBWords();
            this.assignCSSHTML();
            return this.rgbColorCSS;
        }

        vivid() {
            this.hHSL = random(0, 360);
            this.sHSL = random(80, 100);
            this.lHSL = random(40, 60); // Use a good range for vividness

            this.hslToRGB(); // Convert the new HSL to RGB
            this.assignRGBWords(); // Create the `rgb(...)` string
            this.assignCSSHTML(); // Apply the color to the DOM element
            return this.rgbColorCSS;
        }

        vividMulti() {
            this.hHSL = random(0, 360);
            this.sHSL = random(80, 100);
            this.lHSL = random(40, 60); // Use a good range for vividness

            this.hslToRGB(); // Convert the new HSL to RGB
            this.assignRGBWords(); // Create the `rgb(...)` string
            this.assignCSSHTML(); // Apply the color to the DOM element
            return this.rgbColorCSS;
        }
    }

    //<        USAGE EXAMPLES

    // "text" or "background" "contrast" or "both"
    const mycolor = new Color("test67", "contrast", 1);
    mycolor.bright();
    

    const mycolor2 = new Color("test68", "contrast", 1);
    mycolor2.bright();
    // console.log(mycolor.vivid());
});
