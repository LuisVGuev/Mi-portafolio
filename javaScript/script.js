const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.pageX+"px";

cursor.style.top=e.pageY+"px";

});



const observer=new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});



document.querySelectorAll(".content").forEach((el)=>{

observer.observe(el);

});



document
.getElementById("contact-form")
.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Message sent successfully");

});