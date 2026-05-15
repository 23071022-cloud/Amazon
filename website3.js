// let prev=document.getElementById("box");
// let next=document.getElementById("box1");
// let image=document.querySelectorAll(".cards");
// prev.addEventListener("click",function(){
//     next.style.backgroundColor="red";
// })

let prev = document.getElementById("box");
let next = document.getElementById("box1");
let image = document.querySelectorAll(".Cards");
console.log(image);
let counter=0;
let el;
image.addEventListener("click", ()=> {
    alert(prev);
})

next.addEventListener("click", () => {
    counter-=500;
    alert("shdvh");
    image.forEach(el => {
        el.style.transform=`transalte(${counter}%)`
    })
})

