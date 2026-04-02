const video1 = document.getElementById('projectVideo1');
const video2 = document.getElementById('projectVideo2');
const video3 = document.getElementById('projectVideo3');

// Sidebar elements //
const sideBar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const closeIcon = document.querySelector('.close-icon')


const hoverSign = document.querySelector('.hover-sign');
const globeContactBtn = document.getElementById('globeContactBtn');
const contactSection = document.getElementById('contact');
const contactNameInput = document.getElementById('contactName');

const videoList =[video1, video2, video3];

videoList.forEach (function(video){
    video.addEventListener("mouseover", function(){
        video.play()
        hoverSign.classList.add("active")
    })
    video.addEventListener("mouseout", function(){
    video.pause();
    hoverSign.classList.remove("active")
})
})

// Sidebar elements //
menu.addEventListener("click", function(){
    sideBar.classList.remove("close-sidebar")
    sideBar.classList.add("open-sidebar")
});

closeIcon.addEventListener("click", function(){
    sideBar.classList.remove("open-sidebar");
    sideBar.classList.add("close-sidebar");
    
})

if (globeContactBtn && contactSection) {
    globeContactBtn.addEventListener("click", function () {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });

        // Wait for the scroll animation, then move focus to the first contact input.
        if (contactNameInput) {
            setTimeout(function () {
                contactNameInput.focus();
            }, 500);
        }
    });
}