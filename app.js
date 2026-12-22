// Menorca Connect - Main Page Interactive Logic

const PLANS_DATA = {
  combos: [
    {
      tag: 'Más elegido en Menorca',
      tagClass: '',
      title: 'Combo Isla 600 Mb + 50 GB',
      subtitle: 'Ideal para parejas y hogares conectados',
      sketchPrice: 'XX,XX€',
      realPrice: '32,90€',
      featured: false,
      btnClass: 'teal',
      specs: [
        '<strong>Fibra 600 Mb</strong> simétrica de alta estabilidad',
        '<strong>Línea móvil 5G con 50 GB</strong> acumulables',
        '<strong>Llamadas ilimitadas</strong> a fijos y móviles',
        '<strong>Router Wi-Fi 6</strong> e instalación incluida'
      ]
    },
    {
      tag: 'Máxima Velocidad',
      tagClass: 'tag-orange',
      title: 'Combo Far 1 Gb + Ilimitado',
      subtitle: 'Para familias, teletrabajo y streaming 4K',
      sketchPrice: 'XX,XX€',
      realPrice: '39,90€',
      featured: true,
      btnClass: 'orange',
      specs: [
        '<strong>Fibra 1 Gb (1000 Mb)</strong> simétrica real',
        '<strong>2 Líneas móviles 5G</strong> con GB ilimitados',
        '<strong>Llamadas ilimitadas</strong> nacionales',
        '<strong>Todo en una sola factura</strong> sin permanencia'
      ]
    },
    {
      tag: 'Especial Familias',
      tagClass: '',
      title: 'Pack Familiar 1 Gb + 3 Líneas',
      subtitle: 'Todos conectados con datos compartidos',
      sketchPrice: 'XX,XX€',
      realPrice: '46,90€',
      featured: false,
      btnClass: 'teal',
      specs: [
        '<strong>Fibra 1 Gb</strong> + amplificador Mesh opcional',
        '<strong>3 Líneas 5G</strong> con 100 GB cada una',
        '<strong>Pack Menorca TV</strong> básico incluido',
        '<strong>Atención preferente</strong> en tienda y WhatsApp'
      ]
    }
  ],
  ofertas: [
    {
      tag: 'Todo Incluido',
      tagClass: 'tag-orange',
      title: 'Combo Total 600 Mb + Móvil + TV',
      subtitle: 'Fibra rápida, móvil 5G y más de 80 canales',
      sketchPrice: 'XX,XX€',
      realPrice: '38,90€',
      featured: false,
      btnClass: 'orange',
      specs: [
        '<strong>Fibra 600 Mb</strong> simétrica estable',
        '<strong>Móvil 5G con 80 GB</strong> acumulables + ilimitadas',
        '<strong>Menorca TV (+80 canales)</strong> con decodificador 4K',
        '<strong>Grabación y Replay</strong> últimos 7 días'
      ]
    },
    {
      tag: 'Oferta Estrella',
      tagClass: 'tag-orange',
      title: 'Pack Illa 1 Gb + 2 Móviles + TV Total',
      subtitle: 'La experiencia completa al mejor precio',
      sketchPrice: 'XX,XX€',
      realPrice: '45,90€',
      featured: true,
      btnClass: 'orange',
      specs: [
        '<strong>Fibra 1 Gb</strong> con Router Wi-Fi 6 Pro',
        '<strong>2 Líneas Móviles 5G</strong> con datos ilimitados',
        '<strong>TV Total (+100 canales)</strong>, cine y series',
        '<strong>Precio definitivo</strong> sin subidas ni sorpresas'
      ]
    },
    {
      tag: 'Premium Hogar',
      tagClass: 'tag-purple',
      title: 'Superpack 1 Gb + 4 Líneas + TV',
      subtitle: 'Para hogares que lo quieren absolutamente todo',
      sketchPrice: 'XX,XX€',
      realPrice: '54,90€',
      featured: false,
      btnClass: 'teal',
      specs: [
        '<strong>Fibra 1 Gb</strong> + repetidor Wi-Fi Mesh incluido',
        '<strong>4 Líneas Móviles 5G</strong> ilimitadas',
        '<strong>Menorca TV Multi-dispositivo</strong> (hasta 4 pantallas)',
        '<strong>Sin permanencia</strong> y alta en 24-48h'
      ]
    }
  ],
  fibra: [
    {
      tag: 'Esencial',
      tagClass: '',
      title: 'Fibra Óptica 300 Mb',
      subtitle: 'Conexión estable y simétrica para el día a día',
      sketchPrice: 'XX,XX€',
      realPrice: '24,90€',
      featured: false,
      btnClass: 'teal',
      specs: [
        '<strong>300 Mb simétricos</strong> (subida y bajada)',
        '<strong>Router Wi-Fi</strong> de última generación cedido',
        '<strong>Instalación rápida</strong> por técnicos locales',
        '<strong>Línea fija opcional</strong> sin coste de alta'
      ]
    },
    {
      tag: 'Más Vendida',
      tagClass: '',
      title: 'Fibra Óptica 600 Mb',
      subtitle: 'Velocidad perfecta para varios dispositivos y 4K',
      sketchPrice: 'XX,XX€',
      realPrice: '27,90€',
      featured: true,
      btnClass: 'teal',
      specs: [
        '<strong>600 Mb simétricos</strong> reales por fibra',
        '<strong>Router Wi-Fi 6</strong> de alto alcance incluido',
        '<strong>Baja latencia</strong> para videollamadas y gaming',
        '<strong>Atención directa</strong> en Menorca'
      ]
    },
    {
      tag: 'Ultra Rápida',
      tagClass: 'tag-orange',
      title: 'Fibra Óptica 1 Gb + Segunda Residencia',
      subtitle: 'Máxima potencia o flexible por temporadas',
      sketchPrice: 'XX,XX€',
      realPrice: '31,90€',
      featured: false,
      btnClass: 'teal',
      specs: [
        '<strong>Hasta 1.000 Mb (1 Gb)</strong> de velocidad simétrica',
        '<strong>Opción modo vacaciones</strong> para segundas residencias',
        '<strong>Instalación gratuita</strong> sin letra pequeña',
        '<strong>Sin permanencia</strong>: tú decides siempre'
      ]
    }
  ],
  movil: [
    {
      tag: 'Básica 5G',
      tagClass: 'tag-green',
      title: 'Tarifa Móvil 30 GB 5G',
      subtitle: 'Navega a máxima velocidad y acumula tus datos',
      sketchPrice: 'XX,XX€',
      realPrice: '8,90€',
      featured: false,
      btnClass: 'green',
      specs: [
        '<strong>30 GB a velocidad 5G</strong> en toda la isla',
        '<strong>Datos acumulables</strong> para el mes siguiente',
        '<strong>Llamadas ilimitadas</strong> a fijos y móviles',
        '<strong>Sin permanencia</strong> y SIM/eSIM gratis'
      ]
    },
    {
      tag: 'Súper Ventas',
      tagClass: 'tag-green',
      title: 'Tarifa Móvil 80 GB 5G',
      subtitle: 'Olvídate de mirar el consumo de datos',
      sketchPrice: 'XX,XX€',
      realPrice: '11,90€',
      featured: true,
      btnClass: 'green',
      specs: [
        '<strong>80 GB a velocidad 5G</strong> acumulables',
        '<strong>Llamadas ilimitadas</strong> nacionales + Roaming UE',
        '<strong>Conserva tu número</strong> en 24h sin cortes',
        '<strong>Sin permanencia</strong> ni cargos ocultos'
      ]
    },
    {
      tag: 'Sin Límites',
      tagClass: 'tag-green',
      title: 'Tarifa Móvil GB Ilimitados 5G',
      subtitle: 'Todo el 5G que necesites dentro y fuera de casa',
      sketchPrice: 'XX,XX€',
      realPrice: '16,90€',
      featured: false,
      btnClass: 'green',
      specs: [
        '<strong>Datos Ilimitados 5G</strong> a máxima velocidad',
        '<strong>Llamadas ilimitadas</strong> y 1.000 SMS incluidos',
        '<strong>Compartir datos (Tethering)</strong> sin restricciones',
        '<strong>Atención 100% local</strong> por WhatsApp o tienda'
      ]
    }
  ],
  tv: [
    {
      tag: 'Entretenimiento',
      tagClass: 'tag-purple',
      title: 'Menorca Connect TV Esencial',
      subtitle: 'Más de 80 canales temáticos para toda la familia',
      sketchPrice: 'XX,XX€',
      realPrice: '6,90€',
      featured: false,
      btnClass: 'purple',
      specs: [
        '<strong>Más de 80 canales</strong> de cine, series y documentales',
        '<strong>Canales autonómicos y locales</strong> en HD',
        '<strong>App para Smart TV, móvil y tablet</strong>',
        '<strong>Función Ver desde el inicio</strong> incluida'
      ]
    },
    {
      tag: 'Con Deco 4K',
      tagClass: 'tag-purple',
      title: 'Menorca Connect TV Total + Deco 4K',
      subtitle: 'Convierte tu televisor en un centro multimedia',
      sketchPrice: 'XX,XX€',
      realPrice: '9,90€',
      featured: true,
      btnClass: 'purple',
      specs: [
        '<strong>Más de 100 canales</strong> en calidad Full HD y 4K',
        '<strong>Decodificador Android TV 4K</strong> incluido',
        '<strong>Grabación en la nube (350h)</strong> y Replay 7 días',
        '<strong>Hasta 4 dispositivos</strong> simultáneos'
      ]
    },
    {
      tag: 'Cine & Deporte',
      tagClass: 'tag-purple',
      title: 'Pack TV Familiar + Infantil & Motor',
      subtitle: 'El catálogo más completo de canales y contenidos bajo demanda',
      sketchPrice: 'XX,XX€',
      realPrice: '12,90€',
      featured: false,
      btnClass: 'purple',
      specs: [
        '<strong>Todos los canales temáticos</strong> + videoclub bajo demanda',
        '<strong>Control parental</strong> y perfiles personalizados',
        '<strong>Pausa en directo</strong> y descarga para ver sin conexión',
        '<strong>Sin permanencia</strong>: actívalo cuando quieras'
      ]
    }
  ],
  terminales: [
    {
      likesProductId: 'MC-DEV-ROUTER6',
      family: 'Device',
      outOfStock: false,
      tag: 'Stock disponible',
      tagClass: '',
      title: 'Router Wi-Fi 6 AX3000 Menorca Connect',
      subtitle: 'Cobertura total en viviendas amplias y paredes gruesas',
      sketchPrice: 'XX,XX€',
      realPrice: '59,00€',
      featured: false,
      btnClass: 'teal',
      specs: [
        '<strong>Wi-Fi 6 Doble Banda</strong> hasta 3.000 Mbps',
        '<strong>4 puertos Gigabit</strong> + seguridad WPA3',
        '<strong>Envío a domicilio</strong> o recogida en tienda',
        '<strong>Pago único</strong> o sin cuota de alta'
      ]
    },
    {
      likesProductId: 'MC-DEV-YEALINK',
      family: 'Device',
      outOfStock: true,
      tag: 'Sin stock temporal',
      tagClass: 'tag-orange',
      title: 'Teléfono IP Yealink T43U (Empresas)',
      subtitle: 'Terminal SIP profesional para centralita virtual',
      sketchPrice: 'XX,XX€',
      realPrice: '89,00€',
      featured: false,
      btnClass: 'teal',
      specs: [
        '<strong>Compatible PBX Menorca</strong> plug & play',
        '<strong>Audio HD</strong> y doble puerto Gigabit PoE',
        '<strong>Aviso de stock</strong> automático al reponer',
        '<strong>Soporte local</strong> de configuración incluido'
      ]
    }
  ],
  esim: [
    {
      likesProductId: '1900',
      family: 'International',
      extProductId: 'eurolink-30days-10gb',
      outOfStock: false,
      tag: 'eSIM Viaje Instantánea',
      tagClass: 'tag-green',
      title: 'eSIM Internacional Europa 10 GB',
      subtitle: 'Conéctate al aterrizar sin cambiar tu tarjeta SIM',
      sketchPrice: 'XX,XX€',
      realPrice: '19,00€',
      featured: true,
      btnClass: 'green',
      specs: [
        '<strong>10 GB de datos</strong> válidos durante 30 días',
        '<strong>Activación por QR</strong> inmediata en tu email',
        '<strong>Cobertura multi-país</strong> en Europa y Reino Unido',
        '<strong>Sin roaming inesperado</strong> ni contratos'
      ]
    }
  ]
};

let currentPriceMode = 'sketch'; // 'sketch' ('XX,XX€') or 'real' ('24,90€')
let currentCategory = 'combos';
const isLocalHost =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const PANEL_ORIGIN = isLocalHost
  ? 'http://localhost:3758'
  : 'https://panel.menorcaconnect.com';
const PANEL_BRIDGE_URL = `${PANEL_ORIGIN}/api/public/web-bridge`;
const PANEL_COVERAGE_URL = `${PANEL_ORIGIN}/api/public/coverage`;
const PANEL_SIGNUP_URL = `${PANEL_ORIGIN}/api/public/signup`;

let coverageSessionState = {
  sessionId: '',
  gescal: '',
  addressLabel: '',
  coverageDetails: null,
};

let wizardState = {
  step: 1,
  plan: null,
};

async function syncCatalogFromPanelDb() {
  try {
    const res = await fetch(`${PANEL_BRIDGE_URL}?_ts=${Date.now()}`, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
    });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !data.ok) return;

    const testBanner = document.getElementById('mcTestModeBanner');
    if (testBanner) {
      testBanner.hidden = data.mode !== 'test';
    }
    document.body.classList.toggle('is-test-mode', data.mode === 'test');

    if (data.plansByCategory) {
      ['combos', 'ofertas', 'fibra', 'movil', 'tv', 'empresas', 'terminales', 'esim'].forEach((cat) => {
        if (Array.isArray(data.plansByCategory[cat]) && data.plansByCategory[cat].length > 0) {
          PLANS_DATA[cat] = data.plansByCategory[cat];
        }
      });

      const empresasPlans = data.plansByCategory.empresas;
      if (Array.isArray(empresasPlans) && empresasPlans.length > 0) {
        const empPriceEls = document.querySelectorAll('.empresas-cards-side .price-amount[data-real]');
        empresasPlans.forEach((empPlan, idx) => {
          if (empPriceEls[idx] && empPlan && empPlan.realPrice) {
            empPriceEls[idx].setAttribute('data-real', empPlan.realPrice);
          }
        });
      }
    }

    if (data.homepageConfig) {
      if (data.homepageConfig.defaultPriceMode === 'real' || data.homepageConfig.defaultPriceMode === 'sketch') {
        currentPriceMode = data.homepageConfig.defaultPriceMode;
        const btnSketch = document.getElementById('btnModeSketch');
        const btnReal = document.getElementById('btnModeReal');
        if (btnSketch && btnReal) {
          btnSketch.classList.toggle('active', currentPriceMode === 'sketch');
          btnReal.classList.toggle('active', currentPriceMode === 'real');
        }
      }
      if (Array.isArray(data.homepageConfig.heroCards)) {
        const heroPriceEls = document.querySelectorAll('.hero-cards-grid .price-amount[data-real]');
        data.homepageConfig.heroCards.forEach((hc, idx) => {
          if (heroPriceEls[idx] && hc && hc.fromPrice) {
            heroPriceEls[idx].setAttribute('data-real', hc.fromPrice);
          }
        });
      }
    }

    updateAllPriceElements();
    renderPlans(currentCategory);
  } catch {
    // Fallback silencioso a PLANS_DATA estático si el navegador está sin red
  }
}

function sendLeadToPanelDb(payload) {
  try {
    fetch(PANEL_BRIDGE_URL, {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // No bloquear apertura de WhatsApp
  }
}

function updateAllPriceElements() {
  const priceElements = document.querySelectorAll('[data-sketch][data-real]');
  priceElements.forEach((el) => {
    el.textContent = currentPriceMode === 'sketch'
      ? el.getAttribute('data-sketch')
      : el.getAttribute('data-real');
  });
}

function renderPlans(categoryKey) {
  currentCategory = categoryKey;
  const container = document.getElementById('plansContainer');
  const plans = PLANS_DATA[categoryKey] || PLANS_DATA.combos;

  container.innerHTML = plans
    .map((plan, idx) => {
      const displayPrice = currentPriceMode === 'sketch' ? plan.sketchPrice : plan.realPrice;
      const waText = encodeURIComponent(`Hola Menorca Connect, me interesa información sobre la tarifa: ${plan.title}`);
      const isOutOfStock = Boolean(plan.outOfStock);
      return `
        <div class="plan-detail-card ${plan.featured ? 'featured' : ''}" data-category="${categoryKey}">
          <div class="plan-tag ${plan.tagClass || ''}">${isOutOfStock ? 'Sin stock' : (plan.tag || 'Menorca Connect')}</div>
          <div class="plan-header">
            <h3>${plan.title}</h3>
            <p>${plan.subtitle}</p>
          </div>
          <div class="plan-price-box">
            <span class="plan-price-val" data-sketch="${plan.sketchPrice}" data-real="${plan.realPrice}">${displayPrice}</span>
            <span class="plan-price-meta">${categoryKey === 'terminales' || categoryKey === 'esim' ? 'pago único · IVA incl.' : '/mes · IVA incl.'}</span>
          </div>
          <ul class="plan-specs">
            ${(plan.specs || []).map((s) => `<li>${s}</li>`).join('')}
          </ul>
          <div class="plan-cta-group">
            <button type="button" class="plan-cta-btn ${plan.btnClass || 'teal'}" data-open-signup="${idx}" ${isOutOfStock ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
              ${isOutOfStock ? 'Avisarme cuando haya stock' : 'Contratar Online'}
            </button>
            <a href="https://wa.me/34671123456?text=${waText}" target="_blank" rel="noopener" class="plan-cta-secondary" data-plan-title="${plan.title}">
              Lo quiero por WhatsApp
            </a>
          </div>
        </div>
      `;
    })
    .join('');

  container.querySelectorAll('[data-open-signup]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const planIdx = Number(btn.getAttribute('data-open-signup') || 0);
      const selected = plans[planIdx];
      if (selected && !selected.outOfStock) {
        openSignupWizard(selected, categoryKey);
      }
    });
  });

  container.querySelectorAll('[data-plan-title]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const planTitle = btn.getAttribute('data-plan-title') || '';
      sendLeadToPanelDb({
        fullName: `Interesado Web (${planTitle})`,
        plan: planTitle,
        source: 'web_menorcaconnect_tarifa',
        notes: `Clic en contratar tarifa "${planTitle}" (${categoryKey}) desde menorcaconnect.com`,
      });
    });
  });

  // Update active state on tabs
  document.querySelectorAll('.tariff-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.getAttribute('data-tab') === categoryKey);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Tariff Tabs
  const tabs = document.querySelectorAll('.tariff-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');
      renderPlans(targetTab);
    });
  });

  // 2. Connect Hero Cards & Nav Links to Tariff Tabs
  const tabTriggers = document.querySelectorAll('[data-select-tab], [data-filter]');
  tabTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const cat = trigger.getAttribute('data-select-tab') || trigger.getAttribute('data-filter');
      if (cat && PLANS_DATA[cat]) {
        renderPlans(cat);
      }
      // Close mobile menu if open
      const nav = document.querySelector('.main-nav');
      if (nav) nav.classList.remove('open');
    });
  });

  // 3. Presentation Price Mode Switcher (Boceto XX,XX€ vs Precios Demo)
  const btnSketch = document.getElementById('btnModeSketch');
  const btnReal = document.getElementById('btnModeReal');

  if (btnSketch && btnReal) {
    btnSketch.addEventListener('click', () => {
      currentPriceMode = 'sketch';
      btnSketch.classList.add('active');
      btnReal.classList.remove('active');
      updateAllPriceElements();
    });

    btnReal.addEventListener('click', () => {
      currentPriceMode = 'real';
      btnReal.classList.add('active');
      btnSketch.classList.remove('active');
      updateAllPriceElements();
    });
  }

  // 4. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.querySelector('.main-nav');
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
  }

  // 5. Coverage 3-step Checker (WEB-01) + Direct WhatsApp Consultation
  const coverageForm = document.getElementById('coverageForm');
  const btnSearchAddress = document.getElementById('btnSearchAddress');
  const addressResultsEl = document.getElementById('coverageAddressResults');
  const buildingsStepEl = document.getElementById('coverageBuildingsStep');
  const buildingSelectEl = document.getElementById('coverageBuildingSelect');
  const btnConfirmCoverage = document.getElementById('btnConfirmCoverage');
  const coverageResultBox = document.getElementById('coverageResultBox');

  if (btnSearchAddress && addressResultsEl && buildingsStepEl && coverageResultBox) {
    btnSearchAddress.addEventListener('click', async () => {
      const label = document.getElementById('coverageAddress').value.trim();
      if (!label) {
        addressResultsEl.classList.remove('hidden');
        addressResultsEl.innerHTML = '<div class="cov-error-msg">Escribe primero tu calle o municipio (ej. Maó, Ciutadella, Alaior...).</div>';
        return;
      }
      btnSearchAddress.disabled = true;
      btnSearchAddress.textContent = 'Buscando...';
      buildingsStepEl.classList.add('hidden');
      coverageResultBox.classList.add('hidden');

      try {
        const res = await fetch(
          `${PANEL_COVERAGE_URL}?step=address&label=${encodeURIComponent(label)}`,
          { mode: 'cors' }
        );
        const json = await res.json();
        const items = (json && json.data && Array.isArray(json.data.items)) ? json.data.items : [];
        coverageSessionState.sessionId = (json && json.data && json.data.sessionId) || '';
        addressResultsEl.classList.remove('hidden');

        if (items.length === 0) {
          addressResultsEl.innerHTML = '<div class="cov-error-msg">No encontramos coincidencias exactas. Prueba con otro nombre de calle o consúltanos por WhatsApp.</div>';
          return;
        }

        addressResultsEl.innerHTML = '<div class="cov-label">Selecciona tu dirección:</div>' +
          items.map((item) => `
            <button type="button" class="cov-addr-item" data-gescal="${item.gescal}" data-address="${item.address}">
              ${item.address}
            </button>
          `).join('');

        addressResultsEl.querySelectorAll('.cov-addr-item').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const gescal = btn.getAttribute('data-gescal') || '';
            const addr = btn.getAttribute('data-address') || '';
            coverageSessionState.gescal = gescal;
            coverageSessionState.addressLabel = addr;
            document.getElementById('coverageAddress').value = addr;

            const bRes = await fetch(
              `${PANEL_COVERAGE_URL}?step=buildings&gescal=${encodeURIComponent(gescal)}&sessionId=${encodeURIComponent(coverageSessionState.sessionId)}`,
              { mode: 'cors' }
            );
            const bJson = await bRes.json();
            const verticals = (bJson && bJson.data && Array.isArray(bJson.data.verticals)) ? bJson.data.verticals : [];
            if (bJson && bJson.data && bJson.data.sessionId) {
              coverageSessionState.sessionId = bJson.data.sessionId;
            }
            buildingSelectEl.innerHTML = verticals
              .map((v) => `<option value="${v.id}">${v.label}</option>`)
              .join('');
            buildingsStepEl.classList.remove('hidden');
          });
        });
      } catch {
        addressResultsEl.classList.remove('hidden');
        addressResultsEl.innerHTML = '<div class="cov-error-msg">No pudimos conectar con el verificador. Escríbenos por WhatsApp y te lo confirmamos en el acto.</div>';
      } finally {
        btnSearchAddress.disabled = false;
        btnSearchAddress.textContent = 'Buscar calle';
      }
    });
  }

  if (btnConfirmCoverage && buildingSelectEl && coverageResultBox) {
    btnConfirmCoverage.addEventListener('click', async () => {
      const gescal37 = buildingSelectEl.value;
      if (!gescal37) return;
      btnConfirmCoverage.disabled = true;
      btnConfirmCoverage.textContent = 'Verificando fibra...';
      try {
        const res = await fetch(PANEL_COVERAGE_URL, {
          method: 'POST',
          mode: 'cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            gescal37,
            sessionId: coverageSessionState.sessionId,
          }),
        });
        const json = await res.json();
        const valid = Boolean(json && json.data && json.data.valid);
        const cov = (json && json.data && json.data.coverage) || {};
        coverageSessionState.coverageDetails = cov;
        const isNeba = Boolean(cov.isNeba);
        const productsCount = (json && json.data && Array.isArray(json.data.products)) ? json.data.products.length : 0;

        coverageResultBox.classList.remove('hidden');
        if (valid) {
          coverageResultBox.innerHTML = `
            <span class="${isNeba ? 'cov-badge-neba' : 'cov-badge-ftth'}">
              ${isNeba ? 'Cobertura Fibra Indirecta (NEBA)' : 'Fibra Directa Menorca Connect (FTTH 1 Gb)'}
            </span>
            <div><strong>¡Tienes cobertura confirmada!</strong> ${productsCount} tarifas de fibra disponibles en <em>${coverageSessionState.addressLabel}</em>.</div>
            <button type="button" class="wiz-btn-primary" id="btnStartOrderFromCoverage">Contratar Online Ahora →</button>
          `;
          const startBtn = document.getElementById('btnStartOrderFromCoverage');
          if (startBtn) {
            startBtn.addEventListener('click', () => {
              const firstFiber = (PLANS_DATA.combos && PLANS_DATA.combos[0]) || (PLANS_DATA.fibra && PLANS_DATA.fibra[0]);
              openSignupWizard(firstFiber, 'combos', coverageSessionState.addressLabel);
            });
          }
          sendLeadToPanelDb({
            fullName: `Cobertura Verificada (${cov.city || 'Menorca'})`,
            phone: document.getElementById('coveragePhone').value.trim(),
            address: coverageSessionState.addressLabel,
            source: 'web_menorcaconnect_cobertura_real',
            notes: `Cobertura ${isNeba ? 'NEBA' : 'FTTH Directa'} verificada en ${coverageSessionState.addressLabel}`,
          });
        } else {
          coverageResultBox.innerHTML = '<div class="cov-error-msg">No aparece fibra directa automática en este portal. Déjanos tu teléfono y lo revisamos manualmente con despliegue.</div>';
        }
      } finally {
        btnConfirmCoverage.disabled = false;
        btnConfirmCoverage.textContent = 'Confirmar Cobertura Exacta';
      }
    });
  }

  if (coverageForm) {
    coverageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const address = document.getElementById('coverageAddress').value.trim();
      const phone = document.getElementById('coveragePhone').value.trim();
      sendLeadToPanelDb({
        fullName: `Consulta Cobertura (${phone || 'Web'})`,
        phone,
        address,
        source: 'web_menorcaconnect_cobertura',
        notes: `Solicitud de cobertura en "${address}" · Teléfono/WhatsApp: ${phone}`,
      });
      const message = encodeURIComponent(
        `Hola Menorca Connect, quiero comprobar la cobertura de fibra/5G en mi dirección: "${address}". Mi teléfono de contacto es: ${phone}.`
      );
      window.open(`https://wa.me/34671123456?text=${message}`, '_blank', 'noopener');
    });
  }

  // 6. Initialize Signup Wizard (WEB-03..05)
  initSignupWizard();

  // 7. Hydrate tariffs live from panel.menorcaconnect.com (Supabase real_products)
  syncCatalogFromPanelDb();
});

function inferLikesFamily(categoryKey, plan) {
  if (plan && plan.family) return plan.family;
  switch (categoryKey) {
    case 'fibra':
    case 'combos':
    case 'ofertas':
      return 'Fiber';
    case 'movil':
      return 'Mobile';
    case 'tv':
      return 'TV';
    case 'terminales':
      return 'Device';
    case 'esim':
      return 'International';
    default:
      return 'Fiber';
  }
}

function setWizardStep(step) {
  wizardState.step = step;
  document.querySelectorAll('#signupWizardForm .wiz-panel').forEach((panel) => {
    panel.classList.toggle('hidden', Number(panel.getAttribute('data-panel')) !== step);
  });
  document.querySelectorAll('#wizStepIndicators .wiz-step').forEach((ind) => {
    ind.classList.toggle('active', Number(ind.getAttribute('data-step')) <= step);
  });
}

function openSignupWizard(plan, categoryKey, prefillAddress) {
  const modal = document.getElementById('signupWizardModal');
  if (!modal) return;
  wizardState.plan = {
    ...(plan || {}),
    categoryKey: categoryKey || 'combos',
    inferredFamily: inferLikesFamily(categoryKey, plan),
  };
  const summaryEl = document.getElementById('wizSelectedPlanSummary');
  if (summaryEl) {
    summaryEl.textContent = `Tarifa seleccionada: ${wizardState.plan.title || 'Menorca Connect'} · ${wizardState.plan.realPrice || ''}`;
  }
  const addrInput = document.getElementById('wizAddress');
  if (addrInput && (prefillAddress || coverageSessionState.addressLabel)) {
    addrInput.value = prefillAddress || coverageSessionState.addressLabel;
  }
  const errBox = document.getElementById('wizErrorBox');
  if (errBox) errBox.classList.add('hidden');
  setWizardStep(1);
  modal.classList.remove('hidden');
}

function initSignupWizard() {
  const modal = document.getElementById('signupWizardModal');
  const btnClose = document.getElementById('btnCloseSignupWizard');
  const portSelect = document.getElementById('wizPortability');
  const portNumWrap = document.getElementById('wizPortNumberWrap');
  const portDonorWrap = document.getElementById('wizPortDonorWrap');
  const form = document.getElementById('signupWizardForm');

  if (!modal || !form) return;

  if (btnClose) {
    btnClose.addEventListener('click', () => modal.classList.add('hidden'));
  }

  if (portSelect && portNumWrap && portDonorWrap) {
    portSelect.addEventListener('change', () => {
      const isPort = portSelect.value === 'true';
      portNumWrap.classList.toggle('hidden', !isPort);
      portDonorWrap.classList.toggle('hidden', !isPort);
    });
  }

  const btnNext1 = document.getElementById('btnWizNext1');
  if (btnNext1) {
    btnNext1.addEventListener('click', () => {
      const reqIds = ['wizFiscalId', 'wizName', 'wizEmail', 'wizPhone', 'wizAddress'];
      for (const id of reqIds) {
        const el = document.getElementById(id);
        if (el && !el.value.trim()) {
          el.focus();
          el.reportValidity();
          return;
        }
      }
      setWizardStep(2);
    });
  }

  const btnPrev2 = document.getElementById('btnWizPrev2');
  const btnNext2 = document.getElementById('btnWizNext2');
  const btnPrev3 = document.getElementById('btnWizPrev3');
  if (btnPrev2) btnPrev2.addEventListener('click', () => setWizardStep(1));
  if (btnNext2) btnNext2.addEventListener('click', () => setWizardStep(3));
  if (btnPrev3) btnPrev3.addEventListener('click', () => setWizardStep(2));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btnSubmit = document.getElementById('btnWizSubmit');
    const errBox = document.getElementById('wizErrorBox');
    if (errBox) errBox.classList.add('hidden');
    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.textContent = 'Tramitando alta...';
    }

    try {
      const fiscalId = document.getElementById('wizFiscalId').value.trim().toUpperCase();
      const customerType = document.getElementById('wizCustomerType').value;
      const name = document.getElementById('wizName').value.trim();
      const surname = document.getElementById('wizSurname').value.trim();
      const email = document.getElementById('wizEmail').value.trim();
      const contactPhone = document.getElementById('wizPhone').value.trim();
      const address = document.getElementById('wizAddress').value.trim();
      const iban = document.getElementById('wizIban').value.trim();
      const portability = document.getElementById('wizPortability').value === 'true';
      const portLineNumber = document.getElementById('wizPortLineNumber').value.trim();
      const donorOperatorId = document.getElementById('wizDonorOperator').value.trim();
      const simDeliveryMode = document.getElementById('wizSimType').value || 'office';
      const isEsim = simDeliveryMode === 'esim';
      const digitalSignature = document.getElementById('wizDigitalSignature').checked;
      const kyc = document.getElementById('wizKyc').checked;
      const sendPaymentLink = document.getElementById('wizPaymentLink').checked;

      const plan = wizardState.plan || {};
      const productItem = {
        productId: plan.likesProductId || plan.sku || 'MC-COMBO-600-50',
        family: plan.inferredFamily || 'Fiber',
        portability,
        eSim: isEsim,
        eSimEmail: isEsim ? email : undefined,
        ...(portability && portLineNumber ? { lineNumber: portLineNumber } : {}),
        ...(portability && donorOperatorId ? { donorOperatorId } : {}),
        ...(plan.extProductId ? { extProductId: plan.extProductId } : {}),
        ...(coverageSessionState.coverageDetails ? { coverage: coverageSessionState.coverageDetails } : {}),
      };

      const res = await fetch(PANEL_SIGNUP_URL, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          coverageAddress: address,
          planTitle: plan.title || '',
          planPrice: plan.realPrice || '',
          simDeliveryMode,
          sendPaymentLink,
          sendWhatsapp: sendPaymentLink,
          customer: {
            fiscalId,
            customerType,
            paymentMethod: iban ? 'SEPA CORE' : 'NO',
            iban: iban || undefined,
            name,
            firstSurname: surname || undefined,
            email,
            contactPhone,
            billingAddress: {
              street: address,
              postalCode: '07701',
              cityName: 'Menorca',
              provinceName: 'Illes Balears',
              country: 'ES',
            },
          },
          signup: {
            fiscalId,
            digitalSignature,
            kyc,
            products: [productItem],
          },
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        if (errBox) {
          errBox.textContent = json.error || 'No se pudo completar el pedido. Revisa los datos e inténtalo de nuevo.';
          errBox.classList.remove('hidden');
        }
        return;
      }

      const confirmBox = document.getElementById('wizConfirmBox');
      if (confirmBox) {
        confirmBox.innerHTML = `
          <div class="cov-result-box">
            <span class="cov-badge-ftth">Pedido registrado correctamente</span>
            <h4 style="font-size:17px;font-weight:800;">¡Gracias, ${name}! Tu pedido ${json.orderId} está en marcha</h4>
            <p style="margin:0;color:#29435c;">
              Estado actual: <strong>${json.status}</strong>. ${
                json.emailSummary && json.emailSummary.customerEmailSent
                  ? `Te hemos enviado una copia de confirmación por correo a <strong>${email}</strong>.`
                  : `Hemos registrado tu seguimiento para <strong>${email}</strong>.`
              }
              ${json.paymentLinkResult && json.paymentLinkResult.ok ? ' También te hemos enviado el enlace seguro de pago.' : ''}
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px;">
              <a href="https://mi.menorcaconnect.com" target="_blank" rel="noopener" class="wiz-btn-primary">Ir a Mi Menorca Connect →</a>
              <button type="button" class="wiz-btn-secondary" id="btnWizDoneClose">Cerrar</button>
            </div>
          </div>
        `;
        setWizardStep(4);
        const doneBtn = document.getElementById('btnWizDoneClose');
        if (doneBtn) {
          doneBtn.addEventListener('click', () => modal.classList.add('hidden'));
        }
      }
    } catch {
      if (errBox) {
        errBox.textContent = 'Error de conexión al enviar tu contratación. Prueba de nuevo o contáctanos por WhatsApp.';
        errBox.classList.remove('hidden');
      }
    } finally {
      if (btnSubmit) {
        btnSubmit.disabled = false;
        btnSubmit.textContent = 'Confirmar Pedido Online';
      }
    }
  });
}
