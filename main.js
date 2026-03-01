let progSection = document.querySelector('.three');
let proSpan = document.querySelectorAll('.progress span');


window.onscroll = function(){
if (window.scrollY >= progSection.offsetTop  + 100 ){
    proSpan.forEach(span => {
        span.style.width = span.dataset.width;
    });
}
}