let btn = document.querySelector("button");
let main= document.querySelector("main");

btn.addEventListener('click', function(){
    console.log("clicked")
    let div = document.createElement('div')

    let x = Math.floor(Math.random()*100);
    let y = Math.floor(Math.random()*100);
    

    let c1 = Math.floor(Math.random()*256);
    let c2 = Math.floor(Math.random()*256);
    let c3 = Math.floor(Math.random()*256);

    div.style.position = 'absolute';
    div.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
    div.style.scale = 0.85;
    div.style.top = x + "%"
    div.style.left = y + "%"
    console.log(x);
    console.log(c1,c2,c3);
    main.appendChild(div);
})