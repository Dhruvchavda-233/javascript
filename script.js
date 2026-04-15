// let h1=document.querySelector('h1')
// h1.addEventListener('click',function(){
//     console.log(this.innerText)
//     h1.style.color='blue'
// })
// let h2=document.querySelector('h2')
// h2.addEventListener('click',function(){
//     console.log(this.innerText)
//     h2.style.color='red'
// })
// let p=document.querySelector('p')
// p.addEventListener('click',function(){
//     console.log(this.innerText)
//     p.style.color='orange'
// })
// let btn=document.querySelector('button')
// btn.addEventListener('click',function(){
//     console.log(this.innerText)
//     btn.style.color='green'
// })

//This KEYWORD EXAMPLE

// function changeColor(){
//     console.log(this.innerText)
    
//     console.log(this.style.color="blue")
// }
// let h1=document.querySelector('h1')
// h1.addEventListener('click',changeColor)
// let h2=document.querySelector('h2')
// h2.addEventListener('click',changeColor)
// let p=document.querySelector('p')
// p.addEventListener('click',changeColor)
// let btn=document.querySelector('button')
// btn.addEventListener('click',changeColor)

//NDN
// let btn=document.querySelector('button')
// btn.addEventListener('click',function()
// {
//     console.log("clicked")
//     console.dir(event)
// })

// let input=document.querySelector('input')
// input.addEventListener('keydown',function(event)
// {
//     // console.log('pressed')
//     if(event.key=='ArrowUp') // for find key value
//     {
//         console.log('up')
//     }       
//         else if(event.key=='ArrowDown')     
//         {
//             console.log('down')
//         }
//         else if(event.key=='ArrowLeft')
//         {
//             console.log('left')
//         }
//         else if(event.key=='ArrowRight')
//         {
//             console.log('right')
//         }
         
// })
// let input=document.querySelector('input')
// input.addEventListener('keydown',function(event)
// {
//     // console.log('pressed')
//     if(event.key=='w') // (key name) for find key value
//     {
//         console.log('up')
//     }       
//         else if(event.key=='s')     
//         {
//             console.log('down')
//         }
//         else if(event.key=='a')
//         {
//             console.log('left')
//         }
//         else if(event.key=='d')
//         {


//             console.log('right')
//         }
         
// })

//  let form=document.querySelector('form')
//  form.addEventListener('submit',function(e)
// {
//     e.preventDefault()
//     console.log('form submit successefuy')
// })

//  let form=document.querySelector('form')
//  form.addEventListener('submit',function(e)
// {
//     e.preventDefault()
//     console.log('form submit successefuy')
//     let input=document.querySelector('input')
//     console.dir(input.value)
// })

// let form=document.querySelector('form')

// form.addEventListener('submit',function(e)
// {
//     e.preventDefault()
//     console.dir(this)
//     let use=this.elements[0]
//     let pass=this.elements[1]
//     // console.log(use.value)
//     // console.log(pass.value)
//     console.log('form submited')
// })
let form=document.querySelector('form')
let ui = document.querySelector("#user")
let pw=document.querySelector("#pass")

form.addEventListener('submit',function(e)
{ 
    e.preventDefault()
    console.dir(this) 
   
    // console.log(ui.value)
    // console.log(pw.value)
    alert(`user name${ui.value},password${pw.value}`)  

    
})
let h1 = document.querySelector("h1")
    h1.addEventListener("click",function(){
        console.log("para was clicked")
        
    })


