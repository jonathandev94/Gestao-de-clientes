// Substitua o ID abaixo pelo que você gerar no CrudCrud.com
// O ID é apenas o código final que o CrudCrud te deu
const API_ID = "6840b5c2960a40b48dae2001b2edda55"; 
const API_URL = `https://crudcrud.com/api/${API_ID}/clientes`;
const form = document.getElementById('cliente-form');
const listaClientes = document.getElementById('lista-clientes');

// --- FUNÇÃO: LISTAR (GET) ---
async function listarClientes() {
    try {
        const response = await fetch(API_URL);
        const clientes = await response.json();
        
        listaClientes.innerHTML = ""; // Limpa a lista antes de renderizar
        
        clientes.forEach(cliente => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div>
                    <strong>${cliente.nome}</strong><br>
                    <small>${cliente.email}</small>
                </div>
                <button class="btn-excluir" onclick="excluirCliente('${cliente._id}')">Excluir</button>
            `;
            listaClientes.appendChild(li);
        });
    } catch (error) {
        console.error("Erro ao listar:", error);
    }
}

// --- FUNÇÃO: CADASTRAR (POST) ---
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const novoCliente = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value
    };

    try {
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoCliente)
        });
        
        form.reset();
        listarClientes(); // Atualiza a lista após cadastrar
    } catch (error) {
        console.error("Erro ao cadastrar:", error);
    }
});

// --- FUNÇÃO: EXCLUIR (DELETE) ---
async function excluirCliente(id) {
    if (!confirm("Deseja realmente excluir este cliente?")) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        listarClientes(); // Atualiza a lista após excluir
    } catch (error) {
        console.error("Erro ao excluir:", error);
    }
}

// Inicializa a lista ao carregar
listarClientes();