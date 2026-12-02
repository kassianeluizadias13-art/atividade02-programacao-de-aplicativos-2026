let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];

let id = 3 

let editar = -1

function mostrar(){
  const listarOficina = document.getElementById("lista-oficinas")
  listarOficina.innerHTML = ""

  for(var i = 0; i < oficinas.length; i++ ){
    var oficina = oficinas[i]

  listarOficina.innerHTML += `
 <ul id="lista-oficinas">
                <div class="nome">${oficina.nome}</div>
                <span class="categoria">${oficina.categoria}</span>
                <div class="data">${oficina.data}</div>
                <p>${oficina.descricao}</p>
                <input id="data" type="date">${oficina.data}</input>
                <input id="carga-horaria" type="number" min="1" step="1">${oficina.cargaHoraria}</input>
                <button type="button" onclick="deletar('${oficina.nome}')">Deletar</button>
                <button type="button" onclick="atualizar('${oficina.nome}')">Atualizar</button>
            </ul>
`
}
}


const btnCadastrar = document.getElementById("botao-cadastrar")

btnCadastrar.addEventListener("click", cadastrar => {
  oficinas.nome = document.getElementById("nome").value
  oficinas.categoria = document.getElementById("categoria").value
  oficinas.turno = document.getElementById("turno").value
  oficinas.vagas = document.getElementById("vagas").value
  oficinas.data  = document.getElementById("data").value
  oficinas.cargaHoraria  = document.getElementById("carga-horaria").value
  oficinas.descricao  = document.getElementById("descricao").value

if ( oficinas.nome && oficinas.categoria && oficinas.data 
  && oficinas.turno &&  oficinas.vagas && oficinas.cargaHoraria && oficinas.descricao){
   
    var novoCadastro = {
    id: oficinas.id ,
    nome:  oficinas.nome,
    categoria: oficinas.categoria ,
    vagas: oficinas.vagas,
    data: oficinas.data ,
    turno:  oficinas.turno,
    cargaHoraria: oficinas.cargaHoraria ,
    descricao: oficinas.descricao  
    }
 ;

  if(editar === -1){
    oficinas.push(novoCadastro)
  }else {
    oficinas[editar] = novoCadastro
    editar = -1;
  }

alert("Oficina cadastrada com sucesso")

  document.getElementById("nome").value = ""
  document.getElementById("categoria").value = ""
  document.getElementById("turno").value = ""
  document.getElementById("vagas").value = ""
  document.getElementById("data").value = ""
  document.getElementById("carga-horaria").value = ""
  document.getElementById("descricao").value = ""

 } else {
  alert("ERRO AO CADASTRAR")
 }
 mostrar()
})

function editar(nome){
 var oficina = oficinas[i]


 document.getElementById("nome").value = oficina.nome
  document.getElementById("categoria").value = oficina.categoria
  document.getElementById("turno").value = oficina.turno
  document.getElementById("vagas").value = oficina.vagas
  document.getElementById("data").value = oficina.data
  document.getElementById("carga-horaria").value = oficina.cargaHoraria
  document.getElementById("descricao").value = oficina.descricao

  editar = i
}



mostrar()