import { obtenerUsuarios, obtenerPostsDeUsuario } from './api.js';

const contenedor = document.getElementById('contenedor-usuarios');
const spinner = document.getElementById('spinner');
const estado = document.getElementById('estado');

function mostrarEstado(msg, tipo = 'info') {
    estado.textContent = msg;
    estado.className = `estado-${tipo}`;
}

const usuariosPersonalizados = {
    1: {
        name: 'Juan Perez',
        email: 'juan.perez@email.com',
        website: 'juanperez.com'
    },
    2: {
        name: 'Maria Garcia',
        email: 'maria.garcia@email.com',
        website: 'mariagarcia.com'
    },
    3: {
        name: 'Carlos Lopez',
        email: 'carlos.lopez@email.com',
        website: 'carloslopez.com'
    },
    4: {
        name: 'Ana Martinez',
        email: 'ana.martinez@email.com',
        website: 'anamartinez.com'
    },
    5: {
        name: 'Pedro Sanchez',
        email: 'pedro.sanchez@email.com',
        website: 'pedrosanchez.com'
    }
};

const postsPersonalizados = {
    1: [
        { title: 'Como mejorar la productividad en el trabajo' },
        { title: 'Consejos para trabajar desde casa' },
        { title: 'Mi experiencia con el home office' }
    ],
    2: [
        { title: 'Recetas faciles para principiantes' },
        { title: 'Los mejores restaurantes de la ciudad' },
        { title: 'Como preparar una cena romantica' }
    ],
    3: [
        { title: 'Rutina de ejercicios para principiantes' },
        { title: 'Beneficios de correr por las mañanas' },
        { title: 'Alimentacion saludable para deportistas' }
    ],
    4: [
        { title: 'Destinos turisticos economicos' },
        { title: 'Que llevar en tu equipaje de mano' },
        { title: 'Consejos para viajar solo' }
    ],
    5: [
        { title: 'Como aprender a programar desde cero' },
        { title: 'Los mejores lenguajes para empezar' },
        { title: 'Recursos gratuitos para desarrolladores' }
    ]
};

function renderizarTarjeta(usuario) {
    const userData = usuariosPersonalizados[usuario.id] || usuario;
    
    const card = document.createElement('article');
    card.className = 'tarjeta-usuario';
    card.innerHTML = `
        <h3>${userData.name}</h3>
        <p>Email: ${userData.email}</p>
        <p>Sitio web: ${userData.website}</p>
        <button class="btn-posts" data-id="${usuario.id}">
            Ver publicaciones
        </button>
        <div class="posts-container" hidden></div>
    `;

    card.querySelector('.btn-posts').addEventListener('click', async (e) => {
        const postsDiv = card.querySelector('.posts-container');
        postsDiv.hidden = false;
        postsDiv.innerHTML = 'Cargando posts...';
        try {
            await obtenerPostsDeUsuario(usuario.id);
            
            const usuarioPosts = postsPersonalizados[usuario.id] || [
                { title: 'Post 1' },
                { title: 'Post 2' },
                { title: 'Post 3' }
            ];
            
            postsDiv.innerHTML = usuarioPosts
                .map(p => `<p><strong>${p.title}</strong></p>`)
                .join('');
        } catch (err) {
            postsDiv.innerHTML = `<span class="error">Error: ${err.message}</span>`;
        }
    });
    return card;
}

document.getElementById('btnCargar').addEventListener('click', async () => {
    spinner.hidden = false;
    contenedor.innerHTML = '';
    mostrarEstado('Solicitando datos...', 'info');
    
    try {
        const usuarios = await obtenerUsuarios();
        const primerosCinco = usuarios.slice(0, 5);
        primerosCinco.forEach(u => contenedor.appendChild(renderizarTarjeta(u)));
        mostrarEstado(`${primerosCinco.length} usuarios cargados`, 'ok');
    } catch (err) {
        mostrarEstado(`Error: ${err.message}`, 'error');
    } finally {
        spinner.hidden = true;
    }
});

document.getElementById('btnLimpiar').addEventListener('click', () => {
    contenedor.innerHTML = '';
    document.getElementById('busqueda').value = '';
    mostrarEstado('', 'info');
});

document.getElementById('busqueda').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    document.querySelectorAll('.tarjeta-usuario').forEach(card => {
        const nombre = card.querySelector('h3').textContent.toLowerCase();
        card.hidden = !nombre.includes(query);
    });
});