document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.form-group');
    const textarea = document.getElementById('description'); 
    const htmlCode = document.getElementById('html-code');
    const cssCode = document.getElementById('css-code');
    const previewSection = document.getElementById('preview-section');

    form.addEventListener('submit',  async function(event) {
        event.preventDefault();
        
        const descriptionValue = textarea.value.trim();
        
        if (descriptionValue === '') {
            return
        }

        showLoading(true);

        try {
            const response = await fetch('https://joandersonmacedo.app.n8n.cloud/webhook-test/fundo-magico', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ descriptionValue }),
            });

            const data = await response.json();

            htmlCode.textContent = data.html || '';
            cssCode.textContent = data.css || '';

            previewSection.style.display = 'block';
            previewSection.innerHTML = data.html || '';

            let styleTag = document.getElementById('estilo-dinamico');
            if (styleTag) {
                styleTag.remove();
            }
            if (data.css) {
                styleTag = document.createElement('style');
                styleTag.id = 'estilo-dinamico';
                styleTag.textContent = data.css;
                document.head.appendChild(styleTag);
            }
        } catch (error) {
            console.error('Erro ao enviar a requisição:', error);
            htmlCode.textContent = 'Não consegui gerar o HTML. Tente novamente.';
            cssCode.textContent = 'Não consegui gerar o CSS. Tente novamente.';
            previewSection.innerHTML = '';
            previewSection.style.display = 'none';
        } finally {
            showLoading(false);
        }

    });


    function showLoading(isLoading) {
        const sendButton = document.getElementById('generate-btn');

        if (isLoading) {
            sendButton.textContent = 'Carregando Background';
        } else {
            sendButton.textContent = 'Gerar Background';
        }
    }
});
