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

        //^ ██████████████████████████████  SERVING METHODS

        assignCSSWords() {
            this.rgbColorCSS = `rgb(${this.rRGB}, ${this.gRGB}, ${this.bRGB})`;
        }

        assignCSSHTML() {
            this.elements = document.querySelectorAll(`.${this.name}`);

            switch (this.kind) {
                case "both":
                    this.elements.forEach((h1) => {
                        h1.style.color = this.rgbColorCSS;
                        h1.textContent = this.rgbColorCSS;
                    });
                    break;

                case "text":
                    this.elements.forEach((h1) => {
                        h1.style.color = this.rgbColorCSS;
                    });
                    break;

                case "background":
                    this.elements.forEach((h1) => {
                        h1.style.color = this.rgbColorCSS;
                    });
                    break;
            }
            }

            //^ ████████████████████████████████████  MAIN METHODS

            bright() {
                this.rRGB = random(86, 255);
                this.gRGB = random(86, 255);
                this.bRGB = random(86, 255);
                this.assignCSSWords();
                this.assignCSSHTML();
                return this.rgbColorCSS;
            }

            vivid() {
                return "helloo2";
            }
        }

        //^ //^ ██████████████████████████████  USAGE EXAMPLE

        const mycolor = new Color("test67", "text", 1);

    console.log(mycolor.bright()); 
});
