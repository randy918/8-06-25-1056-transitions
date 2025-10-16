import _ from "https://cdn.jsdelivr.net/npm/underscore@1.13.6/modules/index-all.js";

document.addEventListener("DOMContentLoaded", function () {
  // Your code here

  //>  ████████████████████████████████████  SPINNER
  const loader = document.querySelector(".loader-wrapper");
  const content = document.querySelector(".content");

  // Show content and start fading out loader
  content.style.display = "block";
  loader.style.opacity = "0";
  // Hide loader completely after fade-out transition so it can't be interacted with
  loader.addEventListener("transitionend", () => {
    loader.style.display = "none";
  });

  //>  ████████████████████████████████████  RELOAD BUTTON
  const reloadButton = document.getElementById("reload-button");
  if (reloadButton) {
    reloadButton.addEventListener("click", function (event) {
      event.preventDefault(); // Prevent the link from navigating
      location.reload();
    });
  }

  document.body.style.backgroundColor = "green";

  //>  ███████████████ OPEN WEATHER API d1a7fcdb2d6f38c6b216b37322444de9

  // Generates a random integer between min and max (inclusive)
  function rInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // Generates a random floating-point number between min and max
  function rFloat(min, max) {
    return Math.random() * (max - min) + min;
  }

  //>  ████████████████████████████████████  BRIGHT BACKGROUND

  // function getBrightRandomRGB() {
  //     const rrr = r(86, 255);
  //     const ggg = r(86, 255);
  //     const bbb = r(86, 255);
  //     const rgbColor = `rgb(${rrr}, ${ggg}, ${bbb})`;
  //     return rgbColor;
  // }

  // document.body.style.backgroundColor = getBrightRandomRGB();

  //>  ████████████████████████████████████  BRIGHT BACKGROUND GRADIENT

  function getBrightRandomGradientRGB() {
    const rrr1 = rInt(86, 255);
    const ggg1 = rInt(86, 255);
    const bbb1 = rInt(86, 255);
    const rrr2 = rInt(46, 200);
    const ggg2 = rInt(46, 200);
    const bbb2 = rInt(46, 200);
    const rgbColor1 = `rgb(${rrr1}, ${ggg1}, ${bbb1})`;
    const rgbColor2 = `rgb(${rrr2}, ${ggg2}, ${bbb2})`;
    return [rgbColor1, rgbColor2];
  }

  const [color1, color2] = getBrightRandomGradientRGB();
  // Set the gradient as a CSS variable on the root element (<html>)
  document.documentElement.style.setProperty(
    "--gradient",
    `linear-gradient(${color1}, ${color2})`
  );
  // Add a class to the body to trigger the CSS animation
  document.body.classList.add("animated-gradient");

  //>  ████████████████████████████████████  DARK TITLE

  // function getDarkTitleRGB() {
  //   return getVividHSL();
  // }

  // function getDarkTitleRGB() {
  //   const rrrt = r(45, 125);
  //   const gggt = r(45, 125);
  //   const bbbt = r(45, 125);
  //   const rgbColort = `rgb(${rrrt}, ${gggt}, ${bbbt})`;
  //   return rgbColort;
  // }

  // const colort = getDarkTitleRGB();
  // //   console.table(colort); // Log the color to the console for debugging
  // const h1Elements1 = document.querySelectorAll(".h1Dark");
  // h1Elements1.forEach((h1) => {
  //   h1.style.color = colort;
  // });
  //>  ████████████████████████████████████  LIGHT TITLE
  function getLightTitleRGB() {
    const rrrl = rInt(86, 255);
    const gggl = rInt(86, 255);
    const bbbl = rInt(86, 255);
    const rgbColorl = `rgb(${rrrl}, ${gggl}, ${bbbl})`;
    return rgbColorl;
  }

  const colorl = getLightTitleRGB();
  //   console.table(colort); // Log the color to the console for debugging
  const h1Elements2 = document.querySelectorAll(".h1Light");
  h1Elements2.forEach((h1) => {
    h1.style.color = colorl;
  });

  //_ ████████████████████████████████████  DATA STRUCTURES

  //_ ████████████████████████████████████  DATA STRUCTURES

  //>  ████████████████████████████████████  RANDOM SHUTTERSTOCK IMAGE

  function setRandomShutterstockImage() {
    // Array of all Shutterstock images in the img folder
    const shutterstockImages = [
      'ashutterstock_2260187227.jpg',
      'ashutterstock_2290464509.jpg',
      'ashutterstock_2308412739.jpg',
      'ashutterstock_2325872667.jpg',
      'ashutterstock_2402783767.jpg',
      'b-shutterstock_1170133681.jpg',
      'b-shutterstock_1187026039.jpg',
      'b-shutterstock_1213704172.jpg',
      'b-shutterstock_1635456325.jpg',
      'b-shutterstock_2471994405.jpg',
      'b-shutterstock_2472216723.jpg',
      'b-shutterstock_60396709.jpg',
      'b-shutterstock_659478856.jpg',
      'b-shutterstock_734659807.jpg',
      'b-shutterstock_734659816.jpg',
      'b-shutterstock_771556573.jpg',
      'b-shutterstock_775412791.jpg',
      'b-shutterstock_862659.jpg',
      'c-shutterstock_1097911601.jpg',
      'c-shutterstock_1151947640.jpg',
      'c-shutterstock_1187026039.jpg',
      'c-shutterstock_1218431326.jpg',
      'c-shutterstock_13071313.jpg',
      'c-shutterstock_2026683713.jpg',
      'c-shutterstock_2076944065.jpg',
      'c-shutterstock_2307335629.jpg',
      'c-shutterstock_478433302.jpg',
      'c-shutterstock_787967179.jpg',
      'c-shutterstock_862658.jpg',
      'shutterstock_1008812092.jpg',
      'shutterstock_1153028378.jpg',
      'shutterstock_1155091171.jpg',
      'shutterstock_1172281516.jpg',
      'shutterstock_1195451770.jpg',
      'shutterstock_1813718341.jpg',
      'shutterstock_1821355691.jpg',
      'shutterstock_1883018371.jpg',
      'shutterstock_1908438040.jpg',
      'shutterstock_2023619090.jpg',
      'shutterstock_2024445242.jpg',
      'shutterstock_2166884119.jpg',
      'shutterstock_2182746143.jpg',
      'shutterstock_2193366901.jpg',
      'shutterstock_2194306323.jpg',
      'shutterstock_2195263755.jpg',
      'shutterstock_2243043999.jpg',
      'shutterstock_2260187227.jpg',
      'shutterstock_2272269211.jpg',
      'shutterstock_2274444143.jpg',
      'shutterstock_2284959069.jpg',
      'shutterstock_2290464509.jpg',
      'shutterstock_2290721027.jpg',
      'shutterstock_2304632449.jpg',
      'shutterstock_2308412739.jpg',
      'shutterstock_2325872667.jpg',
      'shutterstock_2334101807.jpg',
      'shutterstock_2393000671.jpg',
      'shutterstock_2402783767.jpg',
      'shutterstock_2458110853.jpg',
      'shutterstock_2478114439.jpg',
      'shutterstock_2530746385.jpg',
      'shutterstock_2530746401.jpg',
      'shutterstock_2662530617.jpg',
      'shutterstock_447940117.jpg'
    ];

    // Select a random image
    const randomIndex = rInt(0, shutterstockImages.length - 1);
    const randomImage = shutterstockImages[randomIndex];
    
    // Generate random position for the 200% closeup
    const randomX = rFloat(0, 100); // Random X position from 0% to 100%
    const randomY = rFloat(0, 100); // Random Y position from 0% to 100%
    
    // Set the image source and random position
    const imageElement = document.getElementById('random-shutterstock-image');
    if (imageElement) {
      imageElement.src = `img/${randomImage}`;
      imageElement.alt = `Random Shutterstock Image: ${randomImage}`;
      imageElement.style.objectPosition = `${randomX}% ${randomY}%`;
    }
  }

  // Call the function to set the random image
  setRandomShutterstockImage();

  //>  ████████████████████████████████████  GENERAL PROGRAM

  //?  ████████████████████████████████████  ASYNC AWAIT

  //>  ████████████████████████████████████  GENERAL PROGRAM
});

// console.log(document.documentElement);

//^ ████████████████████████████████████  MISC
