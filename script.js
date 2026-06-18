// =============================
// NAVEGAÇÃO
// =============================

const botoes = document.querySelectorAll(".nav-btn");
const secoes = document.querySelectorAll(".section");


botoes.forEach(botao => {

    botao.addEventListener("click", () => {


        botoes.forEach(b =>
            b.classList.remove("active")
        );


        secoes.forEach(s =>
            s.classList.remove("active")
        );


        botao.classList.add("active");


        document
        .getElementById(botao.dataset.section)
        .classList.add("active");


    });

});



// =============================
// DADOS
// =============================


let transacoes =
JSON.parse(
localStorage.getItem("conectaTransacoes")
)
|| [];



function salvar(){

localStorage.setItem(
"conectaTransacoes",
JSON.stringify(transacoes)
);

}




// =============================
// CALCULOS
// =============================


function valores(){

let receitas = 0;

let despesas = 0;



transacoes.forEach(t=>{


if(t.tipo==="receita"){

receitas += t.valor;

}else{

despesas += t.valor;

}


});



return {

receitas,

despesas,

saldo: receitas-despesas

};


}




// =============================
// DASHBOARD
// =============================


function atualizarDashboard(){


let dados = valores();



document.getElementById("saldoTotal")
.innerHTML =
`R$ ${dados.saldo.toFixed(2)}`;



document.getElementById("totalReceitas")
.innerHTML =
`R$ ${dados.receitas.toFixed(2)}`;



document.getElementById("totalDespesas")
.innerHTML =
`R$ ${dados.despesas.toFixed(2)}`;



document.getElementById("valorDisponivel")
.innerHTML =
`R$ ${dados.saldo.toFixed(2)}`;



gerarGrafico();



}




// =============================
// CADASTRO
// =============================



const formulario =
document.getElementById("formLancamento");



formulario.addEventListener(
"submit",

(e)=>{


e.preventDefault();



let nova = {


id: Date.now(),


descricao:
document.getElementById("descricao").value,


valor:
Number(
document.getElementById("valor").value
),


tipo:
document.getElementById("tipo").value,


categoria:
document.getElementById("categoria").value,


data:
document.getElementById("data").value


};




transacoes.push(nova);



salvar();


atualizarTudo();



formulario.reset();



document.getElementById("mensagem")
.innerHTML =
"Lançamento adicionado!";


});





// =============================
// HISTÓRICO
// =============================


function atualizarHistorico(){


let lista =
document.getElementById("listaHistorico");



lista.innerHTML="";



let pesquisa =
document.getElementById("pesquisaHistorico")
.value
.toLowerCase();



let filtro =
document.getElementById("filtroTipo")
.value;



transacoes
.slice()
.reverse()

.filter(t=>{


return t.descricao
.toLowerCase()
.includes(pesquisa);


})


.filter(t=>{


return filtro===""
||
t.tipo===filtro;


})



.forEach(t=>{


let div =
document.createElement("div");


div.className =
"item-historico";



div.innerHTML = `


<div>

<strong>

${t.descricao}

</strong>


<p>

${t.categoria}

</p>


</div>


<div>


${t.tipo==="receita"
?"🟢"
:"🔴"}



R$ ${t.valor.toFixed(2)}


<button onclick="remover(${t.id})">

🗑

</button>


</div>


`;



lista.appendChild(div);



});


}





document
.getElementById("pesquisaHistorico")
.addEventListener(
"input",
atualizarHistorico
);



document
.getElementById("filtroTipo")
.addEventListener(
"change",
atualizarHistorico
);






// =============================
// EXCLUIR
// =============================



function remover(id){


transacoes =
transacoes.filter(t=>
t.id!==id
);


salvar();


atualizarTudo();


}







// =============================
// GRÁFICO
// =============================


let grafico;


function gerarGrafico(){


let ctx =
document.getElementById("graficoDashboard");


if(!ctx)return;



if(grafico){

grafico.destroy();

}



let dados = valores();



grafico = new Chart(ctx,{


type:"doughnut",


data:{


labels:[

"Receitas",

"Despesas"

],


datasets:[{

data:[

dados.receitas,

dados.despesas

]


}]


},


options:{


responsive:true,


plugins:{


legend:{


position:"bottom"


}


}


}



});


}








// =============================
// ORÇAMENTO
// =============================


function atualizarOrcamento(){



let alimentacao=0;

let transporte=0;



transacoes.forEach(t=>{


if(t.tipo==="despesa"){


if(t.categoria==="Alimentação")
alimentacao += t.valor;



if(t.categoria==="Transporte")
transporte += t.valor;


}


});




document.getElementById("alimValor")
.innerHTML =
`R$ ${alimentacao.toFixed(2)} / R$ 800`;



document.getElementById("transValor")
.innerHTML =
`R$ ${transporte.toFixed(2)} / R$ 500`;




document.getElementById("alimBarra")
.style.width =
Math.min(
alimentacao/800*100,
100
)
+"%";



document.getElementById("transBarra")
.style.width =
Math.min(
transporte/500*100,
100
)
+"%";



}







// =============================
// RELATÓRIOS
// =============================


function atualizarRelatorios(){



let dados =
valores();



document.getElementById("relatorioReceitas")
.innerHTML =
`R$ ${dados.receitas.toFixed(2)}`;



document.getElementById("relatorioDespesas")
.innerHTML =
`R$ ${dados.despesas.toFixed(2)}`;



let categorias={};



transacoes.forEach(t=>{


if(t.tipo==="despesa"){


if(!categorias[t.categoria]){

categorias[t.categoria]=0;

}


categorias[t.categoria]+=t.valor;


}


});



let area =
document.getElementById("categoriasRelatorio");



area.innerHTML="";



for(let c in categorias){


area.innerHTML += `

<p>

<b>${c}</b>

-

R$ ${categorias[c].toFixed(2)}

</p>

`;


}



}







// =============================
// ATUALIZAR TUDO
// =============================



function atualizarTudo(){


atualizarDashboard();


atualizarHistorico();


atualizarOrcamento();


atualizarRelatorios();


}



atualizarTudo();