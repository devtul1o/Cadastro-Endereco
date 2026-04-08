const salvarEndereco = () => {
    const endereco = {
            cep: document.getElementById('cep').value,
            logradouro: document.getElementById('logradouro').value,
            bairro: document.getElementById('bairro').value,
            localidade: document.getElementById('cidade').value,
            uf: document.getElementById('estado').value,
            numero: document.getElementById('numero').value
        };

        localStorage.setItem('endereco', JSON.stringify(endereco));
    };

const carregarEndereco = () => {
    if (localStorage.getItem('endereco')) {
        const endereco = JSON.parse(localStorage.getItem('endereco'));
        document.getElementById('logradouro').value = endereco.logradouro;
        document.getElementById('bairro').value = endereco.bairro;
        document.getElementById('cidade').value = endereco.localidade;
        document.getElementById('estado').value = endereco.uf;
        document.getElementById('cep').value = endereco.cep;
        document.getElementById('numero').value = endereco.numero || '';
    }
};

window.addEventListener('load', carregarEndereco);

// ouvir evento de sair do campo de CEP
document.getElementById('cep').addEventListener('blur', (evento) => {
    const elemento = evento.target; 
    const cep = elemento.value;

    // validar o CEP
    if (cep.length !== 8) {
        return;
    }

    // consumir a API do ViaCEP
    // promessa de resposta
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then((resposta) => resposta.json())
        .then((dados) => {
            // preencher os campos do formulário
            if (!dados.erro) {
                document.getElementById('logradouro').value = dados.logradouro;
                document.getElementById('bairro').value = dados.bairro;
                document.getElementById('cidade').value = dados.localidade;
                document.getElementById('estado').value = dados.uf;

                salvarEndereco();

            } else {
                console.error('CEP não encontrado');
            }
        })
        .catch((erro) => {
            console.error('Erro ao buscar o CEP:', erro);
        });
});

document.getElementById('btCadastrar').addEventListener('click', (e) => {
    e.preventDefault();

    salvarEndereco();
    alert('Endereço cadastrado com sucesso!');
});

document.getElementById('btLimpar').addEventListener('click', () => {
    localStorage.removeItem('endereco');
    window.location.reload();
});

const campos = ['cep', 'logradouro', 'bairro', 'cidade', 'estado', 'numero'];

campos.forEach(id => {
    document.getElementById(id).addEventListener('input', salvarEndereco);
});
