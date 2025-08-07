
const todasLi = document.querySelectorAll("li")

const ul = document.querySelector("ul")



const remover = document.querySelectorAll(".material-symbols-outlined")
const span = document.querySelector(".material-symbols-outlined").textContent
console.log(span)


remover.forEach((span) =>{
    span.addEventListener("click",function(e){
        const liItem = e.target.parentElement;
        liItem.remove()
    })
})


todasLi.forEach(li => {
    li.addEventListener("click",function(){
    const cross = li.style.textDecoration;

    if( cross === "line-through"){
        li.style.textDecoration = "none"
    }
    else{
        li.style.textDecoration = "line-through"
    }
})

})


const bnt = document.querySelector(".btn")

const input = document.querySelector("input")

bnt.addEventListener("click", function(){
    if( input.value === "")
        {alert("Insere uma tarefa")}

    else{
       
        const x = document.createElement("span")
        x.className = "material-symbols-outlined"
        x.textContent = "close"

        const li = document.createElement("li")
        li.appendChild(document.createTextNode(input.value))
        li.appendChild(x)
        ul.appendChild(li)

        //removerExtra = [...remover]
        //console.log(removerExtra)


        
        //li.appendChild(removerExtra[0])

    //li.append(span)
    //cappendChild() is used to append an element into the DOM, but you're trying to add a string. 
    // You can use .innerHTML = to add a string as HTML into an element (while replacing all of its content), or you can also use .insertAdjacentHTML(position, html)
    
        li.addEventListener("click",function(){
             const cross = li.style.textDecoration;

            if( cross === "line-through"){
                li.style.textDecoration = "none"
            }
            else{
                li.style.textDecoration = "line-through"
            }
            })

        
        x.addEventListener("click",function(e){
        const liItem = e.target.parentElement;
        liItem.remove()
        })
        }


        
        input.value=""
    })

document.addEventListener("keypress",function(event){
    if( event.keyCode === 13){
        event.preventDefault()
        document.querySelector(".btn").click()
    }
})


/*const li = document.querySelector("li")

li.addEventListener("click",function(){
    const cross = li.style.textDecoration;

    if( cross === "none"){
        li.style.textDecoration = "line-through"
    }
    else{
        li.style.textDecoration = "none"
    }
})





/*()=> 
    li.style.textDecoration = "line-through")
*/
