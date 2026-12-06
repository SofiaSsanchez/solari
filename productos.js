/* ========= CONFIGURACIÓN (editá acá) ========= */
const WHATSAPP = "5492216307977";   // tu número: código de país + área + número, sin + ni espacios
const NOMBRE   = "Sofia";
const PAGOS = [
  {n:"Transferencia", msg:"quiero transferirte"},
  {n:"Efectivo",      msg:"quiero pagar en efectivo", desc:false},   // desc:true = aplica el descuento en efectivo
  {n:"Mercado Pago",  msg:"quiero pagar con Mercado Pago"}
];
const ENTREGAS = [
  {n:"Envío a domicilio",  msg:"Elijo que me lo envíes", pide:"Dirección y localidad"},
  {n:"Punto de entrega",   msg:"Elijo la entrega en un punto de entrega"}
];
const DESC_EFECTIVO = 0;   // % de descuento pagando en efectivo (poné 0 para sacarlo)
const SENA = 25;             // % de seña obligatoria para reservar el pedido (poné 0 para sacarla)
const ENVIO_CLIENTE = "Una vez finalizada la compra, se coordina por Whatsapp dependiendo del costo dado por Correo Argentino.";   // aviso sobre el envío (dejalo "" para sacarlo)

/* Datos legales del pie de página */
const LEGAL = {
  titular:   "Sofia Sanchez",
  domicilio: "La Plata, Buenos Aires, Argentina",
  email:     "solarijoyeria@gmail.com",
  desde:     2025
};
 
/* Precio por categoría: se usa para todos los productos de esa categoría que NO tengan su propio "p".
   Ej: aros: 6500. Dejá null si todavía no tenés precio. */
const PRECIO_CAT = {chockers:8000, cadenitas:11000, collares:17000, hilo:10000, piedras:8000, aros:6000, pulseras:5000, llaveros:10000, anillos:3000};
 
/* Puntos de entrega en La Plata (se muestran en el Inicio). n = nombre, d = dirección/zona, h = días y horarios (opcional).
   Si dejás la lista vacía [], la sección no se muestra. */
const PUNTOS = [
  {"n":"Plaza Rocha","d":"7 y 60, La Plata","h":"A coordinar"},
  {"n":"Plaza San Martin","d":"6 y 54, La Plata","h":"A coordinar"},
  {"n":"Plaza Moreno","d":"12 y 54, La Plata","h":"A coordinar"},
  {"n":"Plaza Azcuénaga","d":"19 y 44, La Plata","h":"12:00 - 21:00"},
  {"n":"Parque Alberti","d":"25 y 38, La Plata","h":"12:00 - 21:00"},
  {"n":"Estación de tren","d":"1 y 44, La Plata","h":"10:00 - 19:00"}
];
 
/* Productos: id, cat, n = nombre, p = precio propio (número; si es null usa el de la categoría), s = stock (0 = agotado), off:true = ocultar
 
   OPCIONALES (para la ficha que se abre al tocar un producto):
     "fotos":["cho01_2.jpg","cho01_3.jpg"]   fotos extra: los archivos van en la misma carpeta que index.html
     "desc":"Texto que cuenta más del accesorio"
     "med":"Dije de 4 cm, cadena de 40 cm"
   Ejemplo (se agregan al final de la línea del producto, separados por coma):
   {"id":"cho01","cat":"chockers","n":"Choker cruz gótica roja","p":null,"s":1,"fotos":["cho01_2.jpg","cho01_3.jpg"],"desc":"Escribí acá la descripción.","med":"Medidas"},
*/
const PRODUCTS = [
{"id":"hil01","cat":"hilo","n":"Collar hilo catedral gótica","p":null,"s":1,"v":1796524200385},
{"id":"cho02","cat":"chockers","n":"Choker luna creciente","p":null,"s":1,"v":1796421430460},
{"id":"cho03","cat":"chockers","n":"Choker corazón de púas","p":null,"s":1,"v":1796421435381},
{"id":"cho04","cat":"chockers","n":"Choker Saturno","p":null,"s":1,"v":1796421439791},
{"id":"cho05","cat":"chockers","n":"Choker corazón negro con rayos","p":null,"s":1,"v":1796421443020},
{"id":"cho06","cat":"chockers","n":"Choker araña","p":null,"s":1,"v":1796421447878},
{"id":"cho07","cat":"chockers","n":"Choker telaraña","p":null,"s":1,"v":1796421453787},
{"id":"cho01","cat":"chockers","n":"Choker cruz gótica roja","p":null,"s":1,"v":1796402373683,"off":true},
{"id":"cad06","cat":"cadenitas","n":"Cadenita cruz filigrana piedra negra","p":null,"s":2,"v":1796402635605,"med":"Cadena de 50 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad01","cat":"cadenitas","n":"Cadenita corazón de espinas rojo","p":null,"s":2,"v":1796402577486,"med":"Cadena de 45 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad02","cat":"cadenitas","n":"Cadenita cruz gótica roja","p":null,"s":0,"v":1796402589851,"off":true,"desc":"Cadena de acero quirúrgico"},
{"id":"cad03","cat":"cadenitas","n":"Cadenita murciélago grande","p":null,"s":3,"v":1796402600379,"med":"Cadena de 45 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad04","cat":"cadenitas","n":"Cadenita cruz roja uniforme","p":null,"s":1,"v":1796402616266,"med":"Cadena de 45 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad05","cat":"cadenitas","n":"Cadenita cruz filigrana piedra roja","p":null,"s":2,"v":1796402624830,"med":"Cadena de 50 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad07","cat":"cadenitas","n":"Cadenita corazón negro con rayos","p":null,"s":5,"v":1796402644346,"med":"Cadena de 50 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad08","cat":"cadenitas","n":"Cadenita corazón rojo con rayos","p":null,"s":4,"v":1796402653078,"med":"Cadena de 50 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad09","cat":"cadenitas","n":"Cadenita corazón rojo con púas","p":null,"s":3,"v":1796402660881,"med":"Cadena de 50 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad10","cat":"cadenitas","n":"Cadenita corazón bordó con alitas","p":null,"s":2,"v":1796402712449,"med":"Cadena de 50 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad11","cat":"cadenitas","n":"Cadenita corazón blanco con alitas negras","p":5000,"s":1,"desc":"Cadena de aleación esmaltada","v":1796402731567,"med":"Cadena de 43 cm"},
{"id":"cad12","cat":"cadenitas","n":"Cadenita corazón negro con alitas negras","p":5000,"s":1,"desc":"Cadena de aleación esmaltada.","v":1796402751667,"med":"Cadena de 43 cm"},
{"id":"cad13","cat":"cadenitas","n":"Cadenita murciélago rojo","p":null,"s":1,"v":1796421486115,"med":"Cadena de 43 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad14","cat":"cadenitas","n":"Cadenita murciélago negro","p":null,"s":1,"v":1796421490271,"med":"Cadena de 45 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad15","cat":"cadenitas","n":"Cadenita polilla","p":null,"s":2,"v":1796415907985,"desc":"Cadena de acero quirúrgico"},
{"id":"cad16","cat":"cadenitas","n":"Cadenita cruz filigrana","p":null,"s":2,"v":1796421499691,"med":"Cadena de 50 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad17","cat":"cadenitas","n":"Cadenita destello con corazón negro","p":null,"s":5,"v":1796421511513,"med":"Cadena de 50 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad18","cat":"cadenitas","n":"Cadenita destello con corazón rojo","p":null,"s":3,"v":1796415920149,"desc":"Cadena de acero quirúrgico"},
{"id":"cad19","cat":"cadenitas","n":"Cadenita corazón de espinas negro","p":null,"s":4,"v":1796421515982,"med":"Cadena de 45 cm","desc":"Cadena de acero quirúrgico"},
{"id":"cad20","cat":"cadenitas","n":"Cadenita catedral gótica","p":null,"s":3,"v":1796421521761,"med":"Cadena de 50 cm","desc":"Cadena de acero quirúrgico"},
{"id":"col20","cat":"collares","n":"Collar murciélago rojo con cadenas","p":null,"s":2,"v":1796403853472,"fotos":["col20_mx98h4b43e.jpg"]},
{"id":"col04","cat":"collares","n":"Collar de malla con corazón rojo","p":null,"s":3,"v":1796403905260,"fotos":["col04_mx98ih52de.jpg"]},
{"id":"col03","cat":"collares","n":"Collar corazón de espinas con púas","p":null,"s":3,"v":1796407622027,"fotos":["col03_mx9apzfb1u.jpg"]},
{"id":"col07","cat":"collares","n":"Collar cadenas con gotas rojas","p":null,"s":3,"v":1796403061099,"fotos":["col07_mx9806cajp.jpg"]},
{"id":"col27","cat":"collares","n":"Collar espinas","p":null,"s":1,"v":1796408169258,"fotos":["col27_mx9b1wsocj.jpg","col27_mx9b2ap53c.jpg"]},
{"id":"col08","cat":"collares","n":"Collar rosas con cadenas","p":null,"s":8,"v":1796403222638,"fotos":["col08_mx983p092d.jpg","col08_mx983xr375.jpg"]},
{"id":"col05","cat":"collares","n":"Collar corazón negro con púas","p":null,"s":1,"v":1796523205790,"fotos":["col05_mw5ilda4x9.jpg"]},
{"id":"col09","cat":"collares","n":"Collar corazón violeta con cruz y púas","p":null,"s":0,"v":1796403322710,"fotos":["col09_mx985usaxq.jpg"]},
{"id":"col10","cat":"collares","n":"Collar araña con piedra roja","p":17000,"s":1,"v":1796403367776,"fotos":["col10_mx9879ixiu.jpg"],"off":true},
{"id":"col11","cat":"collares","n":"Collar fino de gotas rojas","p":null,"s":3,"v":1796403411741,"fotos":["col11_mx987obcgw.jpg"]},
{"id":"col30","cat":"collares","n":"Collar corazón negro con alitas","p":null,"s":1,"v":1796522534865},
{"id":"col13","cat":"collares","n":"Collar corazón bordó con alitas","p":null,"s":2,"v":1796403442585,"fotos":["col13_mx988gyl3y.jpg"]},
{"id":"col15","cat":"collares","n":"Collar corazón rojo con alitas","p":null,"s":1,"v":1796403515558,"fotos":["col15_mx989vzgps.jpg"]},
{"id":"col14","cat":"collares","n":"Collar cruz roja con perlas negras","p":null,"s":1,"v":1796403686572,"fotos":["col14_mx98dnugl2.jpg","col14_mx9b367v2t.jpg","col14_mx9b3bbe14.jpg"]},
{"id":"col16","cat":"collares","n":"Collar corazón con alitas y gotas","p":null,"s":1,"v":1796403625362,"fotos":["col16_mx98cacs28.jpg"]},
{"id":"col17","cat":"collares","n":"Collar polilla","p":null,"s":2},
{"id":"col19","cat":"collares","n":"Collar cruz con piedra roja","p":null,"s":2,"v":1796403808908,"fotos":["col19_mx98g69wts.jpg"]},
{"id":"pie01","cat":"piedras","n":"Collar de perlas con cruz","p":8000,"s":1,"v":1796408958596,"fotos":["pie01_mx9biknnir.jpg"]},
{"id":"pie02","cat":"piedras","n":"Collar de perlas con Saturno","p":8000,"s":1,"v":1796408928301,"fotos":["pie02_mx9bhx0kpm.jpg"]},
{"id":"pie03","cat":"piedras","n":"Rosario negro con pentagrama y púa","p":14000,"s":1,"v":1796408939600,"fotos":["pie03_mx9bi70jml.jpg"]},
{"id":"pie04","cat":"piedras","n":"Rosario rojo con cruces","p":5000,"s":1,"v":1796427988091,"fotos":["pie04_mx9mufmd3f.jpg"]},
{"id":"aro16","cat":"aros","n":"Aros manos esqueleto","p":null,"s":1,"v":1796412084818},
{"id":"aro02","cat":"aros","n":"Aros fantasmitas enojados","p":null,"s":1,"v":1796411609447},
{"id":"aro03","cat":"aros","n":"Aros calabazas","p":null,"s":0,"off":true},
{"id":"aro04","cat":"aros","n":"Aros murciélagos dorados","p":null,"s":1,"v":1796411629544},
{"id":"aro05","cat":"aros","n":"Aros cruz y púa dorados","p":3000,"s":1,"v":1796411634095},
{"id":"aro06","cat":"aros","n":"Aros de piedra amarilla","p":3000,"s":1,"v":1796411639411},
{"id":"aro07","cat":"aros","n":"Aros ouija con gatitos","p":null,"s":0,"off":true},
{"id":"aro08","cat":"aros","n":"Aros esqueletos esmaltados","p":null,"s":2,"v":1796412124071},
{"id":"aro09","cat":"aros","n":"Argollas fueguito","p":null,"s":2,"v":1796411662986},
{"id":"aro12","cat":"aros","n":"Aros cruz nudo de bruja artesanal","p":null,"s":1,"v":1796412099082},
{"id":"aro13","cat":"aros","n":"Aros corazón de espinas","p":null,"s":4,"v":1796411695500},
{"id":"aro14","cat":"aros","n":"Aros estrella","p":null,"s":1,"v":1796411699468},
{"id":"aro15","cat":"aros","n":"Aros alas","p":null,"s":1,"v":1796411704887},
{"id":"aro17","cat":"aros","n":"Aros navaja chicas","p":null,"s":1,"v":1796411725590},
{"id":"aro32","cat":"aros","n":"Aros navaja grande","p":null,"s":1,"v":1796523700108},
{"id":"aro18","cat":"aros","n":"Aros calavera con corona","p":null,"s":1,"v":1796411732638},
{"id":"aro19","cat":"aros","n":"Aros con piedra roja","p":null,"s":4,"v":1796411736846},
{"id":"aro20","cat":"aros","n":"Aros daga","p":null,"s":0,"v":1796411740977},
{"id":"aro21","cat":"aros","n":"Aros esqueleto","p":null,"s":0,"v":1796411745521},
{"id":"aro28","cat":"aros","n":"Aros ouija","p":null,"s":1,"v":1796523462738},
{"id":"aro22","cat":"aros","n":"Aros telaraña","p":null,"s":0,"v":1796411751016},
{"id":"aro23","cat":"aros","n":"Aros fueguito","p":null,"s":2,"v":1796411759138},
{"id":"aro31","cat":"aros","n":"Aros nudo de bruja","p":null,"s":1,"v":1796523664683},
{"id":"aro24","cat":"aros","n":"Aros cruz","p":null,"s":1,"v":1796411762696},
{"id":"aro30","cat":"aros","n":"Aros espadas finas","p":null,"s":2,"v":1796523604071},
{"id":"aro29","cat":"aros","n":"Aros espada","p":null,"s":2,"v":1796523579932},
{"id":"aro27","cat":"aros","n":"Aros ataúd rojo","p":null,"s":2,"v":1796523286425},
{"id":"aro25","cat":"aros","n":"Aros espiral","p":null,"s":1,"v":1796411765569},
{"id":"aro26","cat":"aros","n":"Argollas corazón tribal","p":8000,"s":2,"v":1796411769543},
{"id":"aro10","cat":"aros","n":"Argollas corazón negro","p":8000,"s":1,"v":1796411669148},
{"id":"aro11","cat":"aros","n":"Argollas triángulo negro","p":8000,"s":0,"off":true},
{"id":"aro01","cat":"aros","n":"Aros fantasmitas blancos","p":null,"s":0,"off":true},
{"id":"pul02","cat":"pulseras","n":"Pulsera con corazón","p":5000,"s":1,"v":1796412137474,"fotos":["pul02_mw5iqjuqaw.jpg"]},
{"id":"pul05","cat":"pulseras","n":"Pulsera de malla","p":null,"s":1,"v":1796416304693},
{"id":"pul01","cat":"pulseras","n":"Pulsera de hojitas de afeitar","p":5000,"s":1,"v":1796416367631},
{"id":"pul03","cat":"pulseras","n":"Pulsera de bolitas con corazones de colores","p":5000,"s":1,"v":1796412140719},
{"id":"pul04","cat":"pulseras","n":"Pulsera dorada con esqueleto","p":5000,"s":1,"v":1796412143786,"desc":"Dije de acero quirúrgico"},
{"id":"lla01","cat":"llaveros","n":"Llavero flor","p":10000,"s":1,"v":1796402334026},
{"id":"lla02","cat":"llaveros","n":"Llavero estrella con púas","p":10000,"s":0,"v":1796402327083},
{"id":"ani02","cat":"anillos","n":"Anillo nudo de bruja","p":null,"s":2,"desc":"Talle 21","v":1796410820070},
{"id":"ani27","cat":"anillos","n":"Anillo cadena","p":null,"s":1,"v":1796411206514,"desc":"Talle 16"},
{"id":"ani26","cat":"anillos","n":"Anillo monedas","p":null,"s":1,"v":1796411187189,"desc":"Talle 17"},
{"id":"ani25","cat":"anillos","n":"Anillo con piedritas blancas","p":null,"s":1,"v":1796411184344,"desc":"Talles 15, 17 y 18"},
{"id":"ani01","cat":"anillos","n":"Anillo trenzado calado","p":null,"s":1,"desc":"Talle 17","v":1796410608881},
{"id":"ani03","cat":"anillos","n":"Anillo de corazones calados","p":null,"s":1,"desc":"Talle 19"},
{"id":"ani04","cat":"anillos","n":"Anillo de rombos calados","p":null,"s":1,"desc":"Talle 17"},
{"id":"ani05","cat":"anillos","n":"Anillo frase love you","p":null,"s":1,"desc":"Talle 17"},
{"id":"ani06","cat":"anillos","n":"Anillo de círculos entrelazados","p":null,"s":1,"desc":"Talle 16"},
{"id":"ani07","cat":"anillos","n":"Anillo con piedritas negras","p":null,"s":1,"desc":"Talle 16"},
{"id":"ani08","cat":"anillos","n":"Anillo de triángulos","p":null,"s":2,"desc":"Talle 17"},
{"id":"ani09","cat":"anillos","n":"Anillo de rectángulos","p":null,"s":1,"desc":"Talle 17"},
{"id":"ani10","cat":"anillos","n":"Anillo clavo negro","p":null,"s":1,"desc":"Talle 17"},
{"id":"ani12","cat":"anillos","n":"Anillo clavo celeste","p":null,"s":1,"desc":"Talle 18"},
{"id":"ani13","cat":"anillos","n":"Anillo estrella","p":null,"s":0,"off":true},
{"id":"ani14","cat":"anillos","n":"Anillo hexágono","p":null,"s":1,"desc":"Talle 15"},
{"id":"ani16","cat":"anillos","n":"Anillo dorado clavo violeta","p":null,"s":1,"desc":"Talle 19"},
{"id":"ani17","cat":"anillos","n":"Anillo dorado clavo celeste","p":null,"s":1,"desc":"Talle 18"},
{"id":"ani18","cat":"anillos","n":"Anillo dorado clavo rojo","p":null,"s":1,"desc":"Talle 18"},
{"id":"ani20","cat":"anillos","n":"Anillo dorado de monedas","p":null,"s":1,"desc":"Talle 16"},
{"id":"ani21","cat":"anillos","n":"Anillo dorado nudo de bruja","p":null,"s":1,"desc":"Talles 17, 18 y 19"},
{"id":"ani24","cat":"anillos","n":"Anillo dorado ondas","p":null,"s":1,"desc":"Talle 16"},
{"id":"ani22","cat":"anillos","n":"Anillo rosé trenzado","p":null,"s":1,"desc":"Talle 18"},
{"id":"ani23","cat":"anillos","n":"Anillo rosé de corazones","p":null,"s":1,"desc":"Talle 19"},
{"id":"ani11","cat":"anillos","n":"Anillo hueso","p":5000,"s":1,"desc":"Talle 17"},
{"id":"ani15","cat":"anillos","n":"Anillo corazón trenzado","p":5000,"s":1,"desc":"Talle 17"},
{"id":"ani19","cat":"anillos","n":"Anillo dorado negro con strass","p":5000,"s":1,"desc":"Regulable"},
{"id":"hil02","cat":"hilo","n":"Collar hilo cruz filigrana","p":null,"s":1,"v":1796524080747},
{"id":"hil03","cat":"hilo","n":"Collar hilo destello con corazón rojo","p":null,"s":1,"v":1796522285565},
{"id":"hil04","cat":"hilo","n":"Collar hilo corazón negro ","p":null,"s":1,"v":1794103922322},
{"id":"hil05","cat":"hilo","n":"Collar hilo corazón negro con rayos","p":null,"s":1,"v":1794104021458},
{"id":"cho08","cat":"collares","n":"Collar corazón negro con cadenas","p":null,"s":1,"v":1796403964491,"fotos":["cho08_mx98l1oogc.jpg"]},
{"id":"col23","cat":"collares","n":"Corazón de sangre","p":null,"s":1,"v":1796404466396,"fotos":["col23_mx98ub52wm.jpg"]},
{"id":"col24","cat":"collares","n":"Collar corazón negro con perlas","p":null,"s":3,"v":1796404700739,"fotos":["col24_mx98zglhcv.jpg","col24_mx993mb70u.jpg"]},
{"id":"col25","cat":"collares","n":"Collar cruz sangrienta","p":null,"s":2,"v":1796408020040,"fotos":["col25_mx9ayis9as.jpg","col25_mx9aylgxwb.jpg","col25_mx9ayn43xh.jpg"]},
{"id":"col28","cat":"collares","n":"Collar grueso de gotas rojas","p":null,"s":1,"v":1796408292620,"fotos":["col28_mx9b4eqm6x.jpg"]},
{"id":"col29","cat":"collares","n":"Collar corazón negro con alitas","p":null,"s":1,"v":1796410912508,"fotos":["col29_mx9cpahbdy.jpg","col29_mx9cpegnkt.jpg"]},
{"id":"col06","cat":"collares","n":"Collar pentagrama","p":5000,"s":1,"desc":"Cadena de niquel"},
{"id":"col12","cat":"collares","n":"Collar con púas y cadenas","p":20000,"s":0,"v":1796403426428,"fotos":["col12_mx987zaamw.jpg"]},
{"id":"col02","cat":"collares","n":"Collar de gotas rojas colgantes","p":22000,"s":1,"v":1796403025926,"fotos":["col02_mw5i8pw46l.jpg","col02_mw5i8q1222.jpg"]},
{"id":"col01","cat":"collares","n":"Collar camafeo negro de murciélago","p":22000,"s":3,"v":1796407702383,"fotos":["col01_mx9arlac0b.jpg","col01_mx9aroh8zx.jpg","col01_mx9artjybf.jpg"]},
{"id":"col26","cat":"collares","n":"Collar vampiro","p":22000,"s":2,"v":1796408109450},
{"id":"col18","cat":"collares","n":"Collar camafeo negro de polilla","p":22000,"s":1,"v":1796407866368,"fotos":["col18_mx9avi8jrx.jpg","col18_mx9avk5c5p.jpg"]},
{"id":"col22","cat":"collares","n":"Collar conector tribal","p":22000,"s":4,"v":1796407813015,"desc":"Dije de acero quirúrgico","fotos":["col22_mx98r73hz9.jpg","col22_mx9au4vdvq.jpg"]},
{"id":"col21","cat":"collares","n":"collar cruz roja con púas","p":22000,"s":1,"v":1796407732731,"desc":"Púas de acero quirúrgico","fotos":["col21_mx9asq1dsi.jpg","col21_mx9astsgl1.jpg","col21_mx9b6mghyz.jpg"]},
{"id":"pul06","cat":"pulseras","n":"Pulsera dorada con ouija con gatitos","p":null,"s":1,"v":1796522110958},
{"id":"cho09","cat":"chockers","n":"Choker luna creciente con gatito","p":null,"s":2,"v":1796522771509},
{"id":"cho10","cat":"chockers","n":"Choker nudo de bruja","p":null,"s":1,"v":1796522789876},
{"id":"cho11","cat":"chockers","n":"Choker flor","p":null,"s":1,"v":1796522810006},
{"id":"cho12","cat":"chockers","n":"Choker hoja de afeitar","p":null,"s":1,"v":1796522861800},
{"id":"cad21","cat":"cadenitas","n":"Cadenita espada con corazón","p":null,"s":2,"v":1796523075347},
{"id":"cad22","cat":"cadenitas","n":"Cadenita corazón verde","p":null,"s":1,"v":1796523162026},
{"id":"cad23","cat":"cadenitas","n":"Cadenita camafeo negro de murciélago","p":null,"s":1,"v":1796523969315}
];
/* ============================================= */
const CATS = [
 {
  "k": "chockers",
  "t": "Chockers",
  "d": "de terciopelo"
 },
 {
  "k": "cadenitas",
  "t": "Cadenitas",
  "d": "de acero quirúrgico y aleación esmaltado"
 },
 {
  "k": "collares",
  "t": "Collares",
  "d": "cadena hecha a mano de acero quirúrgico"
 },

  {
  "k": "hilo",
  "t": "Collares con hilo",
  "d": ""
 },
  
 {
  "k": "piedras",
  "t": "Collares con piedras o perlas",
  "d": ""
 },
 {
  "k": "aros",
  "t": "Aros",
  "d": "con gancho de acero quirúrgico"
 },
 {
  "k": "pulseras",
  "t": "Pulseras",
  "d": "cadena hecha a mano de acero quirúrgico"
 },
 {
  "k": "llaveros",
  "t": "Llaveros",
  "d": "hechos a mano de niquel"
 },
 {
  "k": "anillos",
  "t": "Anillos",
  "d": "de acero quirúrgico"
 }
];
const TIENDA_ABIERTA = true;   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada   // true = abierta · false = cerrada
const CIERRE_TITULO = "Tienda cerrada por el momento";
const CIERRE_TEXTO = "Por ahora no estoy tomando pedidos. Mientras tanto, mirá algunas de mis piezas y seguime en Instagram para enterarte cuándo vuelvo a abrir.";
const CIERRE_REABRE = "";
