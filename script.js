// =======================================
// ЧЕЛОВЕК, КОТОРЫЙ СТАЛ МОИМ МИРОМ ❤️
// BOOK ENGINE v2
// =======================================



const pages = document.querySelectorAll(".page");



let currentPage = 0;



// =======================================
// СОЗДАЕМ ПАНЕЛЬ КНИГИ
// =======================================


const controls = document.createElement("div");

controls.className = "book-controls";


controls.innerHTML = `


<button id="prevPage">
←
</button>


<div class="counter">

Страница 
<span id="currentNumber">
1
</span>

из

<span id="totalNumber">
${pages.length}
</span>

</div>


<button id="nextPage">
→
</button>


`;



document.body.appendChild(controls);







// =======================================
// СКРЫВАЕМ СТРАНИЦЫ
// =======================================


function hidePages(){


pages.forEach(page=>{


page.style.display="none";


});


}







// =======================================
// ПОКАЗАТЬ СТРАНИЦУ
// =======================================


function showPage(number){



if(number < 0){

number=0;

}



if(number >= pages.length){

number=pages.length-1;

}




hidePages();



let page = pages[number];



page.style.display="block";



page.classList.remove("page-animation");



setTimeout(()=>{

page.classList.add("page-animation");

},50);




currentPage=number;

updateChapter(number);


document
.getElementById("currentNumber")
.textContent=number+1;





// сохраняем прогресс

localStorage.setItem(
"loveBookProgress",
number
);



}





// =======================================
// КНОПКИ
// =======================================



document
.getElementById("nextPage")
.onclick=()=>{


showPage(currentPage+1);


};




document
.getElementById("prevPage")
.onclick=()=>{


showPage(currentPage-1);


};







// =======================================
// КНОПКА НА ОБЛОЖКЕ
// =======================================


const start =
document.getElementById("startBook");



const continueButton =
document.getElementById("continueBook");






start.onclick=()=>{


showPage(1);



localStorage.setItem(
"loveBookStarted",
"true"
);



};







// если уже читал


if(
localStorage.getItem("loveBookStarted")
){


continueButton.style.display="block";



continueButton.onclick=()=>{


let saved =
localStorage.getItem(
"loveBookProgress"
);



showPage(
saved ? Number(saved) : 1
);



};


}







// =======================================
// КЛАВИАТУРА ПК
// =======================================


document.addEventListener(
"keydown",
(e)=>{


if(e.key==="ArrowRight"){


showPage(currentPage+1);


}



if(e.key==="ArrowLeft"){


showPage(currentPage-1);


}



});









// =======================================
// СВАЙПЫ ТЕЛЕФОН
// =======================================


let touchStart=0;



document.addEventListener(
"touchstart",
(e)=>{


touchStart =
e.changedTouches[0].screenX;


});





document.addEventListener(
"touchend",
(e)=>{


let touchEnd =
e.changedTouches[0].screenX;



if(
touchStart-touchEnd > 70
){


showPage(currentPage+1);


}




if(
touchEnd-touchStart > 70
){


showPage(currentPage-1);


}



});








// =======================================
// СТАРТ
// =======================================



let savedPage =
localStorage.getItem(
"loveBookProgress"
);



if(savedPage){

showPage(
Number(savedPage)
);

}

else{

showPage(0);

}





console.log(
`
❤️ Алекс и Элизабет

Каждая страница —
это маленькая часть вашей истории.
`
);

function updateChapter(index){


let chapter =
pages[index]
.querySelector(".chapter-title");



let name =
document.querySelector(".chapter-name");



if(chapter){


name.innerText =
chapter.dataset.chapter ||
chapter.innerText;


}

else{


name.innerText =
"Человек, который стал моим миром";


}



document
.getElementById("topPage")
.innerText=index+1;


}