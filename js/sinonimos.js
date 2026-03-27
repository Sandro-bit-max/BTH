document.addEventListener('DOMContentLoaded', () => {
    const btnGirar = document.getElementById('btn-girar');
    const ruleta = document.getElementById('ruleta-visual');
    const escenaInicio = document.getElementById('escena-inicio');
    const escenaPregunta = document.getElementById('escena-pregunta');
    const opcionesContenedor = document.getElementById('contenedor-opciones');
    const preguntaTexto = document.getElementById('pregunta-texto');
    const panda = document.getElementById('panda');

    let gradosActuales = 0;

    const baseDatos = [
        { palabra: "FELIZ", sinonimo: "Contento", extras: ["Triste", "Enojado"] },
        { palabra: "RÁPIDO", sinonimo: "Veloz", extras: ["Lento", "Pesado"] },
        { palabra: "GRANDE", sinonimo: "Enorme", extras: ["Pequeño", "Bajo"] },
        { palabra: "BONITO", sinonimo: "Lindo", extras: ["Feo", "Malo"] },
        { palabra: "CANSADO", sinonimo: "Agotado", extras: ["Fuerte", "Activo"] },
        { palabra: "SALTAR", sinonimo: "Brincar", extras: ["Correr", "Dormir"] }
    ];

    btnGirar.addEventListener('click', () => {
        btnGirar.disabled = true;
        
        // Girar al menos 5 vueltas + aleatorio
        const giroExtra = Math.floor(Math.random() * 360);
        gradosActuales += (360 * 5) + giroExtra;
        
        ruleta.style.transform = `rotate(${gradosActuales}deg)`;

        // Esperar a que la ruleta pare (4 segundos)
        setTimeout(() => {
            const resultadoIndex = Math.floor(((gradosActuales % 360) / 60));
            // Ajustamos el índice según el orden del conic-gradient
            const seleccion = baseDatos[resultadoIndex % baseDatos.length];
            prepararPregunta(seleccion);
        }, 4100);
    });

    function prepararPregunta(item) {
        escenaInicio.classList.add('hidden');
        escenaPregunta.classList.remove('hidden');
        preguntaTexto.innerText = `¿Cuál es el sinónimo de ${item.palabra}?`;

        opcionesContenedor.innerHTML = '';
        
        // Mezclar opciones
        const todasLasOpciones = [item.sinonimo, ...item.extras].sort(() => Math.random() - 0.5);

        todasLasOpciones.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'opcion-btn';
            btn.innerText = opt;
            btn.onclick = () => validarRespuesta(opt, item.sinonimo);
            opcionesContenedor.appendChild(btn);
        });
    }

    function validarRespuesta(elegida, correcta) {
        if (elegida === correcta) {
            panda.innerText = "🤩";
            alert("¡Genial! ¡Lo lograste! 🌟");
            // Pequeño truco para reiniciar
            window.location.reload();
        } else {
            panda.innerText = "😟";
            alert("¡Casi! Inténtalo de nuevo.");
            panda.innerText = "🐼";
        }
    }
});
