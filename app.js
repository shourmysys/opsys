document.getElementById('btnRegistrar').addEventListener('click', async () => {
  const nombre = document.getElementById('inputNombre').value.trim();
  const whatsapp = document.getElementById('inputWhatsapp').value.trim();

  if (!nombre || !whatsapp) {
    alert('Completá todos los campos');
    return;
  }

  const payload = { nombre, whatsapp };

  try {
    const res = await fetch('https://script.google.com/macros/s/AKfycby6KGdP34m8REDJ2HXxG9E6Hf0BEXMGTDOfb9qxQ6StWStAFURoDwzcvJBjVtpcJyC-Vw/exec', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    console.log('Respuesta WebApp:', data);
    alert('Ingreso registrado correctamente');

    // limpiar inputs
    document.getElementById('inputNombre').value = '';
    document.getElementById('inputWhatsapp').value = '';
  } catch (err) {
    console.error('Error al enviar datos:', err);
    alert('Error al registrar ingreso');
  }
});
