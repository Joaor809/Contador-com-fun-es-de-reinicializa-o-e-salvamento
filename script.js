let count = 0;

function updateCount(){
    document.getElementById("count").innerHTML = count;
}

function adicionarContador(){
    count++;
    updateCount();
}

function diminuirContador(){
    count--;
    updateCount();
}

function resetarContador(){
    count = 0;
    updateCount();
}

function salvarContador(){
    localStorage.setItem("count", count);
    updateCount();
}

function carregarContador(){
    let saved = localStorage.getItem("count");
    if(saved != null){
        count = Number(saved);
    }
    updateCount();
}