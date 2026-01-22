
const navLinks = document.querySelectorAll("header nav a");
navLinks[0].classList.add("text-blue-600")


// navLinks.forEach(link => {
//     link.addEventListener("click", () => {
//         navLinks.forEach(l => l.classList.remove("text-blue-600"));
//         link.classList.add("text-blue-600");
//     });
// });



// With help of Ai

let sections = document.querySelectorAll('section')
// console.log(sections);

window.addEventListener('scroll', () => {

    let current = sections[0].id;

    sections.forEach(section => {
        // console.log(`${section.id} ${section.offsetTop}`);

        if (section.offsetTop - window.scrollY <= 200) {
            current = section.id
            // console.log('this ran ', current);
        }
    })

    navLinks.forEach(nav => {
        nav.classList.remove('text-blue-600')

        // console.log(nav.getAttribute('href'));
        if (nav.getAttribute('href') == `#${current}`) {
            nav.classList.add('text-blue-600')
        }

    })

    // console.log(`window scroll ${window.scrollY}`);
    // console.log('\n');
    // // console.log(current);


})
