/* Desenhos do cardapio da Candeias Jr.
   Ilustracoes proprias (feitas para a loja), uma por categoria. Usadas no cardapio virtual (cardapio.html) e na pagina de pedido (pedido.html).
   Se este arquivo nao carregar, as paginas funcionam do mesmo jeito, so que sem os desenhos.

   PARA TROCAR UM DESENHO POR FOTO: coloque a foto na pasta fotos/ (quadrada, 600 x 600 ou maior) e registre em FOTOS, logo abaixo,
   com o nome da categoria igual ao do PDV. Exemplo:  'Carne': 'fotos/carne.jpg'                                              */
(function(){
  'use strict';

  var FOTOS = {
  };

  /* ---------- desenhos pequenos (48 x 48), um por categoria ---------- */
  function fatia(cx, cy){     // fatia de salame
    return '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#8E2420"/><circle cx="' + cx + '" cy="' + cy + '" r="8.2" fill="#B8322B"/>' +
      '<g fill="#F3C9C2"><circle cx="' + (cx - 3.5) + '" cy="' + (cy - 2.5) + '" r="1.3"/><circle cx="' + (cx + 2.5) + '" cy="' + (cy - 3.5) + '" r="1.1"/><circle cx="' + (cx + 3.8) + '" cy="' + (cy + 1.8) + '" r="1.3"/>' +
      '<circle cx="' + (cx - 1.5) + '" cy="' + (cy + 3.5) + '" r="1.2"/><circle cx="' + cx + '" cy="' + cy + '" r="1"/><circle cx="' + (cx - 4.6) + '" cy="' + (cy + 1.6) + '" r=".9"/></g>';
  }
  var I = {
    brocolis:
      '<path d="M20.500 27h7l2 14c.2 1.600-1 3-2.600 3h-5.800c-1.600 0-2.800-1.400-2.600-3z" fill="#9BD46A"/><path d="M24 27h3.500l2 14c.2 1.600-1 3-2.600 3H24z" fill="#7FC257"/>' +
      '<g fill="#3E8C3A"><circle cx="14" cy="21" r="8.500"/><circle cx="34" cy="21" r="8.500"/><circle cx="24" cy="14" r="10"/><circle cx="19" cy="26.500" r="6.500"/><circle cx="29" cy="26.500" r="6.500"/></g>' +
      '<g fill="#5DAE4B"><circle cx="21" cy="11.500" r="4.800"/><circle cx="12" cy="19" r="3.600"/><circle cx="32" cy="18" r="3.600"/><circle cx="19" cy="25" r="2.300"/></g>',
    bauru:
      '<rect x="5" y="6" width="27" height="27" rx="3.500" transform="rotate(-10 18.500 19.500)" fill="#F0B52B"/><rect x="7" y="8" width="23" height="23" rx="2.500" transform="rotate(-10 18.500 19.500)" fill="#FFD24A"/>' +
      '<circle cx="29" cy="29" r="14.500" fill="#C8371F"/><circle cx="29" cy="29" r="12" fill="#EE5A3C"/>' +
      '<g fill="#F7927A"><ellipse cx="29" cy="21.800" rx="3.600" ry="4.200"/><ellipse cx="29" cy="36.200" rx="3.600" ry="4.200"/><ellipse cx="21.800" cy="29" rx="4.200" ry="3.600"/><ellipse cx="36.200" cy="29" rx="4.200" ry="3.600"/></g>' +
      '<g fill="#FFE58A"><circle cx="29" cy="20.800" r=".9"/><circle cx="29" cy="23.600" r=".9"/><circle cx="29" cy="34.400" r=".9"/><circle cx="29" cy="37.200" r=".9"/><circle cx="20.800" cy="29" r=".9"/><circle cx="23.600" cy="29" r=".9"/><circle cx="34.400" cy="29" r=".9"/><circle cx="37.200" cy="29" r=".9"/></g>' +
      '<circle cx="29" cy="29" r="2.300" fill="#F7927A"/>',
    carne:
      '<path d="M7.500 27c-1-9.500 6.500-17.500 16.500-18.500 9.500-1 16.500 4.500 17 12.500.5 9.500-6.500 16.500-16.500 17.500-9.500.9-16.200-4.300-17-11.500z" fill="#A8301F"/>' +
      '<path d="M11 26.500c-.6-7.200 5-13.400 13-14.200 7.300-.7 12.800 3.300 13.300 9.500.5 7.200-5 13-13 13.800-7.300.7-12.700-3.100-13.300-9.100z" fill="#D65A42"/>' +
      '<path d="M16.500 24.500c2.200-3.300 5.500-4.500 9-3.500" stroke="#F6C9B8" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M21 31.500c3.500.2 6.800-1.500 9-4.500" stroke="#F6C9B8" stroke-width="2.200" fill="none" stroke-linecap="round"/>' +
      '<circle cx="31.500" cy="19.500" r="3.800" fill="#FFF6DE"/><circle cx="31.500" cy="19.500" r="1.600" fill="#EBD3A6"/>',
    pimentao:
      '<path d="M24 13c-3-3.200-9.500-2.200-12.500 2-3.600 5-3 13.500 0 20.500 2 4.800 6 7.300 9.300 5.800 1.200-.6 2-.7 3.200-.7s2 .1 3.200.7c3.300 1.500 7.300-1 9.300-5.800 3-7 3.600-15.500 0-20.500-3-4.200-9.500-5.200-12.500-2z" fill="#D9432F"/>' +
      '<path d="M24 13c-3-3.200-9.500-2.200-12.500 2-3.600 5-3 13.500 0 20.500 2 4.800 6 7.300 9.300 5.800-3.300-6-4.500-13.300-3.500-20.300.5-3.500 2.700-6.500 6.700-8z" fill="#E8604A"/>' +
      '<path d="M14.500 19c-1.500 3.300-1.800 8-.7 12" stroke="#F7A08E" stroke-width="2.200" fill="none" stroke-linecap="round"/>' +
      '<path d="M21.800 14c0-3.300.7-6.500 2.700-9l3.700 1.600c-1.600 2.200-2.200 4.700-2.200 7.400z" fill="#3E8C3A"/><path d="M17.500 14.500c2-2.300 11-2.300 13 0-1.200 2-3.500 2.800-6.500 2.800s-5.300-.8-6.500-2.800z" fill="#5DAE4B"/>',
    carneseca:
      '<g transform="rotate(-16 24 24)"><path d="M8 17c3.200-3.200 8-2 12.500-3s9-3.200 13.500-1c4.200 2 6.200 6.200 5.200 11.500-1.200 6.200-5.200 10.200-11.500 11.500-5.200 1-9.200-1-13.500-1.200-4.200-.2-8.200-2-9.400-7.200-1-4.200.2-7.500 3.200-10.600z" fill="#6E3018"/>' +
      '<path d="M11 19c3-2.200 7.200-1.200 10.500-2s8.200-2.700 11.500-1c2.700 1.500 4.200 4.200 3.700 8-.8 5.200-4.200 8.200-9.200 9.200-4.700 1-8.200-.5-11.500-.8-3.700-.3-6.700-1.500-7.700-5.200-.8-3.200.5-5.700 2.700-8.200z" fill="#9C4E2C"/>' +
      '<g stroke="#6E3018" stroke-width="1.600" stroke-linecap="round" fill="none"><path d="M12.500 24c5-2 12-3 20.500-4"/><path d="M13.500 28.500c6-1.500 12.500-2.500 19.500-3.600"/><path d="M19 32c4-.5 8.500-1.500 12.500-2.800"/></g>' +
      '<g fill="#FFF6DE"><circle cx="16.500" cy="21.300" r="1.200"/><circle cx="25" cy="18.300" r="1.200"/><circle cx="31.500" cy="22.800" r="1.200"/><circle cx="21.500" cy="26.300" r="1.200"/><circle cx="28" cy="29.300" r="1.200"/></g></g>',
    escarola:
      '<path d="M24 45C13 42 6 33.500 6 23c0-5 2-9 5-11.500 1 5 3 8.500 6.500 10.500-1-7.500 1-13.500 6.500-18.500 5.500 5 7.500 11 6.500 18.500 3.500-2 5.500-5.500 6.500-10.500 3 2.500 5 6.500 5 11.500 0 10.500-7 19-18 22z" fill="#5DAE4B"/>' +
      '<path d="M24 45c-6.500-4.500-9.500-11.500-9-20 .2-3.200 1-6.200 2.500-8.800 1 2.300 3 4.500 6.500 6.300 3.500-1.800 5.500-4 6.500-6.300 1.500 2.600 2.300 5.600 2.500 8.800.5 8.500-2.500 15.500-9 20z" fill="#A9DB7C"/>' +
      '<path d="M24 43V22.500M24 33l-4.500-5M24 37l4.500-5.500M24 28.500l3.500-3.500" stroke="#5DAE4B" stroke-width="1.600" stroke-linecap="round" fill="none"/>',
    calabresa:
      '<path d="M11 11.500c-3 2.300-4.500 6-4 10.500 1 9 8 16 17 16s16-7 17-16c.5-4.500-1-8.200-4-10.500" fill="none" stroke="#A82C1C" stroke-width="9.500" stroke-linecap="round"/>' +
      '<path d="M11 11.500c-3 2.300-4.500 6-4 10.500 1 9 8 16 17 16s16-7 17-16c.5-4.500-1-8.200-4-10.500" fill="none" stroke="#D9533A" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M10 22c1.300 6 5.800 10.800 12 12" fill="none" stroke="#F08A72" stroke-width="1.800" stroke-linecap="round"/>' +
      '<circle cx="24" cy="19.500" r="7.500" fill="#A82C1C"/><circle cx="24" cy="19.500" r="5.800" fill="#E06A52"/><g fill="#FBD9CF"><circle cx="21.800" cy="18" r="1.200"/><circle cx="26.200" cy="18.500" r="1.100"/><circle cx="23.300" cy="21.800" r="1.200"/><circle cx="26.500" cy="22" r=".8"/></g>',
    frango:
      '<g transform="rotate(-38 24 24)"><rect x="21" y="27" width="6" height="13" rx="3" fill="#EAD4A2"/><circle cx="21" cy="41" r="3.800" fill="#EAD4A2"/><circle cx="27" cy="41" r="3.800" fill="#EAD4A2"/><rect x="22.300" y="28" width="2" height="12" rx="1" fill="#F7EBCB"/><circle cx="20.300" cy="40.300" r="1.500" fill="#F7EBCB"/>' +
      '<path d="M24 4c8.500 0 13.500 6.200 13.500 13.500 0 8.200-6.200 13.500-10.500 14.500-2 .5-4 .5-6 0-4.300-1-10.500-6.300-10.500-14.500C10.500 10.200 15.500 4 24 4z" fill="#C2701F"/>' +
      '<path d="M24 7c6.500 0 10.500 4.800 10.500 10.500 0 6.300-4.800 10.500-8.300 11.400-1.500.4-2.900.4-4.400 0-3.500-.9-8.300-5.100-8.300-11.400C13.500 11.800 17.500 7 24 7z" fill="#E59A44"/>' +
      '<path d="M17.500 14c1.600-2.600 4.200-4.100 7.300-4.100" stroke="#F7C98A" stroke-width="2.200" fill="none" stroke-linecap="round"/></g>',
    queijo:
      '<path d="M4.500 30L30 9.500c7.200 2.200 12.300 8.200 13.500 16.500V37c0 1.700-1.300 3-3 3h-33c-1.700 0-3-1.300-3-3z" fill="#E9A91F"/>' +
      '<path d="M4.500 30l39-4v11c0 1.700-1.300 3-3 3h-33c-1.700 0-3-1.300-3-3z" fill="#FFD24A"/><path d="M4.500 30L30 9.500c7.200 2.200 12.300 8.200 13.500 16.500z" fill="#FFE37E"/>' +
      '<circle cx="15" cy="34.500" r="2.700" fill="#E9A91F"/><circle cx="28.500" cy="33.500" r="1.900" fill="#E9A91F"/><circle cx="37.500" cy="35.500" r="1.600" fill="#E9A91F"/><ellipse cx="28.500" cy="19.500" rx="3.200" ry="2.100" fill="#F3C440"/><ellipse cx="19.500" cy="25" rx="2.200" ry="1.400" fill="#F3C440"/>',
    palmito:
      '<path d="M25 13c3-5.500 9.500-7.500 16-5.500-2 1.200-3.200 2.800-3.700 4.800 2.200-.5 4.200 0 5.700 1.700-4.500-.6-8.500.6-12 3.300-1.500-2-3.500-3.300-6-4.300z" fill="#5DAE4B"/>' +
      '<rect x="7" y="12" width="15" height="29" rx="3.500" fill="#E2CC92"/><rect x="7" y="12" width="6" height="29" rx="3" fill="#F1E3B8"/><ellipse cx="14.500" cy="12.500" rx="7.500" ry="3.800" fill="#FFF8E4"/><ellipse cx="14.500" cy="12.500" rx="7.500" ry="3.800" fill="none" stroke="#DCC68C" stroke-width="1"/>' +
      '<ellipse cx="14.500" cy="12.500" rx="4.500" ry="2.200" fill="none" stroke="#DCC68C" stroke-width="1"/><ellipse cx="14.500" cy="12.500" rx="1.700" ry=".8" fill="#DCC68C"/>' +
      '<circle cx="32" cy="31" r="11" fill="#E2CC92"/><circle cx="32" cy="31" r="9" fill="#FFF8E4"/><circle cx="32" cy="31" r="6" fill="none" stroke="#DCC68C" stroke-width="1.200"/><circle cx="32" cy="31" r="3" fill="none" stroke="#DCC68C" stroke-width="1.200"/><circle cx="32" cy="31" r="1" fill="#DCC68C"/>',
    pizza:
      '<path d="M24 45L5 12c5.500-4.300 12-6.500 19-6.500s13.500 2.200 19 6.500z" fill="#D98A2B"/><path d="M24 40L9.500 14.800c4.300-2.700 9.200-4.300 14.500-4.300s10.200 1.600 14.500 4.300z" fill="#FFD24A"/>' +
      '<path d="M9.500 14.800c4.300-2.700 9.200-4.300 14.500-4.300s10.200 1.600 14.500 4.300l-1.700 3c-3.800-2.200-8.100-3.500-12.800-3.500s-9 1.300-12.800 3.500z" fill="#D9432F"/>' +
      '<circle cx="19" cy="22.500" r="3.200" fill="#B5301F"/><circle cx="29" cy="24" r="3.200" fill="#B5301F"/><circle cx="23.500" cy="31.500" r="2.800" fill="#B5301F"/>' +
      '<circle cx="24.500" cy="19.500" r="1.400" fill="#3A2114"/><circle cx="20.500" cy="28" r="1.300" fill="#3A2114"/><g fill="#3E8C3A"><circle cx="15.500" cy="19" r="1"/><circle cx="32" cy="20" r="1"/><circle cx="27" cy="28.500" r="1"/><circle cx="24" cy="36.500" r=".9"/></g>',
    salame: fatia(16.500, 17) + fatia(32, 19.500) + fatia(23, 33),
    vegano:
      '<path d="M24 45V25" stroke="#3E8C3A" stroke-width="3.200" stroke-linecap="round"/><path d="M24 30C11.500 30 5 22.500 5 10.500c12 0 19 6.500 19 19.500z" fill="#5DAE4B"/><path d="M24 25.500c0-11 6.500-18.500 19-18.500 0 13-7.500 18.500-19 18.500z" fill="#3E8C3A"/>' +
      '<path d="M9.500 15c5 3 9.500 7.500 12.500 12.500" stroke="#3E8C3A" stroke-width="1.400" fill="none" stroke-linecap="round"/><path d="M38.500 11.500c-5 3-9.500 7-12.500 11.500" stroke="#A9DB7C" stroke-width="1.400" fill="none" stroke-linecap="round"/>',
    hotdog:
      '<g transform="rotate(-22 24 24)"><rect x="5" y="20" width="38" height="15" rx="7.500" fill="#D98A2B"/><rect x="2.500" y="14.500" width="43" height="10" rx="5" fill="#B5301F"/><rect x="4" y="15.500" width="40" height="3.500" rx="1.700" fill="#DB5A44"/>' +
      '<path d="M5 23.500h38v4c0 4.100-3.400 7.500-7.500 7.500h-23C8.400 35 5 31.600 5 27.500z" fill="#F2B45A"/><path d="M8.500 29.500c2 2.200 5 3.500 8.500 3.500" stroke="#F9D08C" stroke-width="1.800" fill="none" stroke-linecap="round"/>' +
      '<path d="M7.500 17.500l3.200 3 3.200-3 3.200 3 3.200-3 3.200 3 3.200-3 3.200 3 3.200-3 3.200 3 3.200-3" stroke="#FFD24A" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>',
    coroa:
      '<path d="M7 36L4.500 15.500l10.500 8L24 10l9 13.500 10.500-8L41 36z" fill="#FFC83A"/><path d="M7 36l-1-8 18 2 18-2-1 8z" fill="#F7B62A"/><path d="M7 36h34v3.500c0 1.400-1.100 2.500-2.500 2.500h-29C8.100 42 7 40.900 7 39.500z" fill="#E59A12"/>' +
      '<circle cx="4.500" cy="14.500" r="3.200" fill="#FFC83A"/><circle cx="24" cy="8.500" r="3.600" fill="#FFC83A"/><circle cx="43.500" cy="14.500" r="3.200" fill="#FFC83A"/>' +
      '<circle cx="24" cy="29.500" r="3.200" fill="#D9432F"/><circle cx="14" cy="31.500" r="2.100" fill="#FFF6DE"/><circle cx="34" cy="31.500" r="2.100" fill="#FFF6DE"/>',
    peixe:
      '<path d="M21 11.500c2.500-4.500 7-5.800 10.500-4.500-1.200 1.800-1.700 3.600-1.700 5.300z" fill="#2F7FB5"/><path d="M4 24c4.500-8.500 12.500-13.500 21.500-13.500 7.200 0 12.500 4 14.500 9.200l4.500-5.200v19l-4.500-5.200c-2 5.200-7.300 9.200-14.500 9.200C16.500 37.500 8.500 32.500 4 24z" fill="#4BA3D9"/>' +
      '<path d="M7 25.500c5 5.500 11.500 8.500 18.500 8.500 5.200 0 9.500-2 12-5.500C33 30.500 27 31.500 20 29.500c-4.500-1.200-8.800-2.500-13-4z" fill="#A7D8F2"/>' +
      '<path d="M19 15.500c2 4.200 2 9.300 0 13.500" stroke="#2F7FB5" stroke-width="1.600" fill="none" stroke-linecap="round"/><circle cx="13" cy="21.500" r="2.500" fill="#fff"/><circle cx="13" cy="21.500" r="1.200" fill="#3A2114"/>',
    berinjela:
      '<g transform="rotate(38 24 24)"><path d="M24 13.500c7.500 0 12.500 7.500 12.500 17 0 8.500-5.200 14.500-12.500 14.500s-12.500-6-12.500-14.500c0-9.500 5-17 12.500-17z" fill="#5B2F8F"/>' +
      '<path d="M18.500 23c-2.200 3.300-3 7.500-2.500 11.500" stroke="#9A72CF" stroke-width="2.500" fill="none" stroke-linecap="round"/>' +
      '<path d="M14.500 16c2.200-4.200 6.200-6.500 9.500-6.500s7.300 2.300 9.500 6.500c-2.200 1.500-4.200 2-5.800 1-1 2.200-2.500 3.200-3.700 3.200s-2.700-1-3.700-3.200c-1.600 1-3.600.5-5.800-1z" fill="#3E8C3A"/><rect x="22.200" y="3" width="3.600" height="8.500" rx="1.800" fill="#5DAE4B"/></g>',
    chocolate:
      '<g transform="rotate(-12 24 24)"><rect x="9" y="5" width="30" height="38" rx="3" fill="#4E2614"/>' +
      '<g fill="#7A4226"><rect x="11.500" y="7.500" width="11.500" height="9.500" rx="1.600"/><rect x="25" y="7.500" width="11.500" height="9.500" rx="1.600"/><rect x="11.500" y="19" width="11.500" height="9.500" rx="1.600"/><rect x="25" y="19" width="11.500" height="9.500" rx="1.600"/></g>' +
      '<g stroke="#9A5A38" stroke-width="1.400" stroke-linecap="round"><path d="M13.500 9.800h6"/><path d="M27 9.800h6"/><path d="M13.500 21.300h6"/><path d="M27 21.300h6"/></g>' +
      '<path d="M6.500 30.500l3-2 3 2 3-2 3 2 3-2 3 2 3-2 3 2 3-2 3 2 3-2 3 2V41c0 1.700-1.300 3-3 3h-29c-1.700 0-3-1.300-3-3z" fill="#D9432F"/><path d="M6.500 34h35v3.500h-35z" fill="#FFD24A"/></g>',
    sobremesa:
      '<path d="M10.500 15h27l-3.600 26c-.2 1.700-1.700 3-3.400 3h-13c-1.700 0-3.200-1.300-3.400-3z" fill="#FFFDF5"/><path d="M12.900 32h22.200l-1.200 9c-.2 1.700-1.700 3-3.400 3h-13c-1.700 0-3.200-1.300-3.400-3z" fill="#7A4226"/><path d="M11.800 24h24.400l-1.100 8H12.900z" fill="#F48FA0"/>' +
      '<path d="M10.500 15h27l-3.600 26c-.2 1.700-1.700 3-3.400 3h-13c-1.700 0-3.200-1.300-3.400-3z" fill="none" stroke="#E6D3A6" stroke-width="1.300"/>' +
      '<path d="M10 16c-1-4.500 2.500-7.500 6-6.500 1-3.500 5.500-4.800 8-2.300 3.200-1.800 7 0 7 3.300 3.500-.3 6 2.700 5 5.500z" fill="#fff" stroke="#E6D3A6" stroke-width="1.200" stroke-linejoin="round"/>' +
      '<path d="M24 1.500c3.200 0 5.300 2.200 5.300 4.800S26.800 11 24 12.200c-2.800-1.200-5.300-3.300-5.300-5.900S20.800 1.500 24 1.500z" fill="#D9432F"/><path d="M21 2.500l3 1.700 3-1.700-.6 2.800h-4.800z" fill="#3E8C3A"/><g fill="#FFD9D2"><circle cx="22.500" cy="7" r=".6"/><circle cx="25.500" cy="7" r=".6"/><circle cx="24" cy="9.500" r=".6"/></g>',
    lanche:
      '<path d="M3 23.500c1-8.500 9.500-13.500 21-13.500s20 5 21 13.500z" fill="#D98A2B"/><path d="M8 20c2.500-4.300 8.500-6.500 16-6.500" stroke="#F7C98A" stroke-width="2.200" fill="none" stroke-linecap="round"/>' +
      '<path d="M22 13.500l-3 5M30 14.500l-3 5M37.500 17l-2.500 4" stroke="#B36A1C" stroke-width="1.800" fill="none" stroke-linecap="round"/>' +
      '<path d="M2 23.500c2.400 3 4.800 3 7.200 0 2.400 3 4.800 3 7.200 0 2.400 3 4.800 3 7.200 0 2.400 3 4.800 3 7.200 0 2.400 3 4.800 3 7.200 0 2.400 3 4.800 3 7.200 0v3.500H2z" fill="#5DAE4B"/>' +
      '<rect x="3.500" y="27" width="41" height="6.500" rx="3.200" fill="#7E3B20"/><path d="M5 32.500h38l-5.400 4.500-5.600-3-5.600 3-5.600-3-5.600 3-5.600-3z" fill="#FFD24A"/>' +
      '<path d="M3.500 36h41c0 4.400-3.600 8-8 8h-25c-4.400 0-8-3.600-8-8z" fill="#F2B45A"/>',
    fritas:
      '<g fill="#FFD24A"><rect x="12.500" y="6" width="5" height="25" rx="1.600" transform="rotate(-11 15 18.500)"/><rect x="19" y="3" width="5" height="27" rx="1.600" transform="rotate(-3 21.500 16.500)"/><rect x="25.500" y="4" width="5" height="27" rx="1.600" transform="rotate(5 28 17.500)"/><rect x="31.500" y="7" width="5" height="24" rx="1.600" transform="rotate(13 34 19)"/></g>' +
      '<g fill="#F0B52B"><rect x="16.500" y="9" width="4" height="21" rx="1.400" transform="rotate(-7 18.500 19.500)"/><rect x="28.500" y="9.500" width="4" height="21" rx="1.400" transform="rotate(9 30.500 20)"/></g>' +
      '<path d="M9.500 22.500h29L35.300 41c-.2 1.700-1.700 3-3.400 3H16.100c-1.700 0-3.200-1.300-3.400-3z" fill="#D9432F"/><path d="M9.500 22.500h29l-.8 4.500H10.300z" fill="#B5301F"/><path d="M21 27h6l-1 17h-4z" fill="#FFF6DE"/>',
    coxinha:
      '<path d="M24 4c2 6.500 6.500 9.500 10.500 14.500 3.700 4.700 5.200 8.700 5.200 12.500 0 8.500-6.700 13.500-15.700 13.500S8.300 39.500 8.300 31c0-3.800 1.500-7.800 5.200-12.500C17.500 13.500 22 10.500 24 4z" fill="#D08020"/>' +
      '<path d="M24 8.500c1.600 4.700 5.200 7.700 8.300 11.800 3 4 4.200 7.200 4.200 10.400 0 6.300-5.200 10.800-12.500 10.800s-12.500-4.500-12.500-10.800c0-3.200 1.200-6.400 4.200-10.400 3.100-4.100 6.700-7.100 8.300-11.800z" fill="#EFA83C"/>' +
      '<path d="M17.500 24c-2.200 3.200-3.200 6-2.600 9" stroke="#FCD98A" stroke-width="2.400" fill="none" stroke-linecap="round"/>' +
      '<g fill="#C7771F"><circle cx="24" cy="27" r="1.100"/><circle cx="29.500" cy="31" r="1.100"/><circle cx="22" cy="35.500" r="1.100"/><circle cx="27" cy="21.500" r="1"/><circle cx="31" cy="36.500" r="1"/><circle cx="25.500" cy="15.500" r=".9"/></g>',
    cana:
      '<g transform="rotate(-14 12 25)"><rect x="7.500" y="3" width="9" height="42" rx="4" fill="#9DBE3E"/><rect x="7.500" y="3" width="4" height="42" rx="2" fill="#C3DB66"/><path d="M7.500 14.500h9M7.500 26h9M7.500 37.500h9" stroke="#6E8C22" stroke-width="1.800"/></g>' +
      '<path d="M21 12h21.500l-2.700 28c-.2 1.700-1.600 3-3.300 3H27c-1.700 0-3.100-1.300-3.300-3z" fill="#FFFDF5"/><path d="M21.700 19.500h20.100l-2 20.500c-.2 1.700-1.600 3-3.300 3H27c-1.700 0-3.100-1.300-3.300-3z" fill="#B9D45A"/><path d="M21.700 19.500h20.100l-.3 3.200H22z" fill="#E1EE9A"/>' +
      '<rect x="27" y="25" width="6.500" height="6.500" rx="1.400" fill="#EEF6C2" transform="rotate(12 30 28)"/><path d="M36 3.500l-3.800 31" stroke="#D9432F" stroke-width="2.400" stroke-linecap="round"/>' +
      '<path d="M21 12h21.500l-2.700 28c-.2 1.700-1.600 3-3.300 3H27c-1.700 0-3.100-1.300-3.300-3z" fill="none" stroke="#C3D08E" stroke-width="1.300"/>',
    refri:
      '<path d="M14.500 8.500h19l-1.600-4c-.3-.9-1.200-1.500-2.100-1.500H18.200c-.9 0-1.800.6-2.100 1.500z" fill="#C3CDD0"/><path d="M14.500 41.500h19l-1.300 3c-.4.900-1.300 1.500-2.300 1.500H18.100c-1 0-1.900-.6-2.300-1.500z" fill="#AEB9BD"/>' +
      '<rect x="12.500" y="8" width="23" height="34" rx="4" fill="#1F9A94"/><rect x="12.500" y="8" width="7.500" height="34" rx="3.700" fill="#4FC3BC"/>' +
      '<path d="M12.500 21.500c4-3.200 7.500 3.200 11.500 0s7.500 3.200 11.500 0v9.500c-4 3.200-7.500-3.200-11.500 0s-7.500-3.200-11.500 0z" fill="#FFF6DE"/>' +
      '<circle cx="29" cy="15" r="1.600" fill="#BFEDEA"/><circle cx="24.500" cy="12" r="1" fill="#BFEDEA"/><circle cx="30.500" cy="37" r="1.400" fill="#BFEDEA"/><ellipse cx="24" cy="5" rx="4" ry="1" fill="#8E9A9E"/>',
    suco:
      '<path d="M9.500 15h22.500l-2.700 25c-.2 1.700-1.600 3-3.300 3h-10.500c-1.700 0-3.100-1.300-3.300-3z" fill="#FFFDF5"/><path d="M10.200 22h21l-1.900 18c-.2 1.700-1.600 3-3.300 3h-10.500c-1.700 0-3.100-1.300-3.300-3z" fill="#F7A823"/><path d="M10.200 22h21l-.3 3.200H10.600z" fill="#FFCB66"/>' +
      '<path d="M18 5.500l3 29" stroke="#3E8C3A" stroke-width="2.400" stroke-linecap="round"/><path d="M9.500 15h22.500l-2.700 25c-.2 1.700-1.600 3-3.300 3h-10.500c-1.700 0-3.100-1.300-3.300-3z" fill="none" stroke="#E6D3A6" stroke-width="1.300"/>' +
      '<circle cx="33.500" cy="13.500" r="8.800" fill="#F08A12"/><circle cx="33.500" cy="13.500" r="7" fill="#FFC266"/><path d="M33.500 6.500v14M26.500 13.500h14M28.600 8.600l9.800 9.800M38.400 8.600l-9.800 9.800" stroke="#F08A12" stroke-width="1.200"/>' +
      '<path d="M40.500 30c2.700 3.700 4.300 6.300 4.300 9a4.300 4.300 0 0 1-8.600 0c0-2.700 1.600-5.300 4.300-9z" fill="#4BA3D9"/><path d="M38.500 38.500c0 1.500 1 2.500 2.300 2.500" stroke="#A7D8F2" stroke-width="1.200" fill="none" stroke-linecap="round"/>',
    cerveja:
      '<path d="M33 20h4c3.300 0 6 2.700 6 6v6c0 3.300-2.700 6-6 6h-4" fill="none" stroke="#E6D3A6" stroke-width="4.200"/><rect x="8.500" y="14" width="26" height="30" rx="4" fill="#F2A92B"/><rect x="8.500" y="14" width="8.500" height="30" rx="4" fill="#F9C858"/>' +
      '<path d="M21.500 23v15M27.500 23v15" stroke="#D98A1A" stroke-width="2.200" stroke-linecap="round"/>' +
      '<path d="M6.500 17c-2.200-4.300 1-8.500 5.200-7.300 1.200-4.300 7.500-5.300 9.800-1.500 3.200-2.700 8.500-1 8.500 3.200 4.200-.5 6.300 3.800 4.300 6.800-.5.800-1.300 1.300-2.300 1.300H8.800c-1 0-1.800-.9-2.300-2.500z" fill="#fff" stroke="#EADFC6" stroke-width="1"/><path d="M11 19c0 3.200.6 5.300 2.600 5.300s2.600-2.100 2.600-5.300z" fill="#fff"/>',
    prato:
      '<circle cx="24" cy="25" r="16" fill="#F2E2B8"/><circle cx="24" cy="25" r="12.500" fill="#FFF8E4"/><circle cx="24" cy="25" r="8" fill="none" stroke="#EBD9A8" stroke-width="1.400"/>' +
      '<path d="M5 6v9c0 1.700 1.300 3 3 3v25" stroke="#B5301F" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M8 6v9M11 6v9c0 1.700-1.300 3-3 3" stroke="#B5301F" stroke-width="2.600" fill="none" stroke-linecap="round"/>' +
      '<path d="M41 5.500c-3.800 2.300-6 6.500-6 12V25h6z" fill="#B5301F"/><path d="M41 6v37" stroke="#B5301F" stroke-width="2.600" fill="none" stroke-linecap="round"/>'
  };

  /* ---------- o pastel (120 x 120): base das categorias de pastel ---------- */
  function pastel(doce){
    return '<ellipse cx="62" cy="103" rx="44" ry="5.500" fill="#3A2114" opacity=".10"/>' +
      '<g transform="rotate(-9 60 62)">' +
      '<rect x="9" y="27" width="102" height="70" rx="12" fill="#D08020"/>' +
      '<rect x="12.500" y="30.500" width="95" height="63" rx="9" fill="none" stroke="#A85F12" stroke-width="5.500" stroke-dasharray="1.700 4.600"/>' +
      '<rect x="17" y="35" width="86" height="54" rx="8" fill="#F0B03C"/>' +
      '<path d="M25 35h52c-9 6-19 8-30 10-11 2.200-21 8-30 17V43c0-4.400 3.600-8 8-8z" fill="#F7C652"/>' +
      '<g fill="#FCE49C"><ellipse cx="38" cy="51" rx="8" ry="6.500"/><ellipse cx="60" cy="45" rx="5" ry="4"/><ellipse cx="80" cy="60" rx="9" ry="7"/><ellipse cx="52" cy="72" rx="6.500" ry="5"/><ellipse cx="91" cy="44" rx="4" ry="3.300"/><ellipse cx="29" cy="74" rx="4" ry="3.300"/></g>' +
      '<g fill="#FFF3C8"><ellipse cx="36" cy="49" rx="3.200" ry="2.300"/><ellipse cx="78" cy="57.500" rx="3.600" ry="2.600"/><ellipse cx="50.500" cy="70.500" rx="2.500" ry="1.800"/></g>' +
      '<g fill="#D08020" opacity=".55"><ellipse cx="67" cy="76" rx="5" ry="3.600"/><ellipse cx="87" cy="75" rx="3.600" ry="2.800"/><ellipse cx="47" cy="58" rx="2.800" ry="2.200"/><ellipse cx="68" cy="56" rx="2.200" ry="1.700"/></g>' +
      (doce ? '<path d="M22 60c7-9 13 7 20-2s13 7 20-2 13 7 20-2 11 5 16-1" stroke="#5A2E1A" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
              '<g fill="#fff"><circle cx="30" cy="44" r="1.300"/><circle cx="46" cy="41" r="1.300"/><circle cx="70" cy="40" r="1.300"/><circle cx="96" cy="52" r="1.300"/><circle cx="34" cy="80" r="1.300"/><circle cx="58" cy="83" r="1.300"/><circle cx="78" cy="82" r="1.300"/><circle cx="95" cy="72" r="1.300"/><circle cx="23" cy="56" r="1.300"/></g>' : '') +
      '</g>';
  }

  /* ---------- cada categoria: desenho, cor de fundo e grupo ---------- */
  // p = categoria de pastel (o cabecalho mostra o pastel com o ingrediente ao lado)
  var CATS = {
    'brocolis':      { i: 'brocolis',  cor: '#E3F2D7', p: 1 },
    'bauru':         { i: 'bauru',     cor: '#FDE6D8', p: 1 },
    'carne':         { i: 'carne',     cor: '#F9DED3', p: 1 },
    'carne louca':   { i: 'pimentao',  cor: '#FCE0D6', p: 1 },
    'carne seca':    { i: 'carneseca', cor: '#F1DDCE', p: 1 },
    'escarola':      { i: 'escarola',  cor: '#E6F4D8', p: 1 },
    'calabresa':     { i: 'calabresa', cor: '#FADCD3', p: 1 },
    'frango':        { i: 'frango',    cor: '#FBE8CC', p: 1 },
    'mussarela':     { i: 'queijo',    cor: '#FFF1BF', p: 1 },
    'palmito':       { i: 'palmito',   cor: '#EEF0D2', p: 1 },
    'pizza':         { i: 'pizza',     cor: '#FDE7C6', p: 1 },
    'salame':        { i: 'salame',    cor: '#F7DAD8', p: 1 },
    'vegano':        { i: 'vegano',    cor: '#DFF2D8', p: 1 },
    'hot dog':       { i: 'hotdog',    cor: '#FDE5C2', p: 1 },
    'os gigantes':   { i: 'coroa',     cor: '#FFE49A', p: 1 },
    'atum':          { i: 'peixe',     cor: '#D9EDF9', p: 1 },
    'berinjela':     { i: 'berinjela', cor: '#E9DEF5', p: 1 },
    'doces':         { i: 'chocolate', cor: '#F3DFCF', p: 2 },
    'sobremesas':    { i: 'sobremesa', cor: '#FCE1E8' },
    'lanches':       { i: 'lanche',    cor: '#FAE7C6' },
    'porcoes':       { i: 'fritas',    cor: '#FFEDBB' },
    'salgados':      { i: 'coxinha',   cor: '#FAE3C4' },
    'caldo de cana': { i: 'cana',      cor: '#ECF4C8' },
    'refrigerantes': { i: 'refri',     cor: '#D5EFEC' },
    'sucos e agua':  { i: 'suco',      cor: '#FFE8C0' },
    'cervejas':      { i: 'cerveja',   cor: '#FDEDB8' }
  };
  // categoria com nome diferente do previsto: procura por um pedaco do nome
  var PISTAS = [['refri', 'refrigerantes'], ['suco', 'sucos e agua'], ['agua', 'sucos e agua'], ['cervej', 'cervejas'], ['cana', 'caldo de cana'], ['sobremesa', 'sobremesas'], ['doce', 'doces'],
    ['lanche', 'lanches'], ['porc', 'porcoes'], ['salgad', 'salgados'], ['gigante', 'os gigantes'], ['hot dog', 'hot dog'], ['frango', 'frango'], ['queijo', 'mussarela'], ['mussarela', 'mussarela'],
    ['calabresa', 'calabresa'], ['carne seca', 'carne seca'], ['carne louca', 'carne louca'], ['carne', 'carne'], ['pizza', 'pizza'], ['palmito', 'palmito'], ['atum', 'atum'], ['vegan', 'vegano'], ['bebida', 'refrigerantes']];
  var GRUPOS = [
    { nome: 'Pastéis', cats: ['brocolis', 'bauru', 'carne', 'carne louca', 'carne seca', 'escarola', 'calabresa', 'frango', 'mussarela', 'palmito', 'pizza', 'salame', 'vegano', 'hot dog', 'os gigantes', 'atum', 'berinjela'] },
    { nome: 'Doces e sobremesas', cats: ['doces', 'sobremesas'] },
    { nome: 'Lanches, porções e salgados', cats: ['lanches', 'porcoes', 'salgados'] },
    { nome: 'Bebidas', cats: ['caldo de cana', 'refrigerantes', 'sucos e agua', 'cervejas'] }
  ];

  function semAcento(s){ s = String(s == null ? '' : s).toLowerCase().trim(); return s.normalize ? s.normalize('NFD').replace(/[̀-ͯ]/g, '') : s; }
  function chave(cat){
    var n = semAcento(cat);
    if (CATS[n]) return n;
    for (var k = 0; k < PISTAS.length; k++) if (n.indexOf(PISTAS[k][0]) >= 0) return PISTAS[k][1];
    return '';
  }
  function dados(cat){ return CATS[chave(cat)] || { i: 'prato', cor: '#F6EBCB' }; }
  function svg(lado, conteudo, classe){ return '<svg class="' + (classe || 'desenho') + '" viewBox="0 0 ' + lado + ' ' + lado + '" aria-hidden="true" focusable="false">' + conteudo + '</svg>'; }

  window.Desenhos = {
    versao: 1,
    /* desenho pequeno da categoria (para botoes e listas) */
    icone: function(cat){ return svg(48, I[dados(cat).i]); },
    /* desenho grande do cabecalho da categoria: o pastel com o ingrediente, ou o proprio desenho da categoria */
    capa: function(cat){
      var d = dados(cat);
      if (d.p) return svg(120, pastel(d.p === 2) + '<circle cx="88" cy="86" r="27" fill="#fff"/><circle cx="88" cy="86" r="27" fill="none" stroke="#3A2114" stroke-opacity=".10" stroke-width="1.500"/><g transform="translate(69.500 67.500) scale(.77)">' + I[d.i] + '</g>');
      return svg(120, '<g transform="translate(12 12) scale(2)">' + I[d.i] + '</g>');
    },
    /* so o pastel, grande (para o topo da pagina e para a capa do link) */
    pastel: function(doce){ return svg(120, pastel(!!doce)); },
    cor: function(cat){ return dados(cat).cor; },
    foto: function(cat){ return FOTOS[cat] || ''; },
    /* nome do grupo da categoria (Pasteis, Bebidas...) ou '' quando a categoria nao e conhecida */
    grupo: function(cat){ var c = chave(cat); for (var g = 0; g < GRUPOS.length; g++) if (GRUPOS[g].cats.indexOf(c) >= 0) return GRUPOS[g].nome; return ''; },
    /* posicao da categoria no cardapio: primeiro o grupo, depois o lugar dela dentro do grupo; categoria desconhecida vai para o fim */
    ordem: function(cat){
      var c = chave(cat);
      for (var g = 0; g < GRUPOS.length; g++) { var i = GRUPOS[g].cats.indexOf(c); if (i >= 0) return g * 100 + (CATS[semAcento(cat)] ? i : 90); }
      return 9000;
    },
    /* tirando o grupo dos pasteis e dos doces, o resto se conta em "opcoes" e nao em "sabores" */
    contaSabores: function(cat){ var d = dados(cat); return !!d.p; },
    conhecida: function(cat){ return !!chave(cat); }
  };
})();
