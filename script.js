let jugador1 ={
    nombre:"dormido",
    salud:100
}
let jugador2 ={
    nombre:"despierto",
    salud:100
}

let nombre1= document.getElementById("nombre1")
let nombre2= document.getElementById("nombre2")

let salud1=document.getElementById("salud1")
let salud2=document.getElementById("salud2")
let dialogo=document.getElementById("dialogo")

nombre1.textContent=jugador1.nombre
salud1.textContent=jugador1.salud

nombre2.textContent=jugador2.nombre
salud2.textContent=jugador2.salud

let poke1= document.getElementById("poke1")
let poke2= document.getElementById("poke2")
let poke3 = document.getElementById("poke3")

function atacar(n){
    if(n==1){
        jugador2.salud-=15
        poke1.classList.add("ataque1")
        poke2.classList.add("daño")

        setTimeout(
            function(){
                poke1.classList.remove("ataque1")
                poke2.classList.remove("daño")

            },1000
        )
      dialogo.textContent=("dormido ha utilizado el ataque 1")
          
    }

    else if(n==2){
    jugador2.salud-=25
        poke1.classList.add("ataque2")
        poke2.classList.add("daño")

        setTimeout(
            function(){
                poke1.classList.remove("ataque2")
                poke2.classList.remove("daño")
            },1000
        )
         dialogo.textContent=("dormido ha utilizado el ataque 2")
          
        }

    else if(n==3){
        jugador2.salud-=20
        poke1.classList.add("ataque3")
        poke2.classList.add("daño")

        setTimeout(
            function(){
                poke1.classList.remove("ataque3")
                poke2.classList.remove("daño")
            },1000
        )
         dialogo.textContent=("dormido ha utilizado el ataque 3")
        
        }   
        

    else{
        jugador2.salud-=30
        poke3.classList.add("ataque4")
        poke2.classList.add("daño")

        setTimeout(
            function(){
                poke3.classList.remove("ataque4")
                poke2.classList.remove("daño")
            },1000
        )
         dialogo.textContent=("dormido ha utilizado el ataque 4")
         
    }

    if(jugador2.salud<1){
        salud2.textContent=0
        alert("ganaste")
         dialogo.textContent=("despierto ha ganado")
    }

    else{
       salud2.textContent= jugador2.salud
    }

  if(jugador2.salud>0){
      setTimeout(
        function(){
            contrataque()
        },1000
    )
  }
}

function contrataque(n){
if(n==1){
        poke2.classList.add("contra1")
          poke1.classList.add("daño")
          jugador1.salud-=16
setTimeout(
    function(){
        poke2.classList.remove("contra1")
        poke1.classList.remove("daño")
    },1000
    ) 
        }else{
             poke2.classList.add("contra1")
          poke1.classList.add("daño")
          jugador1.salud-=16
setTimeout(
    function(){
        poke2.classList.remove("contra1")
        poke1.classList.remove("daño")
    },1000
    ) 
        }

        salud1.textContent=jugador1.salud
}
