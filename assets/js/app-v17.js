'use strict';

var DIC_2026_PDFS = {
  carta:'assets/docs/dic-2026/carta-gastos-administrativos-diciembre-2026.pdf',
  liquidacion:'assets/docs/dic-2026/liquidacion-gastos-diciembre-2026.pdf',
  estado:'assets/docs/dic-2026/estado-cuenta-propietarios-diciembre-2026.pdf',
  zanara:'assets/docs/dic-2026/zanara-informe-diciembre-2026.pdf'
};

var NOV_2026_PDFS = {
  carta:'assets/docs/nov-2026/carta-gastos-administrativos-noviembre-2026.pdf',
  liquidacion:'assets/docs/nov-2026/liquidacion-gastos-noviembre-2026.pdf',
  estado:'assets/docs/nov-2026/estado-cuenta-propietarios-noviembre-2026.pdf',
  zanara:'assets/docs/nov-2026/zanara-informe-noviembre-2026.pdf'
};

var OCT_2026_PDFS = {
  carta:'assets/docs/oct-2026/carta-gastos-administrativos-octubre-2026.pdf',
  liquidacion:'assets/docs/oct-2026/liquidacion-gastos-octubre-2026.pdf',
  estado:'assets/docs/oct-2026/estado-cuenta-propietarios-octubre-2026.pdf'
};

var SEP_2026_PDFS = {
  carta:'assets/docs/sep-2026/carta-gastos-administrativos-septiembre-2026.pdf',
  liquidacion:'assets/docs/sep-2026/liquidacion-gastos-septiembre-2026-v5.pdf',
  estado:'assets/docs/sep-2026/estado-cuenta-propietarios-septiembre-2026.pdf'
};

var AGO_2026_PDFS = {
  carta:'assets/docs/ago-2026/carta-gastos-administrativos-agosto-2026.pdf',
  liquidacion:'assets/docs/ago-2026/liquidacion-gastos-agosto-2026.pdf',
  estado:'assets/docs/ago-2026/estado-cuenta-propietarios-agosto-2026-v2.pdf'
};

var JUL_2026_PDFS = {
  carta:'assets/docs/jul-2026/carta-gastos-administrativos-julio-2026.pdf',
  liquidacion:'assets/docs/jul-2026/liquidacion-gastos-julio-2026.pdf',
  estado:'assets/docs/jul-2026/estado-de-cuenta-propietarios-julio-2026.pdf'
};

var JUN_2026_PDFS = {
  carta:'assets/docs/jun-2026/carta-gastos-administrativos-junio-2026.pdf',
  liquidacion:'assets/docs/jun-2026/liquidacion-gastos-junio-2026.pdf',
  estado:'assets/docs/jun-2026/estado-de-cuenta-propietarios-junio-2026.pdf'
};

var MAY_2026_PDFS = {
  carta:'assets/docs/may-2026/carta-gastos-administrativos-mayo-2026.pdf',
  estado:'assets/docs/may-2026/estado-de-cuenta-propietarios-mayo-2026.pdf',
  liquidacion:'assets/docs/may-2026/liquidacion-gastos-mayo-2026.pdf'
};

var APR_2026_PDFS = {
  carta:'assets/docs/apr-2026/carta-gastos-administrativos-abril-2026.pdf',
  estado:'assets/docs/apr-2026/estado-de-cuentas-corrientes-abril-2026.pdf',
  liquidacion:'assets/docs/apr-2026/liquidacion-gastos-administrativos-abril-2026.pdf',
  arba:'assets/docs/apr-2026/arba-instructivo-y-partidas-abril-2026.pdf'
};

var PAGE_TITLES = {
  inicio:'Inicio',
  gastos:'Gastos Administrativos',
  liquidaciones:'Liquidaciones',
  documentos:'Comunicados',
  pago:'Datos de Pago',
  contacto:'Contacto'
};

var LIQUIDACIONES = [
  {
    id:'gm26dic',
    title:'Carta de Gastos Adm. - Liquidación Diciembre 2026',
    date:'Buenos Aires, 4 de enero de 2027',
    due:'Venc. 15/01/2027',
    amount:'$ 300.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Por medio de la presente, nos dirigimos a ustedes a fin de acercarles la liquidación correspondiente a los gastos del mes de diciembre, con vencimiento el día 15 de enero de 2027.</p>' +
      '<p>Les compartimos el enlace al Portal de Administración, donde podrán consultar liquidaciones históricas, comunicaciones enviadas, datos de pago y canales de contacto:</p>' +
      '<p><a href="https://lagodemanzanaresadm-wq.github.io/Lago-de-Manzanares/" target="_blank" rel="noopener" style="color:var(--accent-2,#1e4070)">Portal Administración → https://lagodemanzanaresadm-wq.github.io/Lago-de-Manzanares/</a></p>' +
      '<p>En los archivos adjuntos encontrarán la siguiente documentación:</p>' +
      '<ul><li>Liquidación correspondiente al período diciembre 2026.</li><li>Estado de cuenta de propietarios.</li><li>Informe avances de obra Zanara.</li></ul>' +
      '<div class="letter-highlight"><strong>Importe Diciembre 2026</strong>$ 300.000 — Pesos trescientos mil</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria — <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Email: lagodemanzanares.adm@gmail.com<br>Una vez realizada la transferencia, solicitamos enviar el comprobante indicando el número de lote correspondiente, para permitir su correcta identificación e imputación.</div>' +
      '<div class="letter-highlight"><strong>Importante</strong>Mantener las cuentas en orden evita recargos y complicaciones futuras. Por eso, este mes les pedimos especial atención a dos puntos.<br><br><strong>ARBA.</strong> Es importante que cada propietario controle si su lote registra deuda y, en ese caso, la cancele cuanto antes. Para consultarlo, pueden buscar su número de partida en el listado de Zona Norte publicado en el Portal de Administración. Quienes tengan saldos pendientes todavía pueden adherirse a la moratoria vigente, que permite abonarlos en cuotas y con mejores condiciones.<br><br><strong>Gastos administrativos.</strong> Abonar en término es fundamental para el normal funcionamiento del club. Los pagos efectuados luego del vencimiento generan un recargo por mora del 4% mensual, que se acumula hasta la cancelación total de la deuda.<br><br>Si necesitan ayuda para ubicar su partida, revisar su estado de cuenta o resolver cualquier otra consulta, la Administración está a su disposición.</div>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + DIC_2026_PDFS.carta + '" target="_blank" rel="noopener">Abrir carta PDF</a></div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong><br>lagodemanzanares.adm@gmail.com · Cel. 11 7646 2020</div>' +
    '</div>'
  },
  {
    id:'gm26nov',
    title:'Carta de Gastos Adm. - Liquidación Noviembre 2026',
    date:'Buenos Aires, 1 de diciembre de 2026',
    due:'Venc. 15/12/2026',
    amount:'$ 300.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Por medio de la presente, nos dirigimos a ustedes a fin de acercarles la liquidación correspondiente a los gastos del mes de noviembre, con vencimiento el día 15 de diciembre de 2026.</p>' +
      '<p>Les compartimos el enlace al Portal de Administración, donde podrán consultar liquidaciones históricas, comunicaciones enviadas, datos de pago y canales de contacto:</p>' +
      '<p><a href="https://lagodemanzanaresadm-wq.github.io/Lago-de-Manzanares/" target="_blank" rel="noopener" style="color:var(--accent-2,#1e4070)">Portal Administración → https://lagodemanzanaresadm-wq.github.io/Lago-de-Manzanares/</a></p>' +
      '<p>En los archivos adjuntos encontrarán la siguiente documentación:</p>' +
      '<ul><li>Liquidación correspondiente al período noviembre 2026.</li><li>Estado de cuenta de propietarios.</li><li>Informe avances de obra Zanara.</li></ul>' +
      '<div class="letter-highlight"><strong>Importe Noviembre 2026</strong>$ 300.000 — Pesos trescientos mil</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria — <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Email: lagodemanzanares.adm@gmail.com<br>Una vez realizada la transferencia, solicitamos enviar el comprobante indicando el número de lote correspondiente, para permitir su correcta identificación e imputación.</div>' +
      '<div class="letter-highlight"><strong>Importante</strong>Solicitamos a cada propietario que verifique el estado de las deudas de ARBA vinculadas a su lote y, de corresponder, las regularice a la brevedad. Con el objetivo de simplificar este control, en el Portal de Administración se encuentra disponible un archivo con el listado de las partidas de Zona Norte. Asimismo, les informamos que continúa vigente una moratoria que ofrece planes de pago para cancelar los saldos adeudados en condiciones más accesibles.<br><br>Cabe recordar que todo pago realizado después de la fecha de vencimiento devenga un interés por mora del 4% mensual, el cual se sigue sumando hasta que la deuda quede totalmente saldada.<br><br>Ante cualquier duda o consulta, no duden en comunicarse con nosotros; será un gusto asistirlos con la información que requieran.</div>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + NOV_2026_PDFS.carta + '" target="_blank" rel="noopener">Abrir carta PDF</a></div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong><br>lagodemanzanares.adm@gmail.com · Cel. 11 7646 2020</div>' +
    '</div>'
  },
  {
    id:'gm26oct',
    title:'Carta de Gastos Adm. - Liquidación Octubre 2026',
    date:'Buenos Aires, 2 de noviembre de 2026',
    due:'Venc. 15/11/2026',
    amount:'$ 300.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Por medio de la presente, nos dirigimos a ustedes a fin de acercarles la liquidación correspondiente al mes de octubre, con vencimiento el día 15 de noviembre de 2026.</p>' +
      '<p>Les compartimos el enlace al Portal de Administración, donde podrán consultar liquidaciones históricas, comunicaciones enviadas, datos de pago y canales de contacto:</p>' +
      '<p><a href="https://lagodemanzanaresadm-wq.github.io/Lago-de-Manzanares/" target="_blank" rel="noopener" style="color:var(--accent-2,#1e4070)">Portal Administración → https://lagodemanzanaresadm-wq.github.io/Lago-de-Manzanares/</a></p>' +
      '<p>En los archivos adjuntos encontrarán la siguiente documentación:</p>' +
      '<ul><li>Liquidación correspondiente al período octubre 2026.</li><li>Estado de cuenta de propietarios.</li></ul>' +
      '<div class="letter-highlight"><strong>Importe Octubre 2026</strong>$ 300.000 — Pesos trescientos mil</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria — <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Email: lagodemanzanares.adm@gmail.com<br>Una vez realizada la transferencia, solicitamos enviar el comprobante indicando el número de lote correspondiente, para permitir su correcta identificación e imputación.</div>' +
      '<div class="letter-highlight"><strong>Importante</strong>Es importante que cada propietario revise y regularice las obligaciones de ARBA correspondientes a su lote. Para facilitar esta consulta, el Portal de Administración cuenta con un archivo que reúne el detalle de las partidas de Zona Norte. Actualmente se encuentra vigente una moratoria que permite acceder a planes de pago para ponerse al día con las deudas pendientes.<br><br>Les recordamos que los pagos efectuados fuera de término generan intereses por mora del 4% mensual, que continúan acumulándose hasta la cancelación del saldo adeudado.<br><br>Como siempre, estamos a disposición para responder cualquier consulta y brindarles la información que necesiten.</div>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + OCT_2026_PDFS.carta + '" target="_blank" rel="noopener">Abrir carta PDF</a></div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong><br>lagodemanzanares.adm@gmail.com · Cel. 11 7646 2020</div>' +
    '</div>'
  },
  {
    id:'gm26sep',
    title:'Carta de Gastos Adm. - Liquidación Septiembre 2026',
    date:'Buenos Aires, 1 de octubre de 2026',
    due:'Venc. 15/10/2026',
    amount:'$ 300.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Por medio de la presente, nos dirigimos a ustedes a fin de acercarles la liquidación correspondiente al mes de septiembre, con vencimiento el día 15 de octubre de 2026.</p>' +
      '<p>En los archivos adjuntos encontrarán la siguiente documentación:</p>' +
      '<ul><li>Liquidación correspondiente al período septiembre 2026.</li><li>Estado de cuenta de propietarios.</li></ul>' +
      '<div class="letter-highlight"><strong>Importe Septiembre 2026</strong>$ 300.000 — trescientos mil pesos</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria — <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Email: <a href="mailto:lagodemanzanares.adm@gmail.com">lagodemanzanares.adm@gmail.com</a><br>Una vez realizada la transferencia, solicitamos enviar el comprobante de pago indicando el número de lote correspondiente para su correcta imputación.</div>' +
      '<div class="letter-highlight"><strong>Importante</strong>Los pagos realizados fuera de término devengarán un interés por mora del 4% mensual, que se aplicará hasta la cancelación total de la deuda.</div>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + SEP_2026_PDFS.carta + '" target="_blank" rel="noopener">Abrir carta PDF</a></div>' +
    '</div>'
  },
  {
    id:'gm26ago',
    title:'Carta de Gastos Adm. - Liquidación Agosto 2026',
    date:'Buenos Aires, 1 de septiembre de 2026',
    due:'Venc. 15/09/2026',
    amount:'$ 300.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Por medio de la presente, nos dirigimos a ustedes a fin de acercarles la liquidación correspondiente al mes de agosto, con vencimiento el día 15 de septiembre de 2026.</p>' +
      '<p>En los archivos adjuntos encontrarán la siguiente documentación:</p>' +
      '<ul><li>Liquidación correspondiente al período agosto 2026.</li><li>Estado de cuenta de propietarios.</li><li>Informe avances de obra agosto 2026.</li></ul>' +
      '<div class="letter-highlight"><strong>Importe Agosto 2026</strong>$ 300.000 — trescientos mil pesos</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria — <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Email: <a href="mailto:lagodemanzanares.adm@gmail.com">lagodemanzanares.adm@gmail.com</a><br>Una vez realizada la transferencia, solicitamos enviar el comprobante de pago indicando el número de lote correspondiente para su correcta imputación.</div>' +
      '<div class="letter-highlight"><strong>Acreditaciones por identificar</strong>Fecha: 2026-08-18 — Importe: $200.000 — JEANETTE AON</div>' +
      '<div class="letter-highlight"><strong>Importante</strong>Se solicita a los propietarios que mantengan deudas pendientes con ARBA que regularicen su situación a la mayor brevedad, teniendo en cuenta que dichas deudas pueden derivar en instancias judiciales, embargos y dificultades para realizar futuras transferencias o trámites de escrituración. En el Portal de Administración encontrarán el listado de las partidas correspondientes a los lotes de Zona Norte. Los pagos realizados fuera de término devengarán un interés por mora del 4% mensual, que se aplicará hasta la cancelación total de la deuda.</div>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + AGO_2026_PDFS.carta + '" target="_blank" rel="noopener">Abrir carta PDF</a></div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'gm26jul',
    title:'Carta de Gastos Adm. - Liquidación Julio 2026',
    date:'Buenos Aires, 3 de agosto de 2026',
    due:'Venc. 15/08/2026',
    amount:'$ 200.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Por medio de la presente, nos dirigimos a ustedes a fin de acercarles la liquidación correspondiente al mes de julio, con vencimiento el día 15 de agosto de 2026.</p>' +
      '<p>En los archivos adjuntos encontrarán la siguiente documentación:</p>' +
      '<ul><li>Liquidación correspondiente al período julio 2026.</li><li>Estado de cuenta de propietarios.</li><li>Instructivo con los pasos para consultar y/o regularizar la situación ante ARBA.</li><li>Partidas correspondientes a ARBA de cada lote.</li><li>Informe avances de obra julio 2026.</li></ul>' +
      '<div class="letter-highlight"><strong>Importe Julio 2026</strong>$ 200.000 — doscientos mil pesos</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria — <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Email: <a href="mailto:lagodemanzanares.adm@gmail.com">lagodemanzanares.adm@gmail.com</a><br>Una vez realizada la transferencia, solicitamos enviar el comprobante de pago indicando el número de lote correspondiente para su correcta imputación.</div>' +
      '<div class="letter-highlight"><strong>Importante</strong>Se recuerda a aquellos propietarios que mantengan deudas correspondientes al Impuesto Inmobiliario de ARBA que deberán regularizar su situación a la mayor brevedad. En algunos casos, las partidas ya se encuentran en instancia judicial (juicio de apremio), lo que puede dar lugar a la aplicación de medidas cautelares, como embargos.</div>' +
      '<p>Recordamos que los gastos administrativos mensuales deben ser abonados por todos los propietarios, ya que son necesarios para cubrir los costos de funcionamiento y mantenimiento del barrio. Los pagos realizados fuera de término generan un interés por mora del 4% mensual, que se aplicará hasta la cancelación total de la deuda.</p>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + JUL_2026_PDFS.carta + '" target="_blank" rel="noopener">Abrir carta PDF</a></div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'gm26jun',
    title:'Carta de Gastos Adm. - Liquidación Junio 2026',
    date:'Buenos Aires, 1 de julio de 2026',
    due:'Venc. 15/07/2026',
    amount:'$ 200.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Por medio de la presente, nos dirigimos a ustedes a fin de acercarles la liquidación correspondiente al mes de junio de 2026, con vencimiento el día 15 de julio de 2026.</p>' +
      '<p>En los archivos adjuntos encontrarán la siguiente documentación:</p>' +
      '<ul><li>Liquidación correspondiente al período junio 2026.</li><li>Estado de cuenta de cada lote.</li><li>Partidas correspondientes a ARBA de cada lote.</li><li>Instructivo con los pasos para consultar y/o regularizar la situación ante ARBA.</li><li>Informe actualizado sobre los avances de obra.</li></ul>' +
      '<div class="letter-highlight"><strong>Importe Junio 2026</strong>$ 200.000 — doscientos mil pesos</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria — <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Email: <a href="mailto:lagodemanzanares.adm@gmail.com">lagodemanzanares.adm@gmail.com</a><br>Una vez realizada la transferencia, solicitamos enviar el comprobante de pago indicando el número de lote correspondiente para su correcta imputación.</div>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + JUN_2026_PDFS.carta + '" target="_blank" rel="noopener">Abrir carta PDF</a></div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'gm26may',
    title:'Carta de Gastos Adm. - Liquidación Mayo 2026',
    date:'Buenos Aires, junio de 2026',
    due:'Venc. 15/06/2026',
    amount:'$ 200.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Por medio de la presente, nos dirigimos a ustedes a fin de acercarles la liquidación correspondiente al mes de mayo de 2026, con vencimiento el día 15 de junio de 2026.</p>' +
      '<p>En los archivos adjuntos encontrarán la siguiente documentación:</p>' +
      '<ul><li>Liquidación correspondiente al período mayo 2026.</li><li>Estado de cuenta de cada lote.</li></ul>' +
      '<div class="letter-highlight"><strong>Importe Mayo 2026</strong>$ 200.000 — pesos doscientos mil</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria — <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Email: <a href="mailto:lagodemanzanares.adm@gmail.com">lagodemanzanares.adm@gmail.com</a><br>Una vez realizada la transferencia, solicitamos enviar el comprobante de pago indicando el número de lote correspondiente para su correcta imputación.</div>' +
      '<div class="letter-highlight"><strong>Importante</strong>Recordamos que los gastos administrativos mensuales deben ser abonados por todos los propietarios, ya que son necesarios para cubrir los costos de funcionamiento y mantenimiento del barrio. Los pagos realizados fuera de término generan un interés por mora del 4% mensual, que se aplicará hasta la cancelación total de la deuda.</div>' +
      '<p>Actualmente, parte de los gastos que no son cubiertos por los propietarios morosos continúan siendo afrontados por el desarrollador. Sin embargo, esta situación no puede mantenerse indefinidamente.</p>' +
      '<p>Por tal motivo, solicitamos a quienes registren deuda desde enero del corriente año que regularicen su situación a la brevedad. Asimismo, pedimos a todos los propietarios respetar los vencimientos establecidos para evitar mayores atrasos y asegurar la continuidad de los servicios comunes.</p>' +
      '<p>Ante cualquier consulta, quedamos a disposición.</p>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + MAY_2026_PDFS.carta + '" target="_blank" rel="noopener">Abrir carta PDF</a></div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'ga26',
    title:'Carta de Gastos Adm. - Liquidación Abril 2026',
    date:'Buenos Aires, mayo de 2026',
    due:'Venc. 15/05/2026',
    amount:'$ 200.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Por medio de la presente, nos dirigimos a ustedes a fin de acercarles la liquidación correspondiente al mes de abril de 2026, con vencimiento el día 15 de mayo de 2026.</p>' +
      '<p>En los archivos adjuntos encontrarán la liquidación del período, el estado de cuenta de cada lote y el informe actualizado sobre los avances de obra.</p>' +
      '<div class="letter-highlight"><strong>Importe Abril 2026</strong>$ 200.000 (pesos doscientos mil) por lote.</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria - <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Email: <a href="mailto:lagodemanzanares.adm@gmail.com">lagodemanzanares.adm@gmail.com</a><br>Una vez realizada la transferencia, solicitamos enviar el comprobante de pago indicando el número de lote correspondiente para su correcta imputación.</div>' +
      '<div class="letter-highlight"><strong>Depósito no identificado</strong>Se registró un depósito a nombre de GIAIMO, PAULA PRISCILA. Solicitamos a la titular que se comunique a la brevedad con la administración para imputar correctamente dicho pago.</div>' +
      '<div class="letter-highlight"><strong>Importante</strong>Recordamos que el pago de los gastos administrativos mensuales es obligatorio para todos los propietarios. A partir del mes de mayo, la falta de pago en término generará intereses por mora del 4% mensual hasta la cancelación total de la deuda.</div>' +
      '<p>El desarrollador continúa cubriendo parte del déficit generado por la mora de algunos propietarios, situación que no resulta sostenible en el tiempo. Invitamos a regularizar las deudas vigentes y a cumplir con los vencimientos establecidos.</p>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + APR_2026_PDFS.carta + '" target="_blank" rel="noopener">Abrir carta PDF</a></div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'gm26',
    title:'Carta de Gastos Adm. - Liquidación Marzo 2026',
    date:'Buenos Aires, 1 de abril de 2026',
    due:'Venc. 15/04/2026',
    amount:'$ 200.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Les enviamos la liquidación de gastos administrativos correspondiente al mes de marzo de 2026, con vencimiento el día 15 de abril de 2026.</p>' +
      '<p>En los archivos adjuntos encontrarán: la liquidación del período, el estado de cuenta individual de cada lote con el detalle de los períodos abonados y pendientes de pago, y un informe con los avances de trabajos y mejoras que se están realizando actualmente en el barrio.</p>' +
      '<p>Los gastos administrativos permiten sostener el funcionamiento del barrio y continuar con las mejoras necesarias. La administración puede mantener la gestión gracias al pago de los propietarios que se encuentran al día y al acompañamiento del desarrollador, que continúa colaborando para cubrir parte de los costos mientras se normaliza la situación general de pagos.</p>' +
      '<div class="letter-highlight"><strong>Plan de regularización</strong>Los períodos adeudados de los últimos 24 meses se liquidarán al valor de noviembre de 2025 ($100.000 mensuales por lote), sin intereses ni recargos. El monto total de referencia asciende a <strong>$2.400.000 por lote</strong>. Comuniquese con la administración para acordar su plan.</div>' +
      '<p>Respecto a la seguridad, el barrio cuenta con un móvil policial que presta servicio de lunes a lunes de 20:00 a 08:00 hs, y los sábados y domingos de 08:00 a 16:00 hs, permaneciendo en la zona del puente como punto de presencia y control.</p>' +
      '<div class="letter-highlight"><strong>Valor del gasto administrativo mensual</strong>$ 200.000 (pesos doscientos mil) por lote.</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria | <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Enviar comprobante a <a href="mailto:lagodemanzanares.adm@gmail.com">lagodemanzanares.adm@gmail.com</a> indicando número de lote.</div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'gf26',
    title:'Carta de Gastos Adm. - Liquidación Febrero 2026',
    date:'Buenos Aires, 2 de marzo de 2026',
    due:'Venc. 15/03/2026',
    amount:'$ 200.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Adjuntamos al presente la liquidación correspondiente al mes de febrero, con vencimiento el día 15 de marzo. En la misma encontrarán el detalle de los conceptos vinculados a la administración del Club de Campo Lago de Manzanares.</p>' +
      '<p>Resulta necesario reiterar que la continuidad operativa del barrio se financia exclusivamente con el pago de los gastos administrativos mensuales. La gestión puede mantenerse gracias al cumplimiento de los propietarios que se encuentran al día y al acompañamiento económico que el desarrollador continúa brindando para cubrir necesidades operativas, hasta tanto se regularice la situación de pago en su totalidad.</p>' +
      '<p>Al mismo tiempo, se encuentran en ejecución distintas acciones orientadas a reorganizar y mejorar el barrio, incluyendo trabajos de limpieza y desmonte, relevamientos técnicos de infraestructura y optimización de servicios.</p>' +
      '<p>Respecto a la seguridad, el barrio cuenta con un móvil policial que presta servicio de lunes a lunes de 20:00 a 08:00 hs, y los días sábados y domingos de 08:00 a 16:00 hs, permaneciendo de manera fija en la zona del puente.</p>' +
      '<div class="letter-highlight"><strong>Valor del gasto administrativo mensual</strong>$ 200.000 (pesos doscientos mil) por lote.</div>' +
      '<div class="letter-payment"><strong>Forma de pago:</strong> Transferencia bancaria | <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Enviar comprobante a <a href="mailto:lagodemanzanares.adm@gmail.com">lagodemanzanares.adm@gmail.com</a> consignando el número de lote.</div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'ge26',
    title:'Carta de Gastos Adm. - Liquidación Enero 2026',
    date:'Buenos Aires, 2 de febrero de 2026',
    due:'Venc. 15/02/2026',
    amount:'$ 200.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados lotistas:</div>' +
      '<p>Por medio de la presente, adjuntamos la liquidación correspondiente al mes de enero, en la cual podrán consultar el detalle de los movimientos vinculados a los conceptos de administración del Club de Campo Lago de Manzanares.</p>' +
      '<p>El cumplimiento regular de estas obligaciones por parte de los propietarios resulta fundamental para sostener el mantenimiento del barrio, garantizar condiciones mínimas de seguridad y avanzar en la normalización de los servicios, permitiendo progresivamente salir de la situación de precariedad extrema en la que se encuentra actualmente el emprendimiento.</p>' +
      '<p>La gestión actual se sostiene, en gran medida, gracias al cumplimiento de los pocos propietarios que se encuentran al día y a los aportes realizados por el desarrollador, los cuales revisten carácter de préstamo, hasta tanto se logre regularizar el cobro por la totalidad de los lotistas.</p>' +
      '<div class="letter-highlight"><strong>Valor del gasto administrativo mensual</strong>$ 200.000 (pesos doscientos mil) por lote.</div>' +
      '<div class="letter-payment"><strong>Modalidad de pago:</strong> Transferencia bancaria | <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Enviar comprobante a <a href="mailto:lagodemanzanares.adm@gmail.com">lagodemanzanares.adm@gmail.com</a> indicando el número de lote.</div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'gd25',
    title:'Carta de Gastos Adm. - Período Diciembre 2025',
    date:'Buenos Aires, 7 de enero de 2026',
    due:'Venc. 15/01/2026',
    amount:'$ 200.000',
    status:'Cerrado',
    bodyHtml:'<div class="letter-content">' +
      '<div class="letter-kicker">Estimados lotistas:</div>' +
      '<p>Por medio de la presente, adjuntamos la liquidación correspondiente al período comprendido entre el 13 y el 31 de diciembre, en la cual podrán visualizar el detalle de los ingresos y egresos efectuados durante dicho lapso.</p>' +
      '<p>Asimismo, se acompaña el listado de quienes registran deuda en concepto de gastos administrativos. Solicitamos tengan a bien comunicarse con la Administración a fin de regularizar los períodos adeudados correspondientes a los últimos 24 meses, informando que, al momento, no se están aplicando intereses ni recargos.</p>' +
      '<p>La regularización de los importes adeudados es fundamental para la conformación de un fondo de reserva que permita afrontar los gastos mensuales esenciales del barrio. Contar con estos recursos es clave para avanzar de manera ordenada y responsable en la administración y mantenimiento del barrio.</p>' +
      '<div class="letter-highlight"><strong>Valor del gasto administrativo mensual</strong>$ 200.000 (pesos doscientos mil) por lote.</div>' +
      '<div class="letter-payment"><strong>Modalidad de pago:</strong> Transferencia electrónica | <strong>Banco Ciudad</strong><br>CBU: 0290052010000571246961 | Alias: TRONCO.CIFRA.COATI<br>Enviar comprobante a <a href="mailto:lagodemanzanares.adm@gmail.com">lagodemanzanares.adm@gmail.com</a> indicando número de lote.</div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  }
];

var CC_APR26 = {
  periodo: "Abril 2026",
  lotes: [
    {lote:"A-1",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"A-2",nombre:"Aldaondo, Matias",deuda:800000},
    {lote:"A-10",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"A-11",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"A-12",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"A-15",nombre:"Caputo, Nicolas Martin",deuda:800000},
    {lote:"A-16",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"A-17",nombre:"Caputo, Jorge Antonio Nicolas",deuda:800000},
    {lote:"A-22",nombre:"Haberthal, Olga Andrea",deuda:800000},
    {lote:"A-23",nombre:"Haberthal, Olga Andrea",deuda:800000},
    {lote:"A-25",nombre:"Rossi, Marclo y Erut M. de los Angeles",deuda:800000},
    {lote:"A-26",nombre:"Rojas, Eva Celina y Luis Pastore",deuda:0},
    {lote:"A-29",nombre:"Izbisky, Mario Arian",deuda:800000},
    {lote:"A-30",nombre:"Agar, Patricio",deuda:800000},
    {lote:"A-32",nombre:"Gagliardo, Renato Lorenzo",deuda:800000},
    {lote:"A-33",nombre:"Gagliardo, Ruben Diego",deuda:800000},
    {lote:"A-36",nombre:"Woinilowicz, Jorge Eduardo",deuda:800000},
    {lote:"B-1",nombre:"Quintana, Juan Manuel",deuda:0},
    {lote:"B-2",nombre:"Beloli, Hugo Eduardo Claudio",deuda:800000},
    {lote:"B-3",nombre:"Colombo Nicolas",deuda:0},
    {lote:"B-7",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"B-8",nombre:"Fernandez, Ricardo",deuda:800000},
    {lote:"B-9",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"B-10",nombre:"Pascual, Gonzalo",deuda:600000},
    {lote:"B-11",nombre:"Pascual, Gonzalo",deuda:800000},
    {lote:"B-12",nombre:"Pascual, Gonzalo",deuda:800000},
    {lote:"B-13",nombre:"Cacios, Jorge Jose Eduardo",deuda:800000},
    {lote:"B-15",nombre:"Verardo, Maria Laura",deuda:800000},
    {lote:"B-16",nombre:"Villamayor F., Julio",deuda:0},
    {lote:"B-19",nombre:"Bivort, Marcela",deuda:800000},
    {lote:"B-20",nombre:"Baldini, Camilo",deuda:800000},
    {lote:"C-4",nombre:"Bardas Jorgue Eduardo y Casterllarin Gladys",deuda:400000},
    {lote:"C-7",nombre:"Elizalde, Hernan Ricardo",deuda:800000},
    {lote:"C-8",nombre:"Goldaracena, Isabel Maria",deuda:800000},
    {lote:"C-9",nombre:"Moyano, Walter Alejandro",deuda:800000},
    {lote:"C-15",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"C-17",nombre:"De Gregorio, Juan Jose",deuda:800000},
    {lote:"C-18",nombre:"Marotta, Marcelo",deuda:800000},
    {lote:"C-20",nombre:"Saponare, Jaime",deuda:800000},
    {lote:"C-31",nombre:"Caputo, Monica Maria",deuda:800000},
    {lote:"C-32",nombre:"Caputo, Jorge Antonio Nicolas",deuda:800000},
    {lote:"C-33",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"C-43",nombre:"Paz, Ignacio Mario",deuda:800000},
    {lote:"C-45",nombre:"Semorile, Alejandro Adolfo",deuda:800000},
    {lote:"C-46",nombre:"Semorile, Alejandro Adolfo",deuda:800000},
    {lote:"C-47",nombre:"Marquez, Graciela",deuda:0},
    {lote:"C-48",nombre:"Garat, Juan Martin",deuda:800000},
    {lote:"C-49",nombre:"Garat, Gaston",deuda:800000},
    {lote:"D-2",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"D-5",nombre:"Brave. Marcelo",deuda:800000},
    {lote:"D-6",nombre:"Brave. Marcelo",deuda:800000},
    {lote:"D-11",nombre:"Ginepro, Maria Sol y Sario, Rodrigo",deuda:800000},
    {lote:"D-20",nombre:"Walpen, Karina Rosana",deuda:0},
    {lote:"E-1",nombre:"Lansa SA",deuda:800000},
    {lote:"E-2",nombre:"Sartori, Maria Adela",deuda:800000},
    {lote:"E-3",nombre:"Lastra, Patricio",deuda:800000},
    {lote:"E-4",nombre:"Lastra, Patricio",deuda:800000},
    {lote:"E-5",nombre:"Sartori, Maria Clemencia",deuda:0},
    {lote:"E-6",nombre:"Sartori, Maria Clemencia",deuda:0},
    {lote:"E-14",nombre:"Caputo, Monica Maria",deuda:800000},
    {lote:"E-15",nombre:"Vazquez, Roberto Gustavo",deuda:800000},
    {lote:"E-16",nombre:"Clauser, Lazaro",deuda:800000},
    {lote:"E-17",nombre:"Haberthal, Olga Andrea",deuda:800000},
    {lote:"E-18",nombre:"Haberthal, Olga Andrea",deuda:800000},
    {lote:"E-19",nombre:"Giachino, Diego",deuda:600000},
    {lote:"E-20",nombre:"Frias, Alejandro",deuda:800000},
    {lote:"E-21",nombre:"Frias, Alejandro",deuda:800000},
    {lote:"F-2",nombre:"Stabile Virginia",deuda:0},
    {lote:"F-4",nombre:"Hugues, Felipe",deuda:800000},
    {lote:"F-5",nombre:"Elizalde, Hernan",deuda:800000},
    {lote:"F-6",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"F-7",nombre:"Leonardi, Carlos",deuda:800000},
    {lote:"F-8",nombre:"Najo, Susana",deuda:0},
    {lote:"F-9",nombre:"Najo, Susana",deuda:0},
    {lote:"F-10",nombre:"Bitensky, Carlos Alterto",deuda:0},
    {lote:"F-11",nombre:"de Alzaga, Clara",deuda:400000},
    {lote:"F-12",nombre:"de Alzaga, Clara",deuda:400000},
    {lote:"F-13",nombre:"Stabile, Mauro",deuda:400000},
    {lote:"F-14",nombre:"Liberatore Diana y Rotaeche Luis",deuda:800000},
    {lote:"F-15",nombre:"Caputo, Nicolas Martin",deuda:800000},
    {lote:"F-16",nombre:"Caputo, Jorge Antonio Nicolas",deuda:800000},
    {lote:"F-19",nombre:"Haberthal, Olga Andrea",deuda:800000},
    {lote:"F-21",nombre:"Rotaeche, Luis Maria",deuda:800000},
    {lote:"F-22",nombre:"Otero, Jesus",deuda:800000},
    {lote:"G-1",nombre:"Tea Time SA - Pablo Regis",deuda:800000},
    {lote:"G-2",nombre:"Caputo, Nicolas Martin",deuda:800000},
    {lote:"G-3",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"G-4",nombre:"Caputo, Jorge Antonio Nicolas",deuda:800000},
    {lote:"G-5",nombre:"Kirschenbaum, Hector y Veronica",deuda:800000},
    {lote:"G-6",nombre:"Kirschenbaum, Hector y Veronica",deuda:800000},
    {lote:"G-7",nombre:"Otero, Jesus",deuda:800000},
    {lote:"G-9",nombre:"Lopez, Fernando - Chamson, Axel",deuda:0},
    {lote:"G-10",nombre:"Lopez, Fernando y Beliera Norma - Chamson, Axel",deuda:0},
    {lote:"G-11",nombre:"Armiento de Chamson,",deuda:0},
    {lote:"G-12",nombre:"Lago, Marcela",deuda:400000},
    {lote:"G-13",nombre:"Gimenez Natale, M. Ines y Ottonello Miguel A.",deuda:0},
    {lote:"G-14",nombre:"Ottonello Miguel A. y Gimenez Natale, M. Ines",deuda:0},
    {lote:"G-16",nombre:"Fragale, Guillermo",deuda:0},
    {lote:"G-17",nombre:"Imas, Luis Alberto",deuda:800000},
    {lote:"G-20",nombre:"Saponare, Jaime",deuda:800000},
    {lote:"H-1",nombre:"Facino, Ivana Carina",deuda:800000},
    {lote:"H-7",nombre:"Alvarez, Francisco",deuda:800000},
    {lote:"H-10",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"H-12",nombre:"Paz, Ignacio Mario",deuda:0},
    {lote:"H-13",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"H-17",nombre:"Colombo, Nicolas",deuda:0},
    {lote:"H-18",nombre:"Colombo, Nicolas",deuda:0},
    {lote:"I-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"I-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:800000},
    {lote:"I-3",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:800000},
    {lote:"I-4",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:800000},
    {lote:"I-5",nombre:"Otero, Jesus",deuda:800000},
    {lote:"I-6",nombre:"Thibaud, Maximo Pedro",deuda:800000},
    {lote:"I-7",nombre:"Thibaud, Maximo Pedro",deuda:800000},
    {lote:"I-10",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"I-11",nombre:"Imas, Luis Alberto",deuda:800000},
    {lote:"I-12",nombre:"Tutina SA",deuda:0},
    {lote:"I-13",nombre:"Isabella, Diego",deuda:0},
    {lote:"I-14",nombre:"Agroleg",deuda:800000},
    {lote:"I-15",nombre:"Valle, Oscar Raul y Marina",deuda:0},
    {lote:"I-16",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"I-17",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"I-18",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"J-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"J-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"J-4",nombre:"Novillo Almada, Facundo",deuda:0},
    {lote:"J-5",nombre:"Tutina SA",deuda:0},
    {lote:"J-6",nombre:"Isabella, Sebastian",deuda:0},
    {lote:"J-7",nombre:"Cazenave, Bernardo y Fernandez Nogues, Maria G.",deuda:800000},
    {lote:"J-8",nombre:"Morales, Adriana Marcela",deuda:800000},
    {lote:"J-10",nombre:"Gioviazzo, Laura",deuda:800000},
    {lote:"J-11",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"K-1",nombre:"Vaca, Mario Gustavo",deuda:800000},
    {lote:"K-2",nombre:"Acuña, Hector Javier",deuda:0},
    {lote:"K-3",nombre:"Caputo, Jorge Antonio Nicolas",deuda:800000},
    {lote:"K-4",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"K-6",nombre:"Salaberry de Escayola, Virginia",deuda:0},
    {lote:"K-7",nombre:"Salaberry de Escayola, Virginia",deuda:0},
    {lote:"K-8",nombre:"Wilson, Ines del Campo",deuda:800000},
    {lote:"L-1",nombre:"Brun M. Josefina y Brun Tomas",deuda:0},
    {lote:"L-2",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"L-8",nombre:"Brave. Marcelo",deuda:800000},
    {lote:"L-9",nombre:"Brave. Marcelo",deuda:800000},
    {lote:"L-10",nombre:"Imas, Luis Alberto",deuda:800000},
    {lote:"L-11",nombre:"Imas, Luis Alberto",deuda:800000},
    {lote:"L-14",nombre:"Sabile, Diego Javier",deuda:800000},
    {lote:"M-1",nombre:"Lopez, Fernando y Beleira, Norma Beatriz",deuda:0},
    {lote:"M-2",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"M-4",nombre:"Letang, Gabriel Dario",deuda:0},
    {lote:"M-5",nombre:"Woinilowicz, Jorge Eduardo",deuda:800000},
    {lote:"M-6",nombre:"Garcia, Carlos Alberto",deuda:800000},
    {lote:"M-12",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"M-13",nombre:"Vazquez, Roberto Gustavo",deuda:800000},
    {lote:"M-14",nombre:"Caputo, Nicolas Martin",deuda:800000},
    {lote:"M-15",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"M-16",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"M-17",nombre:"Palpacelli, Carlos Ariel",deuda:600000},
    {lote:"M-18",nombre:"Carcarami Matias Juan y Cervin, Liliana",deuda:800000},
    {lote:"N-6",nombre:"Coffey",deuda:800000},
    {lote:"N-7",nombre:"Otero, Jesus",deuda:800000},
    {lote:"N-8",nombre:"Fidel, Sara",deuda:200000},
    {lote:"N-9",nombre:"Chamson, Axel",deuda:0},
    {lote:"N-10",nombre:"Figueroa, Julio Santiago",deuda:800000},
    {lote:"N-11",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"N-12",nombre:"Jasminoy, Hector Iseo",deuda:200000},
    {lote:"N-14",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"N-15",nombre:"Villavicencio, Juan Martin",deuda:800000},
    {lote:"O-3",nombre:"Calderon Oña, Juan Carlos",deuda:0},
    {lote:"O-4",nombre:"Tello, German",deuda:0},
    {lote:"O-5",nombre:"Goldschtein, Javier",deuda:200000},
    {lote:"O-6",nombre:"Diaz, Paula Mariana",deuda:800000},
    {lote:"O-7",nombre:"Weiss, Vernon Roy",deuda:0},
    {lote:"O-8",nombre:"Bunge, Diego",deuda:800000},
    {lote:"Q-2",nombre:"Segovia, Diego",deuda:600000},
    {lote:"Q-4",nombre:"Casaux Alsina, Santiago",deuda:0},
    {lote:"Q-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:800000},
    {lote:"Q-57",nombre:"Garibaldi, Osvaldo",deuda:800000},
    {lote:"Y-8",nombre:"Suarez, Alejandro y Ferrini, Adrian",deuda:800000},
    {lote:"Y-9",nombre:"Williner, Miguel",deuda:800000},
    {lote:"Y-11",nombre:"Candiotti, Florencia",deuda:800000},
    {lote:"Y-22",nombre:"Sojo, Ernesto Tomas",deuda:800000},
    {lote:"Y-25",nombre:"Caputo, Monica Maria",deuda:800000},
    {lote:"Y-26",nombre:"Vazquez, Roberto Gustavo",deuda:800000},
    {lote:"Y-27",nombre:"Malvicchini, Enrique Francisco",deuda:0},
    {lote:"Y-28",nombre:"Acevedo de Lucchia Puig, Florencia",deuda:800000},
    {lote:"Y-29",nombre:"Bunge, Diego",deuda:800000},
    {lote:"Y-30",nombre:"Woinilowicz, Jorge Eduardo",deuda:800000},
    {lote:"Y-32",nombre:"Blanco, Jorge Osvaldo",deuda:800000},
    {lote:"Y-35",nombre:"Barciela, Norberto y Gambin, Graciela",deuda:800000},
    {lote:"Y-36",nombre:"Alvarez, Francisco",deuda:800000},
    {lote:"Y-37",nombre:"Pujol, Flavio Luis",deuda:800000},
    {lote:"Y-38",nombre:"Puletti, Alberto",deuda:0},
    {lote:"Y-39",nombre:"Aguilera, Omar Ariel",deuda:800000},
    {lote:"Y-40",nombre:"Otero, Jesus",deuda:800000},
    {lote:"Z-24",nombre:"Noseda, Claudia Maria Josefina",deuda:800000},
    {lote:"Z-28",nombre:"Caputo, Nicolas Martin",deuda:800000},
    {lote:"Z-29",nombre:"Caputo, Nicolas Martin",deuda:800000},
    {lote:"Z-30",nombre:"Caputo, Jorge Antonio Nicolas",deuda:800000},
    {lote:"Z-31",nombre:"Caputo, Nicolas Martin",deuda:800000},
    {lote:"Z-32",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"Z-39",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"AC-2",nombre:"Farias, Daniel Duilio y Messio Maria Gladis",deuda:0},
    {lote:"AC-3",nombre:"Farias, Daniel Duilio y Messio Maria Gladis",deuda:0},
    {lote:"AC-4",nombre:"Farias, Daniel Duilio y Messio Maria Gladis",deuda:0},
    {lote:"AC-5",nombre:"Farias, Daniel Duilio y Messio Maria Gladis",deuda:0},
    {lote:"AC-6",nombre:"Farias, Daniel Duilio y Messio Maria Gladis",deuda:0},
    {lote:"AC-15",nombre:"Vazquez, Roberto Gustavo",deuda:800000},
    {lote:"AC-16",nombre:"Caputo, Jose Luis",deuda:800000},
    {lote:"AC-17",nombre:"Caputo, Monica Maria",deuda:800000},
    {lote:"AD-3",nombre:"Loybaco SA",deuda:800000},
    {lote:"AD-4",nombre:"Saponare, Pablo",deuda:800000},
    {lote:"AD-5",nombre:"Flucks, Gladys Mariana",deuda:800000},
    {lote:"AD-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:800000},
    {lote:"AD-8",nombre:"Caputo, Jorge Antonio Nicolas",deuda:800000},
    {lote:"AD-9",nombre:"Caputo, Nicolas Martin",deuda:800000},
    {lote:"AE-1",nombre:"Otero, Jesus",deuda:800000},
    {lote:"AE-2",nombre:"Otero, Jesus",deuda:800000},
    {lote:"AE-3",nombre:"Najo, Susana",deuda:0},
    {lote:"AE-4",nombre:"Kosacoff, Bernardo",deuda:800000}
  ]
};

var CC_MAY26 = {
  periodo: "Mayo 2026",
  lotes: [
    {lote:"A-1",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"A-2",nombre:"Aldanondo, Matias",deuda:0},
    {lote:"A-10",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"A-11",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"A-12",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"A-15",nombre:"Caputo, Nicolas Martin",deuda:832000},
    {lote:"A-16",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"A-17",nombre:"Caputo, Jorge Antonio Nicolas",deuda:832000},
    {lote:"A-22",nombre:"Haberthal, Olga Andrea",deuda:832000},
    {lote:"A-23",nombre:"Haberthal, Olga Andrea",deuda:832000},
    {lote:"A-25",nombre:"Rossi, Marcelo y Erut M. de los Angeles",deuda:832000},
    {lote:"A-26",nombre:"Rojas, Eva Celina y Luis Pastore",deuda:0},
    {lote:"A-29",nombre:"Izbisky, Mario Arian",deuda:832000},
    {lote:"A-30",nombre:"Agar, Patricio",deuda:832000},
    {lote:"A-32",nombre:"Gagliardo, Renato Lorenzo",deuda:832000},
    {lote:"A-33",nombre:"Gagliardo, Ruben Diego",deuda:832000},
    {lote:"A-36",nombre:"Woinilowicz, Jorge Eduardo",deuda:832000},
    {lote:"B-1",nombre:"Quintana, Juan Manuel",deuda:0},
    {lote:"B-2",nombre:"Beloli, Hugo Eduardo Claudio",deuda:624000},
    {lote:"B-3",nombre:"Colombo, Nicolas",deuda:0},
    {lote:"B-7",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"B-8",nombre:"Fernandez, Ricardo",deuda:832000},
    {lote:"B-9",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"B-10",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-11",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-12",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-13",nombre:"Cacios, Jorge Jose Eduardo",deuda:0},
    {lote:"B-15",nombre:"Verardo, Maria Laura",deuda:832000},
    {lote:"B-16",nombre:"Villamayor F., Julio",deuda:0},
    {lote:"B-19",nombre:"Bivort, Marcela",deuda:832000},
    {lote:"B-20",nombre:"Baldini, Camilo",deuda:832000},
    {lote:"C-4",nombre:"Bardas Jorge Eduardo y Castellarin Gladys",deuda:416000},
    {lote:"C-7",nombre:"Elizalde, Hernan Ricardo",deuda:832000},
    {lote:"C-8",nombre:"Goldaracena, Isabel Maria",deuda:832000},
    {lote:"C-9",nombre:"Moyano, Walter Alejandro",deuda:832000},
    {lote:"C-15",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"C-20",nombre:"Saponare, Jaime",deuda:832000},
    {lote:"C-31",nombre:"Caputo, Monica Maria",deuda:832000},
    {lote:"C-32",nombre:"Caputo, Jorge Antonio Nicolas",deuda:832000},
    {lote:"C-33",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"C-43",nombre:"Paz, Ignacio Mario",deuda:832000},
    {lote:"C-45",nombre:"Semorile, Alejandro Adolfo",deuda:832000},
    {lote:"C-46",nombre:"Semorile, Alejandro Adolfo",deuda:832000},
    {lote:"C-47",nombre:"Marquez, Graciela",deuda:0},
    {lote:"C-48",nombre:"Garat, Juan Martin",deuda:832000},
    {lote:"C-49",nombre:"Garat, Gaston",deuda:832000},
    {lote:"D-2",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"D-5",nombre:"Brave, Marcelo",deuda:624000},
    {lote:"D-6",nombre:"Brave, Marcelo",deuda:624000},
    {lote:"D-11",nombre:"Ginepro, Maria Sol y Sario, Rodrigo",deuda:832000},
    {lote:"D-20",nombre:"Walpen, Karina Rosana",deuda:0},
    {lote:"E-1",nombre:"Lansa SA",deuda:832000},
    {lote:"E-2",nombre:"Sartori, Maria Adela",deuda:832000},
    {lote:"E-3",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-4",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-5",nombre:"Sartori, Maria Clemencia",deuda:0},
    {lote:"E-6",nombre:"Sartori, Maria Clemencia",deuda:0},
    {lote:"E-14",nombre:"Caputo, Monica Maria",deuda:832000},
    {lote:"E-15",nombre:"Vazquez, Roberto Gustavo",deuda:832000},
    {lote:"E-16",nombre:"Clauser, Lazaro",deuda:832000},
    {lote:"E-17",nombre:"Haberthal, Olga Andrea",deuda:832000},
    {lote:"E-18",nombre:"Haberthal, Olga Andrea",deuda:832000},
    {lote:"E-19",nombre:"Giacchino, Diego",deuda:0},
    {lote:"F-2",nombre:"Stabile, Virginia",deuda:0},
    {lote:"F-4",nombre:"Hugues, Felipe",deuda:832000},
    {lote:"F-5",nombre:"Elizalde, Hernan",deuda:832000},
    {lote:"F-6",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"F-7",nombre:"Leonardi, Carlos",deuda:832000},
    {lote:"F-8",nombre:"Najo, Susana",deuda:0},
    {lote:"F-9",nombre:"Najo, Susana",deuda:0},
    {lote:"F-10",nombre:"Bitensky, Carlos Alberto",deuda:0},
    {lote:"F-11",nombre:"de Alzaga, Clara",deuda:208000},
    {lote:"F-12",nombre:"de Alzaga, Clara",deuda:208000},
    {lote:"F-13",nombre:"Stabile, Mauro",deuda:208000},
    {lote:"F-14",nombre:"Liberatore Diana y Rotaeche Luis",deuda:832000},
    {lote:"F-15",nombre:"Caputo, Nicolas Martin",deuda:832000},
    {lote:"F-16",nombre:"Caputo, Jorge Antonio Nicolas",deuda:832000},
    {lote:"F-19",nombre:"Haberthal, Olga Andrea",deuda:832000},
    {lote:"F-21",nombre:"Rotaeche, Luis Maria",deuda:832000},
    {lote:"F-22",nombre:"Otero, Jesus",deuda:832000},
    {lote:"G-1",nombre:"Regis, Pablo",deuda:832000},
    {lote:"G-2",nombre:"Caputo, Nicolas Martin",deuda:832000},
    {lote:"G-3",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"G-4",nombre:"Caputo, Jorge Antonio Nicolas",deuda:832000},
    {lote:"G-5",nombre:"Kirschenbaum, Hector y Veronica",deuda:832000},
    {lote:"G-6",nombre:"Kirschenbaum, Hector y Veronica",deuda:832000},
    {lote:"G-7",nombre:"Otero, Jesus",deuda:832000},
    {lote:"G-9",nombre:"Lopez, Fernando - Chamson, Axel",deuda:0},
    {lote:"G-10",nombre:"Lopez, Fernando y Beliera Norma - Chamson, Axel",deuda:0},
    {lote:"G-11",nombre:"Armiento de Chamson",deuda:0},
    {lote:"G-12",nombre:"Lago, Marcela",deuda:0},
    {lote:"G-13",nombre:"Gimenez Natale, M. Ines y Ottonello Miguel A.",deuda:0},
    {lote:"G-14",nombre:"Ottonello Miguel A. y Gimenez Natale, M. Ines",deuda:0},
    {lote:"G-16",nombre:"Fragale, Guillermo",deuda:0},
    {lote:"G-17",nombre:"Imas, Luis Alberto",deuda:832000},
    {lote:"G-20",nombre:"Saponare, Jaime",deuda:832000},
    {lote:"H-1",nombre:"Facino, Ivana Carina",deuda:832000},
    {lote:"H-7",nombre:"Alvarez, Francisco",deuda:832000},
    {lote:"H-10",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"H-12",nombre:"Paz, Ignacio Mario",deuda:0},
    {lote:"H-13",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"H-17",nombre:"Colombo, Nicolas",deuda:0},
    {lote:"H-18",nombre:"Colombo, Nicolas",deuda:0},
    {lote:"I-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"I-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:832000},
    {lote:"I-3",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:832000},
    {lote:"I-4",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:832000},
    {lote:"I-5",nombre:"Otero, Jesus",deuda:832000},
    {lote:"I-6",nombre:"Thibaud, Maximo Pedro",deuda:832000},
    {lote:"I-7",nombre:"Thibaud, Maximo Pedro",deuda:832000},
    {lote:"I-10",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"I-11",nombre:"Imas, Luis Alberto",deuda:832000},
    {lote:"I-12",nombre:"Tutina SA",deuda:0},
    {lote:"I-13",nombre:"Isabella, Diego",deuda:0},
    {lote:"I-15",nombre:"Valle, Oscar Raul y Marina",deuda:0},
    {lote:"I-16",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"I-17",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"I-18",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"J-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"J-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"J-4",nombre:"Novillo Almada, Facundo",deuda:0},
    {lote:"J-5",nombre:"Tutina SA",deuda:0},
    {lote:"J-6",nombre:"Isabella, Sebastian",deuda:0},
    {lote:"J-7",nombre:"Cazenave, Bernardo y Fernandez Nogues, Maria G.",deuda:832000},
    {lote:"J-8",nombre:"Morales, Adriana Marcela",deuda:624000},
    {lote:"J-10",nombre:"Gioviazzo, Laura",deuda:832000},
    {lote:"J-11",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"K-1",nombre:"Vaca, Mario Gustavo",deuda:832000},
    {lote:"K-2",nombre:"Acuña, Hector Javier",deuda:0},
    {lote:"K-3",nombre:"Caputo, Jorge Antonio Nicolas",deuda:832000},
    {lote:"K-4",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"K-6",nombre:"Salaberry de Escayola, Virginia",deuda:0},
    {lote:"K-7",nombre:"Salaberry de Escayola, Virginia",deuda:0},
    {lote:"K-8",nombre:"Wilson, Ines del Campo",deuda:832000},
    {lote:"L-1",nombre:"Brun M. Josefina y Brun Tomas",deuda:0},
    {lote:"L-8",nombre:"Brave, Marcelo",deuda:624000},
    {lote:"L-9",nombre:"Brave, Marcelo",deuda:624000},
    {lote:"L-10",nombre:"Imas, Luis Alberto",deuda:832000},
    {lote:"L-11",nombre:"Imas, Luis Alberto",deuda:832000},
    {lote:"L-12",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"L-14",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"M-1",nombre:"Lopez, Fernando y Beleira, Norma Beatriz",deuda:0},
    {lote:"M-2",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"M-4",nombre:"Letang, Gabriel Dario",deuda:0},
    {lote:"M-5",nombre:"Woinilowicz, Jorge Eduardo",deuda:832000},
    {lote:"M-6",nombre:"Garcia, Carlos Alberto",deuda:832000},
    {lote:"M-12",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"M-13",nombre:"Vazquez, Roberto Gustavo",deuda:832000},
    {lote:"M-14",nombre:"Caputo, Nicolas Martin",deuda:832000},
    {lote:"M-15",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"M-16",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"M-17",nombre:"Palpacelli, Carlos Ariel",deuda:416000},
    {lote:"M-18",nombre:"Carcarami Matias Juan y Cervin, Liliana",deuda:832000},
    {lote:"N-6",nombre:"Coffey, Santiago Eduardo",deuda:832000},
    {lote:"N-7",nombre:"Otero, Jesus",deuda:832000},
    {lote:"N-8",nombre:"Fidel, Sara",deuda:208000},
    {lote:"N-9",nombre:"Chamson, Axel",deuda:0},
    {lote:"N-10",nombre:"Figueroa, Julio Santiago",deuda:832000},
    {lote:"N-11",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"N-12",nombre:"Jasminoy, Hector Iseo",deuda:0},
    {lote:"N-14",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"N-15",nombre:"Villavicencio, Juan Martin",deuda:832000},
    {lote:"O-3",nombre:"Calderon Oña, Juan Carlos",deuda:0},
    {lote:"O-4",nombre:"Tello, German",deuda:0},
    {lote:"O-5",nombre:"Goldschtein, Javier",deuda:208000},
    {lote:"O-6",nombre:"Diaz, Paula Mariana",deuda:832000},
    {lote:"O-7",nombre:"Weiss, Vernon Roy",deuda:0},
    {lote:"O-8",nombre:"Bunge, Diego",deuda:832000},
    {lote:"Q-2",nombre:"Segovia, Diego",deuda:624000},
    {lote:"Q-4",nombre:"Casaux Alsina, Santiago",deuda:0},
    {lote:"Q-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:832000},
    {lote:"Q-57",nombre:"Garibaldi, Osvaldo",deuda:832000},
    {lote:"Y-9",nombre:"Williner, Miguel",deuda:832000},
    {lote:"Y-11",nombre:"Candiotti, Florencia",deuda:832000},
    {lote:"Y-22",nombre:"Sojo, Ernesto Tomas",deuda:832000},
    {lote:"Y-25",nombre:"Caputo, Monica Maria",deuda:832000},
    {lote:"Y-26",nombre:"Vazquez, Roberto Gustavo",deuda:832000},
    {lote:"Y-27",nombre:"Malvicchini, Enrique Francisco",deuda:0},
    {lote:"Y-28",nombre:"Acevedo de Lucchia Puig, Florencia",deuda:832000},
    {lote:"Y-29",nombre:"Bunge, Diego",deuda:832000},
    {lote:"Y-30",nombre:"Woinilowicz, Jorge Eduardo",deuda:832000},
    {lote:"Y-32",nombre:"Blanco, Jorge Osvaldo",deuda:0},
    {lote:"Y-35",nombre:"Barciela, Norberto y Gambin, Graciela",deuda:832000},
    {lote:"Y-36",nombre:"Alvarez, Francisco",deuda:832000},
    {lote:"Y-37",nombre:"Pujol, Flavio Luis",deuda:832000},
    {lote:"Y-38",nombre:"Puletti, Alberto",deuda:0},
    {lote:"Y-39",nombre:"Aguilera, Omar Ariel",deuda:832000},
    {lote:"Y-40",nombre:"Otero, Jesus",deuda:832000},
    {lote:"Z-24",nombre:"Noseda, Claudia Maria Josefina",deuda:832000},
    {lote:"Z-28",nombre:"Caputo, Nicolas Martin",deuda:832000},
    {lote:"Z-29",nombre:"Caputo, Nicolas Martin",deuda:832000},
    {lote:"Z-30",nombre:"Caputo, Jorge Antonio Nicolas",deuda:832000},
    {lote:"Z-31",nombre:"Caputo, Nicolas Martin",deuda:832000},
    {lote:"Z-32",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"Z-39",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"AC-2",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-3",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-4",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-5",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-6",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-15",nombre:"Vazquez, Roberto Gustavo",deuda:832000},
    {lote:"AC-16",nombre:"Caputo, Jose Luis",deuda:832000},
    {lote:"AC-17",nombre:"Caputo, Monica Maria",deuda:832000},
    {lote:"AD-3",nombre:"Loybaco SA",deuda:832000},
    {lote:"AD-4",nombre:"Saponare, Pablo",deuda:832000},
    {lote:"AD-5",nombre:"Flucks, Gladys Mariana",deuda:832000},
    {lote:"AD-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:832000},
    {lote:"AD-8",nombre:"Caputo, Jorge Antonio Nicolas",deuda:832000},
    {lote:"AD-9",nombre:"Caputo, Nicolas Martin",deuda:832000},
    {lote:"AE-1",nombre:"Otero, Jesus",deuda:832000},
    {lote:"AE-2",nombre:"Otero, Jesus",deuda:832000},
    {lote:"AE-3",nombre:"Najo, Susana",deuda:0},
    {lote:"AE-4",nombre:"Kosacoff, Bernardo",deuda:832000}
  ]
};

var CC_JUN26 = {
  periodo: "Junio 2026",
  lotes: [
    {lote:"A-1",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"A-2",nombre:"Aldanondo, Matias",deuda:0},
    {lote:"A-10",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"A-11",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"A-12",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"A-15",nombre:"Caputo, Nicolas Martin",deuda:1091264},
    {lote:"A-16",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"A-17",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1091264},
    {lote:"A-22",nombre:"Haberthal, Olga Andrea",deuda:1091264},
    {lote:"A-23",nombre:"Haberthal, Olga Andrea",deuda:1091264},
    {lote:"A-25",nombre:"Rossi, Marcelo y Erut M. de los Angeles",deuda:1091264},
    {lote:"A-26",nombre:"Rojas, Eva Celina y Luis Pastore",deuda:0},
    {lote:"A-29",nombre:"Izbisky, Mario Arian",deuda:1091264},
    {lote:"A-30",nombre:"Agar, Patricio",deuda:1091264},
    {lote:"A-32",nombre:"Gagliardo, Renato Lorenzo",deuda:1091264},
    {lote:"A-33",nombre:"Gagliardo, Ruben Diego",deuda:1091264},
    {lote:"A-36",nombre:"Woinilowicz, Jorge Eduardo",deuda:1091264},
    {lote:"B-1",nombre:"Quintana, Juan Manuel",deuda:0},
    {lote:"B-2",nombre:"Beloli, Hugo Eduardo Claudio",deuda:675264},
    {lote:"B-3",nombre:"Colombo, Nicolas",deuda:208000},
    {lote:"B-7",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"B-8",nombre:"Fernandez, Ricardo",deuda:1091264},
    {lote:"B-9",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"B-10",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-11",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-12",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-13",nombre:"Cacios, Jorge Jose Eduardo",deuda:0},
    {lote:"B-15",nombre:"Verardo, Maria Laura",deuda:1091264},
    {lote:"B-16",nombre:"Villamayor Figueroa, Julio",deuda:0},
    {lote:"B-19",nombre:"Bivort, Marcela",deuda:1091264},
    {lote:"B-20",nombre:"Baldini, Camilo",deuda:1091264},
    {lote:"C-4",nombre:"Bardas Jorge Eduardo y Castellarin Gladys",deuda:208000},
    {lote:"C-7",nombre:"Elizalde, Hernan Ricardo",deuda:1091264},
    {lote:"C-8",nombre:"Goldaracena, Isabel Maria",deuda:1091264},
    {lote:"C-9",nombre:"Moyano, Walter Alejandro",deuda:1091264},
    {lote:"C-15",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"C-20",nombre:"Saponare, Jaime",deuda:1091264},
    {lote:"C-31",nombre:"Caputo, Monica Maria",deuda:1091264},
    {lote:"C-32",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1091264},
    {lote:"C-33",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"C-43",nombre:"Paz, Ignacio Mario",deuda:883264},
    {lote:"C-45",nombre:"Semorile, Alejandro Adolfo",deuda:1091264},
    {lote:"C-46",nombre:"Semorile, Alejandro Adolfo",deuda:1091264},
    {lote:"C-47",nombre:"Marquez, Graciela",deuda:0},
    {lote:"C-48",nombre:"Garat, Juan Martin",deuda:1091264},
    {lote:"C-49",nombre:"Garat, Gaston",deuda:1091264},
    {lote:"D-2",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"D-5",nombre:"Brave, Marcelo",deuda:675264},
    {lote:"D-6",nombre:"Brave, Marcelo",deuda:675264},
    {lote:"D-11",nombre:"Ginepro, Maria Sol y Sario, Rodrigo",deuda:1091264},
    {lote:"D-20",nombre:"Walpen, Karina Rosana",deuda:0},
    {lote:"E-1",nombre:"Lansa SA",deuda:1091264},
    {lote:"E-2",nombre:"Sartori, Maria Adela",deuda:1091264},
    {lote:"E-3",nombre:"Lastra, Patricio",deuda:208000},
    {lote:"E-4",nombre:"Lastra, Patricio",deuda:208000},
    {lote:"E-5",nombre:"Sartori, Maria Clemencia",deuda:0},
    {lote:"E-6",nombre:"Sartori, Maria Clemencia",deuda:0},
    {lote:"E-14",nombre:"Caputo, Monica Maria",deuda:1091264},
    {lote:"E-15",nombre:"Vazquez, Roberto Gustavo",deuda:1091264},
    {lote:"E-16",nombre:"Lazaro Clauser, Alicia Ema",deuda:1091264},
    {lote:"E-17",nombre:"Nogues, Martin Alejandro",deuda:0},
    {lote:"E-18",nombre:"Gardey, Ricardo Horacio",deuda:0},
    {lote:"E-19",nombre:"Giacchino, Diego",deuda:0},
    {lote:"F-2",nombre:"Stabile Virginia y Brun Alejandro",deuda:0},
    {lote:"F-4",nombre:"Hughes, Felipe",deuda:1091264},
    {lote:"F-5",nombre:"Elizalde, Hernan",deuda:1091264},
    {lote:"F-6",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"F-7",nombre:"Leonardi, Carlos",deuda:1091264},
    {lote:"F-8",nombre:"Najo, Susana",deuda:0},
    {lote:"F-9",nombre:"Najo, Susana",deuda:0},
    {lote:"F-10",nombre:"Bitensky, Carlos Alberto",deuda:0},
    {lote:"F-11",nombre:"de Alzaga, Clara",deuda:233971},
    {lote:"F-12",nombre:"de Alzaga, Clara",deuda:233971},
    {lote:"F-13",nombre:"Stabile, Mauro",deuda:233971},
    {lote:"F-14",nombre:"Liberatore Diana y Rotaeche Luis",deuda:1091264},
    {lote:"F-15",nombre:"Caputo, Nicolas Martin",deuda:1091264},
    {lote:"F-16",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1091264},
    {lote:"F-19",nombre:"Greco, Hugo Daniel",deuda:0},
    {lote:"F-21",nombre:"Rotaeche, Luis Maria",deuda:1091264},
    {lote:"G-1",nombre:"Regis, Pablo / Jimenez, Giselle",deuda:0},
    {lote:"G-2",nombre:"Caputo, Nicolas Martin",deuda:1091264},
    {lote:"G-3",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"G-4",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1091264},
    {lote:"G-5",nombre:"Kirschenbaum, Hector y Veronica",deuda:1091264},
    {lote:"G-6",nombre:"Kirschenbaum, Hector y Veronica",deuda:1091264},
    {lote:"G-9",nombre:"Lopez, Fernando - Chamson, Axel",deuda:0},
    {lote:"G-10",nombre:"Lopez, Fernando y Beliera Norma - Chamson, Axel",deuda:0},
    {lote:"G-11",nombre:"Armiento de Chamson",deuda:0},
    {lote:"G-12",nombre:"Lago, Marcela",deuda:0},
    {lote:"G-13",nombre:"Gimenez Natale, M. Ines y Ottonello Miguel A.",deuda:0},
    {lote:"G-14",nombre:"Ottonello Miguel A. y Gimenez Natale, M. Ines",deuda:0},
    {lote:"G-16",nombre:"Fragale, Guillermo",deuda:0},
    {lote:"G-17",nombre:"Imas, Luis Alberto",deuda:1091264},
    {lote:"G-20",nombre:"Saponare, Jaime",deuda:1091264},
    {lote:"H-1",nombre:"Facino, Ivana Carina",deuda:1091264},
    {lote:"H-7",nombre:"Alvarez, Francisco",deuda:1091264},
    {lote:"H-10",nombre:"Sabile, Diego Javier",deuda:208000},
    {lote:"H-12",nombre:"Paz, Ignacio Mario",deuda:0},
    {lote:"H-13",nombre:"Graziano, Gabriel",deuda:208000},
    {lote:"H-17",nombre:"Colombo, Nicolas",deuda:208000},
    {lote:"H-18",nombre:"Colombo, Nicolas",deuda:208000},
    {lote:"I-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"I-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:1091264},
    {lote:"I-3",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:1091264},
    {lote:"I-4",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:1091264},
    {lote:"I-6",nombre:"Thibaud, Maximo Pedro",deuda:1091264},
    {lote:"I-7",nombre:"Thibaud, Maximo Pedro",deuda:1091264},
    {lote:"I-10",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"I-11",nombre:"Imas, Luis Alberto",deuda:1091264},
    {lote:"I-12",nombre:"Tutina SA",deuda:0},
    {lote:"I-13",nombre:"Isabella, Diego",deuda:0},
    {lote:"I-15",nombre:"Valle, Oscar Raul y Marina",deuda:0},
    {lote:"I-16",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"I-17",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"I-18",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"J-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"J-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"J-4",nombre:"Novillo Almada, Facundo",deuda:0},
    {lote:"J-5",nombre:"Tutina SA",deuda:0},
    {lote:"J-6",nombre:"Isabella, Sebastian",deuda:0},
    {lote:"J-7",nombre:"Cazenave, Bernardo y Fernandez Nogues, Maria G.",deuda:1091264},
    {lote:"J-8",nombre:"Morales, Adriana Marcela",deuda:675264},
    {lote:"J-10",nombre:"Gioviazzo, Laura",deuda:1091264},
    {lote:"J-11",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"K-1",nombre:"Vaca, Mario Gustavo",deuda:1091264},
    {lote:"K-2",nombre:"Acuña, Hector Javier",deuda:0},
    {lote:"K-3",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1091264},
    {lote:"K-4",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"K-6",nombre:"Salaberry de Escayola, Virginia",deuda:0},
    {lote:"K-7",nombre:"Salaberry de Escayola, Virginia",deuda:0},
    {lote:"K-8",nombre:"Wilson, Ines del Campo",deuda:1091264},
    {lote:"L-1",nombre:"Brun M. Josefina y Brun Tomas",deuda:0},
    {lote:"L-8",nombre:"Brave, Marcelo",deuda:675264},
    {lote:"L-9",nombre:"Brave, Marcelo",deuda:675264},
    {lote:"L-10",nombre:"Imas, Luis Alberto",deuda:1091264},
    {lote:"L-11",nombre:"Imas, Luis Alberto",deuda:1091264},
    {lote:"L-12",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"L-14",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"M-1",nombre:"Lopez, Fernando y Beleira, Norma Beatriz",deuda:0},
    {lote:"M-2",nombre:"Palla Federico y Manzelli Natacha",deuda:0},
    {lote:"M-4",nombre:"Letang, Gabriel Dario",deuda:0},
    {lote:"M-5",nombre:"Woinilowicz, Jorge Eduardo",deuda:1091264},
    {lote:"M-6",nombre:"Garcia, Carlos Alberto",deuda:1091264},
    {lote:"M-12",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"M-13",nombre:"Vazquez, Roberto Gustavo",deuda:1091264},
    {lote:"M-14",nombre:"Caputo, Nicolas Martin",deuda:1091264},
    {lote:"M-15",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"M-16",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"M-17",nombre:"Palpacelli, Carlos Ariel",deuda:458944},
    {lote:"M-18",nombre:"Carcarami Matias Juan y Cervin, Liliana",deuda:1091264},
    {lote:"N-6",nombre:"Coffey, Santiago Eduardo",deuda:1091264},
    {lote:"N-8",nombre:"Fidel, Sara",deuda:0},
    {lote:"N-9",nombre:"Chamson, Axel",deuda:0},
    {lote:"N-10",nombre:"Figueroa, Julio Santiago",deuda:1091264},
    {lote:"N-11",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"N-12",nombre:"Jasminoy, Hector Iseo",deuda:0},
    {lote:"N-14",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"N-15",nombre:"Villavicencio, Juan Martin",deuda:1091264},
    {lote:"O-3",nombre:"Calderon Oña, Juan Carlos",deuda:0},
    {lote:"O-4",nombre:"Tello, German",deuda:0},
    {lote:"O-5",nombre:"Goldschtein, Javier",deuda:0},
    {lote:"O-6",nombre:"Diaz, Paula Mariana",deuda:1091264},
    {lote:"O-7",nombre:"Weiss, Vernon Roy",deuda:0},
    {lote:"O-8",nombre:"Bunge, Diego",deuda:1091264},
    {lote:"Q-2",nombre:"Segovia, Diego",deuda:857292},
    {lote:"Q-4",nombre:"Casaux Alsina, Santiago",deuda:0},
    {lote:"Q-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1091264},
    {lote:"Q-57",nombre:"Garibaldi, Osvaldo",deuda:1091264},
    {lote:"Y-9",nombre:"Garat de Langhe, Maximo",deuda:0},
    {lote:"Y-11",nombre:"Candiotti, Florencia",deuda:0},
    {lote:"Y-22",nombre:"Sojo, Ernesto Tomas",deuda:1091264},
    {lote:"Y-25",nombre:"Caputo, Monica Maria",deuda:1091264},
    {lote:"Y-26",nombre:"Vazquez, Roberto Gustavo",deuda:1091264},
    {lote:"Y-27",nombre:"Malvicchini, Enrique Francisco",deuda:208000},
    {lote:"Y-28",nombre:"Acevedo de Lucchia Puig, Florencia",deuda:1091264},
    {lote:"Y-29",nombre:"Bunge, Diego",deuda:1091264},
    {lote:"Y-30",nombre:"Woinilowicz, Jorge Eduardo",deuda:1091264},
    {lote:"Y-32",nombre:"Blanco, Jorge Osvaldo",deuda:0},
    {lote:"Y-35",nombre:"Barciela, Norberto y Gambin, Graciela",deuda:1091264},
    {lote:"Y-36",nombre:"Alvarez, Francisco",deuda:1091264},
    {lote:"Y-37",nombre:"Pujol, Flavio Luis",deuda:1091264},
    {lote:"Y-38",nombre:"Puletti, Alberto",deuda:0},
    {lote:"Y-39",nombre:"Aguilera, Omar Ariel",deuda:0},
    {lote:"Z-24",nombre:"Noseda, Claudia Maria Josefina",deuda:1091264},
    {lote:"Z-28",nombre:"Caputo, Nicolas Martin",deuda:1091264},
    {lote:"Z-29",nombre:"Caputo, Nicolas Martin",deuda:1091264},
    {lote:"Z-30",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1091264},
    {lote:"Z-31",nombre:"Caputo, Nicolas Martin",deuda:1091264},
    {lote:"Z-32",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"Z-39",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"AC-2",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-3",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-4",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-5",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-6",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-15",nombre:"Vazquez, Roberto Gustavo",deuda:1091264},
    {lote:"AC-16",nombre:"Caputo, Jose Luis",deuda:1091264},
    {lote:"AC-17",nombre:"Caputo, Monica Maria",deuda:1091264},
    {lote:"AD-3",nombre:"Loybaco SA - Horacio Lanusse",deuda:1091264},
    {lote:"AD-4",nombre:"Saponare, Pablo",deuda:1091264},
    {lote:"AD-5",nombre:"Flucks, Gladys Mariana",deuda:1091264},
    {lote:"AD-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1091264},
    {lote:"AD-8",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1091264},
    {lote:"AD-9",nombre:"Caputo, Nicolas Martin",deuda:1091264},
    {lote:"AE-3",nombre:"Najo, Susana",deuda:0},
    {lote:"AE-4",nombre:"Kosacoff, Bernardo",deuda:1083264}
  ]
};

var CC_JUL26 = {
  periodo:'Julio 2026',
  lotes:[
    {lote:"A-1",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"A-2",nombre:"Aldanondo, Matias",deuda:0},
    {lote:"A-10",nombre:"Palpacelli, Carlos Ariel",deuda:400000},
    {lote:"A-11",nombre:"Papacelli, Carlos Ariel",deuda:400000},
    {lote:"A-12",nombre:"Papacelli, Carlos Ariel",deuda:400000},
    {lote:"A-15",nombre:"Caputo, Nicolas Martin",deuda:1200000},
    {lote:"A-16",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"A-17",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1200000},
    {lote:"A-25",nombre:"Rossi, Marcelo y Erut M. de los Angeles",deuda:1200000},
    {lote:"A-26",nombre:"Rojas, Eva Celina y Luis Pastore",deuda:0},
    {lote:"A-29",nombre:"Izbisky, Mario Arian",deuda:1200000},
    {lote:"A-30",nombre:"Agar, Patricio",deuda:1200000},
    {lote:"A-32",nombre:"Gagliardo, Renato Lorenzo",deuda:1200000},
    {lote:"A-33",nombre:"Gagliardo, Ruben Diego",deuda:1200000},
    {lote:"A-36",nombre:"Woinilowicz, Jorge Eduardo",deuda:1200000},
    {lote:"B-1",nombre:"Quintana, Juan Manuel",deuda:0},
    {lote:"B-2",nombre:"Beloli, Hugo Eduardo Claudio",deuda:600000},
    {lote:"B-3",nombre:"Colombo Nicolas",deuda:0},
    {lote:"B-7",nombre:"Papacelli, Carlos Ariel",deuda:400000},
    {lote:"B-8",nombre:"Fernandez, Ricardo",deuda:0},
    {lote:"B-9",nombre:"Papacelli, Carlos Ariel",deuda:400000},
    {lote:"B-10",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-11",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-12",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-13",nombre:"Cacios, Jorge Jose Eduardo",deuda:0},
    {lote:"B-15",nombre:"Verardo, Maria Laura",deuda:1200000},
    {lote:"B-16",nombre:"Villamayor Figueroa, Julio",deuda:0},
    {lote:"B-19",nombre:"Bivort, Marcela",deuda:1200000},
    {lote:"B-20",nombre:"Baldini, Camilo",deuda:1200000},
    {lote:"C-4",nombre:"Bardas Jorge Eduardo y Castellarin Gladys",deuda:200000},
    {lote:"C-7",nombre:"Elizalde, Hernan Ricardo",deuda:1200000},
    {lote:"C-8",nombre:"Goldaracena, Isabel Maria",deuda:1200000},
    {lote:"C-9",nombre:"Moyano, Walter Alejandro",deuda:1200000},
    {lote:"C-15",nombre:"Jasminoy, Ignacio",deuda:200000},
    {lote:"C-20",nombre:"Saponare, Jaime",deuda:200000},
    {lote:"C-31",nombre:"Caputo, Monica Maria",deuda:1200000},
    {lote:"C-32",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1200000},
    {lote:"C-33",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"C-43",nombre:"Paz, Ignacio Mario",deuda:1000000},
    {lote:"C-45",nombre:"Semorile, Alejandro Adolfo",deuda:1200000},
    {lote:"C-46",nombre:"Semorile, Alejandro Adolfo",deuda:1200000},
    {lote:"C-47",nombre:"Marquez, Graciela",deuda:0},
    {lote:"C-48",nombre:"Garat, Juan Martin",deuda:1200000},
    {lote:"C-49",nombre:"Garat, Gaston",deuda:1200000},
    {lote:"D-2",nombre:"Palpacelli, Carlos Ariel",deuda:400000},
    {lote:"D-5",nombre:"Brave, Marcelo",deuda:600000},
    {lote:"D-6",nombre:"Brave, Marcelo",deuda:600000},
    {lote:"D-11",nombre:"Ginepro, Maria Sol y Sario, Rodrigo",deuda:1200000},
    {lote:"D-20",nombre:"Walpen, Karina Rosana",deuda:0},
    {lote:"E-1",nombre:"Lansa SA",deuda:1200000},
    {lote:"E-2",nombre:"Sartori, Maria Adela",deuda:1200000},
    {lote:"E-3",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-4",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-5",nombre:"Sartori, Maria Clemencia",deuda:0},
    {lote:"E-6",nombre:"Sartori, Maria Clemencia",deuda:0},
    {lote:"E-14",nombre:"Caputo, Monica Maria",deuda:1200000},
    {lote:"E-15",nombre:"Vazquez, Roberto Gustavo",deuda:1200000},
    {lote:"E-16",nombre:"Lazaro Clauser, Alicia Ema",deuda:1200000},
    {lote:"E-17",nombre:"Nogues, Martin Alejandro",deuda:0},
    {lote:"E-18",nombre:"Gardey, Ricardo Horacio",deuda:0},
    {lote:"E-19",nombre:"Giacchino, Diego",deuda:0},
    {lote:"F-2",nombre:"Brun Alejandro y Stabile Virginia",deuda:0},
    {lote:"F-4",nombre:"Hughes, Felipe",deuda:1200000},
    {lote:"F-5",nombre:"Elizalde, Hernan",deuda:1200000},
    {lote:"F-6",nombre:"Garibaldi, Osvaldo",deuda:1200000},
    {lote:"F-7",nombre:"Leonardi, Carlos",deuda:1200000},
    {lote:"F-8",nombre:"Najo, Susana",deuda:0},
    {lote:"F-9",nombre:"Najo, Susana",deuda:0},
    {lote:"F-10",nombre:"Bitenski, Carlos Alberto",deuda:0},
    {lote:"F-11",nombre:"Stabile, Mauro",deuda:200000},
    {lote:"F-12",nombre:"Stabile, Mauro",deuda:200000},
    {lote:"F-13",nombre:"Stabile, Mauro",deuda:200000},
    {lote:"F-14",nombre:"Liberatore Diana y Rotaeche Luis",deuda:134915},
    {lote:"F-15",nombre:"Caputo, Nicolas Martin",deuda:1200000},
    {lote:"F-16",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1200000},
    {lote:"F-19",nombre:"Greco, Hugo Daniel",deuda:200000},
    {lote:"F-21",nombre:"Rotaeche, Luis Maria",deuda:134915},
    {lote:"G-1",nombre:"Regis, Pablo / Jimenez, Giselle",deuda:200000},
    {lote:"G-2",nombre:"Caputo, Nicolas Martin",deuda:1200000},
    {lote:"G-3",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"G-4",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1200000},
    {lote:"G-5",nombre:"Kirschenbaum, Hector y Veronica",deuda:1200000},
    {lote:"G-6",nombre:"Kirschenbaum, Hector y Veronica",deuda:1200000},
    {lote:"G-9",nombre:"Lopez, Fernando - Chamson, Axel",deuda:0},
    {lote:"G-10",nombre:"Lopez, Fernando y Beliera Norma - Chamson, Axel",deuda:0},
    {lote:"G-11",nombre:"Armiento de Chamson",deuda:0},
    {lote:"G-12",nombre:"Lago, Marcela",deuda:0},
    {lote:"G-13",nombre:"Gimenez Natale, M. Ines",deuda:0},
    {lote:"G-14",nombre:"Ottonello Miguel A.",deuda:0},
    {lote:"G-16",nombre:"Fragale, Guillermo",deuda:0},
    {lote:"G-17",nombre:"Imas, Luis Alberto",deuda:1200000},
    {lote:"H-1",nombre:"Facino, Ivana Carina",deuda:0},
    {lote:"H-7",nombre:"Alvarez, Francisco",deuda:1200000},
    {lote:"H-10",nombre:"Sabile, Diego Javier",deuda:200000},
    {lote:"H-12",nombre:"Paz, Ignacio Mario",deuda:200000},
    {lote:"H-13",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"H-17",nombre:"Colombo, Nicolas",deuda:0},
    {lote:"H-18",nombre:"Colombo, Nicolas",deuda:0},
    {lote:"I-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"I-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:1200000},
    {lote:"I-3",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:1200000},
    {lote:"I-4",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:1200000},
    {lote:"I-6",nombre:"Thibaud, Maximo Pedro",deuda:1200000},
    {lote:"I-7",nombre:"Thibaud, Maximo Pedro",deuda:1200000},
    {lote:"I-10",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"I-11",nombre:"Imas, Luis Alberto",deuda:1200000},
    {lote:"I-12",nombre:"Tutina SA",deuda:0},
    {lote:"I-13",nombre:"Isabella, Diego",deuda:0},
    {lote:"I-15",nombre:"Valle, Oscar Raul y Marina",deuda:0},
    {lote:"I-16",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"I-17",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"I-18",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"J-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"J-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"J-4",nombre:"Novillo Almada, Facundo",deuda:0},
    {lote:"J-5",nombre:"Tutina SA",deuda:0},
    {lote:"J-6",nombre:"Isabella, Sebastian",deuda:0},
    {lote:"J-7",nombre:"Cazenave, Bernardo y Fernandez Nogues, Maria G.",deuda:1200000},
    {lote:"J-8",nombre:"Morales, Adriana Marcela",deuda:0},
    {lote:"J-10",nombre:"Gioviazzo, Laura",deuda:1200000},
    {lote:"J-11",nombre:"Palpacelli, Carlos Ariel",deuda:400000},
    {lote:"K-1",nombre:"Vaca, Mario Gustavo",deuda:1200000},
    {lote:"K-2",nombre:"Acuña, Hector Javier",deuda:0},
    {lote:"K-3",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1200000},
    {lote:"K-4",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"K-6",nombre:"Salaberry de Escayola, Virginia",deuda:200000},
    {lote:"K-7",nombre:"Salaberry de Escayola, Virginia",deuda:200000},
    {lote:"K-8",nombre:"Wilson, Ines del Campo",deuda:1200000},
    {lote:"L-1",nombre:"Brun M. Josefina y Brun Tomas",deuda:0},
    {lote:"L-8",nombre:"Brave, Marcelo",deuda:600000},
    {lote:"L-9",nombre:"Brave, Marcelo",deuda:600000},
    {lote:"L-10",nombre:"Imas, Luis Alberto",deuda:1200000},
    {lote:"L-11",nombre:"Imas, Luis Alberto",deuda:1200000},
    {lote:"L-12",nombre:"Papacelli, Carlos Ariel",deuda:400000},
    {lote:"L-14",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"M-1",nombre:"Lopez, Fernando y Beleira, Norma Beatriz",deuda:0},
    {lote:"M-2",nombre:"Palla Federico y Manzelli Natacha",deuda:0},
    {lote:"M-4",nombre:"Letang, Gabriel Dario",deuda:0},
    {lote:"M-5",nombre:"Woinilowicz, Jorge Eduardo",deuda:1200000},
    {lote:"M-6",nombre:"Garcia, Carlos Alberto",deuda:1200000},
    {lote:"M-12",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"M-13",nombre:"Vazquez, Roberto Gustavo",deuda:1200000},
    {lote:"M-14",nombre:"Caputo, Nicolas Martin",deuda:1200000},
    {lote:"M-15",nombre:"Papacelli, Carlos Ariel",deuda:400000},
    {lote:"M-16",nombre:"Papacelli, Carlos Ariel",deuda:400000},
    {lote:"M-17",nombre:"Papacelli, Carlos Ariel",deuda:400000},
    {lote:"N-6",nombre:"Coffey, Santiago Eduardo",deuda:1200000},
    {lote:"N-8",nombre:"Fidel, Sara",deuda:0},
    {lote:"N-9",nombre:"Chamson, Axel",deuda:0},
    {lote:"N-11",nombre:"Jasminoy, Ignacio",deuda:200000},
    {lote:"N-12",nombre:"Jasminoy, Hector Iseo",deuda:200000},
    {lote:"N-14",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"N-15",nombre:"Villavicencio, Juan Martin",deuda:1200000},
    {lote:"O-3",nombre:"Calderon Oña, Juan Carlos",deuda:0},
    {lote:"O-4",nombre:"Tello, German",deuda:0},
    {lote:"O-5",nombre:"Goldschtein, Javier",deuda:100000},
    {lote:"O-6",nombre:"Diaz, Paula Mariana",deuda:1200000},
    {lote:"O-7",nombre:"Weiss, Vernon Roy",deuda:0},
    {lote:"O-8",nombre:"Bunge, Diego",deuda:0},
    {lote:"Q-2",nombre:"Segovia, Diego",deuda:600000},
    {lote:"Q-4",nombre:"Casaux Alsina, Santiago",deuda:0},
    {lote:"Q-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1200000},
    {lote:"Q-57",nombre:"Garibaldi, Osvaldo",deuda:1200000},
    {lote:"Y-9",nombre:"Garat de Langhe, Maximo",deuda:0},
    {lote:"Y-11",nombre:"Candiotti, Florencia",deuda:0},
    {lote:"Y-22",nombre:"Sojo, Ernesto Tomas",deuda:1200000},
    {lote:"Y-25",nombre:"Caputo, Monica Maria",deuda:1200000},
    {lote:"Y-26",nombre:"Vazquez, Roberto Gustavo",deuda:1200000},
    {lote:"Y-27",nombre:"Malvicchini, Enrique Francisco",deuda:200000},
    {lote:"Y-28",nombre:"Acevedo de Lucchia Puig, Florencia",deuda:1200000},
    {lote:"Y-29",nombre:"Bunge, Diego",deuda:1200000},
    {lote:"Y-30",nombre:"Woinilowicz, Jorge Eduardo",deuda:1200000},
    {lote:"Y-32",nombre:"Blanco, Jorge Osvaldo",deuda:0},
    {lote:"Y-35",nombre:"Barciela, Norberto y Gambin, Graciela",deuda:1200000},
    {lote:"Y-36",nombre:"Alvarez, Francisco",deuda:1200000},
    {lote:"Y-37",nombre:"Pujol, Flavio Luis",deuda:1200000},
    {lote:"Y-38",nombre:"Puletti, Alberto",deuda:0},
    {lote:"Y-39",nombre:"Aguilera, Omar Ariel",deuda:200000},
    {lote:"Z-24",nombre:"Noseda, Claudia Maria Josefina",deuda:1200000},
    {lote:"Z-28",nombre:"Caputo, Nicolas Martin",deuda:1200000},
    {lote:"Z-29",nombre:"Caputo, Nicolas Martin",deuda:1200000},
    {lote:"Z-30",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1200000},
    {lote:"Z-31",nombre:"Caputo, Nicolas Martin",deuda:1200000},
    {lote:"Z-32",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"Z-39",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"AC-2",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-3",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-4",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-5",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-6",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-15",nombre:"Vazquez, Roberto Gustavo",deuda:1200000},
    {lote:"AC-16",nombre:"Caputo, Jose Luis",deuda:1200000},
    {lote:"AC-17",nombre:"Caputo, Monica Maria",deuda:1200000},
    {lote:"AD-3",nombre:"Loybaco SA - Horacio Lanusse",deuda:1200000},
    {lote:"AD-4",nombre:"Saponare, Pablo",deuda:1200000},
    {lote:"AD-5",nombre:"Flucks, Gladys Mariana",deuda:1200000},
    {lote:"AD-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1200000},
    {lote:"AD-8",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1200000},
    {lote:"AD-9",nombre:"Caputo, Nicolas Martin",deuda:1200000},
    {lote:"AE-3",nombre:"Najo, Susana",deuda:0},
    {lote:"AE-4",nombre:"Kosacoff, Bernardo",deuda:1200000}
  ]
};

var CC_AGO26 = {
  periodo:'Agosto 2026',
  lotes:[
    {lote:"A-1",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"A-2",nombre:"Aldanondo, Matias",deuda:0},
    {lote:"A-10",nombre:"Palpacelli, Carlos Ariel",deuda:516250},
    {lote:"A-11",nombre:"Papacelli, Carlos Ariel",deuda:516250},
    {lote:"A-12",nombre:"Papacelli, Carlos Ariel",deuda:516250},
    {lote:"A-15",nombre:"Caputo, Nicolas Martin",deuda:1642845},
    {lote:"A-16",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"A-17",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1642845},
    {lote:"A-25",nombre:"Rossi, Marclo y Erut M. de los Angeles",deuda:1642845},
    {lote:"A-26",nombre:"Rojas, Eva Celina y Luis Pastore",deuda:0},
    {lote:"A-29",nombre:"Izbisky, Mario Arian",deuda:1642845},
    {lote:"A-32",nombre:"Gagliardo, Renato Lorenzo",deuda:1642845},
    {lote:"A-33",nombre:"Gagliardo, Ruben Diego",deuda:1642845},
    {lote:"A-36",nombre:"Woinilowicz, Jorge Eduardo",deuda:1642845},
    {lote:"B-1",nombre:"Quintana, Juan Manuel",deuda:0},
    {lote:"B-2",nombre:"Beloli, Hugo Eduardo Claudio",deuda:759581},
    {lote:"B-3",nombre:"Colombo Nicolas",deuda:208000},
    {lote:"B-7",nombre:"Papacelli, Carlos Ariel",deuda:516250},
    {lote:"B-8",nombre:"Fernandez, Ricardo",deuda:0},
    {lote:"B-9",nombre:"Papacelli, Carlos Ariel",deuda:516250},
    {lote:"B-10",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-11",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-12",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-13",nombre:"Cacios, Jorge Jose Eduardo",deuda:0},
    {lote:"B-15",nombre:"Verardo, Maria Laura",deuda:1642845},
    {lote:"B-16",nombre:"Villamayor Figueroa, Julio",deuda:0},
    {lote:"B-19",nombre:"Bivort, Marcela",deuda:1642845},
    {lote:"B-20",nombre:"Baldini, Camilo",deuda:1642845},
    {lote:"C-4",nombre:"Bardas Jorge Eduardo y Castellarin Gladys",deuda:0},
    {lote:"C-7",nombre:"Elizalde, Hernan Ricardo",deuda:1642845},
    {lote:"C-8",nombre:"Goldaracena, Isabel Maria",deuda:1642845},
    {lote:"C-9",nombre:"Moyano, Walter Alejandro",deuda:1642845},
    {lote:"C-15",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"C-20",nombre:"Saponare, Jaime",deuda:1642845},
    {lote:"C-31",nombre:"Caputo, Monica Maria",deuda:1642845},
    {lote:"C-32",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1642845},
    {lote:"C-33",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"C-43",nombre:"Paz, Ignacio Mario",deuda:1209872},
    {lote:"C-45",nombre:"Semorile, Alejandro Adolfo",deuda:1642845},
    {lote:"C-46",nombre:"Semorile, Alejandro Adolfo",deuda:1642845},
    {lote:"C-47",nombre:"Marquez, Graciela",deuda:0},
    {lote:"C-48",nombre:"Garat, Juan Martin",deuda:1434845},
    {lote:"C-49",nombre:"Garat, Gaston",deuda:1434845},
    {lote:"D-2",nombre:"Palpacelli, Carlos Ariel",deuda:516250},
    {lote:"D-5",nombre:"Brave, Marcelo",deuda:759581},
    {lote:"D-6",nombre:"Brave, Marcelo",deuda:759581},
    {lote:"D-11",nombre:"Ginepro, Maria Sol y Sario, Rodrigo",deuda:1642845},
    {lote:"D-20",nombre:"Walpen, Karina Rosana",deuda:0},
    {lote:"E-1",nombre:"Lansa SA",deuda:1642845},
    {lote:"E-2",nombre:"Sartori, Maria Adela",deuda:1642845},
    {lote:"E-3",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-4",nombre:"Lastra, Patricio",deuda:208000},
    {lote:"E-5",nombre:"Sartori, Maria Clemencia",deuda:0},
    {lote:"E-6",nombre:"Sartori, Maria Clemencia",deuda:0},
    {lote:"E-14",nombre:"Caputo, Monica Maria",deuda:1642845},
    {lote:"E-15",nombre:"Vazquez, Roberto Gustavo",deuda:1642845},
    {lote:"E-16",nombre:"Lazaro Clauser, Alicia Ema",deuda:1642845},
    {lote:"E-17",nombre:"Nogues, Martin Alejandro",deuda:0},
    {lote:"E-18",nombre:"Gardey, Ricardo Horacio",deuda:0},
    {lote:"E-19",nombre:"Giacchino, Diego",deuda:208000},
    {lote:"F-2",nombre:"Brun Alejandro y Stabile Virginia",deuda:0},
    {lote:"F-4",nombre:"Hughes, Felipe",deuda:1642845},
    {lote:"F-5",nombre:"Elizalde, Hernan",deuda:1642845},
    {lote:"F-6",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"F-7",nombre:"Leonardi, Carlos",deuda:1642845},
    {lote:"F-8",nombre:"Najo, Susana",deuda:0},
    {lote:"F-9",nombre:"Najo, Susana",deuda:0},
    {lote:"F-10",nombre:"Bitenski, Carlos Alberto",deuda:1642845},
    {lote:"F-11",nombre:"Stabile, Mauro",deuda:263186},
    {lote:"F-12",nombre:"Stabile, Mauro",deuda:263186},
    {lote:"F-13",nombre:"Stabile, Mauro",deuda:263186},
    {lote:"F-14",nombre:"Liberatore Diana y Rotaeche Luis",deuda:0},
    {lote:"F-15",nombre:"Caputo, Nicolas Martin",deuda:1642845},
    {lote:"F-16",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1642845},
    {lote:"F-19",nombre:"Greco, Hugo Daniel",deuda:0},
    {lote:"F-21",nombre:"Rotaeche, Luis Maria",deuda:0},
    {lote:"G-1",nombre:"Regis, Pablo / Jimenez, Giselle",deuda:0},
    {lote:"G-2",nombre:"Caputo, Nicolas Martin",deuda:1642845},
    {lote:"G-3",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"G-4",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1642845},
    {lote:"G-5",nombre:"Kirschenbaum, Hector y Veronica",deuda:1642845},
    {lote:"G-6",nombre:"Kirschenbaum, Hector y Veronica",deuda:1642845},
    {lote:"G-9",nombre:"Lopez, Fernando - Chamson, Axel",deuda:0},
    {lote:"G-10",nombre:"Lopez, Fernando y Beleira, Norma - Chamson, Axel",deuda:0},
    {lote:"G-11",nombre:"Armiento de Chamson",deuda:0},
    {lote:"G-12",nombre:"Lago, Marcela",deuda:0},
    {lote:"G-13",nombre:"Gimenez Natale, M. Ines",deuda:0},
    {lote:"G-14",nombre:"Ottonello, Miguel A.",deuda:0},
    {lote:"G-16",nombre:"Fragale, Guillermo",deuda:0},
    {lote:"G-17",nombre:"Imas, Luis Alberto",deuda:1434845},
    {lote:"H-1",nombre:"Facino, Ivana Carina",deuda:208000},
    {lote:"H-7",nombre:"Alvarez, Francisco",deuda:1642845},
    {lote:"H-10",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"H-12",nombre:"Paz, Ignacio Mario",deuda:0},
    {lote:"H-13",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"H-17",nombre:"Colombo, Nicolas",deuda:216320},
    {lote:"H-18",nombre:"Colombo, Nicolas",deuda:208000},
    {lote:"I-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"I-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:1642845},
    {lote:"I-3",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:1642845},
    {lote:"I-4",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:1642845},
    {lote:"I-6",nombre:"Thibaud, Maximo Pedro",deuda:1642845},
    {lote:"I-7",nombre:"Thibaud, Maximo Pedro",deuda:1642845},
    {lote:"I-10",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"I-11",nombre:"Imas, Luis Alberto",deuda:918595},
    {lote:"I-12",nombre:"Tutina SA",deuda:0},
    {lote:"I-13",nombre:"Isabella, Diego",deuda:0},
    {lote:"I-15",nombre:"Valle, Oscar Raul y Marina",deuda:0},
    {lote:"I-16",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"I-17",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"I-18",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"J-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"J-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:0},
    {lote:"J-4",nombre:"Novillo Almada, Facundo",deuda:0},
    {lote:"J-5",nombre:"Tutina SA",deuda:0},
    {lote:"J-6",nombre:"Isabella, Sebastian",deuda:0},
    {lote:"J-7",nombre:"Cazenave, Bernardo y Fernandez Nogues, Maria G.",deuda:1642845},
    {lote:"J-8",nombre:"Morales, Adriana Marcela",deuda:0},
    {lote:"J-10",nombre:"Gioviazzo, Laura",deuda:1642845},
    {lote:"J-11",nombre:"Palpacelli, Carlos Ariel",deuda:516250},
    {lote:"K-1",nombre:"Vaca, Mario Gustavo",deuda:1642845},
    {lote:"K-2",nombre:"Acuña, Hector Javier",deuda:0},
    {lote:"K-3",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1642845},
    {lote:"K-4",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"K-6",nombre:"Salaberry de Escayola, Virginia",deuda:0},
    {lote:"K-7",nombre:"Salaberry de Escayola, Virginia",deuda:0},
    {lote:"K-8",nombre:"Wilson, Ines del Campo",deuda:1642845},
    {lote:"L-1",nombre:"Brun M. Josefina y Brun Tomas",deuda:0},
    {lote:"L-8",nombre:"Brave, Marcelo",deuda:759581},
    {lote:"L-9",nombre:"Brave, Marcelo",deuda:759581},
    {lote:"L-10",nombre:"Imas, Luis Alberto",deuda:1642845},
    {lote:"L-11",nombre:"Imas, Luis Alberto",deuda:1642845},
    {lote:"L-12",nombre:"Papacelli, Carlos Ariel",deuda:516250},
    {lote:"L-14",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"M-1",nombre:"Lopez, Fernando y Beleira, Norma Beatriz",deuda:0},
    {lote:"M-2",nombre:"Palla Federico y Manzelli Natacha",deuda:0},
    {lote:"M-4",nombre:"Letang, Gabriel Dario",deuda:0},
    {lote:"M-5",nombre:"Woinilowicz, Jorge Eduardo",deuda:1642845},
    {lote:"M-6",nombre:"Garcia, Carlos Alberto",deuda:1642845},
    {lote:"M-12",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"M-13",nombre:"Vazquez, Roberto Gustavo",deuda:1642845},
    {lote:"M-14",nombre:"Caputo, Nicolas Martin",deuda:1642845},
    {lote:"M-15",nombre:"Papacelli, Carlos Ariel",deuda:516250},
    {lote:"M-16",nombre:"Papacelli, Carlos Ariel",deuda:516250},
    {lote:"M-17",nombre:"Papacelli, Carlos Ariel",deuda:516250},
    {lote:"N-6",nombre:"Coffey, Santiago Eduardo",deuda:1642845},
    {lote:"N-8",nombre:"Fidel, Sara",deuda:0},
    {lote:"N-9",nombre:"Chamson, Axel",deuda:0},
    {lote:"N-11",nombre:"Jasminoy, Ignacio",deuda:216320},
    {lote:"N-12",nombre:"Jasminoy, Hector Iseo",deuda:216320},
    {lote:"N-14",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"N-15",nombre:"Villavicencio, Juan Martin",deuda:1642845},
    {lote:"O-3",nombre:"Calderon Oña, Juan Carlos",deuda:0},
    {lote:"O-4",nombre:"Tello, German",deuda:0},
    {lote:"O-5",nombre:"Goldschtein, Javier",deuda:339593},
    {lote:"O-6",nombre:"Diaz, Paula Mariana",deuda:1642845},
    {lote:"O-7",nombre:"Weiss, Vernon Roy",deuda:0},
    {lote:"O-8",nombre:"Bunge, Diego",deuda:1642845},
    {lote:"Q-2",nombre:"Segovia, Diego",deuda:0},
    {lote:"Q-4",nombre:"Casaux Alsina, Santiago",deuda:0},
    {lote:"Q-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1642845},
    {lote:"Q-57",nombre:"Garibaldi, Osvaldo",deuda:1434845},
    {lote:"Y-9",nombre:"Garat de Langhe, Maximo",deuda:0},
    {lote:"Y-11",nombre:"Candiotti, Florencia",deuda:0},
    {lote:"Y-22",nombre:"Sojo, Ernesto Tomas",deuda:1642845},
    {lote:"Y-25",nombre:"Caputo, Monica Maria",deuda:1642845},
    {lote:"Y-26",nombre:"Vazquez, Roberto Gustavo",deuda:1642845},
    {lote:"Y-27",nombre:"Malvicchini, Enrique Francisco",deuda:0},
    {lote:"Y-28",nombre:"Acevedo de Lucchia Puig, Florencia",deuda:1642845},
    {lote:"Y-29",nombre:"Bunge, Diego",deuda:1642845},
    {lote:"Y-30",nombre:"Woinilowicz, Jorge Eduardo",deuda:1642845},
    {lote:"Y-32",nombre:"Blanco, Jorge Osvaldo",deuda:0},
    {lote:"Y-35",nombre:"Barciela, Norberto y Gambin, Graciela",deuda:1642845},
    {lote:"Y-36",nombre:"Alvarez, Francisco",deuda:1642845},
    {lote:"Y-37",nombre:"Pujol, Flavio Luis",deuda:1642845},
    {lote:"Y-38",nombre:"Puletti, Alberto",deuda:0},
    {lote:"Y-39",nombre:"Aguilera, Omar Ariel",deuda:216320},
    {lote:"Z-24",nombre:"Noseda, Claudia Maria Josefina",deuda:1642845},
    {lote:"Z-28",nombre:"Caputo, Nicolas Martin",deuda:1642845},
    {lote:"Z-29",nombre:"Caputo, Nicolas Martin",deuda:1642845},
    {lote:"Z-30",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1642845},
    {lote:"Z-31",nombre:"Caputo, Nicolas Martin",deuda:1642845},
    {lote:"Z-32",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"Z-39",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"AC-2",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-3",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-4",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-5",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-6",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-15",nombre:"Vazquez, Roberto Gustavo",deuda:1642845},
    {lote:"AC-16",nombre:"Caputo, Jose Luis",deuda:1642845},
    {lote:"AC-17",nombre:"Caputo, Monica Maria",deuda:1642845},
    {lote:"AD-3",nombre:"Loybaco SA - Horacio Lanusse",deuda:1642845},
    {lote:"AD-4",nombre:"Saponare, Pablo",deuda:1642845},
    {lote:"AD-5",nombre:"Flucks, Gladys Mariana",deuda:1642845},
    {lote:"AD-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1642845},
    {lote:"AD-8",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1642845},
    {lote:"AD-9",nombre:"Caputo, Nicolas Martin",deuda:1642845},
    {lote:"AE-3",nombre:"Najo, Susana",deuda:0}
  ]
};

var CC_DIC26 = {
  periodo:'Diciembre 2026',
  alDiaPDF:77,
  conDeudaPDF:117,
  lotes:[
    {lote:"A-1",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"A-2",nombre:"Aldanondo, Matias",deuda:0},
    {lote:"A-10",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"A-11",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"A-12",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"A-15",nombre:"Caputo, Nicolas Martin",deuda:3246793},
    {lote:"A-16",nombre:"Caputo, Jose Luis",deuda:3246793},
    {lote:"A-17",nombre:"Caputo, Jorge Antonio Nicolas",deuda:3246793},
    {lote:"A-25",nombre:"Rossi, Marclo y Erut M. de los Angeles",deuda:0},
    {lote:"A-26",nombre:"Rojas, Eva Celina y Luis Pastore",deuda:0},
    {lote:"A-29",nombre:"Izbisky, Mario Arian",deuda:3246793},
    {lote:"A-32",nombre:"Gagliardo, Renato Lorenzo",deuda:3246793},
    {lote:"A-33",nombre:"Gagliardo, Ruben Diego",deuda:3246793},
    {lote:"A-36",nombre:"Woinilowicz, Jorge Eduardo",deuda:0},
    {lote:"B-1",nombre:"Quintana, Juan Manuel",deuda:0},
    {lote:"B-2",nombre:"Beloli, Hugo Claudio",deuda:1525082},
    {lote:"B-3",nombre:"Colombo Nicolas",deuda:312000},
    {lote:"B-7",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"B-8",nombre:"Fredes, Alcides",deuda:0},
    {lote:"B-9",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"B-10",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-11",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-12",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-13",nombre:"Cacios, Jorge Jose Eduardo",deuda:0},
    {lote:"B-15",nombre:"Verardo, Maria Laura",deuda:3246793},
    {lote:"B-19",nombre:"Bivort, Marcela",deuda:3246793},
    {lote:"B-20",nombre:"Baldini, Camilo",deuda:3246793},
    {lote:"C-4",nombre:"Bardas Jorgue Eduardo y Casterllarin Gladys",deuda:0},
    {lote:"C-9",nombre:"Moyano, Walter Alejandro",deuda:3246793},
    {lote:"C-15",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"C-20",nombre:"Saponare, Jaime",deuda:3246793},
    {lote:"C-31",nombre:"Caputo, Monica Maria",deuda:3246793},
    {lote:"C-32",nombre:"Caputo, Jorge Antonio Nicolas",deuda:3246793},
    {lote:"C-33",nombre:"Caputo, Jose Luis",deuda:3246793},
    {lote:"C-43",nombre:"Paz, Ignacio Mario",deuda:2506305},
    {lote:"C-45",nombre:"Semorile, Alejandro Adolfo",deuda:3246793},
    {lote:"C-46",nombre:"Semorile, Alejandro Adolfo",deuda:3246793},
    {lote:"C-47",nombre:"Marquez, Graciela",deuda:0},
    {lote:"C-48",nombre:"Garat, Juan Martin",deuda:3003463},
    {lote:"C-49",nombre:"Garat, Gaston",deuda:3003463},
    {lote:"D-2",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"D-5",nombre:"Brave. Marcelo",deuda:1525082},
    {lote:"D-6",nombre:"Brave. Marcelo",deuda:1525082},
    {lote:"D-11",nombre:"Ginepro, Maria Sol y Sario, Rodrigo",deuda:3246793},
    {lote:"D-20",nombre:"Walpen, Karina Rosana",deuda:0},
    {lote:"E-1",nombre:"Lansa SA",deuda:2600000},
    {lote:"E-2",nombre:"Sartori, Maria Adela",deuda:636480},
    {lote:"E-3",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-4",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-5",nombre:"Sartori, Maria Clemencia",deuda:108160},
    {lote:"E-6",nombre:"Sartori, Maria Clemencia",deuda:108160},
    {lote:"E-14",nombre:"Caputo, Monica Maria",deuda:3246793},
    {lote:"E-15",nombre:"Vazquez, Roberto Gustavo",deuda:3246793},
    {lote:"E-16",nombre:"Lazaro Clauser, Alicia Ema",deuda:3246793},
    {lote:"E-17",nombre:"Nogues, Martin Alejandro",deuda:0},
    {lote:"E-18",nombre:"Gardey, Ricardo Horacio",deuda:0},
    {lote:"E-19",nombre:"Giacchino, Diego",deuda:0},
    {lote:"F-2",nombre:"Brun Alejandro y Stabile Virginia",deuda:0},
    {lote:"F-4",nombre:"Hughes, Felipe",deuda:3246793},
    {lote:"F-5",nombre:"Elizalde, Hernan",deuda:3246793},
    {lote:"F-6",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"F-7",nombre:"Leonardi, Carlos",deuda:3246793},
    {lote:"F-8",nombre:"Najo, Susana",deuda:0},
    {lote:"F-9",nombre:"Najo, Susana",deuda:0},
    {lote:"F-10",nombre:"Bitenski, Carlos Alterto",deuda:0},
    {lote:"F-11",nombre:"Stabile, Mauro",deuda:492659},
    {lote:"F-12",nombre:"Stabile, Mauro",deuda:492659},
    {lote:"F-13",nombre:"Stabile, Mauro",deuda:492659},
    {lote:"F-14",nombre:"Liberatore Diana y Rotaeche Luis",deuda:0},
    {lote:"F-15",nombre:"Caputo, Nicolas Martin",deuda:3246793},
    {lote:"F-16",nombre:"Caputo, Jorge Antonio Nicolas",deuda:3246793},
    {lote:"F-19",nombre:"Greco, Hugo Daniel",deuda:312000},
    {lote:"F-21",nombre:"Rotaeche, Luis Maria",deuda:0},
    {lote:"G-1",nombre:"Regis, Pablo / Jimenez, Giselle",deuda:1354096},
    {lote:"G-2",nombre:"Caputo, Nicolas Martin",deuda:3246793},
    {lote:"G-3",nombre:"Caputo, Jose Luis",deuda:3246793},
    {lote:"G-4",nombre:"Caputo, Jorge Antonio Nicolas",deuda:3246793},
    {lote:"G-5",nombre:"Kirschenbaum, Hector y Veronica",deuda:3246793},
    {lote:"G-6",nombre:"Kirschenbaum, Hector y Veronica",deuda:3246793},
    {lote:"G-9",nombre:"Lopez, Fernando - Chamson, Axel",deuda:0},
    {lote:"G-10",nombre:"Lopez, Fernando y Beliera Norma - Chamson, Axel",deuda:0},
    {lote:"G-11",nombre:"Armiento de Chamson,",deuda:0},
    {lote:"G-12",nombre:"Lago, Marcela",deuda:1324897},
    {lote:"G-13",nombre:"Gimenez Natale, M. Ines",deuda:0},
    {lote:"G-14",nombre:"Ottonello Miguel A.",deuda:0},
    {lote:"G-16",nombre:"Fragale, Guillermo",deuda:0},
    {lote:"G-17",nombre:"Imas, Luis Alberto",deuda:1695155},
    {lote:"H-1",nombre:"Facino, Ivana Carina",deuda:312000},
    {lote:"H-7",nombre:"Alvarez, Francisco",deuda:3246793},
    {lote:"H-10",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"H-12",nombre:"Paz, Ignacio Mario",deuda:1109283},
    {lote:"H-13",nombre:"Graziano, Gabriel",deuda:324480},
    {lote:"H-17",nombre:"Colombo, Nicolas",deuda:312000},
    {lote:"H-18",nombre:"Colombo, Nicolas",deuda:312000},
    {lote:"I-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:108160},
    {lote:"I-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:3246793},
    {lote:"I-3",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:3246793},
    {lote:"I-4",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:3246793},
    {lote:"I-6",nombre:"Thibaud, Maximo Pedro",deuda:3246793},
    {lote:"I-7",nombre:"Thibaud, Maximo Pedro",deuda:3246793},
    {lote:"I-10",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"I-11",nombre:"Imas, Luis Alberto",deuda:1695155},
    {lote:"I-12",nombre:"Tutina SA",deuda:0},
    {lote:"I-13",nombre:"Isabella, Diego",deuda:0},
    {lote:"I-15",nombre:"Valle, Oscar Raul y Marina",deuda:0},
    {lote:"I-16",nombre:"Caputo, Jose Luis",deuda:3246793},
    {lote:"I-17",nombre:"Caputo, Jose Luis",deuda:3246793},
    {lote:"I-18",nombre:"Caputo, Jose Luis",deuda:3246793},
    {lote:"J-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:108160},
    {lote:"J-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:108160},
    {lote:"J-4",nombre:"Novillo Almada, Facundo",deuda:116986},
    {lote:"J-5",nombre:"Tutina SA",deuda:0},
    {lote:"J-6",nombre:"Isabella, Sebastian",deuda:0},
    {lote:"J-7",nombre:"Cazenave, Bernardo y Fernandez Nogues, Maria G.",deuda:3246793},
    {lote:"J-8",nombre:"Morales, Adriana Marcela",deuda:0},
    {lote:"J-10",nombre:"Gioviazzo, Laura",deuda:3246793},
    {lote:"J-11",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"K-1",nombre:"Vaca, Mario Gustavo",deuda:3246793},
    {lote:"K-2",nombre:"Acuña, Hector Javier",deuda:0},
    {lote:"K-3",nombre:"Caputo, Jorge Antonio Nicolas",deuda:3246793},
    {lote:"K-4",nombre:"Caputo, Jose Luis",deuda:3246793},
    {lote:"K-6",nombre:"Salaberry de Escayola, Virginia",deuda:0},
    {lote:"K-7",nombre:"Salaberry de Escayola, Virginia",deuda:0},
    {lote:"K-8",nombre:"Wilson, Ines del Campo",deuda:3246793},
    {lote:"L-1",nombre:"Brun M. Josefina y Brun Tomas",deuda:0},
    {lote:"L-8",nombre:"Brave. Marcelo",deuda:1525082},
    {lote:"L-9",nombre:"Brave. Marcelo",deuda:1525082},
    {lote:"L-12",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"L-14",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"M-1",nombre:"Lopez, Fernando y Beleira, Norma Beatriz",deuda:0},
    {lote:"M-2",nombre:"Palla Federico y Manzelli Natacha",deuda:0},
    {lote:"M-4",nombre:"Letang, Gabriel Dario",deuda:0},
    {lote:"M-5",nombre:"Woinilowicz, Jorge Eduardo",deuda:0},
    {lote:"M-6",nombre:"Garcia, Carlos Alberto",deuda:0},
    {lote:"M-12",nombre:"Caputo, Jose Luis",deuda:1623397},
    {lote:"M-13",nombre:"Vazquez, Roberto Gustavo",deuda:1623397},
    {lote:"M-14",nombre:"Caputo, Nicolas Martin",deuda:1623397},
    {lote:"M-15",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"M-16",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"M-17",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"N-6",nombre:"Coffey, Santiago Eduardo",deuda:3246793},
    {lote:"N-8",nombre:"Fidel, Sara",deuda:312000},
    {lote:"N-9",nombre:"Chamson, Axel",deuda:0},
    {lote:"N-11",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"N-12",nombre:"Jasminoy, Hector Iseo",deuda:0},
    {lote:"N-14",nombre:"Graziano, Gabriel",deuda:324480},
    {lote:"N-15",nombre:"Villavicencio, Juan Martin",deuda:3246793},
    {lote:"O-3",nombre:"Calderon Oña, Juan Carlos",deuda:0},
    {lote:"O-4",nombre:"Tello, German",deuda:662448},
    {lote:"O-5",nombre:"Goldschtein, Javier",deuda:1388069},
    {lote:"O-6",nombre:"Diaz, Paula Mariana",deuda:3246793},
    {lote:"O-7",nombre:"Weiss, Vernon Roy",deuda:0},
    {lote:"O-8",nombre:"Bunge, Diego",deuda:3246793},
    {lote:"Q-2",nombre:"Segovia, Diego",deuda:973939},
    {lote:"Q-4",nombre:"Casaux Alsina, Santiago",deuda:0},
    {lote:"Q-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:3246793},
    {lote:"Q-57",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"Y-9",nombre:"Garat de Langhe, Maximo",deuda:0},
    {lote:"Y-11",nombre:"Candiotti, Florencia",deuda:0},
    {lote:"Y-22",nombre:"Vilariño, Maria",deuda:0},
    {lote:"Y-24",nombre:"Caputo, Nicolas Martin",deuda:1623397},
    {lote:"Y-25",nombre:"Caputo, Monica Maria",deuda:1623397},
    {lote:"Y-26",nombre:"Vazquez, Roberto Gustavo",deuda:1623397},
    {lote:"Y-27",nombre:"Malvicchini, Enrique Francisco",deuda:0},
    {lote:"Y-28",nombre:"Acevedo de Luchia Puig, Florencia",deuda:1623397},
    {lote:"Y-29",nombre:"Bunge, Diego",deuda:1623397},
    {lote:"Y-30",nombre:"Woinilowicz, Jorge Eduardo",deuda:0},
    {lote:"Y-32",nombre:"Blanco, Jorge Osvaldo",deuda:0},
    {lote:"Y-36",nombre:"Alvarez, Francisco",deuda:3246793},
    {lote:"Y-37",nombre:"Pujol, Flavio Luis",deuda:3246793},
    {lote:"Y-38",nombre:"Puletti, Alberto",deuda:0},
    {lote:"Y-39",nombre:"Aguilera, Omar Ariel",deuda:973939},
    {lote:"Z-24",nombre:"Noseda, Claudia Maria Josefina",deuda:1623397},
    {lote:"Z-28",nombre:"Caputo, Nicolas Martin",deuda:1623397},
    {lote:"Z-29",nombre:"Caputo, Nicolas Martin",deuda:1623397},
    {lote:"Z-30",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1623397},
    {lote:"Z-31",nombre:"Caputo, Nicolas Martin",deuda:1623397},
    {lote:"Z-32",nombre:"Caputo, Jose Luis",deuda:1623397},
    {lote:"Z-39",nombre:"Caputo, Jose Luis",deuda:1623397},
    {lote:"AC-2",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:636480},
    {lote:"AC-3",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:636480},
    {lote:"AC-4",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:636480},
    {lote:"AC-5",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:636480},
    {lote:"AC-6",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:636480},
    {lote:"AC-15",nombre:"Vazquez, Roberto Gustavo",deuda:1623397},
    {lote:"AC-16",nombre:"Caputo, Jose Luis",deuda:1623397},
    {lote:"AC-17",nombre:"Caputo, Monica Maria",deuda:1623397},
    {lote:"AD-3",nombre:"Loybaco SA - Horacio lanusse",deuda:1300000},
    {lote:"AD-4",nombre:"Saponare, Pablo",deuda:1623397},
    {lote:"AD-5",nombre:"Flucks, Gladys Mariana",deuda:1623397},
    {lote:"AD-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1623397},
    {lote:"AD-8",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1623397},
    {lote:"AD-9",nombre:"Caputo, Nicolas Martin",deuda:1623397},
    {lote:"AE-3",nombre:"Najo, Susana",deuda:0}
  ]
};

var CC_NOV26 = {
  periodo:'Noviembre 2026',
  alDiaPDF:73,
  conDeudaPDF:121,
  lotes:[
    {lote:"A-1",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"A-2",nombre:"Aldanondo, Matias",deuda:0},
    {lote:"A-10",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"A-11",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"A-12",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"A-15",nombre:"Caputo, Nicolas Martin",deuda:2821917},
    {lote:"A-16",nombre:"Caputo, Jose Luis",deuda:2821917},
    {lote:"A-17",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2821917},
    {lote:"A-25",nombre:"Rossi, Marclo y Erut M. de los Angeles",deuda:0},
    {lote:"A-26",nombre:"Rojas, Eva Celina y Luis Pastore",deuda:0},
    {lote:"A-29",nombre:"Izbisky, Mario Arian",deuda:2821917},
    {lote:"A-32",nombre:"Gagliardo, Renato Lorenzo",deuda:2821917},
    {lote:"A-33",nombre:"Gagliardo, Ruben Diego",deuda:2821917},
    {lote:"A-36",nombre:"Woinilowicz, Jorge Eduardo",deuda:2821917},
    {lote:"B-1",nombre:"Quintana, Juan Manuel",deuda:337459},
    {lote:"B-2",nombre:"Beloli, Hugo Claudio",deuda:1166425},
    {lote:"B-3",nombre:"Colombo Nicolas",deuda:636480},
    {lote:"B-7",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"B-8",nombre:"Fredes, Alcides",deuda:0},
    {lote:"B-9",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"B-10",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-11",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-12",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-13",nombre:"Cacios, Jorge Jose Eduardo",deuda:0},
    {lote:"B-15",nombre:"Verardo, Maria Laura",deuda:2821917},
    {lote:"B-19",nombre:"Bivort, Marcela",deuda:2821917},
    {lote:"B-20",nombre:"Baldini, Camilo",deuda:2821917},
    {lote:"C-4",nombre:"Bardas Jorgue Eduardo y Casterllarin Gladys",deuda:0},
    {lote:"C-9",nombre:"Moyano, Walter Alejandro",deuda:2821917},
    {lote:"C-15",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"C-20",nombre:"Saponare, Jaime",deuda:2821917},
    {lote:"C-31",nombre:"Caputo, Monica Maria",deuda:2821917},
    {lote:"C-32",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2821917},
    {lote:"C-33",nombre:"Caputo, Jose Luis",deuda:2821917},
    {lote:"C-43",nombre:"Paz, Ignacio Mario",deuda:1997422},
    {lote:"C-45",nombre:"Semorile, Alejandro Adolfo",deuda:2821917},
    {lote:"C-46",nombre:"Semorile, Alejandro Adolfo",deuda:2821917},
    {lote:"C-47",nombre:"Marquez, Graciela",deuda:0},
    {lote:"C-48",nombre:"Garat, Juan Martin",deuda:2587945},
    {lote:"C-49",nombre:"Garat, Gaston",deuda:2587945},
    {lote:"D-2",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"D-5",nombre:"Brave. Marcelo",deuda:1166425},
    {lote:"D-6",nombre:"Brave. Marcelo",deuda:1166425},
    {lote:"D-11",nombre:"Ginepro, Maria Sol y Sario, Rodrigo",deuda:2821917},
    {lote:"D-20",nombre:"Walpen, Karina Rosana",deuda:0},
    {lote:"E-1",nombre:"Lansa SA",deuda:2821917},
    {lote:"E-2",nombre:"Sartori, Maria Adela",deuda:312000},
    {lote:"E-3",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-4",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-5",nombre:"Sartori, Maria Clemencia",deuda:549619},
    {lote:"E-6",nombre:"Sartori, Maria Clemencia",deuda:549619},
    {lote:"E-14",nombre:"Caputo, Monica Maria",deuda:2821917},
    {lote:"E-15",nombre:"Vazquez, Roberto Gustavo",deuda:2821917},
    {lote:"E-16",nombre:"Lazaro Clauser, Alicia Ema",deuda:2821917},
    {lote:"E-17",nombre:"Nogues, Martin Alejandro",deuda:0},
    {lote:"E-18",nombre:"Gardey, Ricardo Horacio",deuda:0},
    {lote:"E-19",nombre:"Giacchino, Diego",deuda:216320},
    {lote:"F-2",nombre:"Brun Alejandro y Stabile Virginia",deuda:0},
    {lote:"F-4",nombre:"Hughes, Felipe",deuda:2821917},
    {lote:"F-5",nombre:"Elizalde, Hernan",deuda:2821917},
    {lote:"F-6",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"F-7",nombre:"Leonardi, Carlos",deuda:2821917},
    {lote:"F-8",nombre:"Najo, Susana",deuda:0},
    {lote:"F-9",nombre:"Najo, Susana",deuda:0},
    {lote:"F-10",nombre:"Bitenski, Carlos Alterto",deuda:0},
    {lote:"F-11",nombre:"Stabile, Mauro",deuda:516695},
    {lote:"F-12",nombre:"Stabile, Mauro",deuda:516695},
    {lote:"F-13",nombre:"Stabile, Mauro",deuda:516695},
    {lote:"F-14",nombre:"Liberatore Diana y Rotaeche Luis",deuda:0},
    {lote:"F-15",nombre:"Caputo, Nicolas Martin",deuda:2821917},
    {lote:"F-16",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2821917},
    {lote:"F-19",nombre:"Greco, Hugo Daniel",deuda:0},
    {lote:"F-21",nombre:"Rotaeche, Luis Maria",deuda:0},
    {lote:"G-1",nombre:"Regis, Pablo / Jimenez, Giselle",deuda:973939},
    {lote:"G-2",nombre:"Caputo, Nicolas Martin",deuda:2821917},
    {lote:"G-3",nombre:"Caputo, Jose Luis",deuda:2821917},
    {lote:"G-4",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2821917},
    {lote:"G-5",nombre:"Kirschenbaum, Hector y Veronica",deuda:2821917},
    {lote:"G-6",nombre:"Kirschenbaum, Hector y Veronica",deuda:2821917},
    {lote:"G-9",nombre:"Lopez, Fernando - Chamson, Axel",deuda:0},
    {lote:"G-10",nombre:"Lopez, Fernando y Beliera Norma - Chamson, Axel",deuda:0},
    {lote:"G-11",nombre:"Armiento de Chamson,",deuda:0},
    {lote:"G-12",nombre:"Lago, Marcela",deuda:973939},
    {lote:"G-13",nombre:"Gimenez Natale, M. Ines",deuda:0},
    {lote:"G-14",nombre:"Ottonello Miguel A.",deuda:0},
    {lote:"G-16",nombre:"Fragale, Guillermo",deuda:0},
    {lote:"G-17",nombre:"Imas, Luis Alberto",deuda:1629957},
    {lote:"H-1",nombre:"Facino, Ivana Carina",deuda:0},
    {lote:"H-7",nombre:"Alvarez, Francisco",deuda:2821917},
    {lote:"H-10",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"H-12",nombre:"Paz, Ignacio Mario",deuda:879811},
    {lote:"H-13",nombre:"Graziano, Gabriel",deuda:312000},
    {lote:"H-17",nombre:"Colombo, Nicolas",deuda:636480},
    {lote:"H-18",nombre:"Colombo, Nicolas",deuda:636480},
    {lote:"I-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:549619},
    {lote:"I-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:2821917},
    {lote:"I-3",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:2821917},
    {lote:"I-4",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:2821917},
    {lote:"I-6",nombre:"Thibaud, Maximo Pedro",deuda:2821917},
    {lote:"I-7",nombre:"Thibaud, Maximo Pedro",deuda:2821917},
    {lote:"I-10",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"I-11",nombre:"Imas, Luis Alberto",deuda:1629957},
    {lote:"I-12",nombre:"Tutina SA",deuda:0},
    {lote:"I-13",nombre:"Isabella, Diego",deuda:0},
    {lote:"I-15",nombre:"Valle, Oscar Raul y Marina",deuda:0},
    {lote:"I-16",nombre:"Caputo, Jose Luis",deuda:2821917},
    {lote:"I-17",nombre:"Caputo, Jose Luis",deuda:2821917},
    {lote:"I-18",nombre:"Caputo, Jose Luis",deuda:2821917},
    {lote:"J-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:549619},
    {lote:"J-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:549619},
    {lote:"J-4",nombre:"Novillo Almada, Facundo",deuda:0},
    {lote:"J-5",nombre:"Tutina SA",deuda:0},
    {lote:"J-6",nombre:"Isabella, Sebastian",deuda:0},
    {lote:"J-7",nombre:"Cazenave, Bernardo y Fernandez Nogues, Maria G.",deuda:2821917},
    {lote:"J-8",nombre:"Morales, Adriana Marcela",deuda:0},
    {lote:"J-10",nombre:"Gioviazzo, Laura",deuda:2821917},
    {lote:"J-11",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"K-1",nombre:"Vaca, Mario Gustavo",deuda:2821917},
    {lote:"K-2",nombre:"Acuña, Hector Javier",deuda:0},
    {lote:"K-3",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2821917},
    {lote:"K-4",nombre:"Caputo, Jose Luis",deuda:2821917},
    {lote:"K-6",nombre:"Salaberry de Escayola, Virginia",deuda:748966},
    {lote:"K-7",nombre:"Salaberry de Escayola, Virginia",deuda:748966},
    {lote:"K-8",nombre:"Wilson, Ines del Campo",deuda:2821917},
    {lote:"L-1",nombre:"Brun M. Josefina y Brun Tomas",deuda:0},
    {lote:"L-8",nombre:"Brave. Marcelo",deuda:1166425},
    {lote:"L-9",nombre:"Brave. Marcelo",deuda:1166425},
    {lote:"L-12",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"L-14",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"M-1",nombre:"Lopez, Fernando y Beleira, Norma Beatriz",deuda:0},
    {lote:"M-2",nombre:"Palla Federico y Manzelli Natacha",deuda:0},
    {lote:"M-4",nombre:"Letang, Gabriel Dario",deuda:0},
    {lote:"M-5",nombre:"Woinilowicz, Jorge Eduardo",deuda:1410958},
    {lote:"M-6",nombre:"Garcia, Carlos Alberto",deuda:0},
    {lote:"M-12",nombre:"Caputo, Jose Luis",deuda:1410958},
    {lote:"M-13",nombre:"Vazquez, Roberto Gustavo",deuda:1410958},
    {lote:"M-14",nombre:"Caputo, Nicolas Martin",deuda:1410958},
    {lote:"M-15",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"M-16",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"M-17",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"N-6",nombre:"Coffey, Santiago Eduardo",deuda:2821917},
    {lote:"N-8",nombre:"Fidel, Sara",deuda:0},
    {lote:"N-9",nombre:"Chamson, Axel",deuda:0},
    {lote:"N-11",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"N-12",nombre:"Jasminoy, Hector Iseo",deuda:0},
    {lote:"N-14",nombre:"Graziano, Gabriel",deuda:312000},
    {lote:"N-15",nombre:"Villavicencio, Juan Martin",deuda:2821917},
    {lote:"O-3",nombre:"Calderon Oña, Juan Carlos",deuda:312000},
    {lote:"O-4",nombre:"Tello, German",deuda:486970},
    {lote:"O-5",nombre:"Goldschtein, Javier",deuda:1151668},
    {lote:"O-6",nombre:"Diaz, Paula Mariana",deuda:2821917},
    {lote:"O-7",nombre:"Weiss, Vernon Roy",deuda:0},
    {lote:"O-8",nombre:"Bunge, Diego",deuda:2821917},
    {lote:"Q-2",nombre:"Segovia, Diego",deuda:636480},
    {lote:"Q-4",nombre:"Casaux Alsina, Santiago",deuda:0},
    {lote:"Q-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2821917},
    {lote:"Q-57",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"Y-9",nombre:"Garat de Langhe, Maximo",deuda:0},
    {lote:"Y-11",nombre:"Candiotti, Florencia",deuda:0},
    {lote:"Y-22",nombre:"Vilariño, Maria",deuda:0},
    {lote:"Y-24",nombre:"Caputo, Nicolas Martin",deuda:1410958},
    {lote:"Y-25",nombre:"Caputo, Monica Maria",deuda:1410958},
    {lote:"Y-26",nombre:"Vazquez, Roberto Gustavo",deuda:1410958},
    {lote:"Y-27",nombre:"Malvicchini, Enrique Francisco",deuda:0},
    {lote:"Y-28",nombre:"Acevedo de Lucchia Puig, Florencia",deuda:1410958},
    {lote:"Y-29",nombre:"Bunge, Diego",deuda:1410958},
    {lote:"Y-30",nombre:"Woinilowicz, Jorge Eduardo",deuda:1410958},
    {lote:"Y-32",nombre:"Blanco, Jorge Osvaldo",deuda:0},
    {lote:"Y-36",nombre:"Alvarez, Francisco",deuda:2821917},
    {lote:"Y-37",nombre:"Pujol, Flavio Luis",deuda:2821917},
    {lote:"Y-38",nombre:"Puletti, Alberto",deuda:0},
    {lote:"Y-39",nombre:"Aguilera, Omar Ariel",deuda:636480},
    {lote:"Z-24",nombre:"Noseda, Claudia Maria Josefina",deuda:1410958},
    {lote:"Z-28",nombre:"Caputo, Nicolas Martin",deuda:1410958},
    {lote:"Z-29",nombre:"Caputo, Nicolas Martin",deuda:1410958},
    {lote:"Z-30",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1410958},
    {lote:"Z-31",nombre:"Caputo, Nicolas Martin",deuda:1410958},
    {lote:"Z-32",nombre:"Caputo, Jose Luis",deuda:1410958},
    {lote:"Z-39",nombre:"Caputo, Jose Luis",deuda:1410958},
    {lote:"AC-2",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:312000},
    {lote:"AC-3",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:312000},
    {lote:"AC-4",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:312000},
    {lote:"AC-5",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:312000},
    {lote:"AC-6",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:312000},
    {lote:"AC-15",nombre:"Vazquez, Roberto Gustavo",deuda:1410958},
    {lote:"AC-16",nombre:"Caputo, Jose Luis",deuda:1410958},
    {lote:"AC-17",nombre:"Caputo, Monica Maria",deuda:1410958},
    {lote:"AD-3",nombre:"Loybaco SA - Horacio lanusse",deuda:1410958},
    {lote:"AD-4",nombre:"Saponare, Pablo",deuda:1410958},
    {lote:"AD-5",nombre:"Flucks, Gladys Mariana",deuda:1410958},
    {lote:"AD-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1410958},
    {lote:"AD-8",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1410958},
    {lote:"AD-9",nombre:"Caputo, Nicolas Martin",deuda:1410958},
    {lote:"AE-3",nombre:"Najo, Susana",deuda:0}
  ]
};

var CC_OCT26 = {
  periodo:'Octubre 2026',
  alDiaPDF:81,
  conDeudaPDF:113,
  lotes:[
    {lote:"A-1",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"A-2",nombre:"Aldanondo, Matias",deuda:0},
    {lote:"A-10",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"A-11",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"A-12",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"A-15",nombre:"Caputo, Nicolas Martin",deuda:2413381},
    {lote:"A-16",nombre:"Caputo, Jose Luis",deuda:2413381},
    {lote:"A-17",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2413381},
    {lote:"A-25",nombre:"Rossi, Marcelo y Erut M. de los Angeles",deuda:0},
    {lote:"A-26",nombre:"Rojas, Eva Celina y Luis Pastore",deuda:0},
    {lote:"A-29",nombre:"Izbisky, Mario Arian",deuda:2413381},
    {lote:"A-32",nombre:"Gagliardo, Renato Lorenzo",deuda:2413381},
    {lote:"A-33",nombre:"Gagliardo, Ruben Diego",deuda:2413381},
    {lote:"A-36",nombre:"Woinilowicz, Jorge Eduardo",deuda:2413381},
    {lote:"B-1",nombre:"Quintana, Juan Manuel",deuda:324480},
    {lote:"B-2",nombre:"Beloli, Hugo Claudio",deuda:821563},
    {lote:"B-3",nombre:"Colombo, Nicolas",deuda:312000},
    {lote:"B-7",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"B-8",nombre:"Fernandez, Ricardo",deuda:0},
    {lote:"B-9",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"B-10",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-11",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-12",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-13",nombre:"Cacios, Jorge Jose Eduardo",deuda:0},
    {lote:"B-15",nombre:"Verardo, Maria Laura",deuda:2413381},
    {lote:"B-19",nombre:"Bivort, Marcela",deuda:2413381},
    {lote:"B-20",nombre:"Baldini, Camilo",deuda:2413381},
    {lote:"C-4",nombre:"Bardas Jorge Eduardo y Castellarin Gladys",deuda:0},
    {lote:"C-9",nombre:"Moyano, Walter Alejandro",deuda:2413381},
    {lote:"C-15",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"C-20",nombre:"Saponare, Jaime",deuda:2413381},
    {lote:"C-31",nombre:"Caputo, Monica Maria",deuda:2413381},
    {lote:"C-32",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2413381},
    {lote:"C-33",nombre:"Caputo, Jose Luis",deuda:2413381},
    {lote:"C-43",nombre:"Paz, Ignacio Mario",deuda:1620598},
    {lote:"C-45",nombre:"Semorile, Alejandro Adolfo",deuda:2413381},
    {lote:"C-46",nombre:"Semorile, Alejandro Adolfo",deuda:2413381},
    {lote:"C-47",nombre:"Marquez, Graciela",deuda:0},
    {lote:"C-48",nombre:"Garat, Juan Martin",deuda:2188409},
    {lote:"C-49",nombre:"Garat, Gaston",deuda:2188409},
    {lote:"D-2",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"D-5",nombre:"Brave, Marcelo",deuda:821563},
    {lote:"D-6",nombre:"Brave, Marcelo",deuda:821563},
    {lote:"D-11",nombre:"Ginepro, Maria Sol y Sario, Rodrigo",deuda:2413381},
    {lote:"D-20",nombre:"Walpen, Karina Rosana",deuda:0},
    {lote:"E-1",nombre:"Lansa SA",deuda:2413381},
    {lote:"E-2",nombre:"Sartori, Maria Adela",deuda:2101381},
    {lote:"E-3",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-4",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-5",nombre:"Sartori, Maria Clemencia",deuda:428480},
    {lote:"E-6",nombre:"Sartori, Maria Clemencia",deuda:428480},
    {lote:"E-14",nombre:"Caputo, Monica Maria",deuda:2413381},
    {lote:"E-15",nombre:"Vazquez, Roberto Gustavo",deuda:2413381},
    {lote:"E-16",nombre:"Lazaro Clauser, Alicia Ema",deuda:2413381},
    {lote:"E-17",nombre:"Nogues, Martin Alejandro",deuda:0},
    {lote:"E-18",nombre:"Gardey, Ricardo Horacio",deuda:0},
    {lote:"E-19",nombre:"Giacchino, Diego",deuda:208000},
    {lote:"F-2",nombre:"Brun Alejandro y Stabile Virginia",deuda:0},
    {lote:"F-4",nombre:"Hughes, Felipe",deuda:2413381},
    {lote:"F-5",nombre:"Elizalde, Hernan",deuda:2413381},
    {lote:"F-6",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"F-7",nombre:"Leonardi, Carlos",deuda:2413381},
    {lote:"F-8",nombre:"Najo, Susana",deuda:0},
    {lote:"F-9",nombre:"Najo, Susana",deuda:0},
    {lote:"F-10",nombre:"Bitenski, Carlos Alberto",deuda:0},
    {lote:"F-11",nombre:"Stabile, Mauro",deuda:496822},
    {lote:"F-12",nombre:"Stabile, Mauro",deuda:496822},
    {lote:"F-13",nombre:"Stabile, Mauro",deuda:496822},
    {lote:"F-14",nombre:"Liberatore Diana y Rotaeche Luis",deuda:0},
    {lote:"F-15",nombre:"Caputo, Nicolas Martin",deuda:2413381},
    {lote:"F-16",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2413381},
    {lote:"F-19",nombre:"Greco, Hugo Daniel",deuda:0},
    {lote:"F-21",nombre:"Rotaeche, Luis Maria",deuda:0},
    {lote:"G-1",nombre:"Regis, Pablo / Jimenez, Giselle",deuda:636480},
    {lote:"G-2",nombre:"Caputo, Nicolas Martin",deuda:2413381},
    {lote:"G-3",nombre:"Caputo, Jose Luis",deuda:2413381},
    {lote:"G-4",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2413381},
    {lote:"G-5",nombre:"Kirschenbaum, Hector y Veronica",deuda:2413381},
    {lote:"G-6",nombre:"Kirschenbaum, Hector y Veronica",deuda:2413381},
    {lote:"G-9",nombre:"Lopez, Fernando - Chamson, Axel",deuda:0},
    {lote:"G-10",nombre:"Lopez, Fernando y Beleira Norma - Chamson, Axel",deuda:0},
    {lote:"G-11",nombre:"Armiento de Chamson",deuda:0},
    {lote:"G-12",nombre:"Lago, Marcela",deuda:636480},
    {lote:"G-13",nombre:"Gimenez Natale, M. Ines",deuda:0},
    {lote:"G-14",nombre:"Ottonello, Miguel A.",deuda:0},
    {lote:"G-16",nombre:"Fragale, Guillermo",deuda:0},
    {lote:"G-17",nombre:"Imas, Luis Alberto",deuda:1579266},
    {lote:"H-1",nombre:"Facino, Ivana Carina",deuda:0},
    {lote:"H-7",nombre:"Alvarez, Francisco",deuda:2413381},
    {lote:"H-10",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"H-12",nombre:"Paz, Ignacio Mario",deuda:545972},
    {lote:"H-13",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"H-17",nombre:"Colombo, Nicolas",deuda:312000},
    {lote:"H-18",nombre:"Colombo, Nicolas",deuda:312000},
    {lote:"I-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:428480},
    {lote:"I-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:2413381},
    {lote:"I-3",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:2413381},
    {lote:"I-4",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:2413381},
    {lote:"I-6",nombre:"Thibaud, Maximo Pedro",deuda:2413381},
    {lote:"I-7",nombre:"Thibaud, Maximo Pedro",deuda:2413381},
    {lote:"I-10",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"I-11",nombre:"Imas, Luis Alberto",deuda:1579266},
    {lote:"I-12",nombre:"Tutina SA",deuda:0},
    {lote:"I-13",nombre:"Isabella, Diego",deuda:0},
    {lote:"I-15",nombre:"Valle, Oscar Raul y Marina",deuda:0},
    {lote:"I-16",nombre:"Caputo, Jose Luis",deuda:2413381},
    {lote:"I-17",nombre:"Caputo, Jose Luis",deuda:2413381},
    {lote:"I-18",nombre:"Caputo, Jose Luis",deuda:2413381},
    {lote:"J-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:428480},
    {lote:"J-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:428480},
    {lote:"J-4",nombre:"Novillo Almada, Facundo",deuda:0},
    {lote:"J-5",nombre:"Tutina SA",deuda:0},
    {lote:"J-6",nombre:"Isabella, Sebastian",deuda:0},
    {lote:"J-7",nombre:"Cazenave, Bernardo y Fernandez Nogues, Maria G.",deuda:2413381},
    {lote:"J-8",nombre:"Morales, Adriana Marcela",deuda:0},
    {lote:"J-10",nombre:"Gioviazzo, Laura",deuda:2413381},
    {lote:"J-11",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"K-1",nombre:"Vaca, Mario Gustavo",deuda:2413381},
    {lote:"K-2",nombre:"Acuna, Hector Javier",deuda:0},
    {lote:"K-3",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2413381},
    {lote:"K-4",nombre:"Caputo, Jose Luis",deuda:2413381},
    {lote:"K-6",nombre:"Salaberry de Escayola, Virginia",deuda:420160},
    {lote:"K-7",nombre:"Salaberry de Escayola, Virginia",deuda:420160},
    {lote:"K-8",nombre:"Wilson, Ines del Campo",deuda:2413381},
    {lote:"L-1",nombre:"Brun M. Josefina y Brun Tomas",deuda:0},
    {lote:"L-8",nombre:"Brave, Marcelo",deuda:821563},
    {lote:"L-9",nombre:"Brave, Marcelo",deuda:821563},
    {lote:"L-12",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"L-14",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"M-1",nombre:"Lopez, Fernando y Beleira, Norma Beatriz",deuda:0},
    {lote:"M-2",nombre:"Palla Federico y Manzelli Natacha",deuda:0},
    {lote:"M-4",nombre:"Letang, Gabriel Dario",deuda:0},
    {lote:"M-5",nombre:"Woinilowicz, Jorge Eduardo",deuda:1206691},
    {lote:"M-6",nombre:"Garcia, Carlos Alberto",deuda:0},
    {lote:"M-12",nombre:"Caputo, Jose Luis",deuda:1206691},
    {lote:"M-13",nombre:"Vazquez, Roberto Gustavo",deuda:1206691},
    {lote:"M-14",nombre:"Caputo, Nicolas Martin",deuda:1206691},
    {lote:"M-15",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"M-16",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"M-17",nombre:"Palpacelli, Carlos Ariel",deuda:0},
    {lote:"N-6",nombre:"Coffey, Santiago Eduardo",deuda:2413381},
    {lote:"N-8",nombre:"Fidel, Sara",deuda:0},
    {lote:"N-9",nombre:"Chamson, Axel",deuda:0},
    {lote:"N-11",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"N-12",nombre:"Jasminoy, Hector Iseo",deuda:0},
    {lote:"N-14",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"N-15",nombre:"Villavicencio, Juan Martin",deuda:2413381},
    {lote:"O-3",nombre:"Calderon Ona, Juan Carlos",deuda:0},
    {lote:"O-4",nombre:"Tello, German",deuda:318240},
    {lote:"O-5",nombre:"Goldschtein, Javier",deuda:807373},
    {lote:"O-6",nombre:"Diaz, Paula Mariana",deuda:2413381},
    {lote:"O-7",nombre:"Weiss, Vernon Roy",deuda:0},
    {lote:"O-8",nombre:"Bunge, Diego",deuda:2413381},
    {lote:"Q-2",nombre:"Segovia, Diego",deuda:312000},
    {lote:"Q-4",nombre:"Casaux Alsina, Santiago",deuda:0},
    {lote:"Q-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2413381},
    {lote:"Q-57",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"Y-9",nombre:"Garat de Langhe, Maximo",deuda:0},
    {lote:"Y-11",nombre:"Candiotti, Florencia",deuda:0},
    {lote:"Y-22",nombre:"Vilarino, Maria",deuda:0},
    {lote:"Y-24",nombre:"Caputo, Nicolas Martin",deuda:1206691},
    {lote:"Y-25",nombre:"Caputo, Monica Maria",deuda:1206691},
    {lote:"Y-26",nombre:"Vazquez, Roberto Gustavo",deuda:1206691},
    {lote:"Y-27",nombre:"Malvicchini, Enrique Francisco",deuda:0},
    {lote:"Y-28",nombre:"Acevedo de Lucchia Puig, Florencia",deuda:1206691},
    {lote:"Y-29",nombre:"Bunge, Diego",deuda:1206691},
    {lote:"Y-30",nombre:"Woinilowicz, Jorge Eduardo",deuda:1206691},
    {lote:"Y-32",nombre:"Blanco, Jorge Osvaldo",deuda:0},
    {lote:"Y-36",nombre:"Alvarez, Francisco",deuda:2413381},
    {lote:"Y-37",nombre:"Pujol, Flavio Luis",deuda:2413381},
    {lote:"Y-38",nombre:"Puletti, Alberto",deuda:0},
    {lote:"Y-39",nombre:"Aguilera, Omar Ariel",deuda:312000},
    {lote:"Z-24",nombre:"Noseda, Claudia Maria Josefina",deuda:1206691},
    {lote:"Z-28",nombre:"Caputo, Nicolas Martin",deuda:1206691},
    {lote:"Z-29",nombre:"Caputo, Nicolas Martin",deuda:1206691},
    {lote:"Z-30",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1206691},
    {lote:"Z-31",nombre:"Caputo, Nicolas Martin",deuda:1206691},
    {lote:"Z-32",nombre:"Caputo, Jose Luis",deuda:1206691},
    {lote:"Z-39",nombre:"Caputo, Jose Luis",deuda:1206691},
    {lote:"AC-2",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-3",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-4",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-5",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-6",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-15",nombre:"Vazquez, Roberto Gustavo",deuda:1206691},
    {lote:"AC-16",nombre:"Caputo, Jose Luis",deuda:1206691},
    {lote:"AC-17",nombre:"Caputo, Monica Maria",deuda:1206691},
    {lote:"AD-3",nombre:"Loybaco SA - Horacio Lanusse",deuda:1206691},
    {lote:"AD-4",nombre:"Saponare, Pablo",deuda:1206691},
    {lote:"AD-5",nombre:"Flucks, Gladys Mariana",deuda:1206691},
    {lote:"AD-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1206691},
    {lote:"AD-8",nombre:"Caputo, Jorge Antonio Nicolas",deuda:1206691},
    {lote:"AD-9",nombre:"Caputo, Nicolas Martin",deuda:1206691},
    {lote:"AE-3",nombre:"Najo, Susana",deuda:0}
  ]
};
var CC_SEP26 = {
  periodo:'Septiembre 2026',
  alDiaPDF:65,
  conDeudaPDF:129,
  lotes:[
    {lote:"A-1",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"A-2",nombre:"Aldanondo, Matias",deuda:0},
    {lote:"A-10",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"A-11",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"A-12",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"A-15",nombre:"Caputo, Nicolas Martin",deuda:2020559},
    {lote:"A-16",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"A-17",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2020559},
    {lote:"A-25",nombre:"Rossi, Marcelo y Erut M. de los Angeles",deuda:362323},
    {lote:"A-26",nombre:"Rojas, Eva Celina y Luis Pastore",deuda:0},
    {lote:"A-29",nombre:"Izbisky, Mario Arian",deuda:2020559},
    {lote:"A-32",nombre:"Gagliardo, Renato Lorenzo",deuda:2020559},
    {lote:"A-33",nombre:"Gagliardo, Ruben Diego",deuda:2020559},
    {lote:"A-36",nombre:"Woinilowicz, Jorge Eduardo",deuda:2020559},
    {lote:"B-1",nombre:"Quintana, Juan Manuel",deuda:312000},
    {lote:"B-2",nombre:"Beloli, Hugo Eduardo Claudio",deuda:789964},
    {lote:"B-3",nombre:"Colombo, Nicolas",deuda:0},
    {lote:"B-7",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"B-8",nombre:"Fernandez, Ricardo",deuda:0},
    {lote:"B-9",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"B-10",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-11",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-12",nombre:"Pascual, Gonzalo",deuda:0},
    {lote:"B-13",nombre:"Cacios, Jorge Jose Eduardo",deuda:0},
    {lote:"B-15",nombre:"Verardo, Maria Laura",deuda:2020559},
    {lote:"B-19",nombre:"Bivort, Marcela",deuda:2020559},
    {lote:"B-20",nombre:"Baldini, Camilo",deuda:2020559},
    {lote:"C-4",nombre:"Bardas Jorge Eduardo y Castellarin Gladys",deuda:0},
    {lote:"C-9",nombre:"Moyano, Walter Alejandro",deuda:2020559},
    {lote:"C-15",nombre:"Jasminoy, Ignacio",deuda:224973},
    {lote:"C-20",nombre:"Saponare, Jaime",deuda:2020559},
    {lote:"C-31",nombre:"Caputo, Monica Maria",deuda:2020559},
    {lote:"C-32",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2020559},
    {lote:"C-33",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"C-43",nombre:"Paz, Ignacio Mario",deuda:1362267},
    {lote:"C-45",nombre:"Semorile, Alejandro Adolfo",deuda:2020559},
    {lote:"C-46",nombre:"Semorile, Alejandro Adolfo",deuda:2020559},
    {lote:"C-47",nombre:"Marquez, Graciela",deuda:0},
    {lote:"C-48",nombre:"Garat, Juan Martin",deuda:1804239},
    {lote:"C-49",nombre:"Garat, Gaston",deuda:1804239},
    {lote:"D-2",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"D-5",nombre:"Brave, Marcelo",deuda:789964},
    {lote:"D-6",nombre:"Brave, Marcelo",deuda:789964},
    {lote:"D-11",nombre:"Ginepro, Maria Sol y Sario, Rodrigo",deuda:2020559},
    {lote:"D-20",nombre:"Walpen, Karina Rosana",deuda:0},
    {lote:"E-1",nombre:"Lansa SA",deuda:2020559},
    {lote:"E-2",nombre:"Sartori, Maria Adela",deuda:2020559},
    {lote:"E-3",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-4",nombre:"Lastra, Patricio",deuda:0},
    {lote:"E-5",nombre:"Sartori, Maria Clemencia",deuda:312000},
    {lote:"E-6",nombre:"Sartori, Maria Clemencia",deuda:312000},
    {lote:"E-14",nombre:"Caputo, Monica Maria",deuda:2020559},
    {lote:"E-15",nombre:"Vazquez, Roberto Gustavo",deuda:2020559},
    {lote:"E-16",nombre:"Lazaro Clauser, Alicia Ema",deuda:2020559},
    {lote:"E-17",nombre:"Nogues, Martin Alejandro",deuda:0},
    {lote:"E-18",nombre:"Gardey, Ricardo Horacio",deuda:0},
    {lote:"E-19",nombre:"Giacchino, Diego",deuda:0},
    {lote:"F-2",nombre:"Brun Alejandro y Stabile Virginia",deuda:0},
    {lote:"F-4",nombre:"Hughes, Felipe",deuda:2020559},
    {lote:"F-5",nombre:"Elizalde, Hernan",deuda:2020559},
    {lote:"F-6",nombre:"Garibaldi, Osvaldo",deuda:0},
    {lote:"F-7",nombre:"Leonardi, Carlos",deuda:2020559},
    {lote:"F-8",nombre:"Najo, Susana",deuda:0},
    {lote:"F-9",nombre:"Najo, Susana",deuda:0},
    {lote:"F-10",nombre:"Bitenski, Carlos Alberto",deuda:2020559},
    {lote:"F-11",nombre:"Stabile, Mauro",deuda:377714},
    {lote:"F-12",nombre:"Stabile, Mauro",deuda:377714},
    {lote:"F-13",nombre:"Stabile, Mauro",deuda:377714},
    {lote:"F-14",nombre:"Liberatore Diana y Rotaeche Luis",deuda:0},
    {lote:"F-15",nombre:"Caputo, Nicolas Martin",deuda:2020559},
    {lote:"F-16",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2020559},
    {lote:"F-19",nombre:"Greco, Hugo Daniel",deuda:0},
    {lote:"F-21",nombre:"Rotaeche, Luis Maria",deuda:0},
    {lote:"G-1",nombre:"Regis, Pablo / Jimenez, Giselle",deuda:312000},
    {lote:"G-2",nombre:"Caputo, Nicolas Martin",deuda:2020559},
    {lote:"G-3",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"G-4",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2020559},
    {lote:"G-5",nombre:"Kirschenbaum, Hector y Veronica",deuda:2020559},
    {lote:"G-6",nombre:"Kirschenbaum, Hector y Veronica",deuda:2020559},
    {lote:"G-9",nombre:"Lopez, Fernando - Chamson, Axel",deuda:0},
    {lote:"G-10",nombre:"Lopez, Fernando y Beleira, Norma - Chamson, Axel",deuda:0},
    {lote:"G-11",nombre:"Armiento de Chamson",deuda:0},
    {lote:"G-12",nombre:"Lago, Marcela",deuda:312000},
    {lote:"G-13",nombre:"Gimenez Natale, M. Ines",deuda:0},
    {lote:"G-14",nombre:"Ottonello, Miguel A.",deuda:0},
    {lote:"G-16",nombre:"Fragale, Guillermo",deuda:0},
    {lote:"G-17",nombre:"Imas, Luis Alberto",deuda:1218525},
    {lote:"H-1",nombre:"Facino, Ivana Carina",deuda:0},
    {lote:"H-7",nombre:"Alvarez, Francisco",deuda:2020559},
    {lote:"H-10",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"H-12",nombre:"Paz, Ignacio Mario",deuda:2020559},
    {lote:"H-13",nombre:"Graziano, Gabriel",deuda:0},
    {lote:"H-17",nombre:"Colombo, Nicolas",deuda:328973},
    {lote:"H-18",nombre:"Colombo, Nicolas",deuda:312000},
    {lote:"I-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:312000},
    {lote:"I-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:2020559},
    {lote:"I-3",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:2020559},
    {lote:"I-4",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:2020559},
    {lote:"I-6",nombre:"Thibaud, Maximo Pedro",deuda:2020559},
    {lote:"I-7",nombre:"Thibaud, Maximo Pedro",deuda:2020559},
    {lote:"I-10",nombre:"Palla, Federico y Manzelli, Natacha",deuda:0},
    {lote:"I-11",nombre:"Imas, Luis Alberto",deuda:1218525},
    {lote:"I-12",nombre:"Tutina SA",deuda:0},
    {lote:"I-13",nombre:"Isabella, Diego",deuda:0},
    {lote:"I-15",nombre:"Valle, Oscar Raul y Marina",deuda:0},
    {lote:"I-16",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"I-17",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"I-18",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"J-1",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:312000},
    {lote:"J-2",nombre:"Iturburu, Juan y Sartori M. Clemencia",deuda:312000},
    {lote:"J-4",nombre:"Novillo Almada, Facundo",deuda:104000},
    {lote:"J-5",nombre:"Tutina SA",deuda:0},
    {lote:"J-6",nombre:"Isabella, Sebastian",deuda:0},
    {lote:"J-7",nombre:"Cazenave, Bernardo y Fernandez Nogues, Maria G.",deuda:2020559},
    {lote:"J-8",nombre:"Morales, Adriana Marcela",deuda:0},
    {lote:"J-10",nombre:"Gioviazzo, Laura",deuda:2020559},
    {lote:"J-11",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"K-1",nombre:"Vaca, Mario Gustavo",deuda:2020559},
    {lote:"K-2",nombre:"Acuña, Hector Javier",deuda:0},
    {lote:"K-3",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2020559},
    {lote:"K-4",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"K-6",nombre:"Salaberry de Escayola, Virginia",deuda:104000},
    {lote:"K-7",nombre:"Salaberry de Escayola, Virginia",deuda:104000},
    {lote:"K-8",nombre:"Wilson, Ines del Campo",deuda:2020559},
    {lote:"L-1",nombre:"Brun M. Josefina y Brun Tomas",deuda:0},
    {lote:"L-8",nombre:"Brave, Marcelo",deuda:789964},
    {lote:"L-9",nombre:"Brave, Marcelo",deuda:789964},
    {lote:"L-12",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"L-14",nombre:"Sabile, Diego Javier",deuda:0},
    {lote:"M-1",nombre:"Lopez, Fernando y Beleira, Norma Beatriz",deuda:0},
    {lote:"M-2",nombre:"Palla Federico y Manzelli Natacha",deuda:0},
    {lote:"M-4",nombre:"Letang, Gabriel Dario",deuda:0},
    {lote:"M-5",nombre:"Woinilowicz, Jorge Eduardo",deuda:2020559},
    {lote:"M-6",nombre:"Garcia, Carlos Alberto",deuda:1171659},
    {lote:"M-12",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"M-13",nombre:"Vazquez, Roberto Gustavo",deuda:2020559},
    {lote:"M-14",nombre:"Caputo, Nicolas Martin",deuda:2020559},
    {lote:"M-15",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"M-16",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"M-17",nombre:"Palpacelli, Carlos Ariel",deuda:536900},
    {lote:"N-6",nombre:"Coffey, Santiago Eduardo",deuda:2020559},
    {lote:"N-8",nombre:"Fidel, Sara",deuda:0},
    {lote:"N-9",nombre:"Chamson, Axel",deuda:0},
    {lote:"N-11",nombre:"Jasminoy, Ignacio",deuda:0},
    {lote:"N-12",nombre:"Jasminoy, Hector Iseo",deuda:0},
    {lote:"N-14",nombre:"Graziano, Gabriel",deuda:312000},
    {lote:"N-15",nombre:"Villavicencio, Juan Martin",deuda:2020559},
    {lote:"O-3",nombre:"Calderon Oña, Juan Carlos",deuda:104000},
    {lote:"O-4",nombre:"Tello, German",deuda:156000},
    {lote:"O-5",nombre:"Goldschtein, Javier",deuda:613177},
    {lote:"O-6",nombre:"Diaz, Paula Mariana",deuda:2020559},
    {lote:"O-7",nombre:"Weiss, Vernon Roy",deuda:0},
    {lote:"O-8",nombre:"Bunge, Diego",deuda:2020559},
    {lote:"Q-2",nombre:"Segovia, Diego",deuda:0},
    {lote:"Q-4",nombre:"Casaux Alsina, Santiago",deuda:0},
    {lote:"Q-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2020559},
    {lote:"Q-57",nombre:"Garibaldi, Osvaldo",deuda:1492239},
    {lote:"Y-9",nombre:"Garat de Langhe, Maximo",deuda:312000},
    {lote:"Y-11",nombre:"Candiotti, Florencia",deuda:0},
    {lote:"Y-22",nombre:"Sojo, Ernesto Tomas",deuda:2020559},
    {lote:"Y-24",nombre:"Caputo, Nicolas Martin",deuda:2020559},
    {lote:"Y-25",nombre:"Caputo, Monica Maria",deuda:2020559},
    {lote:"Y-26",nombre:"Vazquez, Roberto Gustavo",deuda:2020559},
    {lote:"Y-27",nombre:"Malvicchini, Enrique Francisco",deuda:312000},
    {lote:"Y-28",nombre:"Acevedo de Lucchia Puig, Florencia",deuda:2020559},
    {lote:"Y-29",nombre:"Bunge, Diego",deuda:2020559},
    {lote:"Y-30",nombre:"Woinilowicz, Jorge Eduardo",deuda:2020559},
    {lote:"Y-32",nombre:"Blanco, Jorge Osvaldo",deuda:0},
    {lote:"Y-36",nombre:"Alvarez, Francisco",deuda:2020559},
    {lote:"Y-37",nombre:"Pujol, Flavio Luis",deuda:2020559},
    {lote:"Y-38",nombre:"Puletti, Alberto",deuda:0},
    {lote:"Y-39",nombre:"Aguilera, Omar Ariel",deuda:0},
    {lote:"Z-24",nombre:"Noseda, Claudia Maria Josefina",deuda:2020559},
    {lote:"Z-28",nombre:"Caputo, Nicolas Martin",deuda:2020559},
    {lote:"Z-29",nombre:"Caputo, Nicolas Martin",deuda:2020559},
    {lote:"Z-30",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2020559},
    {lote:"Z-31",nombre:"Caputo, Nicolas Martin",deuda:2020559},
    {lote:"Z-32",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"Z-39",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"AC-2",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-3",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-4",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-5",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-6",nombre:"Farias, Daniel Duilio y Messio Gladys",deuda:0},
    {lote:"AC-15",nombre:"Vazquez, Roberto Gustavo",deuda:2020559},
    {lote:"AC-16",nombre:"Caputo, Jose Luis",deuda:2020559},
    {lote:"AC-17",nombre:"Caputo, Monica Maria",deuda:2020559},
    {lote:"AD-3",nombre:"Loybaco SA - Horacio Lanusse",deuda:2020559},
    {lote:"AD-4",nombre:"Saponare, Pablo",deuda:2020559},
    {lote:"AD-5",nombre:"Flucks, Gladys Mariana",deuda:2020559},
    {lote:"AD-6",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2020559},
    {lote:"AD-8",nombre:"Caputo, Jorge Antonio Nicolas",deuda:2020559},
    {lote:"AD-9",nombre:"Caputo, Nicolas Martin",deuda:2020559},
    {lote:"AE-3",nombre:"Najo, Susana",deuda:0}
  ]
};

var CC_CURRENT = CC_DIC26;

var NOTICES = [
  {
    id:'cavance_dic26',
    title:'Informe Mensual de Trabajos - Diciembre 2026',
    date:'ZANARA - Desarrollo y Gerenciamiento de Construcción',
    tag:'Informe de avance de obras',
    pdfHref:DIC_2026_PDFS.zanara,
    desc:'Obras en ejecución y obras previstas — Etapas Norte y Sur. Diciembre 2026.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Informe de avance de obras</span>' +
      '<p>A continuación se presenta el informe mensual de trabajos en el Barrio Lago de Manzanares correspondiente al mes de <strong>Diciembre 2026</strong>, elaborado por <strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong>.</p>' +
      '<p>El informe cubre obras en ejecución y obras previstas en las Etapas Norte y Sur del barrio.</p>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + DIC_2026_PDFS.zanara + '" target="_blank" rel="noopener">Ver informe completo PDF</a></div>' +
    '</div>'
  },
  {
    id:'cavance_nov26',
    title:'Informe Mensual de Trabajos - Noviembre 2026',
    date:'ZANARA - Desarrollo y Gerenciamiento de Construcción',
    tag:'Informe de avance de obras',
    pdfHref:NOV_2026_PDFS.zanara,
    desc:'Obras en ejecución y obras previstas — Etapas Norte y Sur. Noviembre 2026.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Informe de avance de obras</span>' +
      '<p>A continuación se presenta el informe mensual de trabajos en el Barrio Lago de Manzanares correspondiente al mes de <strong>Noviembre 2026</strong>, elaborado por <strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong>.</p>' +
      '<p>El informe cubre obras en ejecución y obras previstas en las Etapas Norte y Sur del barrio.</p>' +
      '<div class="doc-actions"><a class="doc-action primary" href="' + NOV_2026_PDFS.zanara + '" target="_blank" rel="noopener">Ver informe completo PDF</a></div>' +
    '</div>'
  },
  {
    id:'plan_pagos_arba_oct26',
    title:'Plan de Pagos Excepcional ARBA - Octubre 2026',
    date:'Administración · Octubre 2026',
    tag:'Impuestos',
    pdfHref:'assets/docs/notices/plan-pagos-excepcional-arba-octubre-2026.pdf',
    desc:'Plan de pagos excepcional ARBA con bonificaciones de hasta el 40% y 0% de interés de financiación. Vigente hasta el 31/12/2026.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Impuestos</span>' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Les informamos que <strong>ARBA</strong> lanzó un <strong>plan de pagos excepcional</strong> para regularizar deudas, con bonificaciones de hasta el 40% y sin intereses de financiación. Regularizar ahora permite además acceder a los descuentos impositivos de 2027.</p>' +
      '<p>El plan alcanza al Impuesto Inmobiliario Básico y Complementario. Pueden adherir quienes tengan deudas vencidas al 31/12/2025 o durante 2026, ya sea en etapa prejudicial, judicial o en fiscalización.</p>' +
      '<div class="letter-highlight"><strong>Cuanto antes adhieran, mayor es el descuento.</strong> Del 26/10 al 13/11: hasta 40% de bonificación de contado. La adhesión se realiza desde la web de ARBA ingresando con CUIT y CIT.</div>' +
      '<div class="doc-actions"><a class="doc-action primary" href="assets/docs/notices/plan-pagos-excepcional-arba-octubre-2026.pdf" target="_blank" rel="noopener">Ver comunicado completo PDF</a></div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'arba_ago26',
    title:'Partidas ARBA',
    date:'Administración',
    tag:'Impuestos',
    pdfHref:'assets/docs/notices/partidas-arba-julio-2026.pdf?v=3',
    desc:'Partidas correspondientes a ARBA de cada lote. Instrucciones para consultar y regularizar la situación ante ARBA.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Impuestos</span>' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Adjuntamos las partidas correspondientes a <strong>ARBA</strong> de cada lote, junto con el instructivo para consultar y/o regularizar la situación impositiva ante el organismo.</p>' +
      '<div class="doc-actions">' +
        '<a class="doc-action primary" href="assets/docs/notices/partidas-arba-julio-2026.pdf?v=3" target="_blank" rel="noopener">Ver partidas ARBA PDF</a>' +
        '<a class="doc-action" href="assets/docs/notices/instructivo-pago-arba-junio-2026.pdf" target="_blank" rel="noopener">Instructivo pago ARBA PDF</a>' +
      '</div>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'cavance_oct26',
    title:'Informe Mensual de Trabajos - Octubre 2026',
    date:'ZANARA - Desarrollo y Gerenciamiento de Construcción',
    tag:'Informe de avance de obras',
    pdfHref:'assets/docs/oct-2026/zanara-informe-octubre-2026.pdf',
    desc:'Obras en ejecución y obras previstas — Etapas Norte y Sur. Octubre 2026.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Informe de avance de obras</span>' +
      '<p>A continuación se presenta el informe mensual de trabajos en el Barrio Lago de Manzanares correspondiente al mes de <strong>Octubre 2026</strong>, elaborado por <strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong>.</p>' +
      '<p>El informe cubre obras en ejecución y obras previstas en las Etapas Norte y Sur del barrio.</p>' +
      '<div class="doc-actions"><a class="doc-action primary" href="assets/docs/oct-2026/zanara-informe-octubre-2026.pdf" target="_blank" rel="noopener">Ver informe completo PDF</a></div>' +
    '</div>'
  },
  {
    id:'cavance_sep26',
    title:'Informe Mensual de Trabajos - Septiembre 2026',
    date:'ZANARA - Desarrollo y Gerenciamiento de Construcción',
    tag:'Informe de avance de obras',
    pdfHref:'assets/docs/sep-2026/informe-trabajos-septiembre-2026.pdf',
    desc:'Obras en ejecución y obras previstas — Etapas Norte y Sur. Septiembre 2026.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Informe de avance de obras</span>' +
      '<p>A continuación se presenta el informe mensual de trabajos en el Barrio Lago de Manzanares correspondiente al mes de <strong>Septiembre 2026</strong>, elaborado por <strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong>.</p>' +
      '<p>El informe cubre obras en ejecución y obras previstas en las Etapas Norte y Sur del barrio.</p>' +
      '<div class="doc-actions"><a class="doc-action primary" href="assets/docs/sep-2026/informe-trabajos-septiembre-2026.pdf" target="_blank" rel="noopener">Ver informe completo PDF</a></div>' +
    '</div>'
  },
  {
    id:'cavance_ago26',
    title:'Informe Mensual de Trabajos - Agosto 2026',
    date:'ZANARA - Desarrollo y Gerenciamiento de Construcción',
    tag:'Informe de avance de obras',
    pdfHref:'assets/docs/notices/zanara-informe-obra-agosto-2026.pdf',
    desc:'Obras en ejecución y obras previstas — Etapas Norte y Sur. Agosto 2026.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Informe de avance de obras</span>' +
      '<p>A continuación se presenta el informe mensual de trabajos en el Barrio Lago de Manzanares correspondiente al mes de <strong>Agosto 2026</strong>, elaborado por <strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong>.</p>' +
      '<p>El informe cubre obras en ejecución y obras previstas en las Etapas Norte y Sur del barrio.</p>' +
      '<div class="doc-actions"><a class="doc-action primary" href="assets/docs/notices/zanara-informe-obra-agosto-2026.pdf" target="_blank" rel="noopener">Ver informe completo PDF</a></div>' +
    '</div>'
  },
  {
    id:'cavance_jul26',
    title:'Informe Mensual de Trabajos - Julio 2026',
    date:'ZANARA - Desarrollo y Gerenciamiento de Construcción',
    tag:'Informe de avance de obras',
    pdfHref:'assets/docs/notices/zanara-informe-obra-julio-2026.pdf',
    desc:'Obras en ejecución y obras previstas — Etapas Norte y Sur. Julio 2026.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Informe de avance de obras</span>' +
      '<p>A continuación se presenta el informe mensual de trabajos en el Barrio Lago de Manzanares correspondiente al mes de <strong>Julio 2026</strong>, elaborado por <strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong>.</p>' +
      '<p>El informe cubre obras en ejecución y obras previstas en las Etapas Norte y Sur del barrio.</p>' +
      '<div class="doc-actions"><a class="doc-action primary" href="assets/docs/notices/zanara-informe-obra-julio-2026.pdf" target="_blank" rel="noopener">Ver informe completo PDF</a></div>' +
    '</div>'
  },
  {
    id:'cavance_jun26',
    title:'Informe Mensual de Trabajos - Junio 2026',
    date:'ZANARA - Desarrollo y Gerenciamiento de Construcción',
    tag:'Informe de avance de obras',
    pdfHref:'assets/docs/notices/zanara-informe-obra-junio-2026.pdf',
    desc:'Obras en ejecución y obras previstas — Etapas Norte y Sur. Junio 2026.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Informe de avance de obras</span>' +
      '<p>A continuación se presenta el informe mensual de trabajos en el Barrio Lago de Manzanares correspondiente al mes de <strong>Junio 2026</strong>, elaborado por <strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong>.</p>' +
      '<p>El informe cubre obras en ejecución y obras previstas en las Etapas Norte y Sur del barrio.</p>' +
      '<div class="doc-actions"><a class="doc-action primary" href="assets/docs/notices/zanara-informe-obra-junio-2026.pdf" target="_blank" rel="noopener">Ver informe completo PDF</a></div>' +
      '<div class="letter-signature">ZANARA — Desarrollo y Gerenciamiento de Construcción</div>' +
    '</div>'
  },
  {
    id:'alumbrado_jun26',
    title:'Trabajos en el Sistema de Alumbrado Público',
    date:'Buenos Aires, 12 de junio de 2026',
    tag:'Comunicado informativo',
    pdfHref:'assets/docs/notices/trabajos-alumbrado-publico-junio-2026.pdf',
    desc:'Trabajos de puesta en valor y reparación del sistema de alumbrado público del barrio durante la próxima semana.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Comunicado informativo</span>' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>Informamos que durante la próxima semana se estarán realizando trabajos de puesta en valor y reparación del sistema de alumbrado público del barrio.</p>' +
      '<p>Las tareas incluirán la revisión, reparación y, en algunos casos, el retiro temporal de farolas para su acondicionamiento. En aquellos sectores donde sea necesario retirar artefactos de iluminación, se colocarán reflectores provisorios para garantizar que el área continúe iluminada durante la noche.</p>' +
      '<p>No obstante, mientras se desarrollan los trabajos, podría ocurrir que de manera puntual algún sector quede momentáneamente sin iluminación hasta que se completen las reparaciones correspondientes.</p>' +
      '<p>La empresa encargada de los trabajos tiene instrucciones de verificar diariamente, antes de finalizar la jornada, que los sectores intervenidos mantengan iluminación nocturna y, de ser necesario, instalar los reflectores provisorios correspondientes.</p>' +
      '<p>Agradecemos su comprensión mientras avanzamos con estas mejoras, que tienen como objetivo optimizar la seguridad y el funcionamiento del alumbrado público del barrio.</p>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
      '</div>'
  },
  {
    id:'agua_jun26',
    title:'Revisión de Instalaciones Internas de Agua',
    date:'Buenos Aires, junio de 2026',
    tag:'Comunicado informativo',
    pdfHref:'assets/docs/notices/revision-instalaciones-agua-junio-2026.pdf',
    desc:'Recomendación a propietarios de verificar el estado de cañerías internas ante trabajos de restablecimiento de la red de agua potable.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Comunicado informativo</span>' +
      '<div class="letter-kicker">Estimados propietarios:</div>' +
      '<p>En el marco de las tareas de mantenimiento, reacondicionamiento y puesta en funcionamiento de la red de distribución de agua del barrio, se ha detectado que algunas instalaciones domiciliarias podrían presentar deterioros ocasionados por el paso del tiempo, la exposición a las condiciones climáticas y la falta de uso prolongada.</p>' +
      '<p>Por tal motivo, recomendamos a todos los propietarios verificar el estado de las cañerías internas de sus lotes y, de ser posible, solicitar la revisión de un plomero de confianza para detectar pérdidas, fisuras, roturas o cualquier otra anomalía que pudiera afectar el correcto funcionamiento de la instalación.</p>' +
      '<p>Durante las pruebas y tareas de restablecimiento de presión se han observado algunos casos en los que se produjeron filtraciones o pérdidas en instalaciones internas debido a su estado de conservación. Por esta razón, consideramos importante realizar una revisión preventiva para evitar inconvenientes futuros y minimizar riesgos de daños dentro de las propiedades.</p>' +
      '<p>Asimismo, durante los próximos días podrían llevarse adelante trabajos sobre las conexiones domiciliarias, incluyendo interrupciones temporales del suministro en determinados sectores, según lo requieran las tareas de mantenimiento programadas.</p>' +
      '<p>Agradecemos la colaboración de todos los propietarios y quedamos a disposición para cualquier consulta.</p>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'cavance_may26',
    title:'Informe Mensual de Trabajos - Mayo 2026',
    date:'ZANARA - Desarrollo y Gerenciamiento de Construcción',
    tag:'Informe de avance de obras',
    pdfHref:'assets/docs/notices/zanara-informe-obra-mayo-2026.pdf',
    desc:'Avances en red eléctrica, cloacas, agua potable, seguridad, mantenimiento y vialidades en mayo 2026.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Informe de avance de obras</span>' +
      '<p>A continuación se presenta el informe mensual de trabajos en el Barrio Lago de Manzanares correspondiente al mes de <strong>Mayo 2026</strong>, elaborado por <strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong>.</p>' +
      '<div class="letter-highlight"><strong>Resumen del mes de Mayo</strong>' +
      '<strong>Principales avances:</strong> Colocación de motores para el portón de la entrada. Confección del proyecto de vialidades internas en el barrio. Se continúa con las tareas de mantenimiento y limpieza general del predio. Se continúa con la colocación del cerco perimetral. Se completó el desmonte de la zona Sur. Se puso en servicio la red cloacal Zona Norte. Se realizaron pruebas en la red de agua potable.</div>' +
      '<div class="notice-section-title">1. Red Eléctrica</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody>' +
      '<tr><td>Relevamiento del tendido eléctrico existente - Zona Norte</td><td>TECNAO</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Relevamiento de pilares existentes</td><td>—</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Reparaciones de la red de alumbrado y provisión de farolas – Zona Norte</td><td>A definir</td><td>En licitación</td></tr>' +
      '<tr><td>Reparación del suministro de energía eléctrica</td><td>Edenor</td><td>En proceso</td></tr>' +
      '</tbody></table>' +
      '<p>Se ha realizado un relevamiento extenso de todos los pilares del barrio, obteniendo un detalle de la estructura de cada uno. Se han licitado las reparaciones de la red.</p>' +
      '<div class="notice-section-title">2. Red Cloacal</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody>' +
      '<tr><td>Relevamiento de bocas de inspección y prueba hidráulica – Zona Norte</td><td>BROCA</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Puesta en servicio de la red cloacal – Zona Norte</td><td>BROCA</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Vaciado de la planta de tratamiento de efluentes y estaciones elevadoras - Norte</td><td>BROCA</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Normalización de la red cloacal – Zona Norte</td><td>A definir</td><td>En licitación</td></tr>' +
      '<tr><td>Equipamiento de Planta de Tratamiento y Estación Elevadora – Zona Norte</td><td>A definir</td><td>En licitación</td></tr>' +
      '</tbody></table>' +
      '<p>Se ha completado la puesta en servicio de la red de cloacas, incluyendo desobstrucción de bocas de registro, reparación de tramos de cañería y reacondicionamiento de tapas. Se licitó la reparación de anomalías mayores.</p>' +
      '<div class="notice-section-title">3. Red de Agua Potable</div>' +
      '<p>Tras pruebas de la red se detectaron pérdidas puntuales en conexiones domiciliarias y troncales. Se solicita a los propietarios que avisen de pérdidas visibles en el barrio.</p>' +
      '<div class="notice-section-title">4. Seguridad</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody>' +
      '<tr><td>Automatización de portones de entrada – Zona Norte</td><td>KARTOS</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Cercado del perímetro del cerco – Zona Norte</td><td>LEGUIZAMÓN ALAMBRADOS</td><td>En proceso</td></tr>' +
      '<tr><td>Instalación carteles "Prohibido Bañarse"</td><td>DÍAZ MANTENIMIENTO</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Sistema de Seguridad Integral – Norte y Sur</td><td>A definir</td><td>En licitación</td></tr>' +
      '</tbody></table>' +
      '<p>Se han instalado los motores para la apertura automática de los portones de entrada. Continúan las tareas de cercado perimetral.</p>' +
      '<div class="notice-section-title">5. Mantenimiento</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody>' +
      '<tr><td>Parquización – Zona Norte</td><td>MANTENIMIENTO DÍAZ</td><td>En proceso</td></tr>' +
      '<tr><td>Fumigación – Norte y Sur</td><td>PyP</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Limpieza con retroexcavadoras – Norte y Sur</td><td>American Vial</td><td>En proceso</td></tr>' +
      '</tbody></table>' +
      '<p>Se ha completado la fumigación del predio contra malezas y hojas anchas. Se completó el desmonte de la zona Sur. Habrá retroexcavadoras trabajando en los márgenes del arroyo y la laguna.</p>' +
      '<div class="notice-section-title">6. Vialidades</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody>' +
      '<tr><td>Proyecto Vial – Zona Norte</td><td>PEESA</td><td><strong>Completado</strong></td></tr>' +
      '</tbody></table>' +
      '<p>A fines de mayo se recibió el proyecto de red vial propuesto por la contratista, que define el paquete estructural para el pavimento, radios de giro, longitudes, pendientes y anchos de calzada. Se enviaron probetas de suelo a ensayar para determinar su aptitud de uso.</p>' +
      '<div class="letter-signature">Atentamente,<br><strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong><br>En representación de Administración Lago de Manzanares</div>' +
    '</div>'
  },
  {
    id:'cavance_abr26',
    title:'Informe Mensual de Trabajos - Abril 2026',
    date:'ZANARA - Desarrollo y Gerenciamiento de Construcción',
    tag:'Informe de avance de obras',
    pdfHref:'assets/docs/notices/zanara-informe-obra-abril-2026.pdf',
    desc:'Avances en red eléctrica, cloacas, agua potable, seguridad, mantenimiento y agrimensura en abril 2026.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Informe de avance de obras</span>' +
      '<p>A continuación se presenta el informe mensual de trabajos en el Barrio Lago de Manzanares correspondiente al mes de <strong>Abril 2026</strong>, elaborado por <strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong>.</p>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><img src="assets/images/notices/notice-informe-abril-2026-full-1.jpg" alt="Vista de Lago de Manzanares"></div>' +
      '</div>' +
      '<div class="letter-highlight"><strong>Resumen del mes de Abril</strong>' +
      '<strong>Principales avances:</strong> Colocación de motores para el portón de la entrada. Extracción de muestras de suelo para definir el relleno de las calles. Se continúa con mantenimiento y limpieza general del predio. Se inició con la colocación de un nuevo cerco perimetral. Se avanzó con el desmonte de la zona Sur. Se vació la planta de tratamiento y estaciones elevadoras. Se licitó la reparación de la red eléctrica junto con el alumbrado. Se fumigó todo el barrio. Se realizaron pruebas en la red de agua potable. Se avanzó con trabajos de agrimensura.<br><br>' +
      '<strong>Temas a considerar:</strong> La planta de tratamiento cloacal todavía no está operativa. Hay un tramo de red cloacal que necesita ser reparado. La red de agua presenta pérdidas que deben repararse. Tanto la red eléctrica como el alumbrado público presentan fallas. Las constantes lluvias dificultaron el avance de las tareas.</div>' +
      '<div class="notice-section-title">1. Red Eléctrica</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody>' +
      '<tr><td>Relevamiento del tendido eléctrico existente - Zona Norte</td><td>TECNAO</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Reparaciones de la red y rehacer las partes saqueadas - Zona Norte</td><td>A definir</td><td>En licitación</td></tr>' +
      '<tr><td>Reparaciones de la red de alumbrado y provisión de farolas - Zona Norte</td><td>A definir</td><td>En licitación</td></tr>' +
      '<tr><td>Mejora del suministro de energía eléctrica</td><td>Edenor</td><td>En proceso</td></tr>' +
      '</tbody></table>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Estado actual de la red eléctrica</div><img src="assets/images/notices/notice-informe-abril-2026-full-2.jpg" alt="Estado actual de la red eléctrica"></div>' +
      '</div>' +
      '<p>Edenor y su contratista Rowing efectuaron visitas para relevar el estado actual e intervinieron en pilares. Se ha licitado la reparación de la red para confeccionar un contrato, incluyendo luminarias defectuosas y servicio eléctrico interno.</p>' +
      '<div class="notice-section-title">2. Red Cloacal</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody>' +
      '<tr><td>Relevamiento de bocas de inspección y prueba hidráulica - Zona Norte</td><td>BROCA</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Reparaciones de bocas de registro - Zona Norte</td><td>BROCA</td><td>En proceso</td></tr>' +
      '<tr><td>Vaciado de la planta de tratamiento y estaciones elevadoras</td><td>BROCA</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Reparación de tramo de red de cloacas - Zona Norte</td><td>A definir</td><td>En licitación</td></tr>' +
      '<tr><td>Reacondicionamiento planta de tratamiento y estaciones elevadoras</td><td>A definir</td><td>En proyecto</td></tr>' +
      '</tbody></table>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Estado actual bocas de registro</div><img src="assets/images/notices/notice-informe-abril-2026-full-3.jpg" alt="Estado actual bocas de registro"></div>' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Vaciado planta de tratamiento</div><img src="assets/images/notices/notice-informe-abril-2026-full-4.jpg" alt="Vaciado planta de tratamiento y estaciones elevadoras"></div>' +
      '</div>' +
      '<p>Se finalizó el relevamiento inicial, descubriendo todas las bocas de registro enterradas bajo la calle. Se ejecutaron tareas de desobstrucción durante todo el mes. En el diagnóstico hay alrededor de 800m de cañería que deberán tenderse nuevamente.</p>' +
      '<div class="notice-section-title">3. Red de Agua Potable</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody>' +
      '<tr><td>Reparación de pérdidas puntuales en la red - Zona Norte</td><td>MH</td><td>En proceso</td></tr>' +
      '</tbody></table>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Estado del cuarto de bombeo</div><img src="assets/images/notices/notice-informe-abril-2026-full-5.jpg" alt="Estado del cuarto de bombeo"></div>' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Bomba sumergible e hidrante</div><img src="assets/images/notices/notice-informe-abril-2026-full-6.jpg" alt="Bomba sumergible retirada e hidrante averiado"></div>' +
      '</div>' +
      '<p>Se repararán las pérdidas puntuales más notorias para elevar la presión del sistema. Queda pendiente la reparación de hidrantes para bomberos, que se reemplazarán en mayo.</p>' +
      '<div class="notice-section-title">4. Seguridad</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody>' +
      '<tr><td>Automatización de portones de entrada - Zona Norte</td><td>KARTOS</td><td><strong>Completado</strong></td></tr>' +
      '<tr><td>Cercado del perímetro del cerco</td><td>LEGUIZAMÓN ALAMBRADOS</td><td>En proceso</td></tr>' +
      '<tr><td>Ampliación y puesta en valor de las rejas de entrada</td><td>A definir</td><td>En licitación</td></tr>' +
      '<tr><td>Readecuación de seguridad en el cuarto de bombeo</td><td>A definir</td><td>En licitación</td></tr>' +
      '<tr><td>Instalación carteles "Prohibido Bañarse"</td><td>DÍAZ MANTENIMIENTO</td><td><strong>Completado</strong></td></tr>' +
      '</tbody></table>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Portones de entrada con motores instalados</div><img src="assets/images/notices/notice-informe-abril-2026-full-7.jpg" alt="Portones de entrada con motores instalados"></div>' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Trabajos de cercado perimetral</div><img src="assets/images/notices/notice-informe-abril-2026-full-8.jpg" alt="Trabajos de cercado en el perímetro del barrio"></div>' +
      '</div>' +
      '<p>Se instalaron los motores para apertura automática de portones. Han comenzado las tareas de cercado perimetral con malla electrosoldada de 2m con 2 líneas de púas y murete de hormigón. Se instalaron carteles de "Prohibido Bañarse" cerca de la laguna.</p>' +
      '<div class="notice-section-title">5. Mantenimiento</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody>' +
      '<tr><td>Parquización - Zona Norte</td><td>MANTENIMIENTO DÍAZ</td><td>En proceso</td></tr>' +
      '<tr><td>Fumigación</td><td>PyP</td><td><strong>Completado</strong></td></tr>' +
      '</tbody></table>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Avance de mantenimiento</div><img src="assets/images/notices/notice-informe-abril-2026-full-9.jpg" alt="Avance de mantenimiento y parquización"></div>' +
      '</div>' +
      '<p>Se completó la fumigación del predio contra malezas y hojas anchas. Se adquirió una máquina Giro Cero para complementar las tareas de jardinería.</p>' +
      '<div class="notice-section-title">6. Agrimensura / Topografía</div>' +
      '<p>Se avanzó con demarcación de puntos fijos a lo largo de todo el barrio para futuros trabajos de topografía. <strong>Puntos Naranjas:</strong> delimitación del cerco. <strong>Puntos Azules:</strong> puntos fijos para relevamiento topográfico. Se solicita a los propietarios mantener la integridad de estos puntos.</p>' +
      '<div class="letter-signature">Atentamente,<br><strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong><br>En representación de Administración Lago de Manzanares</div>' +
    '</div>'
  },
  {
    id:'minuta_abr26',
    title:'Informe de Reunión con Propietarios - Abril 2026',
    date:'Administración Lago de Manzanares',
    tag:'Comunicado',
    pdfHref:'assets/docs/notices/minuta-reunion-propietarios-abril-2026.pdf',
    desc:'Resumen de la reunión del 25 de abril: gastos administrativos, morosidad, ARBA, obras y seguridad.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Comunicado</span>' +
      '<p>A continuación compartimos un resumen detallado de los temas abordados en la reunión mantenida el <strong>25 de abril de 2026</strong>, cuyo objetivo principal fue generar un espacio de diálogo directo, reforzar la comunicación con los propietarios y tratar aspectos clave vinculados al funcionamiento y desarrollo del barrio.</p>' +
      '<div class="notice-section-title">Objetivo de la Reunión</div>' +
      '<p>Durante el encuentro se hizo especial hincapié en la necesidad de fortalecer los canales de comunicación, dado que se detectó una baja respuesta a las comunicaciones enviadas por correo electrónico. La reunión permitió intercambiar opiniones, aclarar dudas y poner en común la situación actual del barrio.</p>' +
      '<div class="notice-section-title">Gastos Administrativos y Morosidad</div>' +
      '<p>Los gastos administrativos actuales están destinados a cubrir servicios comunes: portería, mantenimiento general, consumo de energía eléctrica y seguridad. La recaudación actual resulta insuficiente debido al alto nivel de morosidad existente.</p>' +
      '<div class="letter-highlight">' +
        '<strong>Medidas definidas:</strong><br>' +
        '• Se avanzará en la actualización de la base de datos de contacto.<br>' +
        '• Se intensificará el contacto individual con propietarios para regularizar la situación.<br>' +
        '• A partir de <strong>mayo de 2026</strong> se aplicarán intereses por mora sobre los saldos impagos.<br>' +
        '• Una vez agotadas las instancias de diálogo, se evaluará el inicio de <strong>acciones legales</strong> contra los propietarios morosos.<br><br>' +
        '<strong>Regularización:</strong> El pago equivalente a 24 meses calculados a valores de noviembre de 2025 (total: $2.400.000) permite normalizar deudas acumuladas en años anteriores.' +
      '</div>' +
      '<div class="notice-section-title">ARBA</div>' +
      '<p>La mayoría de los lotes de la Zona Norte ya cuentan con su partida individual ante ARBA. El incumplimiento en el pago puede derivar en acciones judiciales, embargos e inconvenientes al momento de escriturar. En el próximo resumen de gastos administrativos se adjuntará un listado con las partidas correspondientes a cada lote.</p>' +
      '<div class="notice-section-title">Obras y Avances</div>' +
      '<table class="notice-table"><thead><tr><th>Zona</th><th>Avances</th></tr></thead><tbody>' +
        '<tr><td><strong>Zona Norte</strong></td><td>Edenor está realizando una revisión del sistema eléctrico con reemplazo de cajas deterioradas. Se avanzará en la mejora de tensión e instalación de luminarias LED.</td></tr>' +
        '<tr><td><strong>Zona Sur</strong></td><td>Continúan las tareas de desmonte (finalización estimada: 1 mes). Luego se avanzará con limpieza y preparación del terreno. Sector con mayores dificultades por zonas inundables y cercanía al río Luján.</td></tr>' +
      '</tbody></table>' +
      '<div class="notice-section-title">Infraestructura y Seguridad</div>' +
      '<p><strong>Infraestructura:</strong> La infraestructura del barrio se encuentra operativa en términos generales. Se identificaron tramos de cañerías dañadas a reparar y necesidad de mantenimiento en la planta de tratamiento.</p>' +
      '<p><strong>Seguridad:</strong> Se logró una disminución en los episodios de intrusión. A partir de mayo se reducirá el servicio policial (se mantiene únicamente el móvil nocturno). Se continúa consolidando el cerco perimetral con obstáculos naturales en sectores vulnerables.</p>' +
      '<div class="notice-section-title">Desarrollo y Obras Futuras</div>' +
      '<div class="letter-highlight">' +
        '• <strong>Zona Norte:</strong> posible escrituración durante el primer semestre del próximo año.<br>' +
        '• <strong>Zona Sur:</strong> plazo estimado de desarrollo entre 18 y 24 meses.<br>' +
        '• Se prevé rediseño del acceso al barrio con propuesta más amplia y moderna.<br>' +
        '• Club House en etapa de planificación, sujeto a aprobaciones municipales.' +
      '</div>' +
      '<div class="notice-section-title">Convivencia y Reglamentación</div>' +
      '<p>Se abordaron problemáticas vinculadas a la convivencia, principalmente el exceso de velocidad. Se evaluará la implementación de multas. Se comenzará a trabajar en la actualización del reglamento de convivencia.</p>' +
      '<div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div>' +
    '</div>'
  },
  {
    id:'cavance26',
    title:'Informe Mensual de Trabajos - Marzo 2026',
    date:'ZANARA - Desarrollo y Gerenciamiento de Construcción',
    tag:'Informe de avance de obras',
    pdfHref:'assets/docs/notices/zanara-informe-obra-marzo-2026.pdf',
    desc:'Avances en red eléctrica, cloacas, agua potable, seguridad y mantenimiento del barrio.',
    bodyHtml:'<div class="letter-content">' +
      '<span class="notice-tag">Informe de avance de obras</span>' +
      '<p>A continuación se presenta el informe mensual de trabajos en el Barrio Lago de Manzanares, elaborado por <strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong>.</p>' +
      '<div class="letter-highlight"><strong>Resumen del mes de Marzo</strong><strong>Principales avances:</strong> Se inició con la puesta en valor del servicio eléctrico. Se reemplazó la bomba sumergible de agua y se realizaron pruebas en la red. Se relevaron y comenzaron a reparar las redes cloacales. Se avanzó en trabajos de seguridad (portones, cámaras). Se continúa con las tareas de mantenimiento y limpieza general.<br><br><strong>Temas a considerar:</strong> La planta de tratamiento cloacal y estación de bombeo todavía no está operativa. La red de agua presenta pérdidas que deben repararse. Tanto la red eléctrica como el alumbrado público presentan fallas.</div>' +
      '<div class="notice-section-title">1. Red Eléctrica</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody><tr><td>Relevamiento del tendido eléctrico existente - Zona Norte</td><td>TECNAO</td><td><strong>Completado</strong></td></tr><tr><td>Reparaciones de la red y rehacer las partes saqueadas - Zona Norte</td><td>A definir</td><td>En licitación</td></tr><tr><td>Mejora del suministro de energía eléctrica</td><td>Edenor</td><td>En proceso</td></tr></tbody></table>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Red eléctrica - estado actual</div><img src="assets/images/notices/notice-informe-marzo-2026-full-1.jpg" alt="Red eléctrica - estado actual"></div>' +
        '<div class="notice-gallery-card"><img src="assets/images/notices/notice-informe-marzo-2026-full-2.jpg" alt="Instalaciones eléctricas a reparar"></div>' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Alumbrado público</div><img src="assets/images/notices/notice-informe-marzo-2026-full-3.jpg" alt="Alumbrado público"></div>' +
        '<div class="notice-gallery-card"><img src="assets/images/notices/notice-informe-marzo-2026-full-4.jpg" alt="Columnas y tendido eléctrico"></div>' +
      '</div>' +
      '<p>Se mantuvieron reuniones con la distribuidora exponiendo el estado de la red. Las reparaciones comenzarán luego del relevamiento eléctrico.</p>' +
      '<div class="notice-section-title">2. Red Cloacal</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody><tr><td>Relevamiento de bocas de inspección y prueba hidráulica - Zona Norte</td><td>BROCA</td><td><strong>Completado</strong></td></tr><tr><td>Reparaciones de la red en mal estado - Zona Norte</td><td>BROCA</td><td>En proceso</td></tr><tr><td>Reequipamiento de la planta de tratamiento y estaciones elevadoras</td><td>A definir</td><td>Pendiente suministro eléctrico</td></tr></tbody></table>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Bocas de registro</div><img src="assets/images/notices/notice-informe-marzo-2026-full-5.jpg" alt="Bocas de registro"></div>' +
        '<div class="notice-gallery-card"><img src="assets/images/notices/notice-informe-marzo-2026-full-6.jpg" alt="Sector de red cloacal"></div>' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Planta de tratamiento</div><img src="assets/images/notices/notice-informe-marzo-2026-full-7.jpg" alt="Planta de tratamiento"></div>' +
        '<div class="notice-gallery-card"><img src="assets/images/notices/notice-informe-marzo-2026-full-8.jpg" alt="Equipo de planta de tratamiento"></div>' +
      '</div>' +
      '<p>Se finalizó el relevamiento inicial. Se ejecutarán tareas de limpieza, desobstrucción y acondicionamiento. La planta de tratamiento permanecerá sin equipar hasta asegurar suministro eléctrico confiable.</p>' +
      '<div class="notice-section-title">3. Red de Agua Potable</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody><tr><td>Reemplazo de bomba sumergible con tablero de control</td><td>MH</td><td><strong>Completado</strong></td></tr><tr><td>Relevamiento de la red de agua - Zona Norte</td><td>MH</td><td>En proceso</td></tr><tr><td>Relevamiento del equipo de bombeo existente</td><td>GRUNDFOS</td><td><strong>Completado</strong></td></tr></tbody></table>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Cuarto de bombeo</div><img src="assets/images/notices/notice-informe-marzo-2026-full-9.jpg" alt="Cuarto de bombeo"></div>' +
        '<div class="notice-gallery-card"><img src="assets/images/notices/notice-informe-marzo-2026-full-10.jpg" alt="Tablero de control de agua"></div>' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Bomba sumergible retirada</div><img src="assets/images/notices/notice-informe-marzo-2026-full-11.jpg" alt="Bomba sumergible retirada"></div>' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Hidrante averiado</div><img src="assets/images/notices/notice-informe-marzo-2026-full-12.jpg" alt="Hidrante averiado"></div>' +
      '</div>' +
      '<p>Se reemplazó la bomba sumergible averiada con tablero de control y presurizador. Se detectaron fugas y artefactos defectuosos. El equipo de bombeo fue relevado por GRUNDFOS, pendiente cotización.</p>' +
      '<div class="notice-section-title">4. Seguridad</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody><tr><td>Automatización de portones de entrada - Zona Norte</td><td>KARTOS</td><td>En proceso</td></tr><tr><td>Cierre del perímetro con cercado</td><td>A definir</td><td>En licitación</td></tr><tr><td>Seguridad del cuarto de bombeo</td><td>KARTOS</td><td>En proceso</td></tr><tr><td>Cámaras y domo</td><td>-</td><td><strong>Completado</strong></td></tr></tbody></table>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Motores del portón</div><img src="assets/images/notices/notice-informe-marzo-2026-full-13.jpg" alt="Motores del portón"></div>' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Acceso cuarto de bombeo</div><img src="assets/images/notices/notice-informe-marzo-2026-full-14.jpg" alt="Acceso al cuarto de bombeo"></div>' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Tablero bomba sumergible</div><img src="assets/images/notices/notice-informe-marzo-2026-full-15.jpg" alt="Tablero bomba sumergible"></div>' +
        '<div class="notice-gallery-card"><img src="assets/images/notices/notice-informe-marzo-2026-full-16.jpg" alt="Área de seguridad y perímetro"></div>' +
      '</div>' +
      '<p>Se contrató la automatización de portones para apertura desde el celular. Está en licitación el cercado perimetral.</p>' +
      '<div class="notice-section-title">5. Mantenimiento</div>' +
      '<table class="notice-table"><thead><tr><th>Concepto</th><th>Empresa / Contratista</th><th>Estado</th></tr></thead><tbody><tr><td>Parquización - Zona Norte</td><td>MANTENIMIENTO DÍAZ</td><td>En proceso</td></tr><tr><td>Colocación de carteles “prohibido bañarse”</td><td>MANTENIMIENTO DÍAZ</td><td>En proceso</td></tr></tbody></table>' +
      '<div class="notice-gallery">' +
        '<div class="notice-gallery-card"><div class="notice-gallery-label">Avance de mantenimiento</div><img src="assets/images/notices/notice-informe-marzo-2026-full-17.jpg" alt="Avance de mantenimiento"></div>' +
        '<div class="notice-gallery-card"><img src="assets/images/notices/notice-informe-marzo-2026-full-18.jpg" alt="Tareas de mantenimiento con maquinaria"></div>' +
      '</div>' +
      '<p>Pendiente fumigación del predio. Se realizan tareas con mini pala y camión para colectar la suciedad del desmalezamiento.</p>' +
      '<div class="letter-signature">Atentamente,<br><strong>ZANARA - Desarrollo y Gerenciamiento de Construcción</strong><br>En representación de Administración Lago de Manzanares</div>' +
    '</div>'
  },
  {
    id:'ctopo',
    title:'Trabajos de medición topográfica y relevamiento de pilares',
    date:'Buenos Aires, 9 de marzo de 2026',
    tag:'Aviso operativo',
    desc:'Empresa ZANARA realiza relevamiento de pilares eléctricos. No alarmarse ante presencia de operarios.',
    bodyHtml:'<div class="letter-content"><span class="notice-tag">Aviso operativo</span><p>Les informamos que durante la presente semana se estarán realizando <strong>trabajos de medición topográfica y relevamiento de pilares eléctricos</strong> dentro del predio.</p><p>Las tareas estarán a cargo de personal autorizado de la empresa <strong>ZANARA</strong>, por lo que les solicitamos no alarmarse ante la presencia de operarios con equipos de medición en distintas zonas del barrio.</p><p>Ante cualquier consulta, pueden comunicarse con la Administración.</p><div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div></div>'
  },
  {
    id:'cfede',
    title:'Carta de Federico Vilariño a los Propietarios',
    date:'Mensaje personal del desarrollador',
    tag:'Carta personal',
    desc:'Mensaje sobre el estado del barrio, la nueva etapa de trabajo y la importancia de regularizar gastos administrativos.',
    bodyHtml:'<div class="letter-content"><span class="notice-tag">Carta personal</span><p>El sábado pasado tuve el gusto de conocer a varios propietarios del barrio, donde hice una breve exposición de las tareas que vamos a realizar e intenté contestar algunas inquietudes.</p><p>En la medida que van pasando los días nos vamos encontrando con un grado de deterioro mayor al que pensábamos, pero esa es nuestra responsabilidad: la asumimos y seguimos adelante con entusiasmo.</p><div class="letter-highlight"><strong>Sobre los propietarios que eligieron quedarse</strong>Habría que estar agradecido a esas personas, ya que si no hubiera sido así pongo en duda que hubiera habido algún oferente para desarrollar hoy el barrio. Por eso escribo estas líneas para agradecer a los que están pagando los gastos administrativos e invitar a los que aún no lo han hecho. El pago de los últimos 24 meses es más una obligación moral que económica.</div><div class="letter-signature">Saludos cordiales,<br><strong>Federico Vilariño</strong></div></div>'
  },
  {
    id:'cmin',
    title:'Minuta de reunión - 07 de febrero de 2026',
    date:'Casa del Ing. Farías - Lago de Manzanares',
    tag:'Reunión de propietarios',
    desc:'Resumen de los temas tratados: desmonte, estudios técnicos, seguridad, infraestructura y gastos administrativos.',
    bodyHtml:'<div class="letter-content"><span class="notice-tag">Reunión de propietarios</span><p>Estimados propietarios, a continuación les acercamos la minuta de la reunión realizada el 07 de febrero en la casa del Ing. Farías.</p><div class="letter-highlight"><strong>1. Desmonte y ordenamiento</strong>Se contrató una empresa para iniciar las tareas de desmonte. Se prevé que esta etapa demande varios meses, especialmente en la zona Sur.</div><div class="letter-highlight"><strong>2. Estudios técnicos en curso</strong>Desde febrero trabaja una empresa a cargo del Ing. Gonzalo Fontana, realizando estudios de red eléctrica y agua, caminos, batimetría del lago, topografía y evaluaciones hidráulicas.</div><div class="letter-highlight"><strong>3. Seguridad</strong>Reparación y colocación de portones. Instalación de barreras electrónicas. Refuerzo del cerco perimetral. Sistema de identificación para propietarios.</div><div class="letter-highlight"><strong>4. Infraestructura y servicios</strong>Prioridades: agua, electricidad, caminos, cloacas y guardia. Se realizará relevamiento técnico integral.</div><div class="letter-highlight"><strong>5. Regularización legal y administrativa</strong>Zona Norte más avanzada. Se evalúa constitución de fideicomiso y actualización del reglamento interno.</div><div class="letter-highlight"><strong>6. Gastos administrativos</strong>Se remarcó la importancia de regularizar el pago y generar un fondo de reserva. Se solicita abonar los últimos 24 meses a valor diciembre.</div><div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div></div>'
  },
  {
    id:'cinicio',
    title:'Inicio de la nueva gestión administrativa',
    date:'Diciembre 2025',
    tag:'Comunicado institucional',
    desc:'Inicio de una nueva etapa de administración, transparencia y publicación mensual de liquidaciones.',
    bodyHtml:'<div class="letter-content"><span class="notice-tag">Comunicado institucional</span><p>Informamos a todos los propietarios que desde diciembre ha comenzado una nueva etapa en la administración del <strong>Barrio Lago de Manzanares</strong>, con el compromiso de trabajar con transparencia, orden y mejora continua.</p><p>A partir de esta nueva gestión, se publicarán mensualmente las <strong>liquidaciones de gastos administrativos</strong>, para que todos los propietarios puedan acceder fácilmente a la información y verificar el detalle de ingresos y egresos.</p><div class="letter-signature">Atentamente,<br><strong>Administración Lago de Manzanares</strong></div></div>'
  }
];

var MESES = {
  dic26:{id:"dic26",mes:"Diciembre",anio:"2026",vto:"15/01/2027",periodo:"1 al 31/12/2026",status:"ok",badge:"Cerrado",
    saldoInicial:7600.06,
    docs:[
      {label:"Liquidación Diciembre 2026 (PDF)",href:DIC_2026_PDFS.liquidacion,primary:true},
      {label:"Estado de cuenta propietarios (PDF)",href:DIC_2026_PDFS.estado}
    ],
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0018",2037000],["Heflein, Gaston","Fc. 002-0059",2080500],["Jara, Julio E.","Fc. 001-0057",2037000],["Leiva, Miguel Angel","Fc. 001-0095",3005000],["Honorarios administracion","Fc. 001-0069",5250000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 12-26",56379.08],["Heflein, Gaston","Monotributo 12-26",75099.08],["Jara, Julio E.","Monotributo 12-26",49527.18],["Leiva, Miguel Angel","Monotributo 12-26",84612.93]]},
      seguros:{label:"Seguros",items:[
        ["Seguro Accidentes Personales 2/3","Poliza nro. 10524946",55860],["Seguro Responsabilidad Civil 10/11","Poliza nro. 271754",55584.4]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Transferencia",20000000],["Soda Belen SRL","Fc. 0002-14671 / 14044",157700],["Mayra Baño Quimico","Transferencia",65000],["Celular administracion","Fc. 1340-29587",9428.01],["Abono web virtual","Rbo. 2896-6316-4888",213712]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Recoleccion de residuos","",50000],["Copias y articulos librería","Tkt. 00234991",44230]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo.1900-000",411000],["Cosefa","Fc. 015-00079",12524.83],["Edenor AP1","Cta. 5176834871",32948.85],["Edenor AP2","Cta. 1879443257",148619.47],["Edenor AP3","Cta. 2858919000",202922],["Edenor CH","Cta. 1962427174",146363.89],["Edenor POR","Cta. 6146537920",864425.13],["Edenor SS","Cta. 7056963671",35418.08]]}
    },
    ingresos:[
      ["Giacchino, Diego","E19",500000],
      ["Tutina SA","I12 I13 J05 J06",1200000],
      ["Vilariño, Maria","Y22",150000],
      ["Puletti, Eduardo","Y38",300000],
      ["Fragale, Guillermo","G16",300000],
      ["Meligeni, Claudio","J08",300000],
      ["Stabile, Diego","L14",300000],
      ["Colombo, Nicolas","B03 H17 H18",1909440],
      ["Blanco, Jorge","Y32",150000],
      ["Graziano, Gabriel","H13 N14",600000],
      ["Novillo Almada, Facundo","J04",300000],
      ["Gardey, Ricardo","E18",300000],
      ["Barberio, Marta Susana","I10 M02",600000],
      ["Chamson, Axel","G09 G11 N09",900000],
      ["Goñi, Uki","K06 K07",2400000],
      ["Rojas, Eva","A26",300000],
      ["Palpacelli, Carlos","A10 A11 A12 B07 B09 D02 J11 L12 M15 M16 M17",2850000],
      ["Nogues, Martin","E17",300000],
      ["Castellarin, Gladys","C04",75027],
      ["Rotaeche, Luis","F14 F21",600000.35],
      ["Calderon Oña, Juan C.","O03",612000],
      ["Weiss, Vernon","O07",300000],
      ["Quintana, Juan M.","B01",412486],
      ["Cacios, Jorge","B13",300000],
      ["Lastra, Patricio","E03 E04",600000],
      ["Najo, Susana","F08 F09 F10 AE03",1200000],
      ["Imas, Luis","I11 G17",600000],
      ["Lopez, Fernando","G10 M01",600000],
      ["Valle, Marina","I15",300000],
      ["Ottonello, Miguel","G13 G14",600000],
      ["Fredes, Alcides","B08",300000],
      ["Marquez, Andrea","C47",300000],
      ["Aldanondo, Matias","A02",300000],
      ["Acuña, Hector","K02",300000],
      ["Lubnicki, Roberto","D20",300000],
      ["Stabile, Virginia","L01",500000],
      ["Brun, Joaquin","F02",500000],
      ["Woinilowicz, Hernan","A36 M05",4682875],
      ["Garibaldi, Osvaldo","A01 F06 Q57",1150000],
      ["Jasminoy, Ignacio","C15 N11 N12",900000],
      ["Gessner, Nicole","H10",300000],
      ["Casaux Alsina, Santiago","Q04",300000],
      ["Iturburu, Juan Pedro","E05 E06 I01 J01 J02",2000000],
      ["Tello, German","O04",150000],
      ["Stabile, Mauro","F11 F12 F13",900000],
      ["Erut, M. de los Angeles","A25",662323.25],
      ["Aporte/Prestamo Desarrollador","-",3770000]
    ]},
  nov26:{id:"nov26",mes:"Noviembre",anio:"2026",vto:"15/12/2026",periodo:"1 al 30/11/2026",status:"ok",badge:"Cerrado",
    saldoInicial:6110672.42,
    docs:[
      {label:"Liquidación Noviembre 2026 (PDF)",href:NOV_2026_PDFS.liquidacion,primary:true},
      {label:"Estado de cuenta propietarios (PDF)",href:NOV_2026_PDFS.estado}
    ],
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0017",1387000],["Heflein, Gaston","Fc. 001-0012",1430500],["Jara, Julio E.","Fc. 001-0056",1430500],["Leiva, Miguel Angel","Fc. 001-0094",2145000],["Honorarios administracion","Fc. 001-0064",3500000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 11-26",56379.08],["Heflein, Gaston","Monotributo 11-26",75099.08],["Jara, Julio E.","Monotributo 11-26",49527.18],["Leiva, Miguel Angel","Monotributo 11-26",84612.93]]},
      seguros:{label:"Seguros",items:[
        ["Seguro Accidentes Personales 1/3","Poliza nro. 10524946",55860],["Seguro Responsabilidad Civil 9/11","Poliza nro. 271754",55584.40]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Transferencia",20000000],["Soda Belen SRL","",0],["Mayra Baño Quimico","Transferencia",65000],["Celular administracion","Fc. 1340-29587246",9244],["Abono web virtual","Rbo. 2936-0139-4288",204339]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Recoleccion de residuos","Fc. 001-0094",50000],["Copias y art. Librería","Rbo. 6786",10000],["Cajas navidad guardias","Rbo. 33020916",159989.96]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo.1900-000947",390000],["Cosefa","Fc. 015-00079122",13257.56],["Edenor AP1","Cta. 5176834871",39678.98],["Edenor AP2","Cta. 1879443257",70296.51],["Edenor AP3","Cta. 2858919000",219371.16],["Edenor CH","Cta. 1962427174",146704.96],["Edenor POR","Cta. 6146537920",1018672.37],["Edenor SS","Cta. 7056963671",48778.79]]}
    },
    ingresos:[
      ["Fragale, Guillermo","G16",300000],
      ["Giacchino, Diego","E19",300000],
      ["Blanco, Jorge","Y32",150000],
      ["Palpacelli, Carlos","A10 A11 A12 B07 B09 D02 J11 L12 M15 M16 M17",2850000],
      ["Puletti, Alberto","Y38",300000],
      ["Nogues, Martin","E17",300000],
      ["Gardey, Ricardo","E18",300000],
      ["Stabile, Diego","L14",300000],
      ["Stabile, Mauro","F11 F12 F13",900000],
      ["Rotaeche, Luis","F14",300000.14],
      ["Rotaeche, Luis","F21",300000.21],
      ["Pastore, Luis","A26",300000],
      ["Fredes, Alcides","B08",300000],
      ["Chamson, Axel","G09 G11 N09",900000],
      ["Valle, Marina","I15",300000],
      ["Morales, Adriana","J08",300000],
      ["Manzelli, Natacha","I10 M02",600000],
      ["Najo, Susana","F08 F09 F10 AE03",1200000],
      ["Quintana, Juan Manuel","B01",300000],
      ["Weiss, Vernon","O07",300000],
      ["Lopez, Fernando","G10 M01",600000],
      ["Iturburu, Juan Pedro","E05 E06 I01 J01 J02",1000000],
      ["Lubnicki, Roberto","D20",300000],
      ["Marquez, Andrea","C47",300000],
      ["Ottonello, Miguel","G13 G14",600000],
      ["Acuña, Hector","K02",300000],
      ["Cacios, Jorge","B13",300000],
      ["Stabile, Virginia","F02",500000],
      ["Brun, Josefina","L01",500000],
      ["Lastra, Victoria","E03 E04",600000],
      ["Garibaldi, Osvaldo","A01 F06 Q57",650000],
      ["Aldanondo, Matias","A02",300000],
      ["Tello, German","O04",150000],
      ["Aon, Jeanette","H01",300000],
      ["Castellarin, Gladys","C04",300000],
      ["Casaux Alsina, Santiago","Q04",300000],
      ["Vilariño, Maria","Y22",150000],
      ["Erut, M. de los Angeles","A25",662323.25],
      ["Greco, Hugo","F19",300000],
      ["Jasminoy, Ignacio","C15 N11 N12",900000],
      ["Novillo Almada, Santiago","J04",300000],
      ["Tutina SA","I12 I13 J05 J06",1200000],
      ["Gassner, Nicole","H10",300000],
      ["Fidel, Adriana","N08",300000],
      ["Aporte/Prestamo Desarrollador","",4700000]
    ]
  },
  oct26:{id:"oct26",mes:"Octubre",anio:"2026",vto:"15/11/2026",periodo:"1 al 31/10/2026",status:"ok",badge:"Cerrado",
    saldoInicial:3883880.82,
    docs:[
      {label:"Liquidación Octubre 2026 (PDF)",href:OCT_2026_PDFS.liquidacion,primary:true},
      {label:"Estado de cuenta propietarios (PDF)",href:OCT_2026_PDFS.estado}
    ],
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0016",1300000],["Heflein, Gaston","Fc. 001-0010",1300000],
        ["Jara, Julio E.","Fc. 001-0055",1300000],["Leiva, Miguel Angel","Fc. 001-0093",1950000],
        ["Honorarios administracion","Transferencia",3500000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 10-26",56379.08],["Heflein, Gaston","Monotributo 10-26",75099.08],
        ["Jara, Julio E.","Monotributo 10-26",49527.18],["Leiva, Miguel Angel","Monotributo 10-26",84612.93]]},
      seguros:{label:"Seguros",items:[
        ["Seguro Responsabilidad Civil 8/11","Poliza nro. 271754",55584.40]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Transferencia",20000000],["Soda Belen SRL","Fc. 0002-12792 y 13374",163800],
        ["Mayra Baño Quimico","Transferencia",65000],["Celular administracion","Fc. 1340-22953772",8810],
        ["Abono web virtual","Rbo. 2936-6098-4060",200866]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Recoleccion de residuos","Fc. 001-0092",50000],
        ["Copias y art. Librería","Rbo. 1851124/5",29000],
        ["Alargue","Rbo. 054040",34000],
        ["Uniformes personal guardia","Fc.0004-00001643",826999.98]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo.1900-000887",388000],["Cosefa","Fc. 015-00078638",11966.28],
        ["Edenor AP1","Cta. 5176834871",34155.33],["Edenor AP2","Cta. 1879443257",31475.86],
        ["Edenor AP3","Cta. 2858919000",306705.33],["Edenor CH","Cta. 1962427174",149872.17],
        ["Edenor POR","Cta. 6146537920",769946.93],["Edenor SS","Cta. 7056963671",69806.57]]}
    },
    ingresos:[
      ["Palpacelli, Carlos","A10 A11 A12 B07 B09 D02 J11 L12 M15 M16 M17",4700000],
      ["Iturburu, Juan Pedro","E05 E06 I01 J01 J02",1000000],
      ["Puletti, Alberto","Y38",300000],
      ["Fragale, Guillermo","G16",300000],
      ["Morales, Adriana","J08",300000],
      ["Manzelli, Natacha","I10 M02",600000],
      ["Fernandez, Ricardo","B08",300000],
      ["Novillo Almada, Facundo","J04",300000],
      ["Najo, Susana","F08 F09 F10 AE03",1200000],
      ["Gardey, Ricardo","E18",300000],
      ["Pastore, Luis","A26",300000],
      ["Stabile, Mauro","F11 F12 F13",600000],
      ["Nogues, Martin","E17",300000],
      ["Quintana, Juan Manuel","B01",300000],
      ["Stabile, Diego","L14",300000],
      ["Garibaldi, Osvaldo","A01 F06 Q57",1500000],
      ["Tutisa S.A.","I12 I13 J05 J06",1200000],
      ["Graziano, Gabriel","H13 N14",1200000],
      ["Chamson, Axel","G09 G11 N09",900000],
      ["Blanco, Jorge","Y32",300000],
      ["Letang, Gabriel","M04",300000],
      ["Valle, Marina","I15",300000],
      ["Rotaeche, Luis","F14 F21",600000.35],
      ["Calderon Oña, Juan C.","O03",300000],
      ["Lopez, Fernando","G10 M01",600000],
      ["Weiss, Vernon","O07",300000],
      ["Ottonello, Miguel","G13 G14",600000],
      ["Lubnicki, Roberto","D20",300000],
      ["Aldanondo, Matias","A02",300000],
      ["Lastra, Victoria","E03 E04",600000],
      ["Lanusse, Horacio","E02",2000000],
      ["Jasminoy, Ignacio","C15 N11 N12",900000],
      ["Aon, Jeanette","H01",300000],
      ["Demichelis, Daniela","M06",1471659],
      ["Brun, M. Josefina","F02 L01",1000000],
      ["Greco, Hugo","F19",300000],
      ["Candiotti, Florencia","Y11",300000],
      ["Marquez, Andrea","C47",300000],
      ["Acuña, Hector","K02",300000],
      ["Cacios, Jorge","B13",300000],
      ["Castellarin, Gladys","C04",75027],
      ["Najo, Susana","F09 F10",82136.12],
      ["Gassner, Nicole","H10",300000],
      ["Vilariño, Maria","Y22",300000],
      ["Casaux Alsina, Santiago","Q04",300000],
      ["Erut, M. de los Angeles","A25",662323.25],
      ["Garat, Maximo","Y09",612000],
      ["Jasminoy, Ignacio","C15",224973],
      ["Beloli, Hugo","B02",300000],
      ["Vilariño, Maria","Y22",860280],
      ["Farias, Daniel","AC02 AC03 AC04 AC05 AC06",1500000],
      ["Brave, Marcelo","D05 D06 L08 L09",1200000],
      ["Imas, Luis","I11 G17",600000],
      ["Tello, German","O04",150000],
      ["Iskowit, Sergio","N08",300000]
    ]
  },
  sep26:{id:"sep26",mes:"Septiembre",anio:"2026",vto:"15/10/2026",periodo:"1 al 30/09/2026",status:"ok",badge:"Cerrado",
    saldoInicial:5563.45,
    docs:[
      {label:"Liquidación Septiembre 2026 (PDF)",href:SEP_2026_PDFS.liquidacion,primary:true},
      {label:"Estado de cuenta propietarios (PDF)",href:SEP_2026_PDFS.estado}
    ],
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0015",1000000],["Heflein, Gaston","Fc. 001-0009",1000000],
        ["Jara, Julio E.","Fc. 001-0054",1000000],["Leiva, Miguel Angel","Fc. 001-0092",1750000],
        ["Honorarios administracion","Transferencia",3500000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 09-26",56379.08],["Heflein, Gaston","Monotributo 09-26",75099.08],
        ["Jara, Julio E.","Monotributo 09-26",49527.18],["Leiva, Miguel Angel","Monotributo 09-26",84612.93]]},
      seguros:{label:"Seguros",items:[
        ["Seguro Responsabilidad Civil 7/11","Poliza nro. 271754",55584.40]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Transferencia / efectivo",20000000],["Soda Belen SRL","Transferencia",70000],
        ["Mayra Baño Quimico","Transferencia",60000],["Celular administracion","Fc. 1340-09694348",8810],
        ["Abono web virtual","Rbo. 2936-6098-4060",200866]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Fumigacion perimetral Grupo Alemor SRL","Fc. 3050-00008110",131098.17],
        ["Tricargo electronico Arvenar Inv. SRL","Fc. 0001-000000575",6072570],
        ["Manguera guardia","Rbo. 001-0765",27000],
        ["Copias y canilla baño guardia","Rbo. 006-4953",14400]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo.1900-000806",373200],["Cosefa","Fc. 015-00078149",11792.45],
        ["Edenor AP1","Cta. 5176834871",42375.75],["Edenor AP2","Cta. 1879443257",8148.46],
        ["Edenor AP3","Cta. 2858919000",215961.14],["Edenor CH","Cta. 1962427174",168030.78],
        ["Edenor POR","Cta. 6146537920",586798.83],["Edenor SS","Cta. 7056963671",100575.98]]}
    },
    ingresos:[
      ["Puletti, Alberto","Y38",300000],["Imas, Luis","I11 G17",600000],
      ["Fernandez, Ricardo","B08",300000],["Fragale, Guillermo","G16",300000],
      ["Goñi, Uki","K06 K07",400000],["Figueroa, Julio","B16",500000],
      ["Pastore, Luis","A26",300000],["Manzelli, Natacha","I10 M02",600000],
      ["Blanco, Jorge","Y32",300000],["Chamson, Axel","G09 G11 N09",900000],
      ["Novillo, Facundo","J04",600000],["Stabile, Diego","L14",300000],
      ["Letrang, Gabriel","M04",300000],["Lopez, Fernando","G10 M01",600000],
      ["Rotaeche, Luis","F21",300000.21],["Rotaeche, Luis","F14",300000.14],
      ["Pascual, Gonzalo","B10 B11 B12",3600000],["Casaux Alsina, Santiago","Q04",300000],
      ["Palpacelli, Carlos","A10 A11 A12 B07 B09 D02 J11 L12 M15 M16 M17",3300000],
      ["Gardey, Ricardo","E18",300000],["Greco, Hugo","F19",300000],
      ["Tutina S.A.","I12 I13 J05 J06",1200000],["Aguilera, Omar","Y39",516320],
      ["Lastra, Victoria","E03 E04",808000],["Morales, Adriana","J08",300000],
      ["Garibaldi, Osvaldo","A01 F06 Q57",900000],["Najo, Susana","F08 F09 F10 AE03",1200000],
      ["Cacios, Jorge","B13",300000],["Weiss, Vernon","O07",300000],
      ["Acuña, Hector","K02",300000],["Ottonello, Miguel","G13 G14",600000],
      ["Valle, Marina","I15",300000],["Castellarin, Gladys","C04",391642],
      ["Jasminoy, Ignacio","N11 N12",432000],["Jasminoy, Ignacio","C15 N11 N12",900000],
      ["Stabile, Mauro","F11 F12 F13",600000],["Brun, Joaquin","F01 L02",1000000],
      ["Marquez, Andrea","C47",300000],["Garcia, Carlos","M06",700000],
      ["Goldschtein, Javier","O05",50000],["Segovia, Diego","Q02",58292],
      ["Lubnicki, Roberto","D20",300000],["Candiotti, Florencia","Y11",300000],
      ["Gassner, Nicole","H10",300000],
      ["Aldanondo, Matias","A02",300000],["Aon, Jeanette","H01",300000],
      ["Garcia, Santiago","C43 H12",400000],["Nogues, Martin","E17",300000],
      ["Calderon Oña, Juan C.","O03",200000],["Beloli, Hugo","B02",300000],
      ["Tello, German","O04",150000],["Brave, Marcelo","D05 D06 L08 L09",1200000],
      ["Colombo, Nicolas","B03 H17 H18",1500000],["Farias, Daniel","AC02 AC03 AC04 AC05 AC06",1500000],
      ["Erut, Maria de los Angeles","A25",662323.25],["Fidel, Adriana","N08",300000],
      ["Giacchino, Diego","E19",600000],
      ["Tricargo electronico Arvenar Inv. SRL","",6072570]
    ]
  },
  ago26:{id:"ago26",mes:"Agosto",anio:"2026",vto:"15/09/2026",periodo:"1 al 31/08/2026",status:"ok",badge:"Cerrado",
    saldoInicial:30332.40,
    docs:[
      {label:"Liquidación Agosto 2026 (PDF)",href:AGO_2026_PDFS.liquidacion,primary:true},
      {label:"Estado de cuenta propietarios (PDF)",href:AGO_2026_PDFS.estado}
    ],
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0014",1033400],["Heflein, Gaston","Fc. 001-0008",1033400],
        ["Jara, Julio E.","Fc. 001-0053",1033400],["Leiva, Miguel Angel","Fc. 001-0091",1750000],
        ["Honorarios administracion","Transferencia",3500000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 08-26",56379.08],["Heflein, Gaston","Monotributo 08-26",75099.08],
        ["Jara, Julio E.","Monotributo 08-26",49527.18],["Leiva, Miguel Angel","Monotributo 08-26",84612.93]]},
      seguros:{label:"Seguros",items:[
        ["Seguro Responsabilidad Civil 6/11","Poliza nro. 271754",55584.40]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Efectivo s/f",20000000],["Soda Belen SRL","Transferencia",60800],
        ["Mayra Baño Quimico","Transferencia",60000],["Celular administracion","Fc. 1340-09694348",8810],
        ["Abono web virtual","Transferencia",196563]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Nafta y copias","",34999.76],["Arreglo moto recoleccion residuios","",330000]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo.1900-000756",373200],["Cosefa","Fc. 015-000771",11640.58],
        ["Edenor AP1","Cta. 5176834871",96384.53],["Edenor AP2","Cta. 1879443257",8645.52],
        ["Edenor AP3","Cta. 2858919000",120687.26],["Edenor CH","Cta. 1962427174",188796.81],
        ["Edenor POR","Cta. 6146537920",603419.99],["Edenor SS","Cta. 7056963671",52750.04]]}
    },
    ingresos:[
      ["Garcia, Santiago","C43 H12",400000],["Fragale, Guillermo","G16",200000],
      ["Blanco, Jorge","Y32",200000],["Puletti, Alberto","Y38",200000],
      ["Pastore, Luis","A26",200000],["Manzelli, Natacha","I10 M02",400000],
      ["Gardey, Ricardo","E18",200000],["Jasminoy, Ignacio","C15 N11 N12",624000],
      ["Graziano, Gabriel","H13 N14",400000],["Cacios, Jorge","B13",200000],
      ["Najo, Susana","F08 F09 F10 AE03",800000],
      ["Palpacelli, Carlos","A10 A11 A12 B07 B09 D02 J11 L12 M15 M16 M17",2200000],
      ["Rotaeche, Luis","F21",200000.21],["Rotaeche, Luis","F14",200000],
      ["Figueroa V., Julio","B16",400000],["Novillo, Facundo","J04",200000],
      ["Stabile, Diego","L14",200000],["Lastra, Victoria","E03",200000],
      ["Nogues, Martin","E17",200000],["Tello, German","O04",200000],
      ["Garat, Maximo","Y09",200000],["Gassner, Nicole","H10",200000],
      ["Weiss, Vernon","O07",200000],["Brun, Joaquin","F02 L01",800000],
      ["Lopez, Fernando","G10 M01",400000],["Melingini, Claudio","J08",200000],
      ["Calderon Oña, Juan C.","O03",200000],["Letang, Gabriel","M04",200000],
      ["Aldanondo, Matias","A02",200000],["Tutina SA","I12 I13 J05 J06",800000],
      ["Fernandez, Ricardo","B08",200000],["Marquez, Andrea","C47",200000],
      ["Stabile, Mauro","F11 F12 F13",600000],["Valle, Marina","I15",200000],
      ["Acuña, Hector","K02",200000],["Ottonello, Miguel","G13 G14",400000],
      ["Novillo, Facundo","J04",400000],["Chamson, Axel","G09 G11 N09",600000],
      ["Greco, Hugo","F19",400000],["Garibaldi, Osvaldo","A01 F06 Q57",600000],
      ["Castellarin, Gladys","C04",633331],
      ["Iturburu, Juan Pedro","E05 E06 I01 J01 J02",1000000],
      ["Candiotti, Florencia","Y11",200000],["Malvichini, Andres","Y27",600000],
      ["Lubnicki, Roberto","D20",200000],["Lago, Marcela","G12",400000],
      ["Aon, Jeanette","LOTE S/IDENTIFICAR",200000],["Fidel, Adriana","N08",200000],
      ["Casaux Alsina, Santiago","Q04",200000],["Quintana, Juan M.","B01",200000],
      ["Brave, Marcelo","D05 D06 L08 L09",800000],["Farias, Daniel","AC02 AC03 AC04 AC05 AC06",1000000],
      ["Beloli, Hugo","B02",100000],["Goñi, Uki","Q02",1100000],
      ["Imas, Luis","H10",200000],["Regis, Pablo","K06 K07",800000],
      ["Garat, Juan M. / Gaston","G17 I11",800000],["Aguilera, Omar","G01",376000],
      ["Segovia, Diego","C48 C49",400000],["Stabile, Diego","Y39",200000],
      ["Aporte / prestamo desarrollador","",6160000]
    ]
  },
  jul26:{id:"jul26",mes:"Julio",anio:"2026",vto:"15/08/2026",periodo:"1 al 31/07/2026",status:"ok",badge:"Cerrado",
    saldoInicial:1379901.80,
    docs:[
      {label:"Liquidación Julio 2026 (PDF)",href:JUL_2026_PDFS.liquidacion,primary:true},
      {label:"Estado de cuenta propietarios (PDF)",href:JUL_2026_PDFS.estado}
    ],
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0013",1000000],["Heflein, Gaston","Fc. 001-0007",1033400],
        ["Jara, Julio E.","Fc. 001-0052",1033400],["Leiva, Miguel Angel","Fc. 001-0090",1806700],
        ["Honorarios administracion","Transferencia",3500000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 07-26",42386.74],["Heflein, Gaston","Monotributo 07-26",30758.31],
        ["Jara, Julio E.","Monotributo 07-26",42386.74],["Leiva, Miguel Angel","Monotributo 07-26",56501.85]]},
      seguros:{label:"Seguros",items:[
        ["Seguro Responsabilidad Civil 6/11","Poliza nro. 271754",55584.40]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Efectivo s/f",20000000],["Soda Belen SRL","Transferencia",60800],
        ["Mayra Baño Quimico","Transferencia",60000],["Celular administracion","Fc. 0002-089877",8200],
        ["Abono web virtual","Transferencia",232240.72]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Cambio foco luz luminarias y porteria","",150000],
        ["Estufa guardia, nafta y copias","",175000]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo.1900-000696",370200],["Cosefa","Fc. 015-00077144",12163.50],
        ["Edenor AP1","Cta. 5176834871",43711.19],["Edenor AP2","Cta. 1879443257",7771.68],
        ["Edenor AP3","Cta. 2858919000",81171.20],["Edenor CH","Cta. 1962427174",223330.84],
        ["Edenor POR","Cta. 6146537920",487993.77],["Edenor SS","Cta. 7056963671",29463.81]]}
    },
    ingresos:[
      ["Novillo Almada, Facundo","J04",200000],["Puletti, Alberto","Y38",200000],
      ["Tutina SA","I12 I13 J05 J06",800000],["Fragale, Guillermo","G16",200000],
      ["Manzelli, Natacha","I10 M02",400000],["Figueroa V. Julio","B16",400000],
      ["Sabile, Diego","H10 L14",400000],["Giacchino, Diego","E19",200000],
      ["Blanco, Jorge","Y32",200000],["Meligeni, Antonio","J08",800000],
      ["Nogues, Martin","E17",200000],["Calderon Oña, Juan C.","O03",200000],
      ["Cacios, Jorge","B13",200000],["Najo, Susana","F08 F09 F10 AE03",800000],
      ["Gardey, Ricardo","E18",200000],
      ["Palpacelli, Carlos","A10 A11 A12 B07 B09 D02 J11 L12 M15 M16 M17",2200000],
      ["Weiss, Vernon","O07",200000],["Ottonello, Miguel","G13 G14",400000],
      ["Lopez, Fernando","G10 M01",400000],["Rojas, Eva","A26",200000],
      ["Tello, German","O04",200000],["Valle, Marina","I15",200000],
      ["Brave, Marcelo","D05 D06 L08 L09",800000],["Chamson, Axel","G09 G11 N09",600000],
      ["Fidel, Adriana","N08",200000],["Brun, Joaquin","F02 L01",800000],
      ["Quintana, Juan M.","B01",100000],["Marquez, Andrea","C47",200000],
      ["Castellarin, Gladys","C04",200000],["Acuña, Hector","K02",200000],
      ["Garat, Maximo","Y09",200000],["Lubnicki, Roberto","D20",200000],
      ["Letang, Gabriel","M04",200000],["Lago, Marcela","G12",400000],
      ["Garibaldi, Osvaldo","A01 F08",800000],
      ["Iturburu, Juan Pedro","E05 E06 I01 J01 J02",1000000],
      ["Stabile, Mauro","F11 F12 F13",600000],
      ["Farias, Daniel","AC02 AC03 AC04 AC05 AC06",1000000],
      ["Aldanondo, Matias","A02",200000],["Graziano, Gabriel","H13 N14",800000],
      ["Casaux Alsina, Santiago","Q04",200000],["Beloli, Hugo","B02",200000],
      ["Rotaeche, Luis","F14",1200000.14],["Rotaeche, Luis","F21",1200000.21],
      ["Lansa SA","E03 E04",816000],["Barsuglia, Luciana","H01",1326595],
      ["Fernandez, Ricardo","B08",1327000],["Colombo, Nicolas","B03 H17 H18",1224000],
      ["Goldschtein, Javier","O05",300000],["Candiotti, Florencia","Y11",200000],
      ["Aporte / prestamo desarrollador","",3500000]
    ]
  },
  jun26:{id:"jun26",mes:"Junio",anio:"2026",vto:"15/07/2026",periodo:"1 al 30/06/2026",status:"ok",
    saldoInicial:136017.23,
    docs:[
      {label:"Liquidación Junio 2026 (PDF)",href:JUN_2026_PDFS.liquidacion,primary:true},
      {label:"Estado de cuenta propietarios (PDF)",href:JUN_2026_PDFS.estado}
    ],
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0012",1566700],["Heflein, Gaston","Fc. 001-0006",1566700],
        ["Jara, Julio E.","Fc. 001-0051",1500000],["Leiva, Miguel Angel","Fc. 001-0089",2741700],
        ["Honorarios administracion","Transferencia",5250000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 06-26",42386.74],["Heflein, Gaston","Monotributo 06-26",30758.31],
        ["Jara, Julio E.","Monotributo 06-26",42386.74],["Leiva, Miguel Angel","Monotributo 06-26",56501.85]]},
      seguros:{label:"Seguros",items:[
        ["Seguro Responsabilidad Civil 6/11","Poliza nro. 271754",55584.40]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Efectivo s/f",20000000],["Soda Belen SRL","Transferencia",59200],
        ["Mayra Baño Quimico","Transferencia",55000],["Celular administracion","Fc. 0002-089877",8293.97],
        ["Abono web virtual","Transferencia",100259]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Gastos librería","Transferencia MP",112300]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo.1900-000626",370200],["Cosefa","Fc. 015-00076865",12115.07],
        ["Edenor AP1","Cta. 5176834871",37743.69],["Edenor AP2","Cta. 1879443257",7204.14],
        ["Edenor AP3","Cta. 2858919000",78574.38],["Edenor CH","Cta. 1962427174",139456.37],
        ["Edenor POR","Cta. 6146537920",342330.21],["Edenor SS","Cta. 7056963671",27985.56]]}
    },
    ingresos:[
      ["Cacios, Jorge","B13",200000],["F. Villamayor, Julio","B16",400000],
      ["Blanco, Jorge","Y32",200000],["Fragale, Guillermo","G16",200000],
      ["Puletti, Alberto","Y38",200000],["Regis, Pablo","G01",1032000],
      ["Tutina SA","I12 I13 J05 J06",800000],["Tello, German","O04",200000],
      ["Chamson, Axel","G09 G11 N09",600000],["Candiotti, Florencia","Y11",1000000],
      ["Rojas, Eva","A26",200000],["Meligeni, Antonio","J08",200000],
      ["Novillo Almada, Facundo","J04",600000],["Marquez, Andrea","C47",200000],
      ["Fidel, Adriana","N08",200000],["Stabile, Diego","L14",200000],
      ["Ottonello, Miguel Angel","G13 G14",400000],["Pallia, Federico","I10 M02",400000],
      ["Letang, Gabriel","M04",200000],["Aldanondo, Matias","A02",200000],
      ["Giacchino, Diego","E19",200000],
      ["Palpacelli, Carlos","A10 A11 A12 B07 B09 D02 J11 L12 M15 M16 M17",2200000],
      ["Goñi, Uki","K06 K07",400000],["Stabile, Virginia","F02",400000],
      ["Brun, Tomas","L01",400000],["Valle, Marina","I15",200000],
      ["Lopez, Fernando","G10 M01",400000],["Brave, Marcelo","D05 D06 L08 L09",800000],
      ["Quintana, Juan Manuel","B01",300000],["Calderon Oña, Juan Carlos","O03",200000],
      ["Weiss, Vernon","O07",200000],["Najo, Susana","F08 F09 F10 AE03",800000],
      ["Goldschtein, Javier","O05",200000],["Acuña, Hector","K02",200000],
      ["Aguilera, Omar Ariel","Y39",200000],["Lubnicki, Roberto","D20",200000],
      ["Iskowitz, Sergio","N08",200000],["Garibaldi, Osvaldo","A01 F06",800000],
      ["Garcia, Santiago","C43 H12",400000],["Iturburu, Juan Pedro","E05 E06 I01 J01 J02",1000000],
      ["Stabile, Mauro","F11 F12 F13",600000],["Pascual, Gonzalo","B10 B11 B12",2400000],
      ["Lago, Marcela","G12",400000],["Farias, Daniel","AC02 AC03 AC04 AC05 AC06",1000000],
      ["Beloli, Hugo","B02",200000],["Nogues, Martin","E17",1000000],
      ["Greco, Hugo","F19",1000000],["Gardey, Ricardo","E18",1000000],
      ["Castellarin, Gladys","C04",400000],["Nogues, Martin (2)","E17",2400000],
      ["Greco, Hugo (2)","F19",2400000],["Gardey, Ricardo (2)","E18",2400000],
      ["Aguilera, Omar Ariel (2)","Y39",200000],["Aguilera, Omar Ariel (3)","Y39",883265],
      ["Casaux Alsina, Santiago","Q04",200000],["Garat, Maximo","Y09",1032000],
      ["Jasminoy, Ignacio","C15 N11 N12",600000]
    ]
  },
  may26:{id:"may26",mes:"Mayo",anio:"2026",vto:"15/06/2026",periodo:"1 al 31/05/2026",status:"ok",
    saldoInicial:176781.83,
    docs:[
      {label:"Liquidación Mayo 2026 (PDF)",href:MAY_2026_PDFS.liquidacion,primary:true}
    ],
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0011",1030000],["Heflein, Gaston","Fc. 001-0005",1060000],
        ["Jara, Julio E.","Fc. 001-0050",1030000],["Leiva, Miguel Angel","Fc. 001-0088",1900000],
        ["Honorarios administracion","Transferencia",3500000],["Guardia policial","Transferencia",1050000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 05-26",42386.74],["Heflein, Gaston","Monotributo 05-26",30758.31],
        ["Jara, Julio E.","Monotributo 05-26",42386.74],["Leiva, Miguel Angel","Monotributo 05-26",56501.85]]},
      seguros:{label:"Seguros",items:[
        ["Seguro Responsabilidad Civil 5/11","Poliza nro. 271754",55584.40]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Efectivo s/f",20000000],["Soda Belen SRL","Transferencia",44400],
        ["Mayra Baño Quimico","Transferencia",55000],["Movistar","Fc. 0001-998939",8293.97]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Nafta movil policial","Transferencia",382721.99],["Gastos librería","Transferencia",24000],
        ["Nafta residuos","Transferencia",11001.04]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo.1900-00558",339600],["Cosefa","Fc. 015-0076338",11943.70],
        ["Edenor AP1","Cta. 5176834871",32821.84],["Edenor AP2","Cta. 1879443257",7870.62],
        ["Edenor AP3","Cta. 2858919000",94232.11],["Edenor CH","Cta. 1962427174",126696.97],
        ["Edenor POR","Cta. 6146537920",166027.94],["Edenor SS","Cta. 7056963671",28536.38]]}
    },
    ingresos:[
      ["Fragale, Guillermo","G16",200000],["Puletti, Alberto","Y38",200000],
      ["Tutina SA","I12 I13 J05 J06",800000],["Jasminoy, Ignacio","C15 N11 N12",600000],
      ["Novillo, Facundo","J04",600000],["Figueroa V, Julio","B16",400000],
      ["Cacios, Jorge","B13",800000],["Najo, Susana","F08 F09 F10 AE03",800000],
      ["Quintana, Juan Manuel","B01",200000],["Palpacelli, Carlos","A10 A11 A12 B07 B09 D02 J11 L12 M15 M16 M17",2200000],
      ["Pastore, Luis - Rojas, Eva","A26",200000],["Manzelli, Natacha","I10 M02",400000],
      ["Goñi, Uki","K06 K07",400000],["Giacchino, Diego","E19",200000],
      ["Lago, Marcela","G12",400000],["Fidel, Sara","N09",200000],
      ["Letang, Gabriel","M04",200000],["Goldschtein, Javier","O05",200000],
      ["Calderon Oña, Juan Carlos","O03",200000],["Ottonello, Miguel","G13 G14",400000],
      ["Lopez, Fernando","G09 M01",400000],["Weiss, Vernon","O07",200000],
      ["Lago, Marcela","G12",400000],["Aldanondo, Matias","A02",800000],
      ["Marquez, Andrea","C47",200000],["Lubnicky, Roberto","D20",200000],
      ["Casaux Alsina, Santiago","Q04",200000],["Tello, German","O04",200000],
      ["Valle, Marina","I15",200000],["Chamson, Axel","G10 G11 N09",600000],
      ["Iturburu, Juan Pedro","E05 E06 I01 J01 J02",1000000],["Lastra, Julieta","E03 E04",1600000],
      ["Meligeni, Claudio y Morales, Adriana","J08",200000],["Acuña, Hector Javier","K02",200000],
      ["Blanco, Jorge","Y32",800000],["Garibaldi, Osvaldo","A01 F06",800000],
      ["Beloli, Hugo","B02",200000],["Brun, Alejandro","F02 L01",800000],
      ["Graziano, Gabriel","H13 N14",400000],["Brave, Marcelo","D05 D06 L08 L09",800000],
      ["Castellarin, Gladys","C04",200000],["Colombo, Nicolas","B03 H17 H18",600000],
      ["Malvichini, Andres","Y27",200000],["Stabile, Diego","L14",800000],
      ["Burgueño, Analia Veronica","F11 F12 F13",590000],["Farias, Daniel","AC02 AC03 AC04 AC05 AC06",1000000],
      ["Romano, Ezequiel","H10",200000],["Garcia, Santiago","H12",200000],
      ["Aporte/Prestamo Desarrollador","",7500000]
    ]
  },
  abr26:{id:"abr26",mes:"Abril",anio:"2026",vto:"15/05/2026",periodo:"1 al 30/04/2026",status:"ok",
    docs:[
      {label:"Liquidación Abril 2026 (PDF)",href:APR_2026_PDFS.liquidacion,primary:true},
      {label:"Estado de cuentas corrientes Abril 2026 (PDF)",href:APR_2026_PDFS.estado},
      {label:"ARBA - Instructivo y partidas (PDF)",href:APR_2026_PDFS.arba}
    ],
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0010",1066800],["Heflein, Gaston","Fc. 001-0004",1066800],
        ["Jara, Julio E.","Fc. 001-0049",1066800],["Leiva, Miguel Angel","Fc. 001-0087",1863400],
        ["Honorarios administracion","Transferencia",3000000],["Guardia policial","Transferencia",5472000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 04-26",42386.74],["Heflein, Gaston","Monotributo 04-26",30758.31],
        ["Jara, Julio E.","Monotributo 04-26",42386.74],["Leiva, Miguel Angel","Monotributo 04-26",56501.85]]},
      seguros:{label:"Seguros",items:[["Seguro Responsabilidad Civil 4/11","Poliza nro. 271754",55584.40]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Efectivo",20000000],["Soda Belen SRL","Transferencia MP",69000],
        ["Mayra Baño Quimico","Transferencia",55000],["Movistar","Fc. 0001-987811",8293.97]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Nafta movil policial","Transferencia",428834.99],["Arreglo alambrado y farolas","Transferencia",260000],
        ["Materiales farolas","Transferencia",85484.50],["Nafta y compra de candado Leiva","Transferencia",24000],
        ["Gastos librería y otros","Transferencia",38400]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo. 1900-000502",339600],["Cosefa","Fc. 015-0075087",11958.72],
        ["Edenor AP1","Cta. 5176834871",37450.30],["Edenor AP2","Cta. 1879443257",8314.39],
        ["Edenor AP3","Cta. 2858919000",105800.35],["Edenor CH","Cta. 1962427174",100451.80],
        ["Edenor POR","Cta. 6146537920",122352.08],["Edenor SS","Cta. 7056963671",29015.14]]}},
    ingresos:[
      ["Puletti, Alberto","Y38",200000],
      ["Jasminoy, Ignacio","C15 N11 N12",600000],
      ["Fragale, Guillermo","G16",200000],
      ["Barberio, Susana","I10 M02",400000],
      ["Pastore, Luis","A26",200000],
      ["Calderon Oña, Juan Carlos","O03",200000],
      ["Letang, Gabriel","M04",200000],
      ["Novillo, Facundo","J04",600000],
      ["Chamson, Axel","G09 G11 N09",600000],
      ["Figueroa Villamayor, Julio","B16",400000],
      ["Quintana, Juan Manuel","B01",200000],
      ["Acuña, Hector Javier","K02",200000],
      ["Goñi, Uki","K06 K07",400000],
      ["Weiss, Vernon","O07",200000],
      ["Ottonello, Miguel","G13 G14",400000],
      ["Garcia, Santiago","H12",200000],
      ["Lopez, Fernando","G10 M01",400000],
      ["Brun, Josefina","F02",400000],
      ["Brun, Josefina","L01",400000],
      ["Garibaldi, Osvaldo","A01",400000],
      ["Garibaldi, Osvaldo","F06",400000],
      ["Palpacelli, Carlos","A10 A11 A12 B07 B09",1000000],
      ["Palpacelli, Carlos","D02 J11 L12 M15 M16 M17",1200000],
      ["Marquez, Andrea","C47",200000],
      ["Najo, Susana","F08 F09 F10 AE03",800000],
      ["Goldschtein, Javier","O05",200000],
      ["Casaux Alsina, Santiago","Q04",200000],
      ["Stabile, Mauro","F11 F12 F13",610000],
      ["Fidel, Adriana","N08",200000],
      ["Isabela Diego","I12 I13 J05 J06",800000],
      ["Romano, Ezequien","H10",200000],
      ["Valle, Marina Andrea","I15",200000],
      ["Colombo, Nicolas","B03 H17 H18",600000],
      ["Farias, Daniel","AC02 AC03 AC04 AC05 AC06",1000000],
      ["Iturburu, Juan Pedro","E05 E06 I01 J01 J02",1000000],
      ["Graziano, Gabriel","H13 N14",400000],
      ["Lubnicki, Roberto","D20",600000],
      ["Malvichini, Andres","Y27",200000],
      ["Giacchino, Diego","E19",600000],
      ["Tello, German","O04",200000],
      ["Jasminoy, Ignacio","N12",2400000],
      ["Pascual, Gonzalo","B10",2400001],
      ["Aporte/Prestamo Desarrollador","-",11500000],
      ["Giaimo, Paula Priscila","-",400000]
    ],
    saldoInicial:1554155.11},
  mar26:{id:"mar26",mes:"Marzo",anio:"2026",vto:"15/04/2026",periodo:"1 al 31/03/2026",status:"ok",
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0009",930000],["Heflein, Gaston","Fc. 001-0003",930000],
        ["Jara, Julio E.","Fc. 001-0048",930000],["Leiva, Miguel Angel","Fc. 001-0086",1600000],
        ["Honorarios administracion","Transferencia",3000000],["Guardia policial","Transferencia",5867948.40]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 03-26",42386.74],["Heflein, Gaston","IIBB/Monotributo 03-26",30758.31],
        ["Jara, Julio E.","Monotributo 03-26",42386.74],["Leiva, Miguel Angel","Monotributo 03-26",56501.85]]},
      seguros:{label:"Seguros",items:[["Seguro Resp. Civil 3/11","Poliza nro. 271754",55584.40]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Efectivo",20000000],["Soda Belen SRL","Transferencia MP",55200],
        ["Mayra Bano Quimico","Transferencia",55000],["Claro","Fc. 1331-77102235",6756.06]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Nafta movil policial","Transferencia",740840],["Arreglo alambrado y farolas","Transferencia",560000],
        ["Materiales farolas","Transferencia",35160],["Otros","",0]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo. 1900-000453",313000],["Cosefa","Fc. 015-0075087",12120.48],
        ["Edenor AP1","Cta. 5176834871",38889.94],["Edenor AP2","Cta. 1879443257",7215.33],
        ["Edenor AP3","Cta. 2858919000",65864.03],["Edenor CH","Cta. 1962427174",28268.28],
        ["Edenor POR","Cta. 6146537920",122634.93],["Edenor SS","Cta. 7056963671",25697.05]]}},
    ingresos:[
      ["Romano, Ezequiel","H10",200000],["Fragale, Guillermo","G16",200000],
      ["Puletti, Alberto","Y38",200000],["Quintana, Juan Manuel","B01",200000],
      ["Valle, Marina","I15",200000],["Goni, Uki","K06-K07",400000],
      ["Jasminoy, Ignacio","N12",2400000],["Acuña, Hector","K02",200000],
      ["Rojas, Eva","A26",200000],["Lopez, Fernando","M01-G10",400000],
      ["Gimenez Natale, Maria Ines","G13",200000],["Ottonello, Miguel","G14",200000],
      ["Weiss, Vernon","O07",200000],["Marquez, Andrea","C47",200000],
      ["Chamson, Axel","G09-G11-N09",600000],["Calderon Oña, Juan C.","O03",200000],
      ["Letang, Gabriel","M04",200000],["Prestamo FV","-",19500000],
      ["Stabile, Mauro","F11-F12-F13",600000],["Goldstchein, Javier","O05",200000],
      ["Villamayor, Julio","B16",400000],["Garcia, Sebastian","H12",200000],
      ["Malvichini, Andres","Y27",600000],["Najo, Susana","F08-F09-F10-AE03",800000],
      ["Garibaldi, Osvaldo","A01-F06",800000],["Romano, Ezequiel","H10",200000],
      ["Tello, German","O04",200000],["Stabile, Virginia","F02",400000],
      ["Brun, Josefina y Tomas","L01",400000],["Graziano, Gabriel","H13-N14",400000],
      ["Tutina SA","I12-I13-J05-J06",2000000],["Iturburu, Juan Pedro","E05-E06-J01-J02-I01",1000000],
      ["Novillo Almada, Facundo","J04",200000],["Lago, Marcela","G12",400000],
      ["Casaux Alsina, Santiago","Q04",200000],["Castellarin, Gladys","C04",200000],
      ["Colombo, Nicolas","B03-H17-H18",600000],["Barberio, Marta Susana","I10-M02",400000],
      ["Farias, Daniel","AC02-AC03-AC04-AC05-AC06",1000000]],
    saldoInicial:6367.65},
  feb26:{id:"feb26",mes:"Febrero",anio:"2026",vto:"15/03/2026",periodo:"1 al 28/02/2026",status:"ok",
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0008",960000],["Cano, Rodolfo (rondin nocturno)","Transferencia",725000],
        ["Heflein, Gaston","Fc. 001-0002",960000],["Jara, Julio E.","Fc. 001-0047",960000],
        ["Leiva, Miguel Angel","Fc. 001-0085",1600000],["Honorarios administracion","Transferencia",3000000],
        ["Guardia policial","Transferencia",3489050.40]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 02-26",42386.74],["Heflein, Gaston","Monotributo 01 y 02-26",20614.99],
        ["Jara, Julio E.","Monotributo 02-26",42386.74],["Leiva, Miguel Angel","Monotributo 02-26",56501.85]]},
      seguros:{label:"Seguros",items:[["Seguro Resp. Civil 2/11","Poliza nro. 271754",55584.40]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Efectivo",20000000],["Soda Belen SRL","Transferencia MP",52000],
        ["Mayra Bano Quimico","Efectivo",50000],["Claro","Fc. 1331-70746553",6466.01]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Fumigacion P. Urdinez","Fc. 0002-00003350",130000],["Reparacion luminarias","Transferencia",450000],
        ["Materiales luminarias","Transferencia",160340.23],["Libreria / copias / bebidas","Transferencia",40480],
        ["Nafta movil policial","Transferencia",323120],["Carteleria laguna","Transferencia",980000]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo. 1900-000391",313000],["Cosefa","Fc. 015-74057",13266.41],
        ["Edenor AP1","Cta. 5176834871",23820.91],["Edenor AP2","Cta. 1879443257",4987.03],
        ["Edenor AP3","Cta. 2858919000",62968.52],["Edenor CH","Cta. 1962427174",24809.94],
        ["Edenor POR","Cta. 6146537920",93810.72],["Edenor SS","Cta. 7056963671",24809.94]]}},
    ingresos:[
      ["Fidel, Andrea","N08",200000],["Fragale, Guillermo","G16",200000],["Valle, Marina","I15",200000],
      ["Puletti, Alberto","Y38",200000],["Iturburu, Juan Pedro","E05-E06-I01-I02-I03-I04-J01-J02",1000000],
      ["Quintana, Juan Manuel","B01",200000],["Acuña, Hector Javier","K02",500000],
      ["Lopez, Fernando","G10-M01",400000],["Letang, Gabriel","M04",200000],
      ["Chamson, Axel","G09-G11-N09",600000],["Pastore, Luis / Rojas, Eva","A26",2800000],
      ["Najo, Susana","F08-F09-F10-AE03",800000],["Gimenez Natale, Maria Ines","G13",200000],
      ["Ottonello, Miguel","G14",200000],["Segovia, Diego","Q02",200000],
      ["Jasminoy, Ignacio","C15-N11-N12",600000],["Weiss, Vernon","O07",200000],
      ["Lago, Marcela","G12",400000],["Figueroa Villamayor, Julio","B16",200000],
      ["Brun, M. Josefina y Brun, Tomas","L01",400000],["Brun, Alejandro y Stabile, Virginia","F02",400000],
      ["Garibaldi, Osvaldo","A01-F06",800000],["Jasminoy, Ignacio","N11",2400000],
      ["Marquez, Andrea","C47",200000],["Tello, German","O04",200000],["Garcia, Santiago","H12",200000],
      ["Barberio, Marta Susana","I10-M02",400000],["Sartori, M. Clemencia","E05-I01-I02-I03-I04-J01-J02",1000000],
      ["Iskowitz, Sergio","N08",200000],["Colombo, Nicolas","B03-H17-H18",600000],
      ["Farias, Daniel","AC02-AC03-AC04-AC05-AC06",1000000],["Graziano, Gabriel","H13-N14",400000],
      ["Romano, Ezequiel","H10",100000],["Goni, Uki","K06-K07",200000],
      ["Casaux Alsina, Santiago","Q04",200000],["Jasminoy, Ignacio","C15-N11-N12",600000],
      ["Aporte FV","-",15410000]],
    saldoInicial:661772.58},
  ene26:{id:"ene26",mes:"Enero",anio:"2026",vto:"15/02/2026",periodo:"1 al 31/01/2026",status:"ok",
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0007",900000],["Cano, Rodolfo (rondin nocturno)","",1450000],
        ["Cano, Rodolfo (rondin - saldo dic)","",210000],["Heflein, Gaston","",450000],
        ["Jara, Julio E.","Fc. 001-0046",900000],["Leiva, Miguel Angel","Fc. 001-0083",1550000],
        ["Leiva, M.A. (recoleccion residuos dic-25)","",50000],
        ["Villareal, Ramon","Fc. 001-0008",900000],["Honorarios administracion","",2500000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 01-26",37085.74],
        ["Jara, Julio E.","Monotributo 12-25 y 01-26",74171.48],
        ["Leiva, Miguel Angel","Monotributo 01-26",37085.74]]},
      seguros:{label:"Seguros",items:[["Seguro Resp. Civil 1/11","Poliza Nro. 271754",50584.01]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Mantenimiento parques y jardines","Efectivo",20000000],["Soda Belen SRL","Transferencia MP",52000],
        ["Mayra Bano Quimico","Fc. 001-0159",50000],["Claro","Fc. 1331-64134051",6466.01]]},
      otros:{label:"Otros mantenimientos y reparaciones",items:[
        ["Matafuegos","Efectivo",312520],["Reparaciones luminarias + materiales","Transferencia",165920.85],
        ["Viaticos","",4000],["Libreria","",19153.17]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Ecoterra","Rbo. 1900-0351",313000],["Cosefa","Fc. 015-74057",12874.82],
        ["Edenor AP1","Cta. 5176834871",59294.87],["Edenor AP2","Cta. 1879443257",5910.40],
        ["Edenor AP3","Cta. 2858919000",184136.08],["Edenor CH","Cta. 1962427174",34896.47],
        ["Edenor POR","Cta. 6146537920",153526.48],["Edenor SS","Cta. 7056963671",35742.33],
        ["Saldo dic-25 Edenor","",90680.90]]}},
    ingresos:[
      ["Isabella, Sebastian","J06",400000],["Valle, Marina","I15",200000],["Fragale, Guillermo","G16",200000],
      ["Puletti, Alberto","Y38",200000],["Weiss, Vernon","O07",200000],
      ["Ottonello, Miguel Angel","G13-G14",400000],["Najo, Susana","F08-F09-F10-AE3",800000],
      ["Tello, German","O04",200000],["Calderon Oña, Juan C.","O03",300000],
      ["Chamson, Axel","G09-G11-N09",600000],["Barberio, Marta S.","I10",200000],
      ["Letang, Gabriel","M04",200000],["Barberio, Marta S.","M02",200000],
      ["Garcia, Santiago S.","H12",200000],["Lopez, Fernando","G10-M01",400000],
      ["Marquez, Andrea","C47",200000],["Goldstchein, Javier","O05",200000],
      ["Quintana, Juan Manuel","B01",200000],["Farias, Daniel","AC02-AC06",1000000],
      ["Casaux Alsina, Santiago","Q04",200000],["Aporte FV","-",10000000],
      ["Lubnicki, Roberto","D20",200000],["Romano, Ezequiel","H10",100000],
      ["Colombo, Nicolas","B03-H17-H18",600000],["Graziano, Gabriel","H13-N14",500000],
      ["Bardas, Jorge","C04",200000],["Aporte FV","-",13000000],["Goni, Uki","K06-K07",400000]],
    saldoInicial:-229178.07},
  dic25:{id:"dic25",mes:"Diciembre",anio:"2025",vto:"15/01/2026",periodo:"13 al 31/12/2025",status:"ok",
    egresos:{
      sueldos:{label:"Sueldos y aportes al personal",items:[
        ["Cano, Rodolfo","Fc. 001-0006",900000],["Jara, Julio E.","Fc. 001-0045",900000],
        ["Leiva, Miguel Angel","Fc. 001-0082",1500000],["Villareal, Ramon","Fc. 001-0007",900000],
        ["Honorarios administracion","",1250000]]},
      monotributo:{label:"Aportes Monotributo",items:[
        ["Cano, Rodolfo","Monotributo 12-25",37085.74],["Jara, Julio E.","Monotributo 12-25",19239.97],
        ["Leiva, Miguel Angel","Monotributo 12-25",37085.74],["Villareal, Ramon","Monotributo 12-25",37085.74]]},
      seguros:{label:"Seguros",items:[["Seguro Resp. Civil 1/10","Poliza Nro.",0]]},
      mantenimientos:{label:"Abonos por mantenimientos",items:[
        ["Soda Belen SRL","",62000],["Ecoterra","",296000]]},
      edenor:{label:"Impuestos y servicios",items:[
        ["Edenor AP1","Cta. 5176834871",74120.35],["Edenor AP2","Cta. 1879443257",7941.43],
        ["Edenor AP3","Cta. 2858919000",223903.17],["Edenor CH","Cta. 1962427174",34591.76],
        ["Edenor POR","Cta. 6146537920",215822.45],["Edenor SS","Cta. 7056963671",34301.72]]}},
    ingresos:[
      ["Farias, Daniel / Messio Gladis","AC02",100000],["Farias, Daniel / Messio Gladis","AC03",100000],
      ["Farias, Daniel / Messio Gladis","AC04",100000],["Farias, Daniel / Messio Gladis","AC05",100000],
      ["Farias, Daniel / Messio Gladis","AC05",100000],["Romano, Ezequiel","H20",100000],
      ["Chamson, Axel","G10",100000],["Chamson, Axel","G11",100000],["Chamson, Axel","N09",100000],
      ["Goldstchein, Javier","O05",100000],["Quintana, Juan","B01",100000],
      ["Lubnicky, Roberto","D20",100000],["Marquez, Andrea","C47",100000],["Prestamo","-",5000000]],
    saldoInicial:0}
};

var EXPENSE_MONTHS = [
  {
    id:'dic-2025',
    label:'Diciembre 2025',
    short:'Dic 2025',
    total:7421977,
    income:6500000,
    status:'Cerrado',
    items:[
      { concept:'Inicio de gestión', detail:'Gastos administrativos del 13 al 31 de diciembre', amount:7421977 }
    ]
  },
  {
    id:'ene-2026',
    label:'Enero 2026',
    short:'Ene 2026',
    total:31155521,
    income:30500000,
    status:'Cerrado',
    items:[
      { concept:'Servicios operativos', detail:'Mantenimiento, seguridad y funcionamiento general', amount:18350000 },
      { concept:'Sueldos y cargas', detail:'Personal y servicios asociados', amount:10805521 },
      { concept:'Otros gastos', detail:'Insumos y gastos menores del período', amount:2000000 }
    ]
  },
  {
    id:'feb-2026',
    label:'Febrero 2026',
    short:'Feb 2026',
    total:33476616,
    income:29510000,
    status:'Cerrado',
    items:[
      { concept:'Servicios operativos', detail:'Mantenimiento, seguridad y funcionamiento general', amount:19150000 },
      { concept:'Sueldos y cargas', detail:'Personal y servicios asociados', amount:11826616 },
      { concept:'Otros gastos', detail:'Insumos, seguros y gastos menores', amount:2500000 }
    ]
  },
  {
    id:'mar-2026',
    label:'Marzo 2026',
    short:'Mar 2026',
    total:35612643,
    income:37150000,
    status:'Cerrado',
    items:[
      { concept:'Sueldos', detail:'Personal y servicios asociados', amount:13257948 },
      { concept:'Monotributo', detail:'Honorarios y obligaciones administrativas', amount:172033 },
      { concept:'Seguros', detail:'Coberturas del período', amount:55584 },
      { concept:'Mantenimiento', detail:'Trabajos, limpieza y mejoras operativas', amount:20117956 },
      { concept:'Otros', detail:'Insumos y gastos varios', amount:1335000 },
      { concept:'Servicios', detail:'Servicios generales del barrio', amount:603690 }
    ]
  }
];

var lineChart;
var expenseChart;
var HOME_MONTH_KEYS = ['feb26', 'mar26', 'abr26', 'may26', 'jun26', 'jul26', 'ago26', 'sep26', 'oct26', 'nov26', 'dic26'];
var trendData = {
  labels:[],
  egresos:[],
  ingresos:[],
  saldos:[]
};

function isMobileViewport(){
  return window.matchMedia('(max-width: 640px)').matches;
}

function syncChromeState(){
  var mobileToggle = document.getElementById('mobile-toggle');
  var notifBtn = document.querySelector('.tb-notif');
  var collapseBtn = document.getElementById('collapse-btn');
  var notifPanel = document.getElementById('notif-panel');
  if (mobileToggle) mobileToggle.setAttribute('aria-expanded', document.body.classList.contains('sidebar-open') ? 'true' : 'false');
  if (collapseBtn) collapseBtn.setAttribute('aria-expanded', document.body.classList.contains('sidebar-collapsed') ? 'false' : 'true');
  if (notifBtn && notifPanel) notifBtn.setAttribute('aria-expanded', notifPanel.classList.contains('on') ? 'true' : 'false');
}

function showToast(title, message){
  var stack = document.getElementById('toast-stack');
  if (!stack) return;
  var toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = '<strong>' + title + '</strong><span>' + message + '</span>';
  stack.appendChild(toast);
  window.requestAnimationFrame(function(){ toast.classList.add('on'); });
  window.setTimeout(function(){
    toast.classList.remove('on');
    window.setTimeout(function(){ if (toast.parentNode) toast.parentNode.removeChild(toast); }, 220);
  }, 2200);
}

function resizeCharts(){
  if (lineChart && typeof lineChart.resize === 'function') lineChart.resize();
  if (expenseChart && typeof expenseChart.resize === 'function') expenseChart.resize();
}

function openImageLightbox(src, alt){
  var box = document.getElementById('image-lightbox');
  var img = document.getElementById('image-lightbox-img');
  var caption = document.getElementById('image-lightbox-caption');
  if (!box || !img || !caption || !src) return;
  img.src = src;
  img.alt = alt || 'Imagen ampliada';
  caption.textContent = alt || '';
  box.classList.add('on');
  box.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeImageLightbox(){
  var box = document.getElementById('image-lightbox');
  var img = document.getElementById('image-lightbox-img');
  var caption = document.getElementById('image-lightbox-caption');
  if (!box || !img || !caption) return;
  box.classList.remove('on');
  box.setAttribute('aria-hidden', 'true');
  img.src = '';
  img.alt = '';
  caption.textContent = '';
  document.body.style.overflow = '';
}

function goPage(name){
  var target = document.getElementById('sec-' + name);
  if (!target) return;
  document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('on'); });
  target.classList.add('on');
  document.querySelectorAll('.nav-item,.mnb').forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-s') === name); b.classList.toggle('on', b.getAttribute('data-s') === name); });
  var label = document.getElementById('tb-page-title');
  if (label) label.textContent = PAGE_TITLES[name] || name;
  var notifPanel = document.getElementById('notif-panel');
  if (notifPanel) notifPanel.classList.remove('on');
  document.body.classList.remove('sidebar-open');
  syncChromeState();
  window.scrollTo(0,0);
  window.requestAnimationFrame(function(){
    resizeCharts();
    window.setTimeout(resizeCharts, 120);
  });
}

window.go = function(name){
  var map = { inicio:'inicio', gastos:'gastos', liquidaciones:'liquidaciones', comunicados:'documentos', documentos:'documentos', pago:'pago', contacto:'contacto', configuracion:'contacto' };
  goPage(map[name] || name);
};

function renderGastosLetters(){
  var root = document.getElementById('gastos-letters');
  if (!root) return;
  root.innerHTML = LIQUIDACIONES.map(function(item){
    var tag = item.status === 'Cerrado' ? 'tag ok' : 'tag warn';
    return '<div class="liquid-card">' +
      '<button class="liquid-btn" data-liquid="' + item.id + '">' +
        '<div><div class="liquid-title">' + item.title + '</div><div class="liquid-sub">' + item.date + ' - ' + item.due + '</div></div>' +
        '<div class="liquid-amount">' + item.amount + ' <span class="' + tag + '">' + item.status + '</span></div>' +
        '<span class="aa" id="aa-' + item.id + '">&#9660;</span>' +
      '</button>' +
      '<div class="liquid-body" id="liquid-' + item.id + '"><div class="liquid-inner">' + item.bodyHtml + '</div></div>' +
    '</div>';
  }).join('');
}

function fmt(value){
  return '$ ' + value.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function signedFmt(value){
  return (value < 0 ? '-$ ' : '$ ') + Math.abs(value).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function compactFmt(value){
  var abs = Math.abs(value);
  if (abs >= 1000000) {
    return (value < 0 ? '-$ ' : '$ ') + (abs / 1000000).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + 'M';
  }
  if (abs >= 1000) {
    return (value < 0 ? '-$ ' : '$ ') + (abs / 1000).toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + 'K';
  }
  return signedFmt(value);
}

function ce(d){
  var total = 0;
  Object.values(d.egresos).forEach(function(sec){
    if (!sec.items) return;
    sec.items.forEach(function(row){ total += row[2] || 0; });
  });
  return total;
}

function ci(d){
  return d.ingresos.reduce(function(sum, row){ return sum + (row[2] || 0); }, 0);
}

function getMonthSummary(key){
  var d = MESES[key];
  if (!d) return null;
  var ingresos = ci(d);
  var egresos = ce(d);
  return {
    key:key,
    label:d.mes + ' ' + d.anio,
    shortLabel:d.mes.slice(0, 3) + ' ' + d.anio,
    ingresos:ingresos,
    egresos:egresos,
    saldo:d.saldoInicial + ingresos - egresos
  };
}

function buildTrendData(){
  var items = HOME_MONTH_KEYS.map(getMonthSummary).filter(Boolean);
  trendData = {
    labels:items.map(function(item){ return item.shortLabel; }),
    ingresos:items.map(function(item){ return item.ingresos; }),
    egresos:items.map(function(item){ return item.egresos; }),
    saldos:items.map(function(item){ return item.saldo; })
  };
  return items;
}

function buildAprilExpenseBreakdown(){
  var mes = MESES.may26;
  if (!mes || !mes.egresos) return [];
  return [
    { label:'Mantenimiento', amount:mes.egresos.mantenimientos.items.reduce(function(sum, row){ return sum + (row[2] || 0); }, 0), color:'#1d4f8f' },
    { label:'Sueldos', amount:mes.egresos.sueldos.items.reduce(function(sum, row){ return sum + (row[2] || 0); }, 0), color:'#2d73ca' },
    { label:'Otros', amount:mes.egresos.otros.items.reduce(function(sum, row){ return sum + (row[2] || 0); }, 0), color:'#5a9cc6' },
    { label:'Servicios', amount:mes.egresos.edenor.items.reduce(function(sum, row){ return sum + (row[2] || 0); }, 0), color:'#88a88b' },
    { label:'Monotributo', amount:mes.egresos.monotributo.items.reduce(function(sum, row){ return sum + (row[2] || 0); }, 0), color:'#bea77f' },
    { label:'Seguros', amount:mes.egresos.seguros.items.reduce(function(sum, row){ return sum + (row[2] || 0); }, 0), color:'#4b8f90' }
  ];
}

function renderHomeDashboard(){
  var months = buildTrendData();
  var junio = getMonthSummary('dic26');
  var totalEgresos = months.reduce(function(sum, item){ return sum + item.egresos; }, 0);
  var totalIngresos = months.reduce(function(sum, item){ return sum + item.ingresos; }, 0);
  var lotesAlDia = CC_CURRENT.lotes.filter(function(item){ return item.deuda === 0; }).length;
  var breakdown = buildAprilExpenseBreakdown();
  var breakdownTotal = breakdown.reduce(function(sum, item){ return sum + item.amount; }, 0);
  var map = [
    ['home-abril-egresos', compactFmt(junio.egresos)],
    ['home-abril-ingresos', compactFmt(junio.ingresos)],
    ['home-abril-saldo', compactFmt(junio.saldo)],
    ['home-total-egresos', fmt(totalEgresos)],
    ['home-total-ingresos', fmt(totalIngresos)],
    ['home-saldo-acumulado', signedFmt(junio.saldo)],
    ['home-lotes-dia', lotesAlDia + ' / ' + CC_CURRENT.lotes.length]
  ];
  map.forEach(function(entry){
    var el = document.getElementById(entry[0]);
    if (el) el.textContent = entry[1];
  });
  var tableBody = document.getElementById('home-trend-table-body');
  if (tableBody) {
    tableBody.innerHTML = months.map(function(item){
      return '<tr><td>' + item.label + '</td><td class="num">' + fmt(item.ingresos) + '</td><td class="num">' + fmt(item.egresos) + '</td><td class="num">' + signedFmt(item.saldo) + '</td></tr>';
    }).join('');
  }
  var breakdownRoot = document.getElementById('home-expense-breakdown');
  if (breakdownRoot) {
    breakdownRoot.innerHTML = breakdown.map(function(item){
      var pct = breakdownTotal ? (item.amount / breakdownTotal * 100) : 0;
      return '<div class="breakdown-row"><div class="breakdown-name">' + item.label + '</div><div class="breakdown-value">' + fmt(item.amount) + ' · ' + pct.toFixed(1).replace('.', ',') + '%</div><div class="breakdown-bar"><span style="width:' + pct.toFixed(1) + '%;background:' + item.color + '"></span></div></div>';
    }).join('');
  }
}

function renderLiquidationCards(){
  var root = document.getElementById('mgrid');
  if (!root) return;
  var keys = ['dic26', 'nov26', 'oct26', 'sep26', 'ago26', 'jul26', 'jun26', 'may26', 'abr26', 'mar26', 'feb26', 'ene26', 'dic25'];
  root.innerHTML = keys.map(function(key){
    var d = MESES[key];
    var egr = ce(d);
    var ing = ci(d);
    var saldo = d.saldoInicial + ing - egr;
    return '<div class="mcard" data-liquid-card="' + key + '">' +
      '<div class="mc-top"><div><div class="mc-mo">' + d.mes + '</div><div class="mc-yr">' + d.anio + '</div></div><span class="mbadge ok">' + (d.badge || 'Cerrado') + '</span></div>' +
      '<div class="mc-body">' +
        '<div class="mrow"><span>Vencimiento</span><strong>' + d.vto + '</strong></div>' +
        '<div class="mrow"><span>Total egresos</span><strong>' + fmt(egr) + '</strong></div>' +
        '<div class="mrow"><span>Total ingresos</span><strong>' + fmt(ing) + '</strong></div>' +
        '<div class="mdiv"></div>' +
        '<div class="msaldo"><span>Saldo del período</span><span class="' + (saldo >= 0 ? 'sp' : 'sn') + '">' + fmt(saldo) + '</span></div>' +
      '</div><button class="mcard-toggle" type="button"><span>Ver detalle completo</span><span>⌄</span></button>' +
      '<div class="mcard-detail" id="mcard-detail-' + key + '">' + buildLiquidationDetailHTML(key) + '</div>' +
    '</div>';
  }).join('');
}

function buildLiquidationDetailHTML(key){
  var d = MESES[key];
  if (!d) return '';
  var egr = ce(d);
  var ing = ci(d);
  var saldo = d.saldoInicial + ing - egr;
  var expenseSections = Object.values(d.egresos).map(function(sec){
    var sub = sec.items.reduce(function(sum, row){ return sum + (row[2] || 0); }, 0);
    var rows = sec.items.map(function(row){
      return '<tr><td>' + row[0] + '</td><td class="cm">' + (row[1] || '') + '</td><td class="am">' + ((row[2] || row[2] === 0) ? fmt(row[2]) : '$ -') + '</td></tr>';
    }).join('');
    return '<div class="slbl">' + sec.label + '</div><div class="twrap"><table class="tbl"><thead><tr><th>Concepto</th><th>Comprobante</th><th class="r">Importe</th></tr></thead><tbody>' + rows + '<tr class="str"><td colspan="2">Sub-total</td><td class="am">' + fmt(sub) + '</td></tr></tbody></table></div>';
  }).join('');
  var incomeRows = d.ingresos.map(function(row){
    return '<tr><td>' + row[0] + '</td><td class="cm">' + row[1] + '</td><td class="am">' + fmt(row[2]) + '</td></tr>';
  }).join('');
  var docsHtml = Array.isArray(d.docs) && d.docs.length ? '<div class="doc-actions">' + d.docs.map(function(doc){ return '<a class="doc-action' + (doc.primary ? ' primary' : '') + '" href="' + doc.href + '" target="_blank" rel="noopener">' + doc.label + '</a>'; }).join('') + '</div>' : '';
  return '<div class="dpanel">' +
    '<div class="dp-hdr"><div><div class="dp-title">Liquidación <span>' + d.mes + ' ' + d.anio + '</span></div><div class="dp-meta">Período: ' + d.periodo + ' · Vencimiento: ' + d.vto + '</div></div></div>' +
    '<div class="dp-body">' +
      '<div class="slbl" style="margin-top:0">Egresos</div>' + expenseSections +
      '<div class="twrap"><table class="tbl"><tbody><tr class="ttr"><td colspan="2">TOTAL DE EGRESOS</td><td class="am">' + fmt(egr) + '</td></tr></tbody></table></div>' +
      '<div class="slbl g" style="margin-top:16px">Ingresos del período</div><div class="twrap"><table class="tbl"><thead><tr><th>Propietario / Concepto</th><th>Lote</th><th class="r">Importe</th></tr></thead><tbody>' + incomeRows + '<tr class="ttr"><td colspan="2">TOTAL INGRESOS</td><td class="am">' + fmt(ing) + '</td></tr></tbody></table></div>' +
      '<div class="sboxes"><div class="sbox egr"><div class="sb-lbl">Total egresos</div><div class="sb-val">' + fmt(egr) + '</div></div><div class="sbox ing"><div class="sb-lbl">Total ingresos</div><div class="sb-val">' + fmt(ing) + '</div></div><div class="sbox ' + (saldo >= 0 ? 'sp2' : 'sn2') + '"><div class="sb-lbl">Saldo del período</div><div class="sb-val">' + fmt(saldo) + '</div></div></div>' +
      '<div class="nota"><strong>Saldo inicial del período</strong>' + fmt(d.saldoInicial) + '</div>' +
      docsHtml +
    '</div></div>';
}

var ccShowAll = false;
var ccActiveFilter = 'all';
var CC_PREVIEW = 15;

function ccRender(){
  var list = document.getElementById('cc-list');
  var input = document.getElementById('cc-search-input');
  if (!list || !input) return;
  var query = input.value.toLowerCase().trim();
  var filtered = CC_CURRENT.lotes.filter(function(l){
    var filterOk = ccActiveFilter === 'all' || (ccActiveFilter === 'dia' && l.deuda === 0) || (ccActiveFilter === 'deuda' && l.deuda > 0);
    var searchOk = !query || l.lote.toLowerCase().includes(query) || l.nombre.toLowerCase().includes(query);
    return filterOk && searchOk;
  });
  var visible = ccShowAll || query ? filtered : filtered.slice(0, CC_PREVIEW);
  list.innerHTML = filtered.length ? visible.map(function(l){
    return '<div class="cc-row"><span class="cc-lote">' + l.lote + '</span><span class="cc-nombre">' + l.nombre + '</span>' + (l.deuda === 0 ? '<span class="cc-deuda-ok">Al día</span>' : '<span class="cc-deuda-amt">$' + (l.deuda / 1000).toFixed(0) + 'K</span>') + '</div>';
  }).join('') : '<div class="cc-empty">Sin resultados para "' + query + '"</div>';
  var toggle = document.getElementById('cc-toggle');
  if (toggle) {
    if (query || filtered.length <= CC_PREVIEW) {
      toggle.style.display = 'none';
    } else {
      toggle.style.display = 'block';
      toggle.textContent = ccShowAll ? 'Ver menos' : 'Ver todos los lotes (' + filtered.length + ')';
    }
  }
}

function ccSetFilter(filter){
  ccActiveFilter = filter;
  ccShowAll = false;
  ['all', 'dia', 'deuda'].forEach(function(key){
    var btn = document.getElementById('ccf-' + key);
    if (btn) btn.classList.toggle('on', key === filter);
  });
  ccRender();
}

function fallbackCopy(text){
  var input = document.createElement('textarea');
  input.value = text;
  input.style.position = 'fixed';
  input.style.top = '0';
  input.style.left = '-9999px';
  input.style.opacity = '0';
  input.style.fontSize = '16px';
  input.style.pointerEvents = 'none';
  document.body.appendChild(input);
  input.focus();
  input.select();
  input.setSelectionRange(0, input.value.length);
  var ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (err) {
    ok = false;
  }
  document.body.removeChild(input);
  return ok;
}

function cp(text, btn){
  var original = btn.textContent;
  function applySuccess(message){
    btn.textContent = 'Copiado';
    showToast('Dato copiado', message);
    window.setTimeout(function(){ btn.textContent = original; }, 1800);
  }
  function applyError(){
    btn.textContent = 'Copiar';
    showToast('No se pudo copiar', 'Copiá el dato manualmente desde esta pantalla.');
  }
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(text).then(function(){
      applySuccess('Ya podés pegarlo en tu banco, mail o mensaje.');
    }).catch(function(){
      if (fallbackCopy(text)) {
        applySuccess('Se copió usando el modo compatible del navegador.');
      } else {
        applyError();
      }
    });
    return;
  }
  if (fallbackCopy(text)) {
    applySuccess('Se copió usando el modo compatible del navegador.');
  } else {
    applyError();
  }
}

function renderCurrentAccountMeta(){
  var total = CC_CURRENT.lotes.length;
  var alDia = CC_CURRENT.alDiaPDF !== undefined ? CC_CURRENT.alDiaPDF : CC_CURRENT.lotes.filter(function(item){ return item.deuda === 0; }).length;
  var conDeuda = CC_CURRENT.conDeudaPDF !== undefined ? CC_CURRENT.conDeudaPDF : total - alDia;
  var section = document.getElementById('cc-section-label');
  var title = document.getElementById('cc-period-title');
  var meta = document.getElementById('cc-period-meta');
  var totalEl = document.getElementById('cc-total-lotes');
  var diaEl = document.getElementById('cc-total-dia');
  var deudaEl = document.getElementById('cc-total-deuda');
  var docsRoot = document.getElementById('cc-doc-actions');
  if (section) section.textContent = 'Cuenta Corriente - ' + CC_CURRENT.periodo;
  if (title) title.textContent = 'Estado de cuenta por lote · ' + CC_CURRENT.periodo;
  if (meta) meta.textContent = total + ' lotes totales';
  if (totalEl) totalEl.textContent = total;
  if (diaEl) diaEl.textContent = alDia;
  if (deudaEl) deudaEl.textContent = conDeuda;
  if (docsRoot) {
    docsRoot.innerHTML = '<a class="doc-action primary" href="' + DIC_2026_PDFS.estado + '" target="_blank" rel="noopener">Estado de cuenta propietarios PDF</a>';
  }
}

function renderNotices(){
  var root = document.getElementById('notice-grid');
  if (!root) return;
  root.innerHTML = NOTICES.map(function(item){
    var pdfBar = item.pdfHref
      ? '<div class="notice-pdf-bar">' +
          '<a class="notice-pdf-btn" href="' + item.pdfHref + '" target="_blank" rel="noopener">' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' +
            'Abrir PDF' +
          '</a>' +
        '</div>'
      : '';
    return '<article class="liquid-card notice-letter-card">' +
      '<button class="liquid-btn" data-notice="' + item.id + '">' +
        '<div><div class="liquid-title">' + item.title + '</div><div class="liquid-sub">' + item.date + '</div><p class="notice-desc">' + item.desc + '</p></div>' +
        '<span class="tag">' + item.tag + '</span>' +
        '<span class="aa" id="naa-' + item.id + '">&#9660;</span>' +
      '</button>' +
      '<div class="liquid-body" id="notice-' + item.id + '">' +
        '<div class="liquid-inner">' + item.bodyHtml + '</div>' +
        pdfBar +
      '</div>' +
    '</article>';
  }).join('');
}

function money(value){
  return '$ ' + value.toLocaleString('es-AR');
}

function setChartFallback(id, message){
  var canvas = document.getElementById(id);
  if (!canvas || !canvas.parentElement) return;
  canvas.parentElement.innerHTML = '<div class="chart-empty">' + message + '</div>';
}

function renderTrendFallback(){
  var canvas = document.getElementById('chart-line');
  if (!canvas || !canvas.parentElement) return;
  var width = 720;
  var height = 250;
  var left = 56;
  var right = 16;
  var top = 18;
  var bottom = 34;
  var chartWidth = width - left - right;
  var chartHeight = height - top - bottom;
  var maxValue = Math.max.apply(null, trendData.ingresos.concat(trendData.egresos));
  if (!maxValue) return;
  var groupWidth = chartWidth / trendData.labels.length;
  var barWidth = Math.min(24, groupWidth * 0.28);
  var svg = [];
  svg.push('<svg class="chart-fallback-svg" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Evolución financiera de la gestión">');
  for (var step = 0; step <= 4; step += 1) {
    var value = maxValue * step / 4;
    var y = top + chartHeight - (chartHeight * step / 4);
    svg.push('<line x1="' + left + '" y1="' + y + '" x2="' + (width - right) + '" y2="' + y + '" stroke="rgba(23,48,76,.08)" stroke-width="1"/>');
    svg.push('<text x="' + (left - 10) + '" y="' + (y + 4) + '" text-anchor="end" fill="#8a98a8" font-size="11">$ ' + Math.round(value / 1000000) + 'M</text>');
  }
  trendData.labels.forEach(function(label, index){
    var baseX = left + groupWidth * index + groupWidth / 2;
    var ingHeight = chartHeight * (trendData.ingresos[index] / maxValue);
    var egrHeight = chartHeight * (trendData.egresos[index] / maxValue);
    var gap = 6;
    svg.push('<rect x="' + (baseX - barWidth - gap / 2) + '" y="' + (top + chartHeight - ingHeight) + '" width="' + barWidth + '" height="' + ingHeight + '" rx="8" fill="rgba(42,143,91,.74)" stroke="#2a8f5b" stroke-width="1"/>');
    svg.push('<rect x="' + (baseX + gap / 2) + '" y="' + (top + chartHeight - egrHeight) + '" width="' + barWidth + '" height="' + egrHeight + '" rx="8" fill="rgba(31,101,183,.78)" stroke="#1f65b7" stroke-width="1"/>');
    svg.push('<text x="' + baseX + '" y="' + (height - 10) + '" text-anchor="middle" fill="#8a98a8" font-size="11">' + label + '</text>');
  });
  svg.push('</svg>');
  canvas.parentElement.innerHTML = svg.join('');
}

function renderExpenseFallback(breakdown){
  var canvas = document.getElementById('chart-bar');
  if (!canvas || !canvas.parentElement) return;
  var width = 720;
  var rowHeight = 31;
  var top = 18;
  var left = 140;
  var right = 32;
  var bottom = 18;
  var height = top + bottom + (breakdown.length * rowHeight);
  var chartWidth = width - left - right;
  var total = breakdown.reduce(function(sum, item){ return sum + item.amount; }, 0);
  var maxValue = Math.max.apply(null, breakdown.map(function(item){ return item.amount; }));
  var svg = [];
  svg.push('<svg class="chart-fallback-svg" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Composición de egresos abril 2026">');
  breakdown.forEach(function(item, index){
    var y = top + index * rowHeight;
    var barWidth = maxValue ? (item.amount / maxValue * chartWidth) : 0;
    var pct = total ? (item.amount / total * 100) : 0;
    svg.push('<text x="' + (left - 12) + '" y="' + (y + 16) + '" text-anchor="end" fill="#31475f" font-size="12" font-weight="700">' + item.label + '</text>');
    svg.push('<rect x="' + left + '" y="' + y + '" width="' + chartWidth + '" height="18" rx="9" fill="rgba(19,44,76,.06)"/>');
    svg.push('<rect x="' + left + '" y="' + y + '" width="' + barWidth + '" height="18" rx="9" fill="' + item.color + '"/>');
    svg.push('<text x="' + (left + barWidth + 8) + '" y="' + (y + 14) + '" fill="#8a98a8" font-size="11">' + pct.toFixed(1).replace('.', ',') + '%</text>');
  });
  svg.push('</svg>');
  canvas.parentElement.innerHTML = svg.join('');
}

function initCharts(){
  var breakdown = buildAprilExpenseBreakdown();
  if (isMobileViewport()) {
    if (lineChart) { lineChart.destroy(); lineChart = null; }
    if (expenseChart) { expenseChart.destroy(); expenseChart = null; }
    return;
  }
  if (typeof Chart === 'undefined') {
    renderTrendFallback();
    renderExpenseFallback(breakdown);
    return;
  }
  var compact = window.matchMedia('(max-width: 640px)').matches;
  var ctxLine = document.getElementById('chart-line');
  if (ctxLine) {
    if (lineChart) lineChart.destroy();
    lineChart = new Chart(ctxLine, {
      type:'bar',
      data:{ labels:trendData.labels, datasets:[
        { label:'Ingresos', data:trendData.ingresos, backgroundColor:'rgba(42,143,91,.74)', borderColor:'#2a8f5b', borderWidth:1, borderRadius:compact ? 8 : 10, barThickness:compact ? 14 : 20, yAxisID:'y' },
        { label:'Egresos', data:trendData.egresos, backgroundColor:'rgba(31,101,183,.78)', borderColor:'#1f65b7', borderWidth:1, borderRadius:compact ? 8 : 10, barThickness:compact ? 14 : 20, yAxisID:'y' }
      ] },
      options:{ responsive:true, maintainAspectRatio:false, interaction:{mode:'index', intersect:false}, plugins:{legend:{position:'bottom',labels:{boxWidth:9,usePointStyle:true,pointStyle:'circle',color:'#6e7f93',padding:compact ? 12 : 16,font:{size:compact ? 11 : 12}}}, tooltip:{callbacks:{label:function(ctx){return ' ' + ctx.dataset.label + ': $ ' + (ctx.raw/1000000).toFixed(2).replace('.',',') + ' M';}}}}, scales:{y:{ticks:{callback:function(v){return '$ ' + (v/1000000).toFixed(0) + 'M';},color:'#8a98a8',maxTicksLimit:compact ? 4 : 6,font:{size:compact ? 10 : 11}},grid:{color:'rgba(23,48,76,.06)'},border:{display:false}},x:{ticks:{color:'#8a98a8',font:{size:compact ? 10 : 11}},grid:{display:false},border:{display:false}}} }
    });
  }
  var ctxBar = document.getElementById('chart-bar');
  if (ctxBar) {
    if (expenseChart) expenseChart.destroy();
    expenseChart = new Chart(ctxBar, {
      type:'bar',
      data:{ labels:breakdown.map(function(item){ return item.label; }), datasets:[{ label:'Egresos abril', data:breakdown.map(function(item){ return item.amount; }), backgroundColor:breakdown.map(function(item){ return item.color; }), borderRadius:8, barThickness:18 }] },
      options:{ indexAxis:'y', responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}, tooltip:{callbacks:{label:function(ctx){var total = breakdown.reduce(function(sum, item){ return sum + item.amount; }, 0); var pct = (ctx.raw / total * 100).toFixed(1).replace('.',','); return ' ' + fmt(ctx.raw) + ' · ' + pct + '%';}}}}, scales:{x:{ticks:{callback:function(v){return '$ ' + (v/1000000).toFixed(0) + 'M';},color:'#8a98a8',maxTicksLimit:compact ? 4 : 6,font:{size:compact ? 10 : 11}},grid:{color:'rgba(23,48,76,.06)'},border:{display:false}},y:{ticks:{color:'#31475f',font:{weight:'700',size:compact ? 10 : 11}},grid:{display:false},border:{display:false}}} }
    });
  }
}

function bindInteractions(){
  document.querySelectorAll('[data-s]').forEach(function(btn){
    btn.addEventListener('click', function(e){
      e.preventDefault();
      goPage(btn.getAttribute('data-s'));
    });
  });
  document.querySelectorAll('[data-go]').forEach(function(btn){
    btn.addEventListener('click', function(e){
      e.preventDefault();
      goPage(btn.getAttribute('data-go'));
    });
  });
  document.querySelectorAll('[data-liquid]').forEach(function(btn){
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'liquid-' + btn.getAttribute('data-liquid'));
    btn.addEventListener('click', function(){
      var id = btn.getAttribute('data-liquid');
      var body = document.getElementById('liquid-' + id);
      var arrow = document.getElementById('aa-' + id);
      if (!body) return;
      var open = body.classList.contains('o');
      body.classList.toggle('o', !open);
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (arrow) arrow.classList.toggle('o', !open);
      body.style.maxHeight = open ? '0px' : body.scrollHeight + 'px';
    });
  });
  document.querySelectorAll('[data-liquid-card]').forEach(function(card){
    card.addEventListener('click', function(e){
      if (e.target && e.target.closest('.twrap')) return;
      var key = card.getAttribute('data-liquid-card');
      var body = document.getElementById('mcard-detail-' + key);
      var open = body && body.classList.contains('o');
      document.querySelectorAll('[data-liquid-card]').forEach(function(other){
        var otherKey = other.getAttribute('data-liquid-card');
        var otherBody = document.getElementById('mcard-detail-' + otherKey);
        other.classList.toggle('sel', other === card && !open);
        if (otherBody) {
          otherBody.classList.remove('o');
          otherBody.style.maxHeight = '0px';
        }
      });
      if (!body) return;
      if (!open) {
        body.classList.add('o');
        body.style.maxHeight = Math.min(body.scrollHeight, 760) + 'px';
      }
    });
  });
  document.querySelectorAll('[data-notice]').forEach(function(btn){
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'notice-' + btn.getAttribute('data-notice'));
    btn.addEventListener('click', function(){
      var id = btn.getAttribute('data-notice');
      var body = document.getElementById('notice-' + id);
      var arrow = document.getElementById('naa-' + id);
      if (!body) return;
      var open = body.classList.contains('o');
      body.classList.toggle('o', !open);
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (arrow) arrow.classList.toggle('o', !open);
      body.style.maxHeight = open ? '0px' : body.scrollHeight + 'px';
    });
  });
  var ccInput = document.getElementById('cc-search-input');
  if (ccInput) ccInput.addEventListener('input', function(){ ccShowAll = false; ccRender(); });
  document.querySelectorAll('[data-cc-filter]').forEach(function(btn){
    btn.addEventListener('click', function(){ ccSetFilter(btn.getAttribute('data-cc-filter')); });
  });
  var ccToggleBtn = document.getElementById('cc-toggle');
  if (ccToggleBtn) ccToggleBtn.addEventListener('click', function(){ ccShowAll = !ccShowAll; ccRender(); });
  var notifBtn = document.querySelector('.tb-notif');
  var notifPanel = document.getElementById('notif-panel');
  if (notifBtn && notifPanel) {
    notifBtn.addEventListener('click', function(e){
      e.stopPropagation();
      notifPanel.classList.toggle('on');
      syncChromeState();
    });
    notifPanel.addEventListener('click', function(e){ e.stopPropagation(); });
    document.addEventListener('click', function(){ notifPanel.classList.remove('on'); syncChromeState(); });
  }
  document.querySelectorAll('[data-copy]').forEach(function(btn){
    btn.addEventListener('click', function(e){
      e.preventDefault();
      cp(btn.getAttribute('data-copy'), btn);
    });
  });
  var collapse = document.getElementById('collapse-btn');
  if (collapse) collapse.addEventListener('click', function(){
    document.body.classList.toggle('sidebar-collapsed');
    syncChromeState();
  });
  var mobile = document.getElementById('mobile-toggle');
  if (mobile) mobile.addEventListener('click', function(){
    document.body.classList.toggle('sidebar-open');
    syncChromeState();
  });
  var overlay = document.getElementById('sidebar-overlay');
  if (overlay) overlay.addEventListener('click', function(){
    document.body.classList.remove('sidebar-open');
    syncChromeState();
  });
  var resetBtn = document.getElementById('sidebar-reset');
  if (resetBtn) resetBtn.addEventListener('click', function(){
    document.body.classList.remove('sidebar-open');
    document.body.classList.remove('sidebar-collapsed');
    document.querySelectorAll('.liquid-body,.mcard-detail').forEach(function(el){
      el.classList.remove('o');
      el.style.maxHeight = '0px';
    });
    document.querySelectorAll('[data-liquid],[data-notice]').forEach(function(btn){
      btn.setAttribute('aria-expanded', 'false');
    });
    document.querySelectorAll('[data-liquid-card]').forEach(function(card){
      card.classList.remove('sel');
    });
    var notifPanelReset = document.getElementById('notif-panel');
    if (notifPanelReset) notifPanelReset.classList.remove('on');
    goPage('inicio');
    showToast('Sesión reiniciada', 'La vista volvió al inicio sin perder la información disponible.');
  });
  document.querySelectorAll('.notice-gallery-card img').forEach(function(img){
    img.addEventListener('click', function(e){
      e.stopPropagation();
      openImageLightbox(img.getAttribute('src'), img.getAttribute('alt') || '');
    });
  });
  var imageLightbox = document.getElementById('image-lightbox');
  if (imageLightbox) {
    imageLightbox.addEventListener('click', function(e){
      if (e.target === imageLightbox) closeImageLightbox();
    });
  }
  var imageLightboxClose = document.getElementById('image-lightbox-close');
  if (imageLightboxClose) imageLightboxClose.addEventListener('click', closeImageLightbox);
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') {
      closeImageLightbox();
      document.body.classList.remove('sidebar-open');
      var notifPanelEsc = document.getElementById('notif-panel');
      if (notifPanelEsc) notifPanelEsc.classList.remove('on');
      syncChromeState();
    }
  });
  window.addEventListener('resize', function(){
    resizeCharts();
    initCharts();
    syncChromeState();
  });
  window.addEventListener('orientationchange', function(){ window.setTimeout(function(){ resizeCharts(); initCharts(); }, 150); });
  window.addEventListener('pageshow', function(){ window.setTimeout(function(){ resizeCharts(); initCharts(); }, 120); });
}

document.addEventListener('DOMContentLoaded', function(){
  renderGastosLetters();
  renderLiquidationCards();
  renderCurrentAccountMeta();
  renderHomeDashboard();
  ccRender();
  renderNotices();
  bindInteractions();
  initCharts();
  resizeCharts();
  syncChromeState();
});
