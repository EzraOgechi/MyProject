


var Typed= new Typed("#text",{
    String:["Frontend Developer", "Git And Github Tutor", "Web Developer"],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
});


const slides=document.querySelectorAll(".slides img");
let slideIndex=0;
let intervalId=null;

initializeSlide();
function initializeSlide(){

if(slides.length>0){
    slides[slideIndex].classList.add("display");
    intervalId=setInterval(nextSlide,2000);
}


}
function showSlide(index){
if(index>=slides.length){
    slideIndex=0;
}
else if(index<0){
    slideIndex=slides.length-1;
}




    slides.forEach(slide=>{
        slide.classList.remove("display");
    });
    slides[slideIndex].classList.add("display");


}
function prevSlide(){
    clearInterval(intervalId);
    slideIndex--;

    showSlide(slideIndex);

}
function nextSlide(){
    slideIndex++;
    showSlide(slideIndex);

}