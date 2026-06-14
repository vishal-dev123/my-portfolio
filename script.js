 const texts = [
     "Information Technology Student",
     "98.7 Percentile in JEE Main",
     "300+ DSA Problems Solved",
     "Python Developer",
     "AI Enthusiast",
     "Future Software Engineer"
 ];

 let count = 0;
 let index = 0;
 let currentText = "";
 let letter = "";

 function type() {

     if (count === texts.length) {
         count = 0;
     }

     currentText = texts[count];
     letter = currentText.slice(0, ++index);

     document.getElementById("typing").textContent = letter;

     if (letter.length === currentText.length) {

         setTimeout(() => {
             count++;
             index = 0;
             type();
         }, 1500);

     } else {

         setTimeout(type, 100);

     }
 }

 type();