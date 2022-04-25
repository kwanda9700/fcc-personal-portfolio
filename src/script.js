/* =================
  TESTS, LOOK AT THESE
  Reading tests will always help you discover your requirements.
  You can make this window bigger. 
   ===================
*/

const {
    core: { test, expect, run },
    prettify
  } = window.jestLite;
  
  /* =================
    FIND ELEMENTS
    These are all the elements we will look for.
     ===================
  */
  const getHeader = document.querySelectorAll("header"),
    getH1 = document.querySelectorAll("h1"),
    getSiteHeader = document.querySelectorAll(".c-site-header"),
    getAria = document.querySelectorAll('nav[aria-label="Main Site Links."]'),
    getMain = document.querySelectorAll("main"),
    getFooter = document.querySelectorAll("footer"),
    getSiteFooter = document.querySelectorAll(".c-site-footer"),
    getIFrame = document.querySelectorAll("iframe"),
    getImage = document.querySelectorAll("img"),
    getWords = document.body.innerText;
  
  /* =================
     ASSERTIONS 
     These are the things we check are true about your page.
     Read and update your HTML to discover the requirements.
     The tests will run every time you update your code.
     ===================
  */
  test("There is at least one header element", () => {
    expect(getHeader.length).toBeGreaterThanOrEqual(1);
  });
  test("There is at least one h1", () => {
    expect(getH1.length).toBeGreaterThanOrEqual(1);
  });
  test("There is only one header element with the class c-site-header", () => {
    expect(getSiteHeader.length).toBe(1);
  });
  test("There is a nav element with an aria-label of Main Site Links.", () => {
    expect(getAria.length).toBeGreaterThanOrEqual(1);
  });
  test("There is only one main element", () => {
    expect(getMain.length).toBe(1);
  });
  test("There is at least one footer element", () => {
    expect(getFooter.length).toBeGreaterThanOrEqual(1);
  });
  test("There is only one footer element with the class c-site-footer", () => {
    expect(getSiteFooter.length).toBe(1);
  });
  test("There is embedded video", () => {
    expect(getIFrame.length).toBeGreaterThanOrEqual(1);
  });
  test("There is at least one image", () => {
    expect(getImage.length).toBeGreaterThanOrEqual(1);
  });
  test("There are at least 500 words on the page", () => {
    expect(getWords.length).toBeGreaterThanOrEqual(500);
  });
  
  const console = document.getElementById("tests");
  prettify.toHTML(run(), console);
  
  // document.getElementById("imageblock").addEventListener("click", (event) => {
  //   event.target.style.backgroundColor = "#ffffff";
  //   event.target.setAttribute("src", "https://i.ibb.co/4MpJshy/IMG-20210406-152103-13.jpg");
  // });
  function afterClick() {
    var image = document.getElementById("myProPic");
    if (image.src.match("https://i.ibb.co/qmdPStW/IMG-20210406-152103-2.jpg")) {
      image.src = "https://i.ibb.co/jGDHVnK/IMG-20210406-152103-13.jpg";
    } else if (
      image.src.match("https://i.ibb.co/jGDHVnK/IMG-20210406-152103-13.jpg")
    ) {
      image.src = "https://i.ibb.co/0mpJFyT/Copy-of-Kwanda-Silekwa.jpg";
    } else if (
      image.src.match("https://i.ibb.co/0mpJFyT/Copy-of-Kwanda-Silekwa.jpg")
    ) {
      image.src =
        "https://i.ibb.co/cCw72YJ/efdad6f9-7caa-4f7b-86cb-0de45523a1e3.jpg";
    } else {
      image.src = "https://i.ibb.co/qmdPStW/IMG-20210406-152103-2.jpg";
    }
  }
  
  // function getNumberOrString(value) {
  //   // Convert a string value to a number if possible
  //   let number_value = Number(value);
  //   if (Number.isNaN(number_value)) {
  //     return value;
  //   } else {
  //     return number_value;
  //   }
  // }
  
  // var msg =
  //   "Hey I am an aspiring software developer! I'm interested in a career in technology because it's an opportunity to combine my analytical skills with my creative abilities. As a software engineer, I believe that technology represents unlimited possibilities, especially in the data analytics industry. I find working in technology to be a rewarding career that allows me to learn new skills every day and use them to create unique games that transport users to distant worlds. Ultimately, I plan to become a data analyst, and this position can help me develop the skills for that position. I've been interested in data analytics since my earliest programming experiences, but I really discovered my passion for it when I took part in a python boot camp last year. After learning key skills in data analytics, we were able to interpret and analyse real world data using analytic tools like python, powerBI, jupyter notebook, etc. Seeing how every piece of raw data works together to create an interpretable and meaningful patterns in data was an exciting experience, and I plan to bring my skills with.";
  // document.getElementById("speakButton").addEventListener("click", (event) => {
  //   window.speechSynthesis.speak(
  //     new SpeechSynthesisUtterance(getNumberOrString(msg))
  //   );
  // });
  
  function changebackground() {
    var bgColor = document.getElementById("about");
    // alert(document.getElementById("about").style.background);
    if (bgColor.style.background == "") {
      bgColor.style.backgroundColor = "salmon";
      bgColor.style.background = "salmon";
    } else if (bgColor.style.backgroundColor == "green") {
      bgColor.style.backgroundColor = "#20b2aa";
      bgColor.style.background = "";
    } else {
      bgColor.style.backgroundColor = "green";
      bgColor.style.background = "green";
    }
  }
  