/* Explanations behind the "?" marks. key: [English, Turkish, own English name, own Turkish name, wiki page].
   Inputs show their short text from FT first, then the text here. Names come from FT or RT unless given. */
const TIPS = {
  /* layout and fuselage */
  layout: ['A wing with a tail behind it is the easiest to balance. Flying wings and deltas have no tail, so the balance point has to be exact. A canard carries its small wing in front.', 'Arkasında kuyruk olan kanat, dengelemesi en kolay düzendir. Uçan kanat ve deltada kuyruk yoktur, bu yüzden denge noktası tam olmalıdır. Kanardda küçük kanat öndedir.'],
  body: ['A full fuselage is one body from nose to tail. With a single boom, a short pod holds the parts and one tube carries the tail. With twin booms, two tubes leave the middle free for a rear propeller.', 'Tam gövde, burundan kuyruğa tek parçadır. Tek kirişte parçalar kısa gövdededir, kuyruğu bir boru taşır. Çift kirişte iki boru, ortayı arka pervane için boş bırakır.'],
  tail: ['The horizontal part keeps the nose from pitching up and down. The vertical part keeps it from swinging left and right. V-tails do both jobs with two slanted panels.', 'Yatay kısım burnun yukarı aşağı oynamasını, dikey kısım sağa sola savrulmasını önler. V kuyruk iki işi de iki eğik panelle yapar.'],
  fin: ['The further back a fin sits, the smaller it can be. That is why swept wings usually carry their fins at the tips.', 'Dikey ne kadar gerideyse o kadar küçük olabilir. Ok açılı kanatlarda dikeylerin genelde uçlarda olmasının nedeni budur.'],
  mount: ['A front motor pulls and its weight helps balance the tail. A rear motor pushes, so more weight has to go in the nose.', 'Öndeki motor çeker, ağırlığı da kuyruğu dengelemeye yardım eder. Arkadaki motor iter; bu yüzden buruna daha çok ağırlık gerekir.'],
  mission: ['Pick the one closest to how you want to fly. It decides wing shape, weight, tail size and power when you press the sizing button.', 'Nasıl uçmak istediğine en yakın olanı seç. Ölçülendirme düğmesine basınca kanat şeklini, ağırlığı, kuyruk boyutunu ve gücü belirler.'],
  podx: ['The pod only has to reach far enough back to hold the wing and the boom. A shorter pod is lighter.', 'Kısa gövdenin kanadı ve kirişi tutacak kadar geriye uzanması yeter. Kısa olması hafifletir.'],
  boomd: ['About 0.8% of the wingspan is a good start, for example 12 mm on a 1500 mm plane. If the tail moves easily when you push it sideways, use a thicker tube.', 'Kanat açıklığının yaklaşık %0,8’i iyi bir başlangıçtır; 1500 mm uçakta 12 mm. Kuyruğu yana itince kolay oynuyorsa daha kalın boru kullan.'],
  boomgap: ['It is limited by the tail span, because the tail joins the two booms.', 'Kuyruk iki kirişi birleştirdiği için bu mesafe kuyruk açıklığını geçemez.'],
  nose: ['Batteries and motors in a longer nose have more leverage, so less added weight is needed to balance the tail. With proven formulas ticked, nose length does not change the target balance point.', 'Uzun burundaki batarya ve motorun denge kolu büyüktür; kuyruğu dengelemek için daha az ek ağırlık gerekir. Kanıtlanmış formüller işaretliyken burun uzunluğu hedef denge noktasını değiştirmez.'],
  fw: ['Measure your battery and add about 10 mm. A wider body makes more drag.', 'Bataryanı ölç ve yaklaşık 10 mm ekle. Geniş gövde daha çok sürükler.'],
  fh: ['It has to fit the battery, receiver and servos. A tall body also acts like fin area in front and needs a slightly larger fin.', 'Batarya, alıcı ve servolar sığmalıdır. Yüksek gövde öndeki dikey alan gibi davranır ve biraz daha büyük dikey ister.'],
  gear: ['Place the wheels a little ahead of the balance point on a tail dragger, or a little behind it with a nose wheel.', 'Kuyruk tekerlekli uçakta tekerlekleri denge noktasının biraz önüne, burun tekerlekli uçakta biraz arkasına koy.'],
  /* wing */
  span: ['Drag it up and the wing gets longer and more slender, while the chords stay the same. That lowers the stall speed and improves gliding.', 'Artırınca veterler aynı kalır, kanat uzar ve incelir. Stall hızı düşer, süzülme iyileşir.'],
  root: ['Chord means the distance from the front edge to the back edge of the wing. A longer root chord adds area and room for a thick, strong spar.', 'Veter, kanadın ön kenarından arka kenarına olan mesafedir. Uzun kök veter alan ve kalın, sağlam lonjeron için yer kazandırır.'],
  tip: ['A tip narrower than about half the root tends to stall first, which drops a wing when you fly slowly.', 'Kökün yarısından dar uçlar önce stall olmaya eğilimlidir; yavaş uçarken kanat düşer.'],
  sweep: ['Look at the drawing: it is measured straight back, along the fuselage, not along the wing. 0 means a straight front edge. More sweep moves the balance point back. Planes with a tail need little or none; flying wings need a lot, because their tips do the job of the tail.', 'Çizime bak: kanat boyunca değil, gövde boyunca düz geriye ölçülür. 0 ise ön kenar düzdür. Ok arttıkça denge noktası geriye gider. Kuyruklu uçakta az gerekir ya da gerekmez; uçan kanatta çok gerekir, çünkü kuyruğun işini uçlar yapar.'],
  dihedral: ['When a gust drops one wing, dihedral makes the lower wing lift more and brings it back up. Use 3 to 5° on trainers, 0 to 2° on aerobatic planes and 6° or more if you have no ailerons.', 'Rüzgâr bir kanadı düşürünce dihedral, alçalan kanadın daha çok taşımasını sağlar ve onu geri kaldırır. Eğitim uçağında 3–5°, akrobaside 0–2°, kanatçık yoksa 6° ve üzeri kullan.'],
  washout: ['The drawing shows both ends of the wing from the side. 1 to 2° is enough on a tapered wing with a tail. A flying wing uses it as its tail, so see the washout it needs in the maths section.', 'Çizim kanadın iki ucunu yandan gösterir. Kuyruklu, daralan kanatta 1–2° yeter. Uçan kanatta kuyruk görevi görür; gereken değer hesaplar bölümündedir.'],
  airfoil: ['A curved airfoil lifts more at low speed. A symmetrical one flies equally well upside down. Reflexed ones, with the back edge bent up, are for planes without a tail.', 'Kavisli profil düşük hızda daha çok taşır. Simetrik profil ters uçuşta da aynı davranır. Arka kenarı yukarı kıvrık refleksli profiller kuyruksuz uçaklar içindir.'],
  wpos: ['With a high wing the fuselage hangs below and helps the plane stay level, like about 2° of extra dihedral. A low wing does the opposite.', 'Üst kanatta gövde aşağıda asılı kalır ve uçağın düz durmasına yardım eder; yaklaşık 2° ek dihedral gibidir. Alt kanat tersini yapar.'],
  kink: ['With two panels, the inner and outer part of each wing can have their own taper, sweep and dihedral.', 'İki panelde her kanadın iç ve dış kısmının kendi daralması, ok mesafesi ve dihedrali olabilir.'],
  kpos: ['0% is at the fuselage and 100% at the tip. 50 to 60% is common.', '%0 gövde, %100 uçtur. %50–60 yaygındır.'],
  kchord: ['Between the root and the tip chord gives a gentle double taper.', 'Kök ve uç veter arasında bir değer yumuşak bir çift daralma verir.'],
  ksweep: ['It is measured straight back from the root leading edge, like the tip sweep distance.', 'Uç ok mesafesi gibi, kök hücum kenarından düz geriye ölçülür.'],
  dih2: ['A steeper outer panel gives more self-levelling, because it sits further from the centre.', 'Dış panel merkezden uzakta olduğu için, daha dik olması kendini düzeltmeyi artırır.'],
  /* tail */
  hspan: ['Aim for a tail 3.5 to 5 times as wide as its average chord. Wider and narrower tails are more effective but bend more easily.', 'Kuyruk açıklığı, ortalama veterinin 3,5–5 katı olsun. Geniş ve dar kuyruk daha etkilidir ama kolay esner.'],
  hroot: ['Together with the tip chord and the span it sets the tail area. More area makes the plane steadier in pitch.', 'Uç veter ve açıklıkla birlikte kuyruk alanını belirler. Alan artınca uçak yunuslamada daha kararlı olur.'],
  htip: ['Slightly smaller than the root chord is usual. Equal chords work just as well and are easier to cut.', 'Genelde kök veterden biraz küçüktür. Eşit veter de iyi çalışır ve kesmesi kolaydır.'],
  hsweep: ['It is measured straight back along the fuselage. It is mostly a matter of looks, but it moves the tail area slightly back.', 'Gövde boyunca düz geriye ölçülür. Çoğunlukla görünüş içindir, ama kuyruk alanını biraz geriye taşır.'],
  tailx: ['Tail volume grows directly with this distance. Twice the distance needs only half the tail area, but the longer fuselage weighs more. On a boom, this sets how long the tube must be.', 'Kuyruk hacmi bu mesafeyle doğru orantılıdır. İki kat mesafede yarı alan yeter, ama uzun gövde daha ağırdır. Kirişli uçakta borunun boyunu belirler.'],
  canx: ['Moving the canard further forward gives it more leverage and moves the balance point forward too.', 'Kanardı öne almak denge kolunu büyütür ve denge noktasını da öne taşır.'],
  vlen: ['It is measured along the slanted panel, so it is the length you cut from the sheet, not the height you see from the front.', 'Eğik panel boyunca ölçülür; yani önden gördüğün yükseklik değil, levhadan keseceğin boydur.'],
  vroot: ['The panel is drawn laid flat. A longer root chord gives more area and a stronger joint.', 'Panel düz yatırılmış olarak çizilmiştir. Uzun kök veter daha çok alan ve daha sağlam bağlantı verir.'],
  vtip: ['Usually 60 to 90% of the root chord.', 'Genelde kök veterin %60–90’ı.'],
  vsweep: ['Measured straight back on the flat panel. Mostly looks.', 'Düz yatırılmış panelde geriye doğru ölçülür. Çoğunlukla görünüş içindir.'],
  vang: ['At 45° the panels control pitch and yaw equally. Below that, pitch gets more. The panels together count as area × cos² of the angle for the horizontal tail and area × sin² for the vertical tail.', '45°’de paneller yunuslama ve sapmayı eşit kontrol eder. Altında yunuslamanın payı büyür. Toplam alan × cos² (açı) yatay kuyruk, alan × sin² (açı) dikey kuyruk yerine geçer.'],
  fheight: ['A fin 1.2 to 1.6 times as tall as its average chord works well.', 'Yüksekliği ortalama veterinin 1,2–1,6 katı olan dikey iyi çalışır.'],
  froot: ['Together with the tip chord and the height it sets the fin area. More area keeps the nose straighter.', 'Uç veter ve yükseklikle birlikte dikey alanını belirler. Alan artınca burun daha düz durur.'],
  ftip: ['Usually 50 to 70% of the root chord. On a T-tail it must be long enough to carry the stabilizer.', 'Genelde kök veterin %50–70’i. T kuyrukta yatay kuyruğu taşıyacak kadar uzun olmalıdır.'],
  fsweep: ['It is measured straight back, from the bottom front corner to the top front corner.', 'Alt ön köşeden üst ön köşeye, düz geriye doğru ölçülür.'],
  /* weight and power */
  auw: ['Weigh everything you plan to fly with. Stall speed rises with the square root of weight, so a plane twice as heavy stalls 41% faster.', 'Uçuracağın her şeyi tart. Stall hızı ağırlığın kareköküyle artar; iki kat ağır uçak %41 daha hızlı stall olur.'],
  sm: ['In the drawing it is the gap between CG and NP. Below 5% the plane is twitchy, below 0 it cannot be flown by hand. Above 15% it becomes nose heavy and hard to flare for landing.', 'Çizimde CG ile NP arasındaki boşluktur. %5 altında uçak çok hassastır, 0 altında elle uçurulamaz. %15 üstünde burun ağır olur ve inişte burnu kaldırmak zorlaşır.'],
  clm: ['It says how much lift the wing can make before it stalls. Small slow models reach about 0.7 to 1.2. A lower number here gives a higher, more cautious stall speed.', 'Kanadın stall olmadan ne kadar kaldırma üretebileceğini söyler. Küçük, yavaş modeller yaklaşık 0,7–1,2’ye ulaşır. Buraya düşük değer yazmak daha yüksek, daha temkinli stall hızı verir.'],
  tmeas: ['Tie the plane to a kitchen or luggage scale, stand behind the propeller and give full throttle for a few seconds. It is only used for thrust to weight.', 'Uçağı mutfak veya bagaj tartısına bağla, pervanenin arkasında dur ve birkaç saniye tam gaz ver. Yalnızca itki / ağırlık için kullanılır.'],
  pmode: ['Choose the second one if you already know the thrust, for example for a ducted fan. Choose no motor for a pure glider.', 'İtkiyi zaten biliyorsan, örneğin EDF için, ikincisini seç. Motorsuz planör için sonuncuyu seç.'],
  motors: ['Two motors need two speed controllers and double the current. The propellers must clear the fuselage.', 'İki motor iki hız kontrolcüsü ve iki kat akım ister. Pervaneler gövdeye çarpmamalıdır.'],
  cells: ['More cells spin the same motor faster and draw more power. Check the highest cell count your motor and ESC allow.', 'Hücre arttıkça aynı motor daha hızlı döner ve daha çok güç çeker. Motorunun ve ESC’nin izin verdiği en yüksek hücre sayısını kontrol et.'],
  cap: ['2200 mAh means 2.2 A for one hour, or 22 A for six minutes. Land with about 20% left to protect the pack.', '2200 mAh, bir saat boyunca 2,2 A ya da altı dakika boyunca 22 A demektir. Bataryayı korumak için %20 kala in.'],
  kv: ['1000 KV on 11.1 V tries to reach 11,100 rpm. Under load it turns slower.', '1000 KV, 11,1 V ile 11.100 d/dk’ya ulaşmaya çalışır. Yük altında daha yavaş döner.'],
  pdia: ['Diameter has the biggest effect on thrust and current. Going up one inch can overload a motor, so check the current after a change.', 'İtki ve akımı en çok çap etkiler. Bir inç büyütmek motoru zorlayabilir; değişiklikten sonra akımı ölç.'],
  ppitch: ['It is how far the propeller would move forward in one turn, like a screw in wood.', 'Pervanenin bir turda ne kadar ilerleyeceğidir; tahtaya giren vida gibi.'],
  thrust: ['Use the total of all motors.', 'Tüm motorların toplamını yaz.'],
  vex: ['The plane can never fly faster than this. Thrust fades towards zero as the plane gets close to it.', 'Uçak bundan hızlı uçamaz. Bu hıza yaklaştıkça itki sıfıra doğru azalır.'],
  /* controls */
  ailS: ['Measured along the wing from near the tip inwards. Trainers use about 40 to 50%, aerobatic planes up to the full wing.', 'Uca yakın yerden içeri doğru, kanat boyunca ölçülür. Eğitim uçağında yaklaşık %40–50, akrobaside tüm kanat olabilir.'],
  ailC: ['The part that moves, measured from its hinge to the back edge. 20 to 25% is usual, 30% and more for 3D flying.', 'Menteşeden arka kenara kadar olan hareketli kısım. %20–25 olağandır, 3D uçuşta %30 ve üzeri.'],
  elC: ['The part that moves, measured from its hinge to the back edge. 25 to 40% is usual, about 50% for 3D flying.', 'Menteşeden arka kenara kadar olan hareketli kısım. %25–40 olağandır, 3D uçuşta yaklaşık %50.'],
  rudC: ['The part that moves, measured from its hinge to the back edge. 30 to 40% is usual. Planes without ailerons need more.', 'Menteşeden arka kenara kadar olan hareketli kısım. %30–40 olağandır. Kanatçıksız uçaklar daha fazlasını ister.'],
  flaps: ['Lowered flaps add lift and drag, so the plane can approach more slowly and steeply. The nose may pitch when they come down.', 'İnen flaplar kaldırma ve sürükleme ekler; uçak daha yavaş ve dik yaklaşabilir. Açılırken burun oynayabilir.'],

  /* results */
  area: ['The area of the wing seen from above, including the part covered by the fuselage. More area carries the same weight at lower speed.', 'Kanadın üstten görünen alanıdır; gövdenin kapattığı kısım dahildir. Alan artınca aynı ağırlık daha düşük hızda taşınır.', , , 'wing'],
  AR: ['Span squared divided by area: how long and slender the wing is. High values glide well. Low values are stronger and roll faster. Trainers have about 5.5 to 7, gliders 10 to 20.', 'Açıklığın karesinin alana bölümüdür: kanadın ne kadar uzun ve ince olduğunu söyler. Yüksek değer iyi süzülür. Düşük değer daha sağlamdır ve hızlı yatar. Eğitim uçağında yaklaşık 5,5–7, planörde 10–20’dir.', , , 'wing'],
  mac: ['The average chord that stands in for the whole wing in stability formulas. On a rectangular wing it equals the chord. On a tapered wing it is a little more than the plain average.', 'Kararlılık formüllerinde tüm kanadı temsil eden ortalama veterdir. Dikdörtgen kanatta veterin kendisidir. Daralan kanatta düz ortalamadan biraz büyüktür.', , , 'wing'],
  ymac: ['How far out from the centre line you find the chord that equals the mean chord. Useful for marking it on the real wing.', 'Ortalama vetere eşit olan kesitin orta çizgiden uzaklığıdır. Gerçek kanatta işaretlemek için kullanışlıdır.', , , 'wing'],
  taper: ['Tip chord divided by root chord. 1 is a rectangle, 0.5 a tip half as wide as the root. Values under about 0.45 risk a tip stall.', 'Uç veterin kök vetere oranıdır. 1 dikdörtgen, 0,5 ise ucu kökün yarısı kadar olan kanattır. 0,45 altı uç stall riski taşır.', , , 'wing'],
  sw: ['The angle at which the line one quarter behind the front edge leans back. Aerodynamic formulas use this line, not the front edge.', 'Ön kenarın çeyrek veter gerisindeki çizginin geriye yatma açısıdır. Aerodinamik formüller ön kenarı değil bu çizgiyi kullanır.', , , 'angles'],
  lh: ['The lever the horizontal tail works with. It runs from the quarter point of the wing’s mean chord to the quarter point of the tail’s mean chord.', 'Yatay kuyruğun kaldıraç koludur. Kanadın ortalama veterinin çeyrek noktasından kuyruğunkine kadar uzanır.', , , 'htail'],
  lc: ['The lever the canard works with, between the quarter points of both mean chords.', 'Kanardın kaldıraç koludur; iki ortalama veterin çeyrek noktaları arasındadır.', , , 'canard'],
  lv: ['The lever the fin works with. It runs from the balance point to the quarter point of the fin, because the plane swings around its balance point.', 'Dikeyin kaldıraç koludur. Uçak denge noktası etrafında döndüğü için denge noktasından dikeyin çeyrek noktasına ölçülür.', , , 'vtail'],
  ta: ['The area of the whole horizontal tail, elevator included. On a V-tail it is both panels together, laid flat.', 'İrtifa dümeni dahil tüm yatay kuyruğun alanıdır. V kuyrukta iki panelin düz yatırılmış toplamıdır.', , , 'htail'],
  ca: ['The area of the whole front wing.', 'Öndeki küçük kanadın toplam alanıdır.', , , 'canard'],
  fa: ['The area of all fins together, rudder included.', 'Dümen dahil tüm dikeylerin toplam alanıdır.', , , 'vtail'],
  len: ['From the front of the nose to the very back of the tail, without the propeller. Check that it fits in your car.', 'Burnun ucundan kuyruğun en arkasına kadar, pervane hariç. Arabana sığdığını kontrol et.', , , 'materials'],
  tipz: ['How much higher the wing tip sits than the root because of dihedral. Put blocks of this height under both tips while the glue sets.', 'Dihedral nedeniyle kanat ucunun kökten ne kadar yüksek durduğudur. Yapıştırıcı kururken iki ucun altına bu yükseklikte takoz koy.', , , 'angles'],
  np: ['The point where extra lift acts when a gust hits, wing and tail together. It depends on the shape only. The balance point must always be ahead of it.', 'Rüzgâr darbesinde, kanat ve kuyruğun toplam ek kaldırmasının etki ettiği noktadır. Yalnızca şekle bağlıdır. Denge noktası her zaman bunun önünde olmalıdır.', , , 'cg'],
  cg: ['Where the finished plane must balance, battery in and ready to fly. Hold it with a fingertip under each wing, this far behind the front edge at the root. It should sit level or slightly nose down. If not, move the battery.', 'Uçuşa hazır, bataryası takılı uçağın dengede durması gereken yerdir. Kökte ön kenardan bu kadar geride, her kanadın altından parmak ucuyla tut. Düz ya da hafif burun aşağı durmalıdır. Durmuyorsa bataryayı kaydır.', , , 'cg'],
  cgr: ['Anywhere inside this range is flyable. Start at the front end for the first flight and move back a few millimetres at a time if it feels nose heavy.', 'Bu aralığın her yeri uçurulabilir. İlk uçuşta ön uçtan başla; burun ağır gelirse birkaç milimetre geri al.', , , 'cg'],
  cgp: ['The same balance point as a share of the mean chord, counted from its front edge. Handy for comparing with other planes.', 'Aynı denge noktasının, ortalama veterin ön kenarından itibaren yüzdesidir. Başka uçaklarla karşılaştırmak için kullanışlıdır.', , , 'cg'],
  real: ['Where the plane balances with the weights and positions in the parts table. Compare it with the target. The percentage is the stability margin that gives.', 'Parça tablosundaki ağırlık ve konumlarla uçağın dengelendiği yerdir. Hedefle karşılaştır. Yüzde, bunun verdiği kararlılık payıdır.', , , 'balance'],
  vh: ['Tail area times tail arm, divided by wing area times mean chord. It tells you how strongly the tail steadies the plane in pitch, whatever the size of the plane. 0.3 to 0.6 is usual, and trainers sit near the top.', 'Kuyruk alanı çarpı kuyruk kolu, bölü kanat alanı çarpı ortalama veter. Uçağın boyu ne olursa olsun kuyruğun yunuslamayı ne kadar güçlü dengelediğini söyler. 0,3–0,6 olağandır; eğitim uçakları üst uca yakındır.', , , 'htail'],
  ch: ['Canard area times its arm, divided by wing area times mean chord. A bigger value gives more pitch control but moves the balance point forward.', 'Kanard alanı çarpı kolu, bölü kanat alanı çarpı ortalama veter. Büyük değer daha çok yunuslama kontrolü verir ama denge noktasını öne taşır.', , , 'canard'],
  vv: ['Fin area times fin arm, divided by wing area times wingspan. It tells you how firmly the nose is held straight. 0.02 to 0.05 is usual. Too little makes the tail wag, too much makes the plane turn into gusts.', 'Dikey alanı çarpı dikey kolu, bölü kanat alanı çarpı açıklık. Burnun ne kadar sıkı düz tutulduğunu söyler. 0,02–0,05 olağandır. Azı kuyruğu sallar, çoğu uçağı rüzgâra döndürür.', , , 'vtail'],
  split: ['A V-tail panel pushes at right angles to itself, so part of the force is up and part is sideways. These are the areas of the normal horizontal and vertical tail it replaces.', 'V kuyruk paneli kendine dik iter; kuvvetin bir kısmı yukarı, bir kısmı yana doğrudur. Bunlar, yerine geçtiği normal yatay ve dikey kuyruğun alanlarıdır.', 'V-tail as a normal tail', 'V kuyruğun normal karşılığı', 'vtails'],
  ratio: ['How hard each square of canard works compared with the main wing. Above about 1.1 the canard stalls first and the nose drops gently, which is what you want.', 'Kanardın birim alanının ana kanada göre ne kadar yüklü olduğudur. Yaklaşık 1,1 üstünde önce kanard stall olur ve burun yumuşakça iner; istenen budur.', 'Canard load ÷ wing load', 'Kanard yükü ÷ kanat yükü', 'canard'],
  dwn: ['The wing pushes air down, and the tail flies in that air. A value of 0.4 means that when the plane tilts by 10°, the tail only feels 6° of it.', 'Kanat havayı aşağı iter ve kuyruk bu havada uçar. 0,4 değeri, uçak 10° eğildiğinde kuyruğun bunun yalnızca 6°’sini hissettiği anlamına gelir.', 'Downwash at the tail', 'Kuyrukta aşağı akım', 'htail'],
  B: ['It weighs dihedral and fin arm against how hard the wing is working. Above 5 the plane rolls level by itself after a bump. Below 5 a bank slowly gets steeper, which is normal on sport planes and only means you keep flying it.', 'Dihedral ve dikey kolunu kanadın yüküyle karşılaştırır. 5 üstünde uçak sarsıntıdan sonra kendiliğinden düzelir. 5 altında yatış yavaşça artar; spor uçaklarda normaldir, yalnızca uçurmaya devam etmen gerekir.', 'Spiral stability', 'Spiral kararlılık', 'angles'],
  wl: ['Weight carried by each unit of wing area. Under 25 g/dm² flies slowly, 40 to 70 is fast. Compare it only between planes of similar size.', 'Kanat alanının birim başına taşıdığı ağırlıktır. 25 g/dm² altı yavaş uçar, 40–70 hızlıdır. Yalnızca benzer boydaki uçakları karşılaştır.', , , 'loading'],
  wcl: ['Wing loading corrected for size, so you can compare a small plane with a big one. About 3 to 5 floats, 5 to 8 is trainer-like and above 10 is fast and demanding.', 'Boyuta göre düzeltilmiş kanat yüklemesidir; küçük uçağı büyükle karşılaştırabilirsin. Yaklaşık 3–5 süzülür, 5–8 eğitim uçağı gibidir, 10 üstü hızlı ve zorludur.', , , 'loading'],
  vs: ['The slowest speed at which the wing can still carry the plane. Below it the wing stops lifting and the plane drops. Approach at about 1.3 times this speed.', 'Kanadın uçağı taşıyabildiği en düşük hızdır. Altında kaldırma çöker ve uçak düşer. Bu hızın yaklaşık 1,3 katıyla yaklaş.', , , 'loading'],
  vc: ['A relaxed flying speed with a safe distance to the stall.', 'Stall hızına güvenli uzaklıkta, rahat uçuş hızıdır.', , , 'loading'],
  vm: ['The level speed at which full-throttle thrust equals drag. An estimate; real planes are often a little slower.', 'Tam gaz itkisinin sürüklemeye eşitlendiği düz uçuş hızıdır. Tahmindir; gerçek uçak genelde biraz daha yavaştır.', , , 'power'],
  climb: ['The most height gained per second at full throttle.', 'Tam gazda saniyede kazanılan en fazla yüksekliktir.', , , 'power'],
  ld: ['With the motor off, how many metres it glides for each metre of height lost. 10 : 1 from 50 m reaches about 500 m in still air.', 'Motor kapalıyken kaybedilen her metre yükseklik için kaç metre süzüldüğüdür. 10 : 1 ile 50 m yükseklikten durgun havada yaklaşık 500 m gider.', , , 'loading'],
  sink: ['The slowest possible descent with the motor off. The lower it is, the weaker the rising air that can keep you up.', 'Motor kapalıyken mümkün olan en yavaş alçalmadır. Ne kadar düşükse, seni havada tutmak için o kadar zayıf bir yükselen hava yeter.', , , 'loading'],
  re: ['Tells you how thick and sticky the air feels to the wing, from speed times chord. Below about 70,000 airfoils lose a lot of lift. Bigger and faster planes have it easier.', 'Hız çarpı veterden, havanın kanada ne kadar yapışkan geldiğini söyler. Yaklaşık 70.000 altında profiller çok kaldırma kaybeder. Büyük ve hızlı uçakların işi kolaydır.', , , 'reynolds'],
  T: ['The pull of the propeller with the plane standing still at full throttle. It gets weaker as the plane speeds up.', 'Uçak dururken tam gazda pervanenin çekme kuvvetidir. Uçak hızlandıkça azalır.', , , 'power'],
  thrw: ['Static thrust divided by weight. 0.5 is enough for a trainer, about 1 gives strong climbs, and above 1.2 the plane can hang on its propeller.', 'Statik itkinin ağırlığa bölümüdür. Eğitim uçağına 0,5 yeter, 1 civarı güçlü tırmanır, 1,2 üstünde uçak pervanesine asılı kalabilir.', 'Thrust to weight', 'İtki / ağırlık', 'power'],
  rpm: ['How fast the propeller turns at full throttle under load. Keep below the limit printed by the propeller maker.', 'Tam gazda, yük altında pervanenin dönüş hızıdır. Pervane üreticisinin sınırını aşma.', , , 'power'],
  I: ['The current the battery must deliver at full throttle. Measure the real value with a wattmeter before flying.', 'Tam gazda bataryanın vermesi gereken akımdır. Uçmadan önce gerçek değeri wattmetreyle ölç.', , , 'battery'],
  P: ['Volts times amps taken from the battery at full throttle.', 'Tam gazda bataryadan çekilen gerilim çarpı akımdır.', , , 'power'],
  wkg: ['Power for each kilogram of plane. About 100 to 150 W/kg suits a trainer, 200 to 300 aerobatics.', 'Uçağın her kilogramına düşen güçtür. Eğitim uçağına yaklaşık 100–150 W/kg, akrobasiye 200–300 uygundur.', , , 'power'],
  esc: ['Buy a speed controller rated for at least this current. It includes about 30% reserve.', 'En az bu akıma dayanan bir hız kontrolcüsü al. Yaklaşık %30 pay içerir.', , , 'power'],
  tm: ['A mix of cruising and full throttle, leaving 20% in the battery.', 'Seyir ve tam gaz karışımı uçuş; bataryada %20 bırakır.', , , 'battery'],
  tc: ['Steady level flight at the comfortable speed, leaving 20% in the battery.', 'Rahat hızda sabit düz uçuş; bataryada %20 bırakır.', , , 'battery'],
  c: ['How quickly the battery must be able to discharge. 20C on a 2200 mAh pack allows 44 A. Labels are often optimistic, so go higher.', 'Bataryanın ne kadar hızlı boşalabilmesi gerektiğidir. 2200 mAh bataryada 20C, 44 A demektir. Etiketler çoğu zaman iyimserdir; daha yükseğini seç.', , , 'battery'],
  iw: ['The angle between the wing chord and the fuselage line, so the fuselage flies level at cruise.', 'Kanat veteri ile gövde çizgisi arasındaki açıdır; seyirde gövdenin düz durmasını sağlar.', , , 'angles'],
  it: ['The angle between the tail and the fuselage line. The design sets the tail level and tilts the wing instead.', 'Kuyruk ile gövde çizgisi arasındaki açıdır. Bu tasarımda kuyruk düz durur, kanat açılandırılır.', , , 'angles'],
  tw: ['How far the tips must be twisted nose-down so a flying wing holds its nose up by itself at cruise. The Panknin formula finds it from sweep, aspect ratio, stability margin and airfoil.', 'Uçan kanadın seyirde burnunu kendiliğinden tutması için uçların ne kadar burun aşağı burulması gerektiğidir. Panknin formülü bunu ok açısı, açıklık oranı, kararlılık payı ve profilden bulur.', , , 'flyingwing'],
  ail: ['Length along the wing and average width of each aileron.', 'Her kanatçığın kanat boyunca uzunluğu ve ortalama genişliğidir.', , , 'controls'],
  elv: ['Length along the wing and average width of each elevon. Elevons do the work of ailerons and elevator together.', 'Her elevonun kanat boyunca uzunluğu ve ortalama genişliğidir. Elevonlar kanatçık ve irtifa dümeninin işini birlikte yapar.', , , 'controls'],
  el: ['From the hinge to the back edge of the elevator.', 'Menteşeden irtifa dümeninin arka kenarına kadardır.', , , 'controls'],
  rv: ['From the hinge to the back edge of the moving part on each V panel.', 'Her V panelinde menteşeden hareketli kısmın arka kenarına kadardır.', , , 'controls'],
  ru: ['From the hinge to the back edge of the rudder.', 'Menteşeden dümenin arka kenarına kadardır.', , , 'controls'],
  ta1: ['How far the back edge of the aileron or elevon should move up and down at full roll stick. Measure with a ruler at the back edge.', 'Tam yatış kumandasında kanatçık veya elevonun arka kenarının ne kadar yukarı ve aşağı oynaması gerektiğidir. Arka kenarda cetvelle ölç.', , , 'controls'],
  ta2: ['How far the back edge of the elevator should move up and down at full pitch stick. Start with this and add expo.', 'Tam yunuslama kumandasında irtifa dümeninin arka kenarının ne kadar oynaması gerektiğidir. Bununla başla ve expo ekle.', , , 'controls'],
  ta3: ['How far the back edge of the rudder should move to each side.', 'Dümenin arka kenarının her yana ne kadar oynaması gerektiğidir.', , , 'controls'],
  servo: ['The turning force one servo must hold at top speed, doubled for safety. It is on the data sheet at your receiver voltage.', 'Azami hızda bir servonun tutması gereken döndürme kuvvetidir; güvenlik için iki katı alınmıştır. Servo kataloğunda alıcı voltajına göre yazar.', , , 'controls'],
  scores: ['Quick scores from 0 to 10, worked out from stall speed, stability margin, tail volumes, power and wing shape. They compare designs with each other and are not measurements.', 'Stall hızı, kararlılık payı, kuyruk hacimleri, güç ve kanat şeklinden çıkarılan 0–10 arası puanlardır. Tasarımları birbiriyle karşılaştırır, ölçüm değildir.', 'Flight scores', 'Uçuş puanları', 'loading'],
  bmass: ['Weigh each part on a kitchen scale. For the airframe, weigh the finished fuselage, wing and tail separately.', 'Her parçayı mutfak tartısında tart. Yapı için biten gövdeyi, kanadı ve kuyruğu ayrı ayrı tart.', 'Weight of a part', 'Parçanın ağırlığı', 'balance'],
  bpos: ['Measure from the front edge of the wing at the root to the middle of the part. Ahead of that edge is minus, behind it is plus. In the drawing the battery sits at a minus position.', 'Kökte kanadın ön kenarından parçanın ortasına ölç. Ön kenarın önü eksi, arkası artıdır. Çizimde batarya eksi konumdadır.', 'Position of a part', 'Parçanın konumu', 'balance'],

  /* only in the calculators */
  half: ['From the centre line of the plane to one wing tip. It is half the wingspan.', 'Uçağın orta çizgisinden bir kanat ucuna kadardır; açıklığın yarısıdır.', 'Half wingspan', 'Yarım açıklık', 'wing'],
  hhalf: ['From the centre line to one tip of the horizontal tail.', 'Orta çizgiden yatay kuyruğun bir ucuna kadardır.', 'Half tail span', 'Yarım kuyruk açıklığı', 'htail'],
  vbet: ['The angle you see between the two panels from behind. Set your jig to this.', 'Arkadan bakınca iki panel arasında gördüğün açıdır. Kalıbını buna göre ayarla.', 'Angle between panels', 'Paneller arası açı', 'vtails'],
  vpa: ['Cut two of these. Both panels together have as much area as the horizontal tail and fin they replace.', 'Bundan iki tane kes. İki panelin toplamı, yerine geçtikleri yatay kuyruk ve dikeyin alanı kadardır.', 'Area of each panel', 'Her panelin alanı', 'vtails'],
  vch: ['The average width of a panel from front to back. For a tapered panel, make the root a little wider and the tip the same amount narrower.', 'Panelin önden arkaya ortalama genişliğidir. Daralan panelde kökü biraz geniş, ucu aynı miktarda dar yap.', 'Average panel chord', 'Ortalama panel veteri', 'vtails'],
  arv: ['Total length of both panels squared, divided by their total area. It decides whether they are long and narrow or short and wide. 4 to 6 works well.', 'İki panelin toplam uzunluğunun karesi, bölü toplam alanı. Uzun ve dar mı, kısa ve geniş mi olacaklarını belirler. 4–6 iyi çalışır.', 'Aspect ratio of the pair', 'Çiftin açıklık oranı', 'vtails'],
  vst: ['In a turn the wing carries more than the plane’s weight, so it stalls at a higher speed than in level flight. Keep well above this number while turning.', 'Dönüşte kanat uçağın ağırlığından fazlasını taşır, bu yüzden düz uçuştan daha yüksek hızda stall olur. Dönerken bu değerin epey üstünde kal.', 'Stall speed in the turn', 'Virajda stall hızı', 'trouble'],
  clc: ['The lift coefficient at the speed where the plane should fly hands off. Slow flight needs a high value, fast flight a low one. 0.3 to 0.5 is typical for a flying wing.', 'Uçağın elini çekince dengede uçacağı hızdaki kaldırma katsayısıdır. Yavaş uçuşta yüksek, hızlı uçuşta düşüktür. Uçan kanatta 0,3–0,5 tipiktir.', 'Trim lift coefficient', 'Denge kaldırma katsayısı', 'flyingwing'],
  cm: ['How strongly the airfoil alone turns its nose up (plus) or down (minus). Reflexed airfoils are slightly above zero. Take it from the airfoil’s data sheet.', 'Profilin tek başına burnu ne kadar yukarı (artı) ya da aşağı (eksi) çevirdiğidir. Refleksli profillerde sıfırın biraz üstündedir. Profilin veri sayfasından al.', 'Airfoil moment coefficient', 'Profil moment katsayısı', 'airfoils'],
  vp: ['Speed at which the propeller screws itself through the air. The plane cannot fly much faster. Aim for 2 to 3 times the stall speed.', 'Pervanenin havada vida gibi ilerleme hızıdır. Uçak bundan pek hızlı uçamaz. Stall hızının 2–3 katını hedefle.', 'Pitch speed', 'Hatve hızı', 'power'],
  iavg: ['The average over a whole flight, usually a third to a half of the full-throttle current.', 'Tüm uçuşun ortalamasıdır; genelde tam gaz akımının üçte biri ile yarısı arasındadır.', 'Average current', 'Ortalama akım', 'battery'],
  wh: ['Capacity times voltage. Airlines use this number for carry-on limits, often 100 Wh.', 'Kapasite çarpı gerilimdir. Havayolları kabin sınırı için bu sayıyı kullanır; genelde 100 Wh.', 'Stored energy', 'Depolanan enerji', 'battery'],
  pack: ['A rough figure for a LiPo pack. Weigh the real one.', 'LiPo batarya için kaba bir değerdir. Gerçeğini tart.', 'Battery weight', 'Batarya ağırlığı', 'battery'],
  chg: ['The gentle charging current, which fills the pack in about an hour.', 'Bataryayı yaklaşık bir saatte dolduran, zorlamayan şarj akımıdır.', 'Charge current', 'Şarj akımı', 'battery'],
  surfW: ['From the hinge to the back edge of the moving surface. Torque grows with its square.', 'Menteşeden hareketli yüzeyin arka kenarına kadardır. Tork bunun karesiyle artar.', 'Surface width', 'Yüzey genişliği', 'controls'],
  surfL: ['Length of the moving surface along its hinge.', 'Hareketli yüzeyin menteşe boyunca uzunluğudur.', 'Surface length', 'Yüzey uzunluğu', 'controls'],
  defl: ['How far the surface turns from its middle position.', 'Yüzeyin orta konumdan ne kadar döndüğüdür.', 'Surface deflection', 'Yüzey sapması', 'controls'],
  sarm: ['How far the servo arm turns to move the surface that much. More rotation gives more leverage.', 'Yüzeyi o kadar oynatmak için servo kolunun ne kadar döndüğüdür. Fazla dönüş daha çok kuvvet kazancı verir.', 'Servo arm rotation', 'Servo kolu dönüşü', 'controls'],
  cgmove: ['How far the balance point has to shift from where it is now to where it should be.', 'Denge noktasının şu anki yerinden olması gereken yere ne kadar kayması gerektiğidir.', 'CG shift', 'CG kayması', 'balance'],
  blarm: ['From the place where you add the weight to the target balance point. Further away needs less weight.', 'Ağırlığı eklediğin yerden hedef denge noktasına kadardır. Uzak olursa daha az ağırlık gerekir.', 'Lever of the added weight', 'Ek ağırlığın kolu', 'balance'],
  bw: ['Added at the nose to move the balance point forward, or at the tail to move it back. Try moving the battery first.', 'Denge noktasını öne almak için buruna, geriye almak için kuyruğa eklenir. Önce bataryayı kaydırmayı dene.', 'Weight to add', 'Eklenecek ağırlık', 'balance'],
  spd: ['Speed through the air, not over the ground. In wind the two are different.', 'Yere göre değil, havaya göre hızdır. Rüzgârda ikisi farklıdır.', 'Airspeed', 'Hava hızı', 'loading'],
  bank: ['How far the wings are tilted from level in the turn.', 'Dönüşte kanatların yataydan ne kadar yattığıdır.', 'Bank angle', 'Yatış açısı', 'trouble'],
  rad: ['Distance from the centre of the circle to the plane. Slower flight and steeper banks turn tighter.', 'Dairenin merkezinden uçağa uzaklıktır. Yavaş uçuş ve dik yatış daha dar döndürür.', 'Turn radius', 'Dönüş yarıçapı', 'trouble'],
  gl: ['How many times its own weight the wing must carry in the turn. At 60° of bank it is double.', 'Dönüşte kanadın uçağın ağırlığının kaç katını taşıması gerektiğidir. 60° yatışta iki katıdır.', 'Load on the wing', 'Kanattaki yük', 'trouble']
};
/* calculator inputs and results -> tip */
const CALC_TIPS = {
  load: [['auw', 'area', 'clm'], ['wl', 'wcl', 'vs']], cgq: [['root', 'tip', 'sweep', 'half', 'hroot', 'htip', 'hsweep', 'hhalf', 'tailx', 'sm'], ['cg', 'np', 'mac', 'vh']],
  tailq: [['area', 'span', 'mac', 'lh', 'vh', 'vv'], ['ta', 'fa', 'hspan', 'fheight']], vq: [['ta', 'fa', 'arv'], ['vang', 'vbet', 'vpa', 'vlen', 'vch']],
  twq: [['span', 'root', 'tip', 'sw', 'clc', 'sm', 'cm', 'cm'], ['tw', 'AR', 'sweep']], propq: [['pdia', 'ppitch', 'cells', 'kv'], ['T', 'rpm', 'I', 'P', 'vp']],
  batq: [['cap', 'cells', 'iavg', 'I'], ['tm', 'c', 'wh', 'pack', 'chg']], servoq: [['surfW', 'surfL', 'vm', 'defl', 'sarm'], ['servo', 'servo']],
  dihq: [['half', 'dihedral'], ['tipz', 'tipz']], balq: [['auw', 'cgmove', 'blarm'], ['bw', 'auw']], req: [['spd', 'mac'], ['re']], turnq: [['spd', 'vs', 'bank'], ['rad', 'gl', 'vst']]
};

/* ---------- help drawings ----------
   Everything is given in the plane's own coordinates and fitted to a 340 x 200 picture.
   Top view: [span position, distance back]. Side: [distance back, -height]. Front: [span position, -height]. */
function tipPic(shapes, dims, focus) {
  const W = 340, H = 200, all = focus || shapes.flatMap(s => s.p || [[s.o[0] - s.r, s.o[1] - s.r], [s.o[0] + s.r, s.o[1] + s.r]]);
  const lo = [0, 1].map(i => Math.min(...all.map(p => p[i]))), hi = [0, 1].map(i => Math.max(...all.map(p => p[i])));
  const s = Math.min((W - 84) / Math.max(1, hi[0] - lo[0]), (H - 72) / Math.max(1, hi[1] - lo[1])), m = p => [W / 2 + (p[0] - (lo[0] + hi[0]) / 2) * s, H / 2 + (p[1] - (lo[1] + hi[1]) / 2) * s], n = v => v.toFixed(1), P = p => m(p).map(n).join(',');
  let o = '', top = '';
  for (const q of shapes) o += q.o ? `<circle class="${q.c}" cx="${n(m(q.o)[0])}" cy="${n(m(q.o)[1])}" r="${n(q.px || q.r * s)}"/>` : q.l ? `<polyline class="${q.c}" points="${q.p.map(P).join(' ')}"${q.w ? ` style="stroke-width:${n(Math.max(3, q.w * s))}"` : ''}/>` : `<polygon class="${q.c}" points="${q.p.map(P).join(' ')}"/>`;
  const head = (x, y, a) => `<path class="hd" d="M${n(x)} ${n(y)}L${n(x - 9 * Math.cos(a - .42))} ${n(y - 9 * Math.sin(a - .42))}L${n(x - 9 * Math.cos(a + .42))} ${n(y - 9 * Math.sin(a + .42))}Z"/>`;
  const say = (t, x, y, a = 'middle') => { const w = t.length * 7.3, l = a === 'middle' ? w / 2 : a === 'end' ? w : 0; x = clamp(x, 6 + l, W - 6 - (w - l)); return `<text x="${n(x)}" y="${n(clamp(y, 15, H - 7))}" text-anchor="${a}">${t}</text>`; };
  for (const d of dims) {
    if (d.txt) { const p = m(d.a); top += say(d.t, p[0] + (d.dx || 0), p[1] + (d.dy ?? 5), d.an); continue; }
    if (d.arc) { const c = m(d.c), [a0, a1] = d.arc.map(a => -a * RAD), r = d.px || 60, e = a => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], p0 = e(a0), p1 = e(a1), far = a => [c[0] + (r + 26) * Math.cos(a), c[1] + (r + 26) * Math.sin(a)];
      if (d.rays) for (const a of [a0, a1]) o += `<path class="ex" d="M${c.map(n)}L${far(a).map(n)}"/>`;
      top += `<path class="dm" d="M${p0.map(n)}A${r} ${r} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} ${a1 < a0 ? 0 : 1} ${p1.map(n)}"/>` + head(...p1, a1 + (a1 < a0 ? -1 : 1) * Math.PI / 2); const h = e((a0 + a1) / 2); top += say(d.t, h[0] + (d.dx ?? 8), h[1] + (d.dy ?? 4), d.an || 'start'); continue; }
    const a = m(d.a), b = m(d.b), off = d.off || 0; let p, q;
    if (d.ax === 'v') { const x = m([d.at ?? d.b[0], 0])[0] + off; p = [x, a[1]]; q = [x, b[1]]; } else if (d.ax === 'u') { const y = m([0, d.at ?? d.b[1]])[1] + off; p = [a[0], y]; q = [b[0], y]; } else { const g = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, u = [off * Math.cos(g), off * Math.sin(g)]; p = [a[0] + u[0], a[1] + u[1]]; q = [b[0] + u[0], b[1] + u[1]]; }
    o += `<path class="ex" d="M${a.map(n)}L${p.map(n)}M${b.map(n)}L${q.map(n)}"/>`;
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), g = Math.atan2(q[1] - p[1], q[0] - p[0]), k = L < 24 ? -1 : 1; /* short distance: arrows point in from outside */
    const x0 = k < 0 ? [p[0] - 15 * Math.cos(g), p[1] - 15 * Math.sin(g)] : p, x1 = k < 0 ? [q[0] + 15 * Math.cos(g), q[1] + 15 * Math.sin(g)] : q;
    top += `<path class="dm" d="M${x0.map(n)}L${x1.map(n)}"/>` + head(...p, k < 0 ? g : g + Math.PI) + head(...q, k < 0 ? g + Math.PI : g);
    const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    top += d.ax === 'u' || !d.ax ? say(d.t, mid[0], mid[1] + (d.dy ?? -8)) : mid[0] > W * .62 && !d.right ? say(d.t, mid[0] - 9, mid[1] + (d.dy ?? 5), 'end') : say(d.t, mid[0] + 9, mid[1] + (d.dy ?? 5), 'start');
  }
  return `<svg class="tf" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}${top}</svg>`;
}
/* an example plane of the same kind, with sizes that make the measurement easy to see */
function tipPlane(k, d) {
  const o = { layout: d.layout, tail: d.tail, body: d.body, fin: d.fin === 'none' ? 'winglets' : d.fin, mount: d.mount };
  if (['hspan', 'hroot', 'htip', 'hsweep', 'hhalf', 'elC', 'el', 'surfW', 'ta', 'ta2'].includes(k)) { if (o.layout !== 'canard' || k === 'hhalf') { o.layout = 'conv'; if (o.tail === 'v' || o.tail === 'inv') o.tail = 'conv'; } }
  if (['tailx', 'lh', 'vh', 'dwn', 'body', 'tail', 'wpos', 'dih2', 'boomd', 'boomgap', 'podx', 'gear'].includes(k)) o.layout = 'conv';
  if (['vang', 'vbet', 'split'].includes(k)) { o.layout = 'conv'; if (o.tail !== 'inv') o.tail = 'v'; if (o.tail === 'v' && o.body === 'twin') o.body = 'pod'; }
  if (k === 'boomgap') { o.body = 'twin'; if (o.tail === 'v' || o.tail === 'inv') o.tail = 'conv'; }
  if (k === 'podx' && o.body !== 'twin') o.body = 'pod';
  if (['canx', 'lc', 'ch', 'ca', 'ratio'].includes(k)) o.layout = 'canard';
  const D = autosize('sport', o.layout === 'delta' ? 900 : 1200, o);
  if (D.layout === 'conv') { D.root = 230; D.tip = 145; D.sweep = 90; D.hsweep = Math.max(D.hsweep, 40); D.htip = Math.min(D.htip, Math.round(D.hroot * .7)); }
  if (['kink', 'kpos', 'kchord', 'ksweep', 'dih2'].includes(k)) Object.assign(D, { layout: 'conv', kink: true, kpos: 55, kchord: 205, ksweep: 40, tip: 110, sweep: 130, dihedral: 3, dih2: 14 });
  else D.kink = false;
  D.dihedral = ['dihedral', 'tipz', 'B', 'bank'].includes(k) ? 9 : k === 'dih2' ? 3 : 0; D.fw = 90; D.fh = 90; D.nose = Math.max(D.nose, 230); D.ailC = D.elC = 30; D.ailS = 50; D.sm = 15; D.pmode = 'prop'; D.motors = d.motors; D.pdia = 9;
  return D;
}
function tipFig(k, d, name, tr) {
  const N = name, D = tipPlane(k, d), h = D.span / 2, g = wingSegs(D), w = plan(g), P = tailPanels(D);
  const le = y => { const s = g.find(z => y <= z.y1 + 1e-6); return lerp(s.x0, s.x1, (y - s.y0) / (s.y1 - s.y0)); }, te = y => le(y) + chordAt(D, y);
  const wingP = q => [[0, 0], ...g.map(s => [q * s.y1, s.x1]), ...g.slice().reverse().map(s => [q * s.y1, s.x1 + s.c1]), [0, D.root]], by = boomY(D), end = tailEnd(D), pe = podEnd(D);
  const flat = P.filter(p => Math.abs(p[0][1] - p[1][1]) > 1), panel = p => [1, -1].map(q => [[q * p[0][1], p[0][0]], [q * p[1][1], p[1][0]], [q * p[1][1], p[1][0] + p[3]], [q * p[0][1], p[0][0] + p[2]]]);
  const c = on => on ? 'on' : 'bs', boom = (hi, sd) => D.layout !== 'conv' || D.body === 'std' ? [] : by && !sd ? [1, -1].map(q => ({ l: 1, c: hi ? 'bmh' : 'bm', w: D.boomd, p: [[q * by, le(by) + 10], [q * by, end]] })) : [{ l: 1, c: hi ? 'bmh' : 'bm', w: D.boomd, p: sd ? [[(by ? 20 : pe * .8), 0], [end, 0]] : [[0, pe * .8], [0, end]] }];
  /* the three views; hi names the part to light up */
  const top = (hi = '') => [{ c: c(hi.includes('wing')), p: [...wingP(1), ...wingP(-1).reverse()] }, ...boom(hi.includes('boom')), ...flat.flatMap(p => panel(p).map(p => ({ c: c(hi.includes('tail')), p }))), { c: hi.includes('body') ? 'on' : 'bd', p: [...bodyShape(D).map(s => [s[1] / 2, s[0]]), ...bodyShape(D).reverse().map(s => [-s[1] / 2, s[0]])] }];
  const sec = (af, ch, x, z, rot = 0) => { const us = Array.from({ length: 25 }, (_, i) => (i / 24) ** 1.6), a = rot * RAD; return [...us.map(u => [u, 1]), ...us.slice().reverse().map(u => [u, -1])].map(([u, s]) => { const X = (u - .25) * ch, Y = -(camber(af, u) + s * thick(af, u)) * ch; return [x + .25 * ch + X * Math.cos(a) - Y * Math.sin(a), z + X * Math.sin(a) + Y * Math.cos(a)]; }); };
  const AF = AIRFOILS.n2412, side = (hi = '') => [...boom(hi.includes('boom'), 1), { c: hi.includes('body') ? 'on' : 'bd', p: [...bodyShape(D).map(s => [s[0], -s[3] - s[2] / 2]), ...bodyShape(D).reverse().map(s => [s[0], -s[3] + s[2] / 2])] }, ...P.map(p => { const f = Math.abs(p[0][2] - p[1][2]) > 1; return { c: c(f ? hi.includes('fin') : hi.includes('tail')), p: f ? [[p[0][0], -p[0][2]], [p[1][0], -p[1][2]], [p[1][0] + p[3], -p[1][2]], [p[0][0] + p[2], -p[0][2]]] : [[p[0][0], -p[0][2] - 5], [p[0][0] + p[2], -p[0][2] - 5], [p[0][0] + p[2], -p[0][2] + 5], [p[0][0], -p[0][2] + 5]] }; }), { c: c(hi.includes('wing')), p: sec(AF, D.root, 0, -wingZ(D, 0)) }];
  const front = (hi = '', E = D) => { const ys = E.kink ? [0, h * E.kpos / 100, h] : [0, h]; return [...[1, -1].map(q => ({ c: c(hi.includes('wing')), p: [...ys.map(y => [q * y, -wingZ(E, y) - 11]), ...ys.slice().reverse().map(y => [q * y, -wingZ(E, y) + 11])] })), ...tailPanels(E).flatMap(p => (p[5] ? [1, -1] : [1]).map(q => ({ l: 1, c: hi.includes('tail') ? 'lnh' : 'ln', p: [[q * p[0][1], -p[0][2]], [q * p[1][1], -p[1][2]]] }))), ...(boomY(E) ? [1, -1].map(q => ({ c: 'bd', o: [q * boomY(E), 0], r: 14 })) : []), { c: hi.includes('body') ? 'on' : 'bd', o: [0, 0], r: 45 }]; };
  const V = (a, b, at, off, o) => ({ ax: 'v', a, b, at, off, t: N, ...o }), U = (a, b, at, off, o) => ({ ax: 'u', a, b, at, off, t: N, ...o });
  const box = (a, b) => [a, b], half = box([-h * .12, Math.min(0, le(h))], [h, Math.max(D.root, te(h))]);
  /* one flat panel standing on its root, front edge on the left */
  const flatP = (r, t, sw, L, mv) => { const s = [{ c: 'on', p: [[0, 0], [sw, -L], [sw + t, -L], [r, 0]] }]; if (mv) s.push({ c: 'mv', p: [[r * (1 - mv), 0], [sw + t * (1 - mv), -L], [sw + t, -L], [r, 0]] }); return s; }, FP = [180, 110, 75, 230], FB = [[0, -240], [185, 34]];
  const tp = flat[0], tb = tp && box([-tp[1][1] * (tp[1][1] > 1 ? 1.05 : 0) - tp[0][1] * 1.05, tp[0][0]], [Math.max(tp[0][1], tp[1][1]) * 1.05, Math.max(tp[0][0] + tp[2], tp[1][0] + tp[3])]);
  const r = () => analyse(D), dot = (x, cl, y = 0) => ({ c: cl, o: [y, x], r: 1, px: 6 });
  const strip = (() => { const y1 = h * .97, y0 = Math.max(0, h * (.97 - D.ailS / 100)), a = D.ailC / 100; return [1, -1].map(q => ({ c: 'mv', p: [[q * y0, te(y0) - chordAt(D, y0) * a], [q * y1, te(y1) - chordAt(D, y1) * a], [q * y1, te(y1)], [q * y0, te(y0)]] })); })();
  const elev = tp ? panel(tp).map(p => ({ c: 'mv', p: [[p[3][0], p[3][1] - tp[2] * .3], [p[2][0], p[2][1] - tp[3] * .3], p[2], p[3]] })) : [];
  const flap = (a, both, t) => { const C = 200, s = [{ c: 'on', p: sec(AF, C, 0, 0).filter(p => p[0] <= C * .7) }], f = q => ({ c: q ? 'mv' : 'gh', p: [[C * .7, -9], [C * .7 + 60 * Math.cos(a * RAD), (q || -1) * 60 * Math.sin(a * RAD)], [C * .7, 7]] }); return tipPic([...s, ...(both ? [f(-1)] : []), f(1)], t, box([0, -45], [215, 45])); };
  switch (k) {
    case 'layout': return tipPic(top('wing'), []);
    case 'body': return tipPic(top('body boom'), []);
    case 'tail': return tipPic(isVee(D) ? front('tail') : side('tail fin'), [], isVee(D) ? box([-330, -230], [330, 230]) : null);
    case 'fin': return tipPic(side('fin'), []);
    case 'mount': { const x = D.mount === 'rear' ? pe + 14 : -D.nose - 10; return tipPic([...side(), { l: 1, c: 'pr', p: [[x, -115], [x, 115]] }], []); }
    case 'motors': { const n = +D.motors === 2 ? [h * .4, -h * .4] : [0]; return tipPic([...front(), ...n.map(y => ({ c: 'ds', o: [y, 0], r: 115 }))], []); }
    case 'span': return tipPic(top('wing'), [U([-h, le(h)], [h, le(h)], -D.nose, 4)]);
    case 'half': return tipPic(top('wing'), [U([0, 0], [h, le(h)], -D.nose, 4)]);
    case 'root': return tipPic(top('wing'), [V([0, 0], [0, D.root], D.fw / 2, 12)], half);
    case 'tip': return tipPic(top('wing'), [V([h, le(h)], [h, te(h)], h, 14)], half);
    case 'sweep': return tipPic(top('wing'), [V([0, 0], [h, le(h)], h, 16)], half);
    case 'taper': return tipPic(top('wing'), [V([0, 0], [0, D.root], D.fw / 2, 12, { t: FT.root[tr] }), V([h, le(h)], [h, te(h)], h, 14, { t: FT.tip[tr] })], half);
    case 'kink': return tipPic([...top('wing'), ...[1, -1].map(q => ({ l: 1, c: 'cut', p: [[q * h * .55, le(h * .55)], [q * h * .55, te(h * .55)]] }))], []);
    case 'kpos': return tipPic(top('wing'), [U([0, 0], [h * .55, le(h * .55)], 0, -20)], half);
    case 'kchord': return tipPic(top('wing'), [V([h * .55, le(h * .55)], [h * .55, te(h * .55)], h * .55, 0)], half);
    case 'ksweep': return tipPic(top('wing'), [V([0, 0], [h * .55, le(h * .55)], h * .55, 0, { dy: -16 })], half);
    case 'area': case 'wl': case 'wcl': return tipPic(top('wing'), []);
    case 'AR': return tipPic(top('wing'), [U([-h, le(h)], [h, le(h)], -D.nose, 4, { t: FT.span[tr] })]);
    case 'mac': case 're': return tipPic(top('wing'), [V([w.ymac, w.xle], [w.ymac, w.xle + w.mac], w.ymac, 0, { t: RT.mac[tr] })], half);
    case 'ymac': return tipPic([...top('wing'), { l: 1, c: 'cut', p: [[w.ymac, w.xle], [w.ymac, w.xle + w.mac]] }], [U([0, 0], [w.ymac, w.xle], 0, -20)], half);
    case 'sw': { const a = [0, .25 * D.root], b = [h, le(h) + .25 * chordAt(D, h)]; return tipPic([...top('wing'), { l: 1, c: 'cut', p: [a, b] }, { l: 1, c: 'dat', p: [a, [h, a[1]]] }], [{ c: a, arc: [0, -w.sw4], px: 120 }].map(q => ({ ...q, t: N, dy: 26 })), half); }
    case 'cg': case 'real': { const q = r(); return tipPic([...top(), dot(q.cg, 'cgm')], [V([0, 0], [0, q.cg], D.fw / 2, 16, { a: [0, 0] })], box([-h * .45, -D.root * .5], [h * .45, D.root * 1.1])); }
    case 'np': { const q = r(); return tipPic([...top(), dot(q.np, 'npm')], [V([0, 0], [0, q.np], D.fw / 2, 16)], box([-h * .45, -D.root * .5], [h * .45, D.root * 1.1])); }
    case 'sm': { const q = r(); return tipPic([...top(), dot(q.cg, 'cgm'), dot(q.np, 'npm')], [V([0, q.cg], [0, q.np], D.fw / 2, 16, { right: 1 }), { txt: 1, a: [0, q.cg], t: 'CG', dx: -14, an: 'end' }, { txt: 1, a: [0, q.np], t: 'NP', dx: -14, an: 'end' }], box([-h * .3, Math.min(0, q.cg) - 30], [h * .3, Math.max(D.root * .8, q.np + 30)])); }
    case 'cgr': { const q = r(); return tipPic([...top(), { c: 'mv', p: [[-D.fw * .9, q.cgA], [D.fw * .9, q.cgA], [D.fw * .9, q.cgB], [-D.fw * .9, q.cgB]] }], [V([D.fw * .9, q.cgA], [D.fw * .9, q.cgB], D.fw * .9, 24, { right: 1 })], box([-h * .45, Math.min(0, q.cgA) - D.root * .3], [h * .45, D.root])); }
    case 'cgp': { const q = r(), y = w.ymac; return tipPic([...top('wing'), { l: 1, c: 'cut', p: [[y, w.xle], [y, w.xle + w.mac]] }, dot(q.cg, 'cgm', y)], [V([y, w.xle], [y, q.cg], y, 16)], half); }
    case 'hspan': return tipPic(top('tail'), [U([-tp[1][1], tp[1][0]], [tp[1][1], tp[1][0]], tp[0][0], -16)], tb);
    case 'hhalf': return tipPic(top('tail'), [U([0, tp[0][0]], [tp[1][1], tp[1][0]], tp[0][0], -16)], tb);
    case 'hroot': return tipPic(top('tail'), [V([0, tp[0][0]], [0, tp[0][0] + tp[2]], 0, 0)], tb);
    case 'htip': return tipPic(top('tail'), [V([tp[1][1], tp[1][0]], [tp[1][1], tp[1][0] + tp[3]], tp[1][1], 14)], tb);
    case 'hsweep': return tipPic(top('tail'), [V([0, tp[0][0]], [tp[1][1], tp[1][0]], tp[1][1], 14)], tb);
    case 'elC': case 'el': case 'surfW': return tipPic([...top('tail'), ...elev], [V([tp[1][1], tp[1][0] + tp[3] * .7], [tp[1][1], tp[1][0] + tp[3]], tp[1][1], 14)], tb);
    case 'ta': case 'ca': return tipPic(top('tail'), []);
    case 'tailx': return tipPic(top('tail'), [V([0, 0], [0, D.tailx], h * .42, 0)]);
    case 'canx': return tipPic(top('tail'), [V([0, -D.canx], [0, 0], h * .5, 0)]);
    case 'lh': case 'vh': case 'lc': case 'ch': { const q = r(); return tipPic([...top('tail wing'), dot(w.xac, 'pt'), dot(q.h.xac, 'pt')], [V([0, Math.min(w.xac, q.h.xac)], [0, Math.max(w.xac, q.h.xac)], h * .42, 0, { t: k === 'vh' || k === 'ch' ? (tr ? 'kol' : 'arm') : (tr ? 'kol' : 'arm') })]); }
    case 'lv': case 'vv': { const q = r(), x = q.isV ? q.h.xac : q.fp.xac; return tipPic([...side('fin'), dot(0, 'cgm', q.cg)], [U([q.cg, 0], [x, -D.fh * .3], D.fh / 2, 22, { t: tr ? 'kol' : 'arm', dy: 18 })]); }
    case 'fa': return tipPic(side('fin'), []);
    case 'len': return tipPic(side('body'), [U([-D.nose, 0], [Math.max(pe, end), 0], D.fh / 2, 26, { dy: 18 })]);
    case 'nose': return tipPic(side('body'), [U([-D.nose, 0], [0, -wingZ(D, 0)], D.fh / 2, 26, { dy: 18 })], box([-D.nose, -110], [D.root * 1.4, 90]));
    case 'podx': return tipPic(side('body'), [U([0, -wingZ(D, 0)], [pe, 0], D.fh / 2, 26, { dy: 18 })], box([-D.nose, -110], [D.root * 1.9, 90]));
    case 'fh': return tipPic(side('body'), [V([D.root * .3, -D.fh / 2], [D.root * .3, D.fh / 2], -D.nose * .35, 0)], box([-D.nose, -100], [D.root * 1.4, 100]));
    case 'fw': return tipPic(top('body'), [U([-D.fw / 2, 0], [D.fw / 2, 0], -D.nose * .25, 0, { dy: -10 })], box([-D.nose * .8, -D.nose], [D.nose * .8, D.root * .7]));
    case 'gear': return tipPic([...side(), { l: 1, c: 'ln', p: [[D.root * .1, D.fh * .4], [D.root * .1, 110]] }, { c: 'on', o: [D.root * .1, 115], r: 30 }], []);
    case 'boomd': return tipPic([{ l: 1, c: 'bmh', w: 40, p: [[-160, 0], [160, 0]] }], [V([-60, -20], [-60, 20], -60, 0)], box([-150, -70], [150, 70]));
    case 'boomgap': return tipPic(top('boom'), [U([-by, D.tailx * .72], [by, D.tailx * .72], D.tailx * .72, 0)]);
    case 'fheight': return tipPic(flatP(...FP), [V([0, 0], [75, -230], 0, -18)]);
    case 'froot': return tipPic(flatP(...FP), [U([0, 0], [180, 0], 0, 14, { dy: 18 })], FB);
    case 'ftip': return tipPic(flatP(...FP), [U([75, -230], [185, -230], -230, -12)]);
    case 'fsweep': case 'vsweep': return tipPic(flatP(...FP), [U([0, 0], [75, -230], -230, -12)]);
    case 'rudC': case 'ru': case 'rv': return tipPic(flatP(...FP, .35), [U([117, 0], [180, 0], 0, 14, { dy: 18 })], FB);
    case 'vlen': case 'vpa': return tipPic(flatP(...FP), [V([0, 0], [75, -230], 0, -18)]);
    case 'vroot': return tipPic(flatP(...FP), [U([0, 0], [180, 0], 0, 14, { dy: 18 })], FB);
    case 'vtip': return tipPic(flatP(...FP), [U([75, -230], [185, -230], -230, -12)]);
    case 'vang': case 'split': { const up = D.tail === 'v', L = 200, a = 38; return up ? tipPic([{ l: 1, c: 'lnh', p: [[0, 0], [L * Math.cos(a * RAD), -L * Math.sin(a * RAD)]] }, { l: 1, c: 'lnh', p: [[0, 0], [-L * Math.cos(a * RAD), -L * Math.sin(a * RAD)]] }, { l: 1, c: 'dat', p: [[0, 0], [L, 0]] }, { c: 'bd', o: [0, 0], r: 18 }], [{ c: [0, 0], arc: [0, a], px: 62, t: FT.vang[tr] }]) : tipPic([{ l: 1, c: 'lnh', p: [[-158, 0], [0, -123], [158, 0]] }, { l: 1, c: 'dat', p: [[-158, 0], [0, 0]] }, ...[-158, 158].map(x => ({ c: 'bd', o: [x, 0], r: 12 }))], [{ c: [-158, 0], arc: [0, a], px: 58, t: FT.vang[tr] }]); }
    case 'vbet': return tipPic([{ l: 1, c: 'lnh', p: [[-158, -123], [0, 0], [158, -123]] }, { c: 'bd', o: [0, 0], r: 18 }], [{ c: [0, 0], arc: [38, 142], px: 56, t: N, dx: 0, dy: -10, an: 'middle' }]);
    case 'dihedral': case 'B': return tipPic([...front('wing'), { l: 1, c: 'dat', p: [[0, -wingZ(D, 0)], [h, -wingZ(D, 0)]] }], [{ c: [0, -wingZ(D, 0)], arc: [0, 9], px: 104, t: FT.dihedral[tr], dy: 26 }], box([-h, -170], [h, 90]));
    case 'dih2': { const y = h * .55, z = -wingZ(D, y); return tipPic([...front('wing'), { l: 1, c: 'dat', p: [[y, z], [h * 1.02, z]] }], [{ c: [y, z], arc: [0, 14], px: 48, t: N, dy: 28, dx: -40 }], box([-h, -170], [h, 90])); }
    case 'tipz': return tipPic([...front('wing'), { l: 1, c: 'dat', p: [[0, -wingZ(D, 0)], [h, -wingZ(D, 0)]] }], [V([h, -wingZ(D, 0)], [h, -wingZ(D, h)], h, 12, { dy: -22 })], box([-h, -170], [h, 90]));
    case 'bank': { const a = 28 * RAD, ro = p => [p[0] * Math.cos(a) + p[1] * Math.sin(a), -p[0] * Math.sin(a) + p[1] * Math.cos(a)]; D.dihedral = 0; return tipPic([...front('wing').map(s => s.o ? { ...s, o: ro(s.o) } : { ...s, p: s.p.map(ro) }), { l: 1, c: 'dat', p: [[-h * .9, 0], [h * .9, 0]] }], [{ c: [0, 0], arc: [0, 28], px: 84, t: N }]); }
    case 'wpos': return tipPic([-1, 0, 1].flatMap((q, i) => { const x = q * 260, z = [-32, 0, 32][i]; return [{ c: 'bd', o: [x, 0], r: 44 }, { c: 'on', p: [[x - 112, z - 7], [x + 112, z - 7], [x + 112, z + 7], [x - 112, z + 7]] }]; }), [-1, 0, 1].map((q, i) => ({ txt: 1, a: [q * 260, 70], t: OPT.wpos[['high', 'mid', 'low'][i]][tr], dy: 30 })));
    case 'washout': case 'tw': return tipPic([{ c: 'on', p: sec(AIRFOILS.n2412, 210, 0, 0) }, { c: 'mvs', p: sec(AIRFOILS.n2412, 150, 45, 95, -9) }, { l: 1, c: 'dat', p: [[30, 95], [260, 95]] }, { l: 1, c: 'dat', p: [[0, 0], [215, 0]] }], [{ c: [82, 95], arc: [0, 9], px: 118, t: N, dy: -14, dx: -30, an: 'end' }, { txt: 1, a: [237, 0], dx: 14, t: tr ? 'kök' : 'root', dy: 5 }, { txt: 1, a: [9, 95], t: tr ? 'uç' : 'tip', dy: 5 }]);
    case 'airfoil': return tipPic([{ c: 'on', p: sec(AIRFOILS[d.airfoil], 260, 0, 0) }, { l: 1, c: 'dat', p: [[0, 0], [260, 0]] }], [], box([0, -60], [260, 60]));
    case 'iw': return tipPic([{ c: 'bd', p: [[-120, -28], [330, -28], [330, 28], [-120, 28]] }, { c: 'on', p: sec(AF, 230, 0, -30, 9) }, { l: 1, c: 'dat', p: [[-150, 0], [350, 0]] }, { l: 1, c: 'cut', p: [[-60, -48], [260, 3]] }], [], null);
    case 'it': return tipPic(side('tail'), [], null);
    case 'ailS': case 'ail': case 'elv': case 'surfL': { const y1 = h * .97, y0 = Math.max(0, h * (.97 - D.ailS / 100)); return tipPic([...top('wing'), ...strip], [U([y0, te(y0)], [y1, te(y1)], Math.max(te(y0), te(y1)), 16, { dy: 17 })], half); }
    case 'ailC': { const y = h * .97; return tipPic([...top('wing'), ...strip], [V([y, te(y) - chordAt(D, y) * .3], [y, te(y)], h, 14)], half); }
    case 'flaps': return flap(32, 0, []);
    case 'defl': return flap(24, 0, [{ c: [140, 0], arc: [0, -24], px: 92, t: N, an: 'end', dx: -12, dy: 34 }]);
    case 'ta1': case 'ta2': case 'ta3': return flap(24, 1, [V([194, -24], [194, 24], 194, 18, { dy: -40 })]);
    case 'pdia': return tipPic([...front(), { c: 'ds', o: [0, 0], r: 150 }, { c: 'on', p: [[-150, -8], [0, 8], [150, 8], [0, -8]] }], [U([-150, 0], [150, 0], -150, -10)], box([-330, -160], [330, 160]));
    case 'ppitch': return tipPic([{ l: 1, c: 'cut', p: Array.from({ length: 61 }, (_, i) => [i / 60 * 300, -60 * Math.cos(i / 60 * 2 * Math.PI)]) }, { l: 1, c: 'pr', p: [[0, -60], [0, 60]] }, { l: 1, c: 'pr', p: [[300, -60], [300, 60]] }], [U([0, 60], [300, 60], 60, 16, { dy: 17 })]);
    case 'bpos': return tipPic([...side(), { c: 'mv', p: [[-D.nose * .75, -18], [-D.nose * .4, -18], [-D.nose * .4, 18], [-D.nose * .75, 18]] }], [U([-D.nose * .575, 0], [0, -wingZ(D, 0)], D.fh / 2, 26, { dy: 18 })], box([-D.nose, -110], [D.root * 1.4, 90]));
  }
  return '';
}
