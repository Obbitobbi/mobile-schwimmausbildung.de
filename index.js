const siopu = document.querySelector('#signinopenpopup');
const sipu = document.querySelector('#signinpopup');
const htsi = document.querySelector('#htsi');
const htum = document.querySelector('#übermich');
const htk = document.querySelector('#kurse');



htsi.addEventListener('click', () => {
    window.location.href = '/sign-up.html';
})


siopu.addEventListener('click', () => {
    sipu.showModal()
})


htum.addEventListener('click', () => {
    window.location.href = '/ueber-mich.html';
})

htk.addEventListener('click', () => {
    window.location.href = '/kurse.html';
})


























const signInPopup = document.querySelector('#signinpopup');

if (signInPopup) {
  // Schließt das Popup, wenn man auf den Backdrop (daneben) klickt
  signInPopup.addEventListener('click', (event) => {
    const rect = signInPopup.getBoundingClientRect();
    const isInDialog = (
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom
    );
    
    // Wenn der Klick außerhalb der inneren Box war, schließen
    if (!isInDialog) {
      signInPopup.close();
    }
  });
}

