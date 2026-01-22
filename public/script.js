let showmenuicon = document.getElementById("menutoggle")
let showmenu = document.getElementById("navbar")

showmenuicon.addEventListener("click",()=>{
    showmenu.classList.toggle("active");

    if(showmenu.classList.contains("active")){
        showmenuicon.classList.remove("bx-menu");
        showmenuicon.classList.add("bx-x");
    }
    else{
        showmenuicon.classList.remove("bx-x");
        showmenuicon.classList.add("bx-menu");
    }
});






// let showmenuicon = document.getElementById("menutoggle");
// let showmenus = document.getElementById("menus")

// showmenuicon.addEventListener("click",()=>{
//     showmenus.classList.toggle("active");

//     if(showmenus.classList.contains("active")){
//         showmenuicon.classList.remove("bx-menu");
//         showmenuicon.classList.add("bx-x");
//     }
//     else{
//         showmenuicon.classList.remove("bx-x");
//         showmenuicon.classList.add("bx-menu");   
//     }
// });