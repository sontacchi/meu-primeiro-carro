/* ====================================================
   MEU PRIMEIRO CARRO — Complete JavaScript
   Zero dependências externas. 100% offline.
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {

  'use strict';

  // =============================================
  // 1. REFERÊNCIAS DOM
  // =============================================
  const header  = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav    = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav__link');
  const backToTop = document.getElementById('backToTop');
  const revealElements = document.querySelectorAll('.reveal');

  // Cadastro
  const formCadastro   = document.getElementById('formCadastro');
  const cadastroInfo   = document.getElementById('cadastroInfo');
  const cadastroResumo = document.getElementById('cadastroResumo');

  // Dashboard
  const dashModelo = document.getElementById('dashModelo');
  const dashAno    = document.getElementById('dashAno');
  const dashComb   = document.getElementById('dashComb');
  const dashKm     = document.getElementById('dashKm');
  const dashboardContent = document.getElementById('dashboardContent');
  const dashboardEmpty   = document.querySelector('.dashboard__empty');

  // Manutencao
  const formManutencao = document.getElementById('formManutencao');
  const manutencaoItems = document.getElementById('manutencaoItems');
  const manutencaoEmpty = document.querySelector('#manutencaoList .records-list__empty');

  // Gastos
  const formGasto   = document.getElementById('formGasto');
  const gastosItems = document.getElementById('gastosItems');
  const gastosEmpty = document.querySelector('#gastosList .records-list__empty');
  const gastoTotal  = document.getElementById('gastoTotal');

  // Calculadora
  const precoGasolina = document.getElementById('precoGasolina');
  const precoAlcool   = document.getElementById('precoAlcool');
  const btnCalcular   = document.getElementById('btnCalcular');
  const calcResultado = document.getElementById('calcResultado');
  const calcTexto     = document.getElementById('calcTexto');
  const calcPorcentagem = document.getElementById('calcPorcentagem');

  // Chat
  const chatMessages = document.getElementById('chatMessages');
  const chatInput    = document.getElementById('chatInput');
  const chatBtn      = document.getElementById('chatBtn');

  // =============================================
  // 2. LOCAL STORAGE KEYS
  // =============================================
  const LS_VEICULO    = 'mpc_veiculo';
  const LS_MANUTENCAO = 'mpc_manutencao';
  const LS_GASTOS     = 'mpc_gastos';

  // =============================================
  // 3. UTILITARIO: escapeHtml
  // =============================================
  function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
  }

  // =============================================
  // 4. NAVEGACAO MOBILE (Hamburger)
  // =============================================
  function toggleMenu() {
    const isOpen = nav.classList.toggle('nav--open');
    hamburger.classList.toggle('hamburger--open');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMenu() {
    nav.classList.remove('nav--open');
    hamburger.classList.remove('hamburger--open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleMenu);

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  // Fechar menu ao clicar fora
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target) && nav.classList.contains('nav--open')) {
      closeMenu();
    }
  });

  // =============================================
  // 5. SCROLL REVEAL (Intersection Observer)
  // =============================================
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // =============================================
  // 6. HEADER SCROLL EFEITO
  // =============================================
  function handleHeaderScroll() {
    if (window.scrollY > 60) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // =============================================
  // 7. BACK TO TOP
  // =============================================
  function handleBackToTop() {
    if (window.scrollY > 500) {
      backToTop.classList.add('back-to-top--visible');
    } else {
      backToTop.classList.remove('back-to-top--visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });
  handleBackToTop();

  backToTop.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // =============================================
  // 8. NAV LINK ATIVO (scroll spy)
  // =============================================
  function updateActiveNav() {
    var current = '';
    var sections = document.querySelectorAll('.section, .hero');

    sections.forEach(function (section) {
      var top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('nav__link--active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('nav__link--active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // =============================================
  // 9. CADASTRO DO VEICULO
  // =============================================
  formCadastro.addEventListener('submit', function (e) {
    e.preventDefault();

    var veiculo = {
      modelo:      document.getElementById('cadModelo').value.trim(),
      ano:         document.getElementById('cadAno').value.trim(),
      placa:       document.getElementById('cadPlaca').value.trim(),
      combustivel: document.getElementById('cadCombustivel').value,
      cor:         document.getElementById('cadCor').value.trim(),
      km:          document.getElementById('cadKm').value
    };

    localStorage.setItem(LS_VEICULO, JSON.stringify(veiculo));
    atualizarDashboard();

    // Mostrar confirmacao
    cadastroResumo.textContent = veiculo.modelo + ' (' + veiculo.ano + ') — ' + veiculo.combustivel;
    cadastroInfo.hidden = false;

    formCadastro.reset();
  });

  // =============================================
  // 10. DASHBOARD
  // =============================================
  function atualizarDashboard() {
    var data = localStorage.getItem(LS_VEICULO);
    if (!data) {
      dashboardContent.hidden = true;
      dashboardEmpty.hidden = false;
      return;
    }

    var veiculo = JSON.parse(data);
    dashModelo.textContent = veiculo.modelo || '—';
    dashAno.textContent    = veiculo.ano || '—';
    dashComb.textContent   = veiculo.combustivel || '—';
    dashKm.textContent     = veiculo.km ? Number(veiculo.km).toLocaleString('pt-BR') + ' km' : '—';

    dashboardContent.hidden = false;
    dashboardEmpty.hidden = true;
  }

  atualizarDashboard();

  // =============================================
  // 11. CONTROLE DE MANUTENCAO
  // =============================================
  function getManutencao() {
    try {
      return JSON.parse(localStorage.getItem(LS_MANUTENCAO)) || [];
    } catch (e) {
      return [];
    }
  }

  function salvarManutencao(lista) {
    localStorage.setItem(LS_MANUTENCAO, JSON.stringify(lista));
  }

  function renderManutencao() {
    var lista = getManutencao();

    if (lista.length === 0) {
      manutencaoItems.innerHTML = '';
      manutencaoEmpty.hidden = false;
      return;
    }

    manutencaoEmpty.hidden = true;

    var html = '';
    for (var i = 0; i < lista.length; i++) {
      var item = lista[i];
      var metaParts = [];
      if (item.km) {
        metaParts.push(Number(item.km).toLocaleString('pt-BR') + ' km');
      }
      if (item.data) {
        metaParts.push(item.data);
      }
      var metaStr = metaParts.join(' — ');
      var obsStr = item.obs ? '<div class="record-item__obs">' + escapeHtml(item.obs) + '</div>' : '';

      html += '<div class="record-item">'
            + '<div class="record-item__info">'
            + '<div class="record-item__title">' + escapeHtml(item.servico) + '</div>'
            + '<div class="record-item__meta">' + metaStr + '</div>'
            + obsStr
            + '</div>'
            + '<button class="record-item__delete" data-index="' + i + '" aria-label="Excluir registro">Excluir</button>'
            + '</div>';
    }
    manutencaoItems.innerHTML = html;

    // Delegar clique para exclusao
    var botoes = manutencaoItems.querySelectorAll('.record-item__delete');
    for (var j = 0; j < botoes.length; j++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(btn.getAttribute('data-index'), 10);
          var listaAtual = getManutencao();
          listaAtual.splice(idx, 1);
          salvarManutencao(listaAtual);
          renderManutencao();
        });
      })(botoes[j]);
    }
  }

  formManutencao.addEventListener('submit', function (e) {
    e.preventDefault();

    var servico = document.getElementById('manServico').value.trim();
    var km      = document.getElementById('manKm').value;
    var data    = document.getElementById('manData').value;
    var obs     = document.getElementById('manObs').value.trim();

    if (!servico) return;

    var lista = getManutencao();
    lista.push({ servico: servico, km: km, data: data, obs: obs });
    salvarManutencao(lista);
    renderManutencao();
    formManutencao.reset();
  });

  renderManutencao();

  // =============================================
  // 12. CONTROLE DE GASTOS
  // =============================================
  function getGastos() {
    try {
      return JSON.parse(localStorage.getItem(LS_GASTOS)) || [];
    } catch (e) {
      return [];
    }
  }

  function salvarGastos(lista) {
    localStorage.setItem(LS_GASTOS, JSON.stringify(lista));
  }

  function formatarMoeda(valor) {
    return 'R$ ' + valor.toFixed(2).replace('.', ',');
  }

  function renderGastos() {
    var lista = getGastos();

    // Total
    var total = 0;
    for (var i = 0; i < lista.length; i++) {
      total += Number(lista[i].valor || 0);
    }
    gastoTotal.textContent = formatarMoeda(total);

    if (lista.length === 0) {
      gastosItems.innerHTML = '';
      gastosEmpty.hidden = false;
      return;
    }

    gastosEmpty.hidden = true;

    var html = '';
    for (var j = 0; j < lista.length; j++) {
      var item = lista[j];
      var title = escapeHtml(item.tipo);
      if (item.desc) {
        title += ' — ' + escapeHtml(item.desc);
      }
      var meta = '';
      if (item.data) {
        meta += item.data;
      }
      if (item.valor) {
        if (meta) meta += ' ';
        meta += '— ' + formatarMoeda(Number(item.valor));
      }

      html += '<div class="record-item">'
            + '<div class="record-item__info">'
            + '<div class="record-item__title">' + title + '</div>'
            + '<div class="record-item__meta">' + meta + '</div>'
            + '</div>'
            + '<button class="record-item__delete" data-index="' + j + '" aria-label="Excluir gasto">Excluir</button>'
            + '</div>';
    }
    gastosItems.innerHTML = html;

    var botoes = gastosItems.querySelectorAll('.record-item__delete');
    for (var k = 0; k < botoes.length; k++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(btn.getAttribute('data-index'), 10);
          var listaAtual = getGastos();
          listaAtual.splice(idx, 1);
          salvarGastos(listaAtual);
          renderGastos();
        });
      })(botoes[k]);
    }
  }

  formGasto.addEventListener('submit', function (e) {
    e.preventDefault();

    var tipo  = document.getElementById('gastoTipo').value;
    var valor = document.getElementById('gastoValor').value;
    var data  = document.getElementById('gastoData').value;
    var desc  = document.getElementById('gastoDesc').value.trim();

    if (!tipo || !valor) return;

    var lista = getGastos();
    lista.push({ tipo: tipo, valor: Number(valor), data: data, desc: desc });
    salvarGastos(lista);
    renderGastos();
    formGasto.reset();
  });

  renderGastos();

  // =============================================
  // 13. CALCULADORA ALCOOL x GASOLINA
  // =============================================
  btnCalcular.addEventListener('click', function () {
    var gasolina = parseFloat(precoGasolina.value);
    var alcool   = parseFloat(precoAlcool.value);

    if (!gasolina || !alcool || gasolina <= 0 || alcool <= 0) {
      calcTexto.textContent = 'Informe os dois precos para calcular.';
      calcPorcentagem.textContent = '';
      calcResultado.hidden = false;
      return;
    }

    var proporcao = (alcool / gasolina) * 100;
    var compensa = proporcao <= 70;

    calcTexto.textContent = compensa
      ? 'Abasteca com ETANOL — esta compensando mais!'
      : 'Abasteca com GASOLINA — e mais vantajoso.';

    calcPorcentagem.textContent = 'Etanol esta a ' + proporcao.toFixed(1) + '% do preco da gasolina.';
    calcResultado.hidden = false;
  });

  // =============================================
  // 14. ASSISTENTE DO MANUAL (CHAT)
  // =============================================
  var respostas = {
    pneu:        'Mantenha os pneus calibrados conforme o manual (geralmente 32 psi). Faca rodizio a cada 10.000 km e verifique o estepe mensalmente.',
    calibragem:  'Mantenha os pneus calibrados conforme o manual (geralmente 32 psi). Faca rodizio a cada 10.000 km e verifique o estepe mensalmente.',
    oleo:        'Troque o oleo do motor a cada 5.000 a 10.000 km, dependendo do tipo. Use a viscosidade recomendada no manual (ex: 5W-30).',
    freio:       'Pastilhas de freio duram cerca de 30.000 a 50.000 km. Se ouvir chiados ou sentir vibracao ao frear, leve ao mecanico.',
    bateria:     'Baterias duram em media 2 a 3 anos. Se o motor estiver fraco para ligar, pode ser hora de trocar. Verifique os terminais.',
    combustivel: 'Use o combustivel recomendado no manual. Alcool compensa se custar ate 70% do valor da gasolina. Evite rodar na reserva.',
    seguro:      'O seguro automotivo cobre roubo, colisao e danos a terceiros. Consulte corretoras para comparar precos. DPVAT cobre acidentes pessoais.',
    revisao:     'Siga o plano de revisao do fabricante: geralmente a cada 10.000 km ou 12 meses. Isso preserva a garantia e o valor do carro.',
    aquecendo:   'Se o motor esta aquecendo, pare em local seguro, desligue o ar-condicionado e ligue o aquecedor no maximo para ajudar a dissipar o calor. Nao abra o radiador quente.',
    painel:      'Luz vermelha no painel = pare imediatamente. Luz amarela/laranja = agende uma revisao. Consulte o manual do proprietario para identificar cada simbolo.',
    luz:         'Luz vermelha no painel = pare imediatamente. Luz amarela/laranja = agende uma revisao. Consulte o manual do proprietario para identificar cada simbolo.'
  };

  function encontrarResposta(pergunta) {
    var p = pergunta.toLowerCase().trim();

    // Verifica correspondencia exata nas chaves
    for (var chave in respostas) {
      if (respostas.hasOwnProperty(chave)) {
        if (p.indexOf(chave) !== -1) {
          return respostas[chave];
        }
      }
    }

    // Palavras-chave adicionais
    if (p.indexOf('pneu') !== -1 || p.indexOf('calibr') !== -1 || p.indexOf('roda') !== -1) {
      return respostas.pneu;
    }
    if (p.indexOf('oleo') !== -1 || p.indexOf('olho') !== -1) {
      return respostas.oleo;
    }
    if (p.indexOf('freio') !== -1 || p.indexOf('freiar') !== -1 || p.indexOf('freada') !== -1) {
      return respostas.freio;
    }
    if (p.indexOf('bateria') !== -1 || p.indexOf('ligar') !== -1 || p.indexOf('partida') !== -1) {
      return respostas.bateria;
    }
    if (p.indexOf('gasolina') !== -1 || p.indexOf('alcool') !== -1 || p.indexOf('combust') !== -1 || p.indexOf('etanol') !== -1) {
      return respostas.combustivel;
    }
    if (p.indexOf('seguro') !== -1 || p.indexOf('dpvat') !== -1) {
      return respostas.seguro;
    }
    if (p.indexOf('revisao') !== -1 || p.indexOf('revisar') !== -1 || p.indexOf('manut') !== -1) {
      return respostas.revisao;
    }
    if (p.indexOf('aquec') !== -1 || p.indexOf('quente') !== -1 || p.indexOf('radiador') !== -1 || p.indexOf('temperatura') !== -1) {
      return respostas.aquecendo;
    }
    if (p.indexOf('luz') !== -1 || p.indexOf('painel') !== -1 || p.indexOf('simbolo') !== -1 || p.indexOf('alerta') !== -1) {
      return respostas.painel;
    }

    return null;
  }

  function adicionarMensagem(texto, tipo) {
    var div = document.createElement('div');
    div.className = 'chat__message chat__message--' + tipo;

    var bubble = document.createElement('div');
    bubble.className = 'chat__bubble chat__bubble--' + tipo;

    var p = document.createElement('p');
    p.textContent = texto;
    bubble.appendChild(p);
    div.appendChild(bubble);
    chatMessages.appendChild(div);

    // Scroll para a ultima mensagem
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function processarPergunta() {
    var pergunta = chatInput.value.trim();
    if (!pergunta) return;

    adicionarMensagem(pergunta, 'user');
    chatInput.value = '';

    var resposta = encontrarResposta(pergunta);

    if (resposta) {
      adicionarMensagem(resposta, 'bot');
    } else {
      adicionarMensagem('Nao encontrei uma resposta para essa duvida. Tente perguntar sobre: pneu, oleo, freio, bateria, combustivel, seguro, revisao, motor aquecendo ou luz do painel.', 'bot');
    }
  }

  chatBtn.addEventListener('click', processarPergunta);

  chatInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      processarPergunta();
    }
  });

  // =============================================
  // 15. SMOOTH SCROLL PARA LINKS ANCORA
  // =============================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

}); // fim DOMContentLoaded
