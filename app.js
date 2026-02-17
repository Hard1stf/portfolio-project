const section = document.querySelectorAll('.section'); // get all sections like an array.
const sectionBtnContainer = document.querySelector('.controllers'); // btn container.
const sectionBtns = document.querySelectorAll('.control'); // each btns like array.
const allSection = document.querySelector('.main-content'); // this is 'body'.

// console.log(sectionBtnContainer); // test

const PageTransitions = () => {
    for(let i = 0; i < sectionBtns.length; i++){
        // console.log(sectionBtns[i])
        sectionBtns[i].addEventListener('click', function() {
            let currentBtn = document.querySelectorAll('.active-btn');
            // console.log(currentBtn[0])
            currentBtn[0].className = currentBtn[0].className.replace('active-btn', '');
            this.className += ' active-btn';
        })
    }
} 

PageTransitions();

// const testing_button = () => {
//   sectionBtns.forEach((currSecBtn) => {
//     // console.log(currSecBtn);
//     currSecBtn.addEventListener('click', () => {
//       if (currSecBtn.classList.contains('active-btn')) {
//         // console.log(currSecBtn);
//         return;
//         // currSecBtn.classList.remove('active-btn');
//       } else {
//         let currentBtn = document.querySelectorAll('.active-btn');
//         currentBtn.forEach((c) => c.classList.remove('active-btn'));

//         currSecBtn.classList.add('active-btn');
//       }
//     });
//   });
// };
// testing_button();

