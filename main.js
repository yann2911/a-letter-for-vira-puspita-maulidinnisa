const message = `Two years ago, we started something that quietly changed my life.\nIn those two years, we laughed, we learned, we grew sometimes together, sometimes through misunderstanding, but always with love.\n\nThank you for the patience, the warmth, and for choosing me every day, even when it wasn't easy.\n\nNo matter where life takes us next, these two years will always be my favorite chapter with you.\n\nHappy 2nd anniversary, my love. I'm grateful for you today,tomorrow and always.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}