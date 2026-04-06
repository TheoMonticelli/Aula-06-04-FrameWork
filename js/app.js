// pegando o botão e ciando uma função

document.querySelector("#btn-resultado").addEventListener('click',()=>{
  
  let totalMulher = 0;
  let totalHomem = 0;

  //estrutura para sortear 500 pessoas

  for(let i = 0; i < 500; i++){
    let pessoaSorteada = parseInt(Math.random()*2);
    console.log(pessoaSorteada);
    //verificando se é homem ou mulher
    if(pessoaSorteada === 0){
        totalMulher++
    }
    
    else{
        totalHomem++
    }
  }

//   exibindo na página

    document.querySelector('#totalHomem').textContent= totalHomem;
    document.querySelector('#totalMulher').textContent= totalMulher;


})