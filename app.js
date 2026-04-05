const sections = document.querySelectorAll('.section'); // get all sections like an array.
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

    allSection.addEventListener('click', e => {
        // console.log(e.target);
        const id = e.target.dataset.id;
        // console.log(id);
        if(id){
            sectionBtns.forEach(btn => {
                btn.classList.remove('active')
                // if (btn.classList.contains('active-btn')) {
                //     e.target.classList.add('active');
                // }
                
                // sections.forEach(section => {
                    //     section.classList.remove('active');
                    // })
                    
                    // const element = document.getElementById(id);
                    // element.classList.add('active');
                })
                // e.target.classList.add('active'); // This is a small style bug that apply animation on nav buttons. 
                sections.forEach(section => {
                    section.classList.remove('active')
                })
                const element = document.getElementById(id);
                element.classList.add('active');
        }
    })

    // Toggle theme
    const themeBtn = document.querySelector(".theme-btn");
    themeBtn.addEventListener("click", () => {
        let element = document.body;
        element.classList.toggle('light-mode')
    })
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

