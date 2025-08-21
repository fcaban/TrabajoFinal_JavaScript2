
(function(){
  // Validaciones: asumimos ids del formulario existentes y añadimos listeners
  var re = {
    nombre: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]{1,15}$/,
    apellidos: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]{1,40}$/,
    telefono: /^\d{9}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  };
  // Mapear a los ids reales del HTML existente
  var idMap = {
    nombre: document.getElementById('first-name'),
    apellidos: document.getElementById('surname'),
    telefono: document.getElementById('phone') || document.querySelector('input[type="tel"]'),
    email: document.getElementById('email')
  };
  Object.keys(idMap).forEach(function(k){
    var el = idMap[k];
    if(!el) return;
    el.addEventListener('input', function(){
      var ok = re[k].test(el.value);
      el.setCustomValidity(ok ? '' : 'Formato no válido');
    });
  });

  // Cálculo presupuesto
function descuentoPorPlazo(dias){
  if (dias >= 14) return 10; // 10% a partir de 14 días
  if (dias >= 7)  return 5;  // 5% a partir de 7 días
  return 0;
}

  function calculate(){
    var sel = document.getElementById('producto');
    var opt = sel && sel.selectedOptions ? sel.selectedOptions[0] : null;
    var base = Number(opt && opt.dataset.precio || 0);
    var meses = Number((document.getElementById('plazo')||{}).value || 0);
    var extras = 0;
    document.querySelectorAll('.extra:checked').forEach(function(e){ extras += Number(e.dataset.precio||0); });
    var sub = base + extras;
    var dto = descuentoPorPlazo(meses);
    var total = Math.max(0, sub * (1 - dto/100));
    var out = document.getElementById('total');
    if(out){
      if('value' in out) out.value = total.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
      else out.textContent = total.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
    }
  }
  ['change','input'].forEach(function(evt){
    document.addEventListener(evt, function(e){
      if(e.target.matches('#producto, #plazo, .extra')) calculate();
    });
  });
  calculate();

  // Requisito: aceptar condiciones antes de enviar (si existe checkbox con id condiciones)
  var form = document.getElementById('myform') || document.querySelector('form');
  if(form){
    form.addEventListener('submit', function(e){
      var cond = document.getElementById('condiciones');
      if(cond && !cond.checked){
        e.preventDefault();
        alert('Debes aceptar las condiciones de privacidad.');
      }
    });
  }
})();
