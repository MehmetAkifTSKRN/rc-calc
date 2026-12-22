/* Wiki articles. Trusted HTML written by hand. fig = drawing name from app.js (optional).
   Internal links use <a href="#wiki-ID">. */
const WIKI_GROUPS = [
  ['start', 'Start here', 'Buradan başla'], ['wing', 'Wing', 'Kanat'], ['tail', 'Tails and layouts', 'Kuyruk ve yerleşimler'],
  ['build', 'Power and building', 'Güç ve yapım'], ['fly', 'Flying', 'Uçuş'], ['ref', 'Reference', 'Başvuru']
];
const WIKI = [
{ id: 'firstplane', g: 'start', en: ['Design your first plane in 8 steps', `
<p>You do not need to know aerodynamics to get a plane that flies. You need sensible proportions, low weight and the right balance point.</p>
<ol>
<li><b>Pick the arrangement.</b> For a first plane choose <i>Wing and tail</i>, a <i>Full fuselage</i> and a <i>Conventional</i> tail. Set the flying style to <i>Trainer</i>.</li>
<li><b>Pick a wingspan</b> that fits your car and your material. 1000 to 1500 mm is comfortable to fly and to see.</li>
<li><b>Press "Size everything for me".</b> It appears when you untick <i>Proven formulas only</i>. Every other dimension follows from those choices. Tick the box again afterwards to check the result with the cautious formulas.</li>
<li><b>Read the advice list.</b> Red items must be fixed. Orange items are trade-offs you should know about.</li>
<li><b>Check the weight.</b> Weigh your motor, battery, servos and receiver, then type them in the parts table. If the airframe share is under about 40%, plan for a heavier plane or a smaller battery.</li>
<li><b>Draw it full size</b> on paper or foam board from the plan view and cut.</li>
<li><b>Balance it.</b> Support the finished plane under the wing at the balance point with the battery installed. It must sit level or slightly nose down.</li>
<li><b>Go through the <a href="#wiki-firstflight">first flight checklist</a></b>, ideally with an experienced pilot beside you.</li>
</ol>
<p><b>Rule of thumb sheet for a trainer:</b> chord = span ÷ 6, tail area = 20% of wing area, fin area = 8 to 10% of wing area, tail about 2.5 to 3 chords behind the wing, balance at 28 to 35% of the chord.</p>`],
tr: ['8 adımda ilk uçağını tasarla', `
<p>Uçan bir uçak yapmak için aerodinamik bilmen gerekmez. Gereken şey makul oranlar, düşük ağırlık ve doğru denge noktasıdır.</p>
<ol>
<li><b>Yerleşimi seç.</b> İlk uçak için <i>Kanat ve kuyruk</i>, <i>Tam gövde</i> ve <i>Klasik</i> kuyruk seç. Uçuş tarzını <i>Eğitim uçağı</i> yap.</li>
<li><b>Kanat açıklığını seç.</b> Arabana ve malzemene sığmalı. 1000–1500 mm hem uçurması hem görmesi rahattır.</li>
<li><b>"Tüm ölçüleri hesapla"ya bas.</b> Bu düğme, <i>Yalnızca kanıtlanmış formüller</i> işaretini kaldırınca görünür. Diğer ölçülerin hepsi bu seçimlerden çıkar. Sonucu temkinli formüllerle kontrol etmek için işareti yeniden koy.</li>
<li><b>Önerileri oku.</b> Kırmızılar düzeltilmelidir. Turuncular bilmen gereken ödünleşimlerdir.</li>
<li><b>Ağırlığı kontrol et.</b> Motor, batarya, servo ve alıcıyı tart, parça tablosuna yaz. Yapıya kalan pay %40'ın altındaysa uçağı daha ağır planla ya da bataryayı küçült.</li>
<li><b>Tam ölçekte çiz.</b> Üst plandaki ölçüleri kâğıda ya da fotobloğa aktar ve kes.</li>
<li><b>Dengele.</b> Batarya takılıyken uçağı kanadın altından denge noktasından destekle. Düz ya da hafif burun aşağı durmalı.</li>
<li><b><a href="#wiki-firstflight">İlk uçuş listesini</a> uygula</b>, mümkünse yanında deneyimli bir pilot olsun.</li>
</ol>
<p><b>Eğitim uçağı için pratik oranlar:</b> veter = açıklık ÷ 6, yatay kuyruk alanı = kanat alanının %20'si, dikey alanı = kanat alanının %8–10'u, kuyruk kanadın 2,5–3 veter gerisinde, denge noktası veterin %28–35'inde.</p>`] },

{ id: 'forces', g: 'start', fig: 'forces', en: ['Why a plane flies', `
<p>Four forces act on every plane. In steady level flight they cancel out in pairs.</p>
<ul>
<li><b>Lift</b> comes from the wing turning air downwards. It grows with the <i>square</i> of speed: twice as fast gives four times the lift.</li>
<li><b>Weight</b> pulls down through the balance point.</li>
<li><b>Thrust</b> comes from the propeller.</li>
<li><b>Drag</b> holds the plane back.</li>
</ul>
<p>The wing makes more lift when it meets the air at a larger angle, called the <b>angle of attack</b>. That works up to about 10 to 14° on a model. Beyond it the airflow breaks away and lift collapses: the wing has <b>stalled</b>. A stall is about angle, not engine power, and it is cured by lowering the nose.</p>
<p><b>Three axes.</b> Pitch is nose up and down (elevator). Roll is one wing down (ailerons). Yaw is nose left and right (rudder). A plane turns by banking, so the tilted lift pulls it round the corner.</p>`],
tr: ['Uçak neden uçar?', `
<p>Her uçağa dört kuvvet etki eder. Düz ve sabit uçuşta bunlar ikişer ikişer birbirini dengeler.</p>
<ul>
<li><b>Kaldırma</b>, kanadın havayı aşağı yönlendirmesinden doğar. Hızın <i>karesiyle</i> artar: iki kat hız, dört kat kaldırma.</li>
<li><b>Ağırlık</b>, denge noktasından aşağı çeker.</li>
<li><b>İtki</b>, pervaneden gelir.</li>
<li><b>Sürükleme</b>, uçağı geriye çeker.</li>
</ul>
<p>Kanat havayı daha büyük açıyla karşılarsa daha çok kaldırma üretir. Buna <b>hücum açısı</b> denir. Modellerde bu yaklaşık 10–14°'ye kadar işler. Ötesinde akış kanattan ayrılır ve kaldırma çöker: kanat <b>stall</b> olmuştur. Stall, motor gücüyle değil açıyla ilgilidir ve burnu indirerek giderilir.</p>
<p><b>Üç eksen.</b> Yunuslama burnun yukarı-aşağı hareketidir (irtifa dümeni). Yatış bir kanadın inmesidir (kanatçık). Sapma burnun sağa-sola hareketidir (istikamet dümeni). Uçak yatarak döner; eğilen kaldırma kuvveti onu virajın içine çeker.</p>`] },

{ id: 'cg', g: 'start', fig: 'cg', en: ['Balance point, neutral point and stability margin', `
<p>This is the most important number on your plane. A model with ugly proportions and the right balance point flies. A beautiful one with the wrong balance point crashes.</p>
<ul>
<li><b>Centre of gravity (CG)</b> is the point where the plane balances.</li>
<li><b>Neutral point (NP)</b> is the point where extra lift from a gust acts, counting wing <i>and</i> tail together. It depends only on the shape.</li>
<li><b>Stability margin</b> (static margin) is the distance from CG to NP divided by the mean chord.</li>
</ul>
<p>If the CG is ahead of the NP, a gust that lifts the nose also creates a force that pushes it back down. If the CG is behind the NP, the gust pushes it further up and you lose control.</p>
<table class="stack"><thead><tr><th>Margin</th><th>Feel</th><th>For</th></tr></thead><tbody>
<tr><td>below 0%</td><td>Uncontrollable</td><td>Nobody without a gyro</td></tr>
<tr><td>2 to 5%</td><td>Very lively</td><td>3D pilots</td></tr>
<tr><td>5 to 10%</td><td>Precise</td><td>Sport, flying wings</td></tr>
<tr><td>10 to 15%</td><td>Calm</td><td>First flights, trainers</td></tr>
<tr><td>above 18%</td><td>Nose heavy, poor flare</td><td>Move the CG back</td></tr></tbody></table>
<p><b>Always start at the front of the range.</b> Old saying: a nose-heavy plane flies badly, a tail-heavy plane flies once.</p>
<h3>Dive test</h3>
<p>At a safe height, trim for level flight, dive about 30° and let go. If the plane pulls out gently, the CG is good. If it pulls up sharply, it is nose heavy. If the dive steepens, it is tail heavy: land with care and move the battery forward.</p>`],
tr: ['Denge noktası, nötr nokta ve kararlılık payı', `
<p>Uçağındaki en önemli değer budur. Oranları çirkin ama denge noktası doğru bir model uçar. Güzel ama denge noktası yanlış olan düşer.</p>
<ul>
<li><b>Ağırlık merkezi (CG)</b>, uçağın dengede durduğu noktadır.</li>
<li><b>Nötr nokta (NP)</b>, rüzgâr darbesinden gelen ek kaldırmanın etki ettiği noktadır; kanat <i>ve</i> kuyruk birlikte sayılır. Yalnızca şekle bağlıdır.</li>
<li><b>Kararlılık payı</b> (statik marj), CG ile NP arasındaki mesafenin ortalama vetere oranıdır.</li>
</ul>
<p>CG, NP'nin önündeyse burnu kaldıran bir darbe aynı anda onu geri indiren bir kuvvet de doğurur. CG, NP'nin gerisindeyse darbe burnu daha da kaldırır ve kontrolü kaybedersin.</p>
<table class="stack"><thead><tr><th>Pay</th><th>His</th><th>Kime göre</th></tr></thead><tbody>
<tr><td>%0 altı</td><td>Kontrol edilemez</td><td>Jiroskopsuz kimseye göre değil</td></tr>
<tr><td>%2–5</td><td>Çok atak</td><td>3D pilotları</td></tr>
<tr><td>%5–10</td><td>Hassas</td><td>Spor, uçan kanat</td></tr>
<tr><td>%10–15</td><td>Sakin</td><td>İlk uçuş, eğitim uçağı</td></tr>
<tr><td>%18 üstü</td><td>Burun ağır, inişte zor kalkar</td><td>CG'yi geri al</td></tr></tbody></table>
<p><b>Her zaman aralığın ön ucundan başla.</b> Eski bir söz: burun ağır uçak kötü uçar, kuyruk ağır uçak bir kez uçar.</p>
<h3>Dalış testi</h3>
<p>Güvenli yükseklikte düz uçuşa trim yap, 30° kadar dalışa geçir ve kumandayı bırak. Uçak yumuşakça toparlıyorsa CG iyidir. Sertçe yukarı çekiyorsa burun ağırdır. Dalış dikleşiyorsa kuyruk ağırdır: dikkatle in ve bataryayı öne al.</p>`] },

{ id: 'wing', g: 'wing', fig: 'wing', en: ['Wing geometry: span, chord, aspect ratio, MAC', `
<ul>
<li><b>Span</b>: tip to tip distance.</li>
<li><b>Chord</b>: front to back width. Root chord at the fuselage, tip chord at the end.</li>
<li><b>Area</b>: span × average chord. Area carries the weight.</li>
<li><b>Aspect ratio (AR)</b>: span² ÷ area. Long thin wings have a high AR.</li>
<li><b>Taper</b>: tip chord ÷ root chord.</li>
<li><b>Mean aerodynamic chord (MAC)</b>: the chord of the rectangular wing that would behave the same. Balance points are measured on it.</li>
</ul>
<h3>Choosing aspect ratio</h3>
<p>High AR glides better because less energy is lost in the tip vortices. Low AR is stronger, rolls faster and stalls later. Trainers use 5.5 to 7, sport planes 5 to 6, 3D models 4 to 5, gliders 10 to 20, deltas 1.5 to 3.</p>
<h3>Choosing taper</h3>
<p>A rectangular wing (taper 1) is the easiest to cut and stalls at the root first, which is safe. A taper of 0.6 to 0.7 saves weight and drag. Below 0.45 the tips tend to stall first, unless you add <a href="#wiki-angles">washout</a>.</p>
<h3>Two-panel wings</h3>
<p>A straight inner panel with a tapered outer panel is a good compromise. Turn on <i>All options</i>, then <i>Two panels</i>.</p>`],
tr: ['Kanat geometrisi: açıklık, veter, açıklık oranı, MAC', `
<ul>
<li><b>Açıklık</b>: uçtan uca mesafe.</li>
<li><b>Veter</b>: önden arkaya genişlik. Gövdede kök veter, uçta uç veter.</li>
<li><b>Alan</b>: açıklık × ortalama veter. Ağırlığı alan taşır.</li>
<li><b>Açıklık oranı (AR)</b>: açıklık² ÷ alan. Uzun ve ince kanadın AR değeri yüksektir.</li>
<li><b>Daralma</b>: uç veter ÷ kök veter.</li>
<li><b>Ortalama aerodinamik veter (MAC)</b>: aynı davranacak dikdörtgen kanadın veteri. Denge noktası bunun üzerinde ölçülür.</li>
</ul>
<h3>Açıklık oranı seçimi</h3>
<p>Yüksek AR daha iyi süzülür, çünkü kanat ucu girdaplarında daha az enerji kaybolur. Düşük AR daha sağlamdır, hızlı yatar ve geç stall olur. Eğitim uçağı 5,5–7, spor 5–6, 3D 4–5, planör 10–20, delta 1,5–3 kullanır.</p>
<h3>Daralma seçimi</h3>
<p>Dikdörtgen kanat (daralma 1) kesmesi en kolay olandır ve önce kökten stall olur; bu güvenlidir. 0,6–0,7 daralma ağırlık ve sürüklemeyi azaltır. 0,45 altında, <a href="#wiki-angles">washout</a> vermezsen önce uçlar stall olmaya eğilimlidir.</p>
<h3>İki panelli kanat</h3>
<p>Düz iç panel ve daralan dış panel iyi bir uzlaşmadır. <i>Tüm seçenekler</i>'i, ardından <i>İki panel</i>'i seç.</p>`] },

{ id: 'loading', g: 'wing', en: ['Wing loading, cubic loading and stall speed', `
<p><b>Wing loading</b> is weight divided by wing area. It decides how fast the plane must fly to stay up. Stall speed grows with the square root of wing loading, so a plane twice as heavy stalls 41% faster.</p>
<p>The same loading feels different on small and big models: 40 g/dm² is heavy at 800 mm span and light at 2.5 m. <b>Cubic loading</b> corrects for that by dividing weight by area to the power 1.5, so you can compare models of any size.</p>
<table class="stack"><thead><tr><th>Cubic loading</th><th>Feels like</th></tr></thead><tbody>
<tr><td>under 4</td><td>Floater, indoor, thermal glider</td></tr>
<tr><td>4 to 7</td><td>Trainer, park flyer</td></tr>
<tr><td>7 to 10</td><td>Sport, flying wing</td></tr>
<tr><td>10 to 13</td><td>Warbird, fast sport</td></tr>
<tr><td>over 13</td><td>Racer, jet, expert only</td></tr></tbody></table>
<h3>Speeds</h3>
<p>Fly normally at 1.4 to 1.6 times stall speed and approach at about 1.3 times. In a 60° banked turn the wing carries double the weight, so stall speed rises by 41%. That is why slow, tight turns near the ground end badly.</p>`],
tr: ['Kanat yüklemesi, kübik yükleme ve stall hızı', `
<p><b>Kanat yüklemesi</b>, ağırlığın kanat alanına bölümüdür. Uçağın havada kalmak için ne kadar hızlı uçması gerektiğini belirler. Stall hızı, kanat yüklemesinin kareköküyle artar; iki kat ağır uçak %41 daha hızlı stall olur.</p>
<p>Aynı yükleme küçük ve büyük modelde farklı hissedilir: 40 g/dm², 800 mm açıklıkta ağır, 2,5 m'de hafiftir. <b>Kübik yükleme</b> ağırlığı alanın 1,5. kuvvetine bölerek bunu düzeltir; böylece her boydaki modeli karşılaştırabilirsin.</p>
<table class="stack"><thead><tr><th>Kübik yükleme</th><th>His</th></tr></thead><tbody>
<tr><td>4 altı</td><td>Süzülen, salon, termik planörü</td></tr>
<tr><td>4–7</td><td>Eğitim uçağı, park uçağı</td></tr>
<tr><td>7–10</td><td>Spor, uçan kanat</td></tr>
<tr><td>10–13</td><td>Savaş uçağı, hızlı spor</td></tr>
<tr><td>13 üstü</td><td>Yarış, jet; yalnız uzman</td></tr></tbody></table>
<h3>Hızlar</h3>
<p>Normalde stall hızının 1,4–1,6 katında uç, inişe yaklaşık 1,3 katında yaklaş. 60° yatışlı virajda kanat iki kat ağırlık taşır ve stall hızı %41 artar. Yere yakın yavaş ve sıkı dönüşlerin kötü bitmesinin nedeni budur.</p>`] },

{ id: 'airfoils', g: 'wing', fig: 'airfoils', en: ['Choosing an airfoil', `
<p>For a first plane the airfoil matters less than weight and balance. Pick by family:</p>
<ul>
<li><b>Flat plate and KFm</b>: foam sheet, quick to build. Good to about 900 g.</li>
<li><b>Flat bottom (Clark Y)</b>: builds on a flat table, generous lift, gentle stall. Best for trainers.</li>
<li><b>Semi-symmetrical (NACA 2412)</b>: sport flying, better in wind, fine inverted.</li>
<li><b>Symmetrical (NACA 0012)</b>: aerobatics. The same upright and inverted, but needs more speed.</li>
<li><b>High camber (Eppler 423, curved plate)</b>: slow flight and heavy loads. High drag, strong nose-down moment.</li>
<li><b>Thin glider sections (AG35, Eppler 387)</b>: low drag, only worth it if you can build accurately.</li>
<li><b>Reflexed (MH 45, MH 60)</b>: rear edge curves up, for <a href="#wiki-flyingwing">flying wings</a>.</li>
</ul>
<h3>Three numbers to look at</h3>
<p><b>Max lift coefficient</b> sets stall speed. <b>Cm</b> is the pitching moment: negative means nose down, which a tail must hold up. <b>Thickness</b> of 9 to 12% leaves room for a strong spar.</p>
<p>The values used here are rounded for small models near Reynolds 200,000. For exact curves look up the section on airfoiltools.com and choose the Reynolds number shown in your results.</p>`],
tr: ['Kanat profili seçimi', `
<p>İlk uçakta profil, ağırlık ve denge kadar önemli değildir. Aileye göre seç:</p>
<ul>
<li><b>Düz levha ve KFm</b>: köpük levha, yapımı hızlı. Yaklaşık 900 g'a kadar uygundur.</li>
<li><b>Altı düz (Clark Y)</b>: düz masada yapılır, bol kaldırma, yumuşak stall. Eğitim uçağı için en iyisi.</li>
<li><b>Yarı simetrik (NACA 2412)</b>: spor uçuş, rüzgârda daha iyi, ters uçuşta idare eder.</li>
<li><b>Simetrik (NACA 0012)</b>: akrobasi. Düz ve ters aynı, ama daha çok hız ister.</li>
<li><b>Yüksek kamburlu (Eppler 423, kavisli levha)</b>: yavaş uçuş ve ağır yük. Çok sürükler, burnu güçlü biçimde aşağı bastırır.</li>
<li><b>İnce planör profilleri (AG35, Eppler 387)</b>: az sürükler; yalnız hassas yapabiliyorsan değer.</li>
<li><b>Refleksli (MH 45, MH 60)</b>: firar kenarı yukarı kıvrılır, <a href="#wiki-flyingwing">uçan kanat</a> içindir.</li>
</ul>
<h3>Bakılacak üç değer</h3>
<p><b>Azami kaldırma katsayısı</b> stall hızını belirler. <b>Cm</b> yunuslama momentidir: negatifse burun aşağı bastırır ve bunu kuyruk dengeler. %9–12 <b>kalınlık</b>, sağlam bir lonjerona yer bırakır.</p>
<p>Buradaki değerler Reynolds 200.000 civarındaki küçük modeller için yuvarlanmıştır. Kesin eğriler için airfoiltools.com'da profili ara ve sonuçlarındaki Reynolds sayısını seç.</p>`] },

{ id: 'angles', g: 'wing', fig: 'dihedral', en: ['Dihedral, sweep, washout and wing position', `
<h3>Dihedral</h3>
<p>The upward V of the wings. When the plane slips sideways, the lower wing meets the air at a larger angle and lifts itself. With ailerons use 1 to 4°. Without ailerons use 5 to 8°, because the rudder needs it to bank the plane. Aerobatic models use none.</p>
<h3>Wing position</h3>
<p>A high wing acts like about 2° of extra dihedral. A low wing acts like 2° less, so low-wing planes are built with more.</p>
<h3>Sweep</h3>
<p>On normal models sweep is mostly looks. On <a href="#wiki-flyingwing">flying wings</a> it is essential, because it puts the tips behind the balance point where they work as a tail. Sweep also acts like mild dihedral and makes tip stall more likely.</p>
<h3>Washout</h3>
<p>Twist that points the tip 1 to 3° lower than the root. The root stalls first, the ailerons keep working and the plane does not drop a wing. To build it, prop the trailing edge at the tip up by <i>chord × sin(angle)</i>: 2° on a 180 mm chord is about 6 mm. Check that both sides match. The opposite, wash-in, is dangerous.</p>
<h3>Incidence</h3>
<p>The wing usually sits 1 to 3° nose up relative to the fuselage, with the tail near 0°. The designer suggests an angle under <i>Setting up</i>.</p>`],
tr: ['Dihedral, ok açısı, washout ve kanat konumu', `
<h3>Dihedral</h3>
<p>Kanatların yukarı doğru V açısıdır. Uçak yana kayınca alttaki kanat havayı daha büyük açıyla karşılar ve kendini kaldırır. Kanatçık varsa 1–4° kullan. Kanatçık yoksa 5–8° gerekir, çünkü dümen uçağı bununla yatırır. Akrobasi modellerinde dihedral olmaz.</p>
<h3>Kanat konumu</h3>
<p>Üst kanat yaklaşık 2° ek dihedral gibi davranır. Alt kanat 2° eksik gibidir, bu yüzden alt kanatlı uçaklar daha fazla dihedralle yapılır.</p>
<h3>Ok açısı</h3>
<p>Normal modellerde çoğunlukla görünüştür. <a href="#wiki-flyingwing">Uçan kanatta</a> şarttır, çünkü uçları denge noktasının gerisine taşır ve orada kuyruk görevi görürler. Ok açısı hafif dihedral etkisi de yapar ve uç stall olasılığını artırır.</p>
<h3>Washout</h3>
<p>Ucun köke göre 1–3° aşağı bakmasıdır. Önce kök stall olur, kanatçıklar çalışmayı sürdürür ve uçak kanat düşürmez. Yaparken uçta firar kenarını <i>veter × sin(açı)</i> kadar yükselt: 180 mm veterde 2° yaklaşık 6 mm eder. İki tarafın aynı olduğunu kontrol et. Tersi (wash-in) tehlikelidir.</p>
<h3>Takma açısı</h3>
<p>Kanat genelde gövdeye göre 1–3° burun yukarı, kuyruk 0° civarında takılır. Tasarımcı bu açıyı <i>Ayarlar</i> bölümünde önerir.</p>`] },

{ id: 'reynolds', g: 'wing', en: ['Reynolds number in plain words', `
<p>Air feels stickier to small, slow things. The Reynolds number measures that: <code>Re = speed × chord ÷ 0.0000146</code> in metres and seconds. A quick version is <code>Re ≈ 19 × km/h × chord in mm</code>.</p>
<ul>
<li><b>Below 50,000</b>: thin curved plates beat thick airfoils.</li>
<li><b>50,000 to 100,000</b>: airflow separates easily. Use thin sections, or add a strip of rough tape near the leading edge.</li>
<li><b>100,000 to 300,000</b>: most RC planes. Normal airfoils work.</li>
<li><b>Above 500,000</b>: large and fast models. Full-size data starts to apply.</li>
</ul>
<p>This is why scaling down a real aircraft exactly gives a poor model: its wing works far less well at small size. Enlarge the wing and tail a little.</p>`],
tr: ['Sade dille Reynolds sayısı', `
<p>Hava, küçük ve yavaş cisimlere daha yapışkan gelir. Reynolds sayısı bunu ölçer: metre ve saniyeyle <code>Re = hız × veter ÷ 0,0000146</code>. Kısa yolu: <code>Re ≈ 19 × km/sa × mm veter</code>.</p>
<ul>
<li><b>50.000 altı</b>: ince kavisli levha, kalın profilden iyidir.</li>
<li><b>50.000–100.000</b>: akış kolay ayrılır. İnce profil kullan ya da hücum kenarına yakın pürüzlü bir bant yapıştır.</li>
<li><b>100.000–300.000</b>: çoğu RC uçak. Normal profiller çalışır.</li>
<li><b>500.000 üstü</b>: büyük ve hızlı modeller. Gerçek uçak verileri geçerli olmaya başlar.</li>
</ul>
<p>Gerçek bir uçağı birebir küçültmek bu yüzden kötü model verir: kanadı küçük boyutta çok daha az verimlidir. Kanat ve kuyruğu biraz büyüt.</p>`] },

{ id: 'htail', g: 'tail', en: ['Horizontal tail and tail volume', `
<p>The horizontal tail works like the feathers on an arrow. Its power depends on its area <i>and</i> its distance from the wing, combined in the <b>tail volume</b>:</p>
<p class="f">Vh = tail area × tail arm ÷ (wing area × mean chord)</p>
<table class="stack"><thead><tr><th>Model</th><th>Vh</th></tr></thead><tbody>
<tr><td>Glider</td><td>0.35 to 0.50</td></tr><tr><td>Sport, 3D</td><td>0.45 to 0.60</td></tr><tr><td>Trainer</td><td>0.50 to 0.70</td></tr></tbody></table>
<p>MIT's basic design rules give 0.30 to 0.60 for well-behaved aircraft of any kind.</p>
<p>The tail arm is measured from the quarter chord of the wing to the quarter chord of the tail. Good arms are 2.5 to 3 mean chords, and 4 to 5 on gliders. Doubling the arm lets you halve the tail area, but the long fuselage adds weight behind the balance point.</p>
<p><b>Shape:</b> aspect ratio 3.5 to 5 with mild taper. Make the elevator 25 to 40% of the chord, and 50% for 3D. A flat, stiff sheet is fine at this size.</p>`],
tr: ['Yatay kuyruk ve kuyruk hacmi', `
<p>Yatay kuyruk, okun tüyleri gibi çalışır. Gücü hem alanına <i>hem de</i> kanada uzaklığına bağlıdır. İkisi <b>kuyruk hacminde</b> birleşir:</p>
<p class="f">Vh = kuyruk alanı × kuyruk kolu ÷ (kanat alanı × ortalama veter)</p>
<table class="stack"><thead><tr><th>Model</th><th>Vh</th></tr></thead><tbody>
<tr><td>Planör</td><td>0,35–0,50</td></tr><tr><td>Spor, 3D</td><td>0,45–0,60</td></tr><tr><td>Eğitim uçağı</td><td>0,50–0,70</td></tr></tbody></table>
<p>MIT'nin temel tasarım kuralları, her tür uslu uçak için 0,30–0,60 verir.</p>
<p>Kuyruk kolu, kanadın çeyrek veterinden kuyruğun çeyrek veterine ölçülür. İyi değer 2,5–3 ortalama veter, planörde 4–5'tir. Kolu iki katına çıkarırsan kuyruk alanını yarıya indirebilirsin, ama uzun gövde denge noktasının gerisine ağırlık ekler.</p>
<p><b>Şekil:</b> açıklık oranı 3,5–5, hafif daralan. İrtifa dümeni veterin %25–40'ı, 3D'de %50'si olsun. Bu boyutta düz ve sert bir levha yeterlidir.</p>`] },

{ id: 'vtail', g: 'tail', en: ['Vertical tail (fin) sizing', `
<p>The fin keeps the nose pointing into the airflow. Its volume uses the wingspan, because long wings are harder to swing back:</p>
<p class="f">Vv = fin area × fin arm ÷ (wing area × wingspan)</p>
<ul>
<li>Trainers and sport planes: 0.035 to 0.05</li>
<li>Gliders: 0.02 to 0.03</li>
<li>Flying wings with swept wings: 0.01 to 0.03</li>
</ul>
<p>The fin arm is measured from the balance point to the quarter chord of the fin.</p>
<p><b>Too small:</b> the tail wags, the nose swings opposite to the ailerons and spins start easily. <b>Too large:</b> the plane turns into every gust and slowly tightens its turns.</p>
<p>Use a height of 1.2 to 1.6 times the average fin chord. The rudder takes 30 to 40% of the chord, or 50% and more for 3D. Two fins should share the total area. Winglets and twin fins sit closer to the balance point on tailless planes, so they need more area than you would guess.</p>
<p>A deep nose or big wheels act like fin area in front and need a larger fin behind. Add 10 to 20% for a tall fuselage.</p>`],
tr: ['Dikey kuyruk boyutlandırma', `
<p>Dikey kuyruk burnu hava akışına dönük tutar. Hacminde kanat açıklığı kullanılır, çünkü uzun kanadı geri çevirmek daha zordur:</p>
<p class="f">Vv = dikey alanı × dikey kolu ÷ (kanat alanı × kanat açıklığı)</p>
<ul>
<li>Eğitim ve spor uçakları: 0,035–0,05</li>
<li>Planörler: 0,02–0,03</li>
<li>Ok açılı uçan kanatlar: 0,01–0,03</li>
</ul>
<p>Dikey kolu, denge noktasından dikeyin çeyrek veterine ölçülür.</p>
<p><b>Çok küçükse:</b> kuyruk sallanır, burun kanatçığın tersine savrulur ve vril kolay başlar. <b>Çok büyükse:</b> uçak her rüzgâra döner ve virajını yavaşça sıkılaştırır.</p>
<p>Yüksekliği ortalama dikey veterinin 1,2–1,6 katı yap. Dümen veterin %30–40'ı, 3D'de %50 ve üstü olsun. İki dikey varsa toplam alanı paylaşırlar. Kuyruksuz uçakta winglet ve çift dikey denge noktasına daha yakındır, bu yüzden tahmin ettiğinden fazla alan ister.</p>
<p>Derin burun veya büyük tekerlekler öndeki dikey alan gibi davranır ve arkada daha büyük dikey gerektirir. Yüksek gövdede %10–20 ekle.</p>`] },

{ id: 'tailtypes', g: 'tail', fig: 'tails', en: ['Tail types compared', `
<table class="stack"><thead><tr><th>Type</th><th>Strong points</th><th>Weak points</th></tr></thead><tbody>
<tr><td>Conventional</td><td>Light, simple, easy to repair</td><td>Stabilizer partly in the wing wake, near the grass</td></tr>
<tr><td>T-tail</td><td>Clean air, clear of grass, a bit more effective</td><td>Fin must be stiff and heavier; very deep stalls can blank the tail</td></tr>
<tr><td>Cruciform</td><td>Middle way between the two</td><td>Awkward joint halfway up the fin</td></tr>
<tr><td>H-tail</td><td>Low overall height; fins act as end plates; good in propeller wash with two motors</td><td>Weight at the stabilizer tips, two rudders to link</td></tr>
<tr><td>V-tail</td><td>Two surfaces instead of three, clear of grass, fast to assemble</td><td>Needs mixing; pitch and yaw share the same travel</td></tr>
<tr><td>Inverted V</td><td>Yaw input helps the bank; joins twin booms neatly around a pusher propeller</td><td>On a single boom the tips hang low</td></tr></tbody></table>
<p>For a first build choose the conventional tail. It is the lightest per unit of stability and gives you three separate controls that are easy to trim.</p>`],
tr: ['Kuyruk tiplerinin karşılaştırması', `
<table class="stack"><thead><tr><th>Tip</th><th>Güçlü yanı</th><th>Zayıf yanı</th></tr></thead><tbody>
<tr><td>Klasik</td><td>Hafif, basit, onarımı kolay</td><td>Yatay kuyruk kısmen kanadın izinde ve otlara yakın</td></tr>
<tr><td>T kuyruk</td><td>Temiz hava, otlardan uzak, biraz daha etkili</td><td>Dikey sert ve ağır olmalı; çok derin stallda kuyruk gölgelenebilir</td></tr>
<tr><td>Haç kuyruk</td><td>İkisinin ortası</td><td>Dikeyin ortasında zahmetli bağlantı</td></tr>
<tr><td>H kuyruk</td><td>Alçak; dikeyler uç plakası olur; çift motorda pervane akımında kalır</td><td>Yatay kuyruk uçlarında ağırlık, bağlanacak iki dümen</td></tr>
<tr><td>V kuyruk</td><td>Üç yerine iki yüzey, otlardan uzak, çabuk takılır</td><td>Miks ister; yunuslama ve sapma aynı hareketi paylaşır</td></tr>
<tr><td>Ters V</td><td>Dümen yatışa yardım eder; itici pervaneli çift kirişi birleştirir</td><td>Tek kirişte uçları alçakta kalır</td></tr></tbody></table>
<p>İlk yapımda klasik kuyruğu seç. Aynı kararlılık için en hafifidir ve ayarı kolay üç ayrı kumanda verir.</p>`] },

{ id: 'fusetypes', g: 'tail', fig: 'bodies', en: ['Fuselages and booms', `
<p>The fuselage has two jobs: hold the parts and hold the tail. You can split those jobs, and the choice is separate from the tail type.</p>
<table class="stack"><thead><tr><th>Type</th><th>Strong points</th><th>Weak points</th></tr></thead><tbody>
<tr><td>Full fuselage</td><td>Strong, roomy, simple to line up</td><td>More material and weight behind the wing</td></tr>
<tr><td>Single boom</td><td>Lightest, little drag, the tube can be bought</td><td>A thin tube bends and twists, so the tail can flutter</td></tr>
<tr><td>Twin boom</td><td>Room for a rear propeller, stiff when the tail joins both booms</td><td>Two tubes, more drag, both must be parallel</td></tr></tbody></table>
<h3>Which tail goes with which</h3>
<ul>
<li><b>Single boom</b> works with every tail: conventional, T, cruciform, H, V and inverted V.</li>
<li><b>Twin boom</b> with a conventional, T or cruciform tail gets one fin on each boom. An H-tail puts the booms at the stabilizer ends. An inverted V joins the two booms at the top.</li>
<li>An upright V does not fit twin booms, because its centre would hang in the air.</li>
</ul>
<h3>Sizing the boom</h3>
<p>The boom length is set by the tail arm, so by the tail volume you want. Start with a carbon tube of about 0.8% of the wingspan, for example 12 mm on a 1500 mm plane. Then hold the pod and push the tail sideways. If it moves easily or twists, go one size up.</p>
<p>With a rear propeller, the distance between the booms must be the propeller diameter plus about 10 mm of air on each side. The designer checks this.</p>`],
tr: ['Gövdeler ve kirişler', `
<p>Gövdenin iki işi vardır: parçaları taşımak ve kuyruğu taşımak. Bu işler ayrılabilir ve bu seçim kuyruk tipinden bağımsızdır.</p>
<table class="stack"><thead><tr><th>Tip</th><th>Güçlü yanı</th><th>Zayıf yanı</th></tr></thead><tbody>
<tr><td>Tam gövde</td><td>Sağlam, geniş, hizalaması kolay</td><td>Kanadın arkasında daha çok malzeme ve ağırlık</td></tr>
<tr><td>Tek kiriş</td><td>En hafifi, az sürükler, boru hazır alınır</td><td>İnce boru esner ve burulur; kuyruk titreşebilir</td></tr>
<tr><td>Çift kiriş</td><td>Arka pervaneye yer, kuyruk iki kirişi birleştirince sert</td><td>İki boru, daha çok sürükleme, ikisi paralel olmalı</td></tr></tbody></table>
<h3>Hangi kuyruk hangisiyle?</h3>
<ul>
<li><b>Tek kiriş</b> her kuyrukla çalışır: klasik, T, haç, H, V ve ters V.</li>
<li><b>Çift kiriş</b>, klasik, T veya haç kuyrukta her kirişte bir dikey taşır. H kuyrukta kirişler yatay kuyruğun uçlarına gelir. Ters V iki kirişi üstte birleştirir.</li>
<li>Düz V çift kirişe uymaz, çünkü ortası boşta kalır.</li>
</ul>
<h3>Kiriş ölçüsü</h3>
<p>Kirişin uzunluğunu kuyruk kolu, yani istediğin kuyruk hacmi belirler. Kanat açıklığının yaklaşık %0,8'i çapında karbon boruyla başla; 1500 mm uçakta 12 mm. Sonra kısa gövdeyi tutup kuyruğu yana it. Kolay oynuyor veya burkuluyorsa bir boy kalınına geç.</p>
<p>Arka pervanede kirişler arası mesafe, pervane çapı artı her yanda yaklaşık 10 mm boşluk olmalıdır. Tasarımcı bunu kontrol eder.</p>`] },

{ id: 'vtails', g: 'tail', fig: 'vtail', en: ['V-tails in detail', `
<p>A V-tail replaces three surfaces with two. Each panel pushes at right angles to itself, so part of the force controls pitch and part controls yaw.</p>
<h3>Sizing</h3>
<p>Size a normal tail first, then convert:</p>
<p class="f">total V area = horizontal area + fin area<br>angle from horizontal = atan( √(fin area ÷ horizontal area) )</p>
<p>With a fin of half the horizontal area this gives 35°. The two panels together need as much area as the tail they replace. The old claim that V-tails save a lot of area does not hold, but they save one joint and a little drag.</p>
<h3>Working backwards</h3>
<p>A V-tail of total area S at angle Γ gives <code>S × cos²Γ</code> of horizontal tail and <code>S × sin²Γ</code> of fin. The designer does this for you.</p>
<h3>Setup</h3>
<ul>
<li>Use the <b>V-tail mix</b> in your transmitter, with one servo per panel.</li>
<li>Pull up: both surfaces go up. Rudder right: both trailing edges move right, so the right one goes down and the left one up.</li>
<li>Limit the throws so that full elevator and full rudder together do not hit the end of travel.</li>
<li>On an <b>inverted V</b> the rudder part is reversed. Check this on the bench.</li>
</ul>
<p>Moving a right-way-up V-tail as rudder rolls the plane slightly the wrong way. On gliders with dihedral you will not notice.</p>`],
tr: ['V kuyruk ayrıntıları', `
<p>V kuyruk, üç yüzeyin yerine iki yüzey koyar. Her panel kendine dik yönde kuvvet üretir; bunun bir kısmı yunuslamayı, bir kısmı sapmayı kontrol eder.</p>
<h3>Boyutlandırma</h3>
<p>Önce normal kuyruğu boyutlandır, sonra dönüştür:</p>
<p class="f">toplam V alanı = yatay alan + dikey alan<br>yatayla açı = atan( √(dikey alan ÷ yatay alan) )</p>
<p>Dikey, yatayın yarısı kadarsa açı 35° çıkar. İki panelin toplamı, yerine geçtiği kuyruk kadar alan ister. V kuyruğun çok alan kazandırdığı iddiası doğru değildir; ama bir bağlantı ve biraz sürükleme kazandırır.</p>
<h3>Tersten hesap</h3>
<p>Toplam alanı S, açısı Γ olan V kuyruk <code>S × cos²Γ</code> yatay ve <code>S × sin²Γ</code> dikey verir. Tasarımcı bunu senin için yapar.</p>
<h3>Ayar</h3>
<ul>
<li>Kumandanda <b>V-tail miksini</b> kullan; her panele bir servo.</li>
<li>Yukarı çekince iki yüzey de yukarı kalkar. Sağ dümende iki firar kenarı da sağa gider: sağdaki aşağı, soldaki yukarı.</li>
<li>Tam irtifa ve tam dümen birlikte verildiğinde servo sonuna dayanmasın diye hareketleri sınırla.</li>
<li><b>Ters V</b>'de dümen kısmı terstir. Masada kontrol et.</li>
</ul>
<p>Düz V kuyruğu dümen olarak oynatmak uçağı hafifçe ters yöne yatırır. Dihedralli planörlerde bunu fark etmezsin.</p>`] },

{ id: 'flyingwing', g: 'tail', fig: 'fwing', en: ['Flying wings', `
<p>With no tail, the wing must balance itself. There are two ways:</p>
<ul>
<li><b>Swept wing with washout.</b> The tips sit behind the balance point and are twisted down, so they act as the tail. This is the usual FPV wing.</li>
<li><b>Plank.</b> No sweep, so a strongly <b>reflexed airfoil</b> must hold the nose up by itself.</li>
</ul>
<h3>Good starting numbers</h3>
<ul>
<li>Sweep 20 to 30° at the quarter chord, taper 0.5 to 0.7, aspect ratio 4.5 to 6.</li>
<li>Reflexed airfoil such as MH 45 or MH 60, with 1 to 4° of washout.</li>
<li>Stability margin 5 to 10%. The CG window is narrow: on a 220 mm chord, 1% is only 2 mm. Measure carefully.</li>
</ul>
<h3>How much twist?</h3>
<p>The designer uses the Panknin formula:</p>
<p class="f">twist = (CL × margin − Cm) ÷ (0.000014 × AR^1.43 × sweep°)</p>
<p>More sweep, a higher aspect ratio or a reflexed airfoil all reduce the twist. CL is the lift coefficient at your normal flying speed.</p>
<h3>Controls and launch</h3>
<p>Elevons do both elevator and aileron. Start with 2 to 3 mm of up trim and small throws, because the short pitch arm makes wings sensitive. Launch with firm, level throws, and with a pusher propeller keep your hand clear: throttle up only after release.</p>`],
tr: ['Uçan kanatlar', `
<p>Kuyruk olmayınca kanat kendini dengelemek zorundadır. İki yolu vardır:</p>
<ul>
<li><b>Ok açılı ve washoutlu kanat.</b> Uçlar denge noktasının gerisindedir ve aşağı burulur; kuyruk görevi görürler. Yaygın FPV kanadı budur.</li>
<li><b>Plank (düz kalas).</b> Ok açısı yoktur; burnu güçlü <b>refleksli profil</b> tek başına tutar.</li>
</ul>
<h3>İyi başlangıç değerleri</h3>
<ul>
<li>Çeyrek veterde 20–30° ok açısı, 0,5–0,7 daralma, 4,5–6 açıklık oranı.</li>
<li>MH 45 veya MH 60 gibi refleksli profil ve 1–4° washout.</li>
<li>%5–10 kararlılık payı. CG aralığı dardır: 220 mm veterde %1 yalnızca 2 mm'dir. Dikkatli ölç.</li>
</ul>
<h3>Ne kadar burulma?</h3>
<p>Tasarımcı Panknin formülünü kullanır:</p>
<p class="f">burulma = (CL × pay − Cm) ÷ (0,000014 × AR^1,43 × ok açısı°)</p>
<p>Daha çok ok açısı, daha yüksek açıklık oranı veya refleksli profil burulmayı azaltır. CL, normal uçuş hızındaki kaldırma katsayısıdır.</p>
<h3>Kumanda ve atış</h3>
<p>Elevonlar hem irtifa hem kanatçık görevi yapar. 2–3 mm yukarı trim ve küçük hareketlerle başla; yunuslama kolu kısa olduğundan kanat hassastır. Sert ve düz at. Arkada pervane varsa elini uzak tut: gazı ancak bıraktıktan sonra ver.</p>`] },

{ id: 'delta', g: 'tail', en: ['Deltas', `
<p>A delta is a triangular flying wing with a very low aspect ratio. It is the simplest strong airframe you can cut from one sheet of foam.</p>
<ul>
<li><b>It hardly stalls.</b> At high angles, vortices along the leading edge keep the air attached. It mushes down with the nose up and does not drop a wing.</li>
<li><b>It costs power.</b> Slow, nose-up flight makes a lot of drag. Plan a thrust to weight of 1 or more.</li>
<li><b>Balance</b> is close to the quarter point of the mean chord, usually 5 to 10% ahead of the neutral point. On a pure triangle that is 43 to 47% of the root chord behind the nose of the wing: always use the calculated figure.</li>
<li><b>Fins:</b> one large centre fin or two on the wing. The arm is short, so make them bigger than they look right.</li>
<li><b>Elevons</b> along most of the trailing edge, 12 to 18% of the root chord, with a few millimetres of up trim.</li>
</ul>
<p>Deltas suit small, quick models that take a beating. They glide poorly, so keep some battery for landing.</p>`],
tr: ['Delta kanatlar', `
<p>Delta, açıklık oranı çok düşük üçgen bir uçan kanattır. Tek bir köpük levhadan kesilebilecek en basit sağlam gövdedir.</p>
<ul>
<li><b>Zor stall olur.</b> Yüksek açıda hücum kenarındaki girdaplar havayı yapışık tutar. Burnu yukarıda çöker, kanat düşürmez.</li>
<li><b>Güç ister.</b> Yavaş ve burun yukarı uçuş çok sürükler. İtki/ağırlık oranını 1 ve üzeri planla.</li>
<li><b>Denge noktası</b> ortalama veterin çeyreğine yakındır, genelde nötr noktanın %5–10 önündedir. Tam üçgende bu, kanadın burnundan kök veterin %43–47'si kadar geridedir: her zaman hesaplanan değeri kullan.</li>
<li><b>Dikey:</b> büyük tek orta dikey ya da kanat üstünde iki dikey. Kol kısadır; gözüne doğru gelenden büyük yap.</li>
<li><b>Elevonlar</b> firar kenarının çoğu boyunca, kök veterin %12–18'i, birkaç milimetre yukarı trimli.</li>
</ul>
<p>Delta, darbeye dayanıklı küçük ve atak modellere uygundur. Kötü süzülür; iniş için batarya payı bırak.</p>`] },

{ id: 'canard', g: 'tail', en: ['Canards', `
<p>On a canard the small surface is in front and <i>lifts</i>, so both surfaces carry the plane. It looks great and is harder to get right.</p>
<h3>The golden rule</h3>
<p><b>The front wing must stall first.</b> Then the nose drops gently and the plane recovers. If the main wing stalls first the nose pitches up violently. To make sure, the canard must carry more weight per area than the main wing, which means keeping the balance point well forward. The designer checks this for you.</p>
<ul>
<li>Canard area 15 to 25% of the wing, with a high aspect ratio (6 or more).</li>
<li>Stability margin 10 to 20%, more than on a normal plane.</li>
<li>Set the canard 2 to 3° more nose up than the main wing.</li>
<li>The balance point sits near or <i>ahead</i> of the main wing root leading edge. That is correct.</li>
<li>Fins go on the wing tips or behind the wing. The arm is short, so make them generous.</li>
</ul>
<p>Because the wing can never reach its full lift, a canard lands faster than a normal plane of the same size. Build it as a second or third project.</p>`],
tr: ['Kanardlar', `
<p>Kanardda küçük yüzey öndedir ve <i>kaldırma üretir</i>; uçağı iki yüzey birlikte taşır. Görünüşü harikadır, doğru yapması zordur.</p>
<h3>Altın kural</h3>
<p><b>Önce ön kanat stall olmalıdır.</b> Böylece burun yumuşakça düşer ve uçak toparlar. Önce ana kanat stall olursa burun şiddetle kalkar. Bunun için kanard, birim alanda ana kanattan daha çok yük taşımalıdır; yani denge noktası iyice önde olmalıdır. Tasarımcı bunu denetler.</p>
<ul>
<li>Kanard alanı kanadın %15–25'i, açıklık oranı yüksek (6 ve üstü).</li>
<li>Kararlılık payı %10–20, normal uçaktan fazla.</li>
<li>Kanardı ana kanattan 2–3° daha burun yukarı tak.</li>
<li>Denge noktası ana kanat kökü hücum kenarına yakın ya da onun <i>önündedir</i>. Bu doğrudur.</li>
<li>Dikeyler kanat ucuna ya da kanadın arkasına konur. Kol kısa olduğundan cömert boyutlandır.</li>
</ul>
<p>Ana kanat hiçbir zaman tam kaldırmasına ulaşamadığından kanard, aynı boydaki normal uçaktan hızlı iner. İkinci veya üçüncü projen olsun.</p>`] },

{ id: 'controls', g: 'build', en: ['Control surfaces and throws', `
<table class="stack"><thead><tr><th>Surface</th><th>Width</th><th>Length</th><th>First-flight throw</th></tr></thead><tbody>
<tr><td>Aileron</td><td>20 to 25% of chord</td><td>40 to 60% of half span</td><td>12 to 15°</td></tr>
<tr><td>Elevator</td><td>25 to 40% of tail</td><td>Full span</td><td>12 to 15°</td></tr>
<tr><td>Rudder</td><td>30 to 40% of fin</td><td>Full height</td><td>20 to 25°</td></tr>
<tr><td>Elevon</td><td>18 to 25% of chord</td><td>50 to 70% of half span</td><td>12 to 15° in total</td></tr>
<tr><td>Flap</td><td>20 to 25% of chord</td><td>Inner 40 to 50%</td><td>15° takeoff, 40° landing</td></tr></tbody></table>
<h3>Setting up</h3>
<ul>
<li><b>Expo</b> of 25 to 35% softens the stick around the centre.</li>
<li><b>Dual rates:</b> set a low rate at 60%, and take off on the rate you have tested.</li>
<li><b>Differential:</b> let ailerons go up about twice as far as they go down. It stops the nose swinging the wrong way, mostly on long wings and flat-bottom airfoils.</li>
<li>Push rods must not flex. No slop in the hinges: loose surfaces can flutter and tear off at speed.</li>
</ul>
<h3>Direction check, standing behind the plane</h3>
<p>Right stick: right aileron up. Pull stick: elevator up. Right rudder: trailing edge right. Do it before every flight.</p>`],
tr: ['Kumanda yüzeyleri ve hareketleri', `
<table class="stack"><thead><tr><th>Yüzey</th><th>Genişlik</th><th>Uzunluk</th><th>İlk uçuş hareketi</th></tr></thead><tbody>
<tr><td>Kanatçık</td><td>Veterin %20–25'i</td><td>Yarım açıklığın %40–60'ı</td><td>12–15°</td></tr>
<tr><td>İrtifa</td><td>Kuyruğun %25–40'ı</td><td>Tam açıklık</td><td>12–15°</td></tr>
<tr><td>Dümen</td><td>Dikeyin %30–40'ı</td><td>Tam yükseklik</td><td>20–25°</td></tr>
<tr><td>Elevon</td><td>Veterin %18–25'i</td><td>Yarım açıklığın %50–70'i</td><td>Toplam 12–15°</td></tr>
<tr><td>Flap</td><td>Veterin %20–25'i</td><td>İç %40–50</td><td>Kalkış 15°, iniş 40°</td></tr></tbody></table>
<h3>Ayar</h3>
<ul>
<li>%25–35 <b>expo</b>, kumanda kolunu orta bölgede yumuşatır.</li>
<li><b>Dual rate:</b> düşük oranı %60 yap ve denediğin oranla kalk.</li>
<li><b>Diferansiyel:</b> kanatçık yukarı, aşağının yaklaşık iki katı gitsin. Burnun ters yöne savrulmasını önler; en çok uzun kanat ve altı düz profilde gerekir.</li>
<li>İtme çubukları esnememeli. Menteşede boşluk olmasın: gevşek yüzey hızda titreşip (flutter) kopabilir.</li>
</ul>
<h3>Yön kontrolü, uçağın arkasında durarak</h3>
<p>Kol sağa: sağ kanatçık yukarı. Kolu çek: irtifa yukarı. Sağ dümen: firar kenarı sağa. Her uçuştan önce yap.</p>`] },

{ id: 'power', g: 'build', en: ['Motor, propeller and KV', `
<h3>How much thrust?</h3>
<table class="stack"><thead><tr><th>Thrust ÷ weight</th><th>Result</th></tr></thead><tbody>
<tr><td>0.3 to 0.5</td><td>Powered glider, gentle climb</td></tr><tr><td>0.6 to 0.9</td><td>Trainer, FPV cruiser</td></tr><tr><td>1.0 to 1.3</td><td>Sport, loops from level flight</td></tr><tr><td>1.5 and up</td><td>3D, hovering</td></tr></tbody></table>
<h3>Reading a propeller: 10×6</h3>
<p>10 is the diameter, 6 is the pitch, both in inches. Diameter makes thrust, pitch makes speed. <b>Pitch speed</b> (rpm × pitch) should be 2 to 3 times the stall speed. Big, slow propellers are more efficient than small, fast ones.</p>
<h3>KV</h3>
<p>KV is rpm per volt without load. It is not a power rating. Under load expect about 75 to 80% of KV × volts. A bigger propeller needs a lower KV. Too much KV with a big propeller burns the motor.</p>
<h3>Matching parts</h3>
<ol><li>Choose thrust from the table.</li><li>Choose the largest propeller that clears the ground and the airframe.</li><li>Find a motor whose thrust table lists that propeller at your battery voltage.</li><li>Pick an ESC rated 25 to 30% above the maximum current.</li><li>Measure the real current with a wattmeter before flying.</li></ol>
<p>Tilt the motor 1 to 3° down and 1 to 2° right to cancel the pull of the propeller on front-motor planes.</p>`],
tr: ['Motor, pervane ve KV', `
<h3>Ne kadar itki?</h3>
<table class="stack"><thead><tr><th>İtki ÷ ağırlık</th><th>Sonuç</th></tr></thead><tbody>
<tr><td>0,3–0,5</td><td>Motorlu planör, yumuşak tırmanış</td></tr><tr><td>0,6–0,9</td><td>Eğitim uçağı, FPV gezgini</td></tr><tr><td>1,0–1,3</td><td>Spor, düz uçuştan takla</td></tr><tr><td>1,5 ve üstü</td><td>3D, havada asılı kalma</td></tr></tbody></table>
<h3>Pervane okumak: 10×6</h3>
<p>10 çap, 6 hatvedir; ikisi de inçtir. Çap itki, hatve hız verir. <b>Hatve hızı</b> (devir × hatve), stall hızının 2–3 katı olmalıdır. Büyük ve yavaş pervane, küçük ve hızlı olandan verimlidir.</p>
<h3>KV</h3>
<p>KV, yüksüz durumda volt başına devirdir. Güç değeri değildir. Yük altında KV × voltun %75–80'ini bekle. Büyük pervane düşük KV ister. Büyük pervaneyle yüksek KV motoru yakar.</p>
<h3>Parçaları eşleştirme</h3>
<ol><li>İtkiyi tablodan seç.</li><li>Yere ve gövdeye değmeyen en büyük pervaneyi seç.</li><li>İtki tablosunda o pervane ve batarya voltajı bulunan bir motor bul.</li><li>Azami akımın %25–30 üstünde ESC seç.</li><li>Uçmadan önce gerçek akımı wattmetreyle ölç.</li></ol>
<p>Önden motorlu uçaklarda pervanenin çekme etkisini gidermek için motoru 1–3° aşağı ve 1–2° sağa çevir.</p>`] },

{ id: 'battery', g: 'build', en: ['Batteries and safety', `
<ul>
<li><b>S</b> is the number of cells. Each is 3.7 V nominal, 4.2 V full, and should not go below 3.5 V in use.</li>
<li><b>mAh</b> is capacity. 2200 mAh gives 2.2 A for an hour, or 22 A for 6 minutes.</li>
<li><b>C-rating</b> is how hard you can pull: 2200 mAh at 30C is 66 A on paper. Treat the label as optimistic and stay under half to two thirds.</li>
</ul>
<h3>Picking a size</h3>
<p>The pack is normally 15 to 25% of the total weight. A heavier battery needs more speed to carry it, so doubling capacity does not double flight time. Set your timer to use 80% of the capacity.</p>
<h3>Safety</h3>
<ul>
<li>Use a balance charger, on a non-flammable surface, and stay with it.</li>
<li>Charge at 1C: 2.2 A for a 2200 mAh pack.</li>
<li>Store at about 3.8 V per cell.</li>
<li>Do not use puffed, dented or punctured packs. Recycle them.</li>
<li>Take the propeller off when working on the plane with the battery connected.</li>
</ul>`],
tr: ['Bataryalar ve güvenlik', `
<ul>
<li><b>S</b> hücre sayısıdır. Her biri nominal 3,7 V, doluyken 4,2 V'tur ve kullanımda 3,5 V altına inmemelidir.</li>
<li><b>mAh</b> kapasitedir. 2200 mAh bir saat 2,2 A, 6 dakika 22 A verir.</li>
<li><b>C değeri</b> ne kadar akım çekebileceğindir: 2200 mAh ve 30C kâğıt üzerinde 66 A eder. Etiketi iyimser say, yarısı ile üçte ikisi arasında kal.</li>
</ul>
<h3>Boyut seçimi</h3>
<p>Batarya genelde toplam ağırlığın %15–25'idir. Ağır batarya taşınmak için daha çok hız ister; kapasiteyi iki katına çıkarmak süreyi iki katına çıkarmaz. Zamanlayıcını kapasitenin %80'ine göre kur.</p>
<h3>Güvenlik</h3>
<ul>
<li>Balanslı şarj aleti kullan, yanmaz yüzeyde şarj et ve başından ayrılma.</li>
<li>1C ile şarj et: 2200 mAh için 2,2 A.</li>
<li>Hücre başına yaklaşık 3,8 V'ta sakla.</li>
<li>Şişmiş, ezilmiş veya delinmiş bataryayı kullanma. Geri dönüşüme ver.</li>
<li>Batarya bağlıyken uçakta çalışacaksan pervaneyi sök.</li>
</ul>`] },

{ id: 'balance', g: 'build', en: ['Weight budget and balancing', `
<p>A typical electric model splits its weight like this: airframe 40 to 50%, battery 15 to 25%, motor and ESC 10 to 18%, radio and servos 5 to 10%.</p>
<h3>Placing the parts</h3>
<p>Each part turns the plane around the balance point with <i>weight × distance</i>. Ten grams at the tail, 600 mm behind, need 40 g at 150 mm in front. So <b>keep the tail light</b>: it saves four times its weight up front.</p>
<ol>
<li>Finish the airframe and fit everything except the battery.</li>
<li>Mark the balance point on both sides under the wing.</li>
<li>Rest the plane on two fingertips at the marks. Turn low-wing models upside down.</li>
<li>Slide the battery until the plane hangs level or slightly nose down, and mark its place.</li>
<li>Only if the battery runs out of room, add lead at the very end of the nose or tail.</li>
</ol>
<p>Balance it sideways as well: hold it at the nose and the tail and add a small weight to the lighter wing tip.</p>
<p>In the designer, open <i>Where to put the parts</i>, type your real weights and it finds the battery position.</p>`],
tr: ['Ağırlık bütçesi ve dengeleme', `
<p>Tipik elektrikli modelde ağırlık şöyle dağılır: gövde ve kanat %40–50, batarya %15–25, motor ve ESC %10–18, alıcı ve servolar %5–10.</p>
<h3>Parçaları yerleştirme</h3>
<p>Her parça uçağı denge noktası çevresinde <i>ağırlık × mesafe</i> kadar çevirir. Kuyrukta 600 mm gerideki 10 gram, önde 150 mm'de 40 gram ister. Bu yüzden <b>kuyruğu hafif tut</b>: önde dört katı ağırlık kazandırır.</p>
<ol>
<li>Gövdeyi bitir, batarya dışında her şeyi tak.</li>
<li>Denge noktasını kanadın altında iki yana işaretle.</li>
<li>Uçağı işaretlerden iki parmak ucunda tut. Alt kanatlı modeli ters çevir.</li>
<li>Uçak düz ya da hafif burun aşağı durana kadar bataryayı kaydır, yerini işaretle.</li>
<li>Yalnızca bataryaya yer kalmazsa burnun veya kuyruğun en ucuna kurşun ekle.</li>
</ol>
<p>Yanal dengeye de bak: burnundan ve kuyruğundan tut, hafif kalan kanat ucuna küçük bir ağırlık ekle.</p>
<p>Tasarımcıda <i>Parçaları nereye koymalı?</i> bölümüne gerçek ağırlıkları yaz; batarya konumunu bulur.</p>`] },

{ id: 'materials', g: 'build', en: ['Materials and building', `
<table class="stack"><thead><tr><th>Material</th><th>Good for</th><th>Mind</th></tr></thead><tbody>
<tr><td>Foam board</td><td>First builds up to 1.5 m, cheap, hot glue</td><td>Paper hates water</td></tr>
<tr><td>Depron, EPP</td><td>Light park flyers; EPP bounces</td><td>Needs carbon for stiffness</td></tr>
<tr><td>Hot-wired foam</td><td>Accurate wings, flying wings</td><td>Needs a cutter and tape or laminate</td></tr>
<tr><td>Balsa and ply</td><td>Best strength for weight</td><td>Takes time</td></tr>
<tr><td>3D print (LW-PLA)</td><td>Exact shapes, no jigs</td><td>Heavy, softens in a hot car</td></tr></tbody></table>
<h3>Spars</h3>
<p>The spar carries the bending load, most of all at the root. As a rough guide for foam wings: up to 1 m span a 6 mm carbon tube, 1 to 1.5 m an 8 mm tube, 1.5 to 2 m a 10 to 12 mm tube or a wooden box spar. Place it at 25 to 35% of the chord. Test the finished wing by lifting the plane, loaded with its own weight in extra ballast, by the wing tips.</p>
<h3>Straightness</h3>
<p>A warped wing causes more trouble than a wrong airfoil. Build on a flat table and compare both sides from behind.</p>`],
tr: ['Malzeme ve yapım', `
<table class="stack"><thead><tr><th>Malzeme</th><th>Neye uygun</th><th>Dikkat</th></tr></thead><tbody>
<tr><td>Fotoblok</td><td>1,5 m'ye kadar ilk yapımlar; ucuz, sıcak silikonla yapışır</td><td>Kâğıdı suyu sevmez</td></tr>
<tr><td>Depron, EPP</td><td>Hafif park uçakları; EPP darbede esner</td><td>Sertlik için karbon ister</td></tr>
<tr><td>Sıcak telle kesilmiş köpük</td><td>Hassas kanat, uçan kanat</td><td>Kesici ve bant veya laminasyon gerekir</td></tr>
<tr><td>Balsa ve kontrplak</td><td>Ağırlığına göre en sağlamı</td><td>Zaman alır</td></tr>
<tr><td>3B baskı (LW-PLA)</td><td>Kesin şekil, kalıp gerekmez</td><td>Ağırdır, sıcak arabada yumuşar</td></tr></tbody></table>
<h3>Lonjeron</h3>
<p>Eğilme yükünü lonjeron taşır, en çok da kökte. Köpük kanat için kaba kılavuz: 1 m'ye kadar 6 mm karbon boru, 1–1,5 m için 8 mm, 1,5–2 m için 10–12 mm boru ya da ahşap kutu lonjeron. Veterin %25–35'ine yerleştir. Biten kanadı test etmek için uçağa kendi ağırlığı kadar ek yük koy ve kanat uçlarından kaldır.</p>
<h3>Düzgünlük</h3>
<p>Burulmuş kanat, yanlış profilden daha çok sorun çıkarır. Düz masada yap ve iki tarafı arkadan bakarak karşılaştır.</p>`] },

{ id: 'firstflight', g: 'fly', en: ['First flight checklist', `
<h3>At home</h3>
<ul><li>Balance point checked with the battery in.</li><li>Every surface moves the right way and returns to centre.</li><li>Wing and tail look parallel from behind; no warps.</li><li>Motor turns the right way and air blows backwards.</li><li>Failsafe set to motor off.</li></ul>
<h3>Rules</h3>
<p>Check what applies where you live: registration, weight limits, maximum height, distance from airports and people. In Türkiye look at SHGM, in the EU at EASA and your national authority, in the US at the FAA. A flying club is the easiest legal place, and members will gladly check your plane.</p>
<h3>At the field</h3>
<ul><li>Wind below 10 km/h, open grass, nobody downwind.</li><li>Range check with the motor running.</li><li>Launch into the wind, level, at a brisk jog. Do not throw upwards.</li><li>Climb gently to 30 to 50 m before you touch the trims.</li><li>Trim for level flight at half throttle, then slow down high up to see how it stalls.</li><li>Land into the wind with a little power. Do not stretch the glide by pulling up.</li></ul>
<p><b>If something is wrong:</b> throttle back, level the wings, small inputs. Most first-flight crashes come from pulling too much elevator when slow.</p>`],
tr: ['İlk uçuş kontrol listesi', `
<h3>Evde</h3>
<ul><li>Denge noktası batarya takılıyken kontrol edildi.</li><li>Her yüzey doğru yöne gidiyor ve ortaya dönüyor.</li><li>Kanat ve kuyruk arkadan paralel görünüyor, burulma yok.</li><li>Motor doğru yönde dönüyor, hava geriye üflüyor.</li><li>Failsafe motoru kapatacak şekilde ayarlı.</li></ul>
<h3>Kurallar</h3>
<p>Bulunduğun yerde geçerli olanı öğren: kayıt, ağırlık sınırı, azami yükseklik, havalimanına ve insanlara mesafe. Türkiye'de SHGM'ye, AB'de EASA'ya ve ulusal otoriteye, ABD'de FAA'ya bak. En kolay yasal yer bir model uçak kulübüdür; üyeler uçağını seve seve kontrol eder.</p>
<h3>Sahada</h3>
<ul><li>Rüzgâr 10 km/sa altında, açık çimen, rüzgâr altında kimse yok.</li><li>Motor çalışırken menzil testi.</li><li>Rüzgâra karşı, düz ve hızlı adımla at. Yukarı doğru fırlatma.</li><li>Trimlere dokunmadan önce 30–50 m'ye yumuşak tırman.</li><li>Yarım gazda düz uçuşa trim yap, sonra yüksekte yavaşlayıp nasıl stall olduğunu gör.</li><li>Rüzgâra karşı, biraz gazla in. Süzülüşü irtifa çekerek uzatmaya çalışma.</li></ul>
<p><b>Bir şey ters giderse:</b> gazı azalt, kanatları düzelt, küçük kumanda ver. İlk uçuş kırımlarının çoğu, yavaşken fazla irtifa çekmekten olur.</p>`] },

{ id: 'trouble', g: 'fly', en: ['Problems and cures', `
<table class="stack"><thead><tr><th>What you see</th><th>Likely cause</th><th>Try</th></tr></thead><tbody>
<tr><td>Porpoising, twitchy pitch</td><td>Tail heavy, too much elevator throw</td><td>Battery forward, less throw, more expo</td></tr>
<tr><td>Needs lots of up elevator</td><td>Nose heavy</td><td>Battery back 5 mm at a time</td></tr>
<tr><td>Balloons up when you add power</td><td>Motor points too high, too much wing angle</td><td>1 to 2° more down thrust</td></tr>
<tr><td>Drops a wing when slow</td><td>Tip stall, warp, narrow tips</td><td>Washout, straighten the wing, land faster</td></tr>
<tr><td>Tail wags, rocks side to side (Dutch roll)</td><td>Fin too small for the dihedral</td><td>Bigger fin or less dihedral</td></tr>
<tr><td>Turns tighten by themselves (spiral)</td><td>Big fin, little dihedral</td><td>Normal if slow; add dihedral if strong</td></tr>
<tr><td>Nose swings away from the turn</td><td>Adverse yaw</td><td>Aileron differential, mix in rudder</td></tr>
<tr><td>Always rolls left on launch</td><td>Propeller torque, heavy wing tip</td><td>Launch faster with less throttle, right thrust</td></tr>
<tr><td>Buzzing at speed</td><td>Flutter</td><td>Slow down at once; stiffen the linkage, remove slop</td></tr>
<tr><td>Flying wing tumbles at launch</td><td>Balance too far back, no up trim</td><td>CG forward, 2 to 3 mm up elevon</td></tr></tbody></table>
<p>Change one thing at a time and write it down.</p>`],
tr: ['Sorunlar ve çözümleri', `
<table class="stack"><thead><tr><th>Belirti</th><th>Olası neden</th><th>Dene</th></tr></thead><tbody>
<tr><td>Yunus gibi dalgalanma, sinirli yunuslama</td><td>Kuyruk ağır, fazla irtifa hareketi</td><td>Bataryayı öne al, hareketi azalt, expo artır</td></tr>
<tr><td>Sürekli yukarı irtifa istiyor</td><td>Burun ağır</td><td>Bataryayı 5'er mm geri al</td></tr>
<tr><td>Gaz verince yükseliyor</td><td>Motor fazla yukarı bakıyor, kanat açısı büyük</td><td>1–2° aşağı itki açısı</td></tr>
<tr><td>Yavaşken kanat düşürüyor</td><td>Uç stall, burulma, dar uçlar</td><td>Washout, kanadı düzelt, daha hızlı in</td></tr>
<tr><td>Kuyruk sallanıyor, yalpalıyor (Dutch roll)</td><td>Dihedrale göre dikey küçük</td><td>Büyük dikey ya da az dihedral</td></tr>
<tr><td>Viraj kendiliğinden sıkılaşıyor (spiral)</td><td>Büyük dikey, az dihedral</td><td>Yavaşsa normal; güçlüyse dihedral ekle</td></tr>
<tr><td>Burun dönüşün tersine savruluyor</td><td>Ters sapma</td><td>Kanatçık diferansiyeli, dümen miksi</td></tr>
<tr><td>Atışta hep sola yatıyor</td><td>Pervane torku, ağır kanat ucu</td><td>Daha hızlı at, az gaz ver, sağ itki açısı</td></tr>
<tr><td>Hızda vızıltı</td><td>Flutter (titreşim)</td><td>Hemen yavaşla; bağlantıyı sertleştir, boşluğu gider</td></tr>
<tr><td>Uçan kanat atışta takla atıyor</td><td>Denge noktası geride, yukarı trim yok</td><td>CG'yi öne al, 2–3 mm yukarı elevon</td></tr></tbody></table>
<p>Her seferinde tek şeyi değiştir ve not al.</p>`] },

{ id: 'formulas', g: 'ref', en: ['Formulas and limits of this tool', `
<h3>Two modes</h3>
<p>With <b>Proven formulas only</b> ticked, the designer uses published formulas with cautious values and hides everything it would have to estimate.</p>
<ul>
<li>Areas, mean chord, tail volumes, V-tail split, wing loading: geometry and definitions.</li>
<li>Neutral point with a tail: <code>x = x(c/4) + η × (1 + 2/AR) ÷ (1 + 2/ARh) × (1 − 4/(AR + 2)) × Vh × c</code>. This is formula 5 in MIT's <i>Basic Aircraft Design Rules</i>, multiplied by a tail efficiency η of 0.8, or 0.9 for a T-tail.</li>
<li>Neutral point without a tail: the quarter point of the mean chord.</li>
<li>Canard: average of both quarter chords weighted by area, with the canard counted 1.4 times. That factor is a cautious rule, not a textbook formula.</li>
<li>Stall speed: <code>√(2W ÷ (ρ S CLmax))</code> with a CLmax you can set. It starts at 0.8 or lower, depending on the airfoil and layout, so the real plane should stall slower than shown.</li>
<li>Twist: Panknin. Spiral stability: B from the MIT notes, using only the real dihedral.</li>
<li>The nose length and fuselage do not move the CG target in this mode.</li>
</ul>
<p>Compared with rcplanes.online, the neutral point agreed within 1% of the mean chord on five planes with tails and was 2 to 3% further forward on four canards. Compared with a separate vortex-lattice solver it was usually 0 to 20% further forward, which is the safe side. On flying wings it was up to 1.3% behind, so keep at least a 5% margin there.</p>
<h3>What the detailed mode uses</h3>
<ul>
<li>Wing and tail areas, mean chord and quarter-chord point: exact for straight-edged panels.</li>
<li>Lift slope: Helmbold and DATCOM formula, valid from deltas to gliders.</li>
<li>Tail volumes: <code>Vh = Sh·lh ÷ (S·c)</code> and <code>Vv = Sv·lv ÷ (S·b)</code>. lh runs from wing quarter chord to tail quarter chord, lv from the balance point to the fin quarter chord. Some books measure both from the balance point, which changes Vh by a few percent.</li>
<li>V-tail: horizontal area <code>S·cos²Γ</code>, vertical area <code>S·sin²Γ</code>.</li>
<li>Neutral point: wing and tail weighted by lift slope and area, with DATCOM downwash and a fuselage correction (Gilruth). A T-tail counts as 97% effective, others 88 to 93%.</li>
<li>Canard: the main wing loses lift slope in the canard's wake. The surface that reaches its limit first sets the stall speed.</li>
<li>Spiral parameter: <code>B = (lv ÷ b) × (dihedral° ÷ CL)</code>. 5 is neutral. A high wing counts as 2° extra, a low wing as 2° less, and sweep adds a little.</li>
<li>Stall speed: <code>V = √(2W ÷ (ρ S CLmax))</code>, with maximum lift reduced for small Reynolds numbers, sweep and tailless trim.</li>
<li>Drag: airfoil, tail, fuselage, booms and gear added up, plus induced drag.</li>
<li>Propeller: thrust and power coefficients fitted to UIUC wind tunnel tests of APC electric propellers, with the motor turning at 78% of KV × volts. Slow-flyer propellers pull roughly 25 to 40% more thrust at the same speed and need more current.</li>
<li>Flying wing twist: Panknin formula.</li>
<li>Air at sea level, 15 °C. At 1000 m height stall speed rises about 5%.</li>
</ul>
<h3>How it was checked</h3>
<p>The neutral point was compared with a separate vortex-lattice solver on 100 designs covering every layout, tail and fuselage choice here. The typical difference was 2.4% of the mean chord and the largest 6%, mostly on the safe, forward side, because the solver does not know that a real tail works in slowed air. The canard and wing-shape corrections were fitted with that same solver. The Panknin twist agreed within 9% on six wings. Propeller thrust is within 10% and power within 20% of the UIUC measurements for eleven APC propellers. The tail volume, neutral point and spiral definitions follow MIT's <i>Basic Aircraft Design Rules</i>, except that lh starts at the wing quarter chord.</p>
<h3>What to trust</h3>
<p>Balance point: good to a few percent of the chord, so begin at the forward end. Speeds and glide: about 10 to 15%. Thrust and current: about 20%, so measure them. Flight time depends on how you fly.</p>
<h3>What it does not do</h3>
<p>It does not check structural strength, flutter, biplanes, helicopters or multirotors. For a deeper look, take these sizes into XFLR5, which is free.</p>`],
tr: ['Formüller ve aracın sınırları', `
<h3>İki mod</h3>
<p><b>Yalnızca kanıtlanmış formüller</b> işaretliyken tasarımcı yayımlanmış formülleri temkinli değerlerle kullanır, tahmin etmesi gereken her şeyi gizler.</p>
<ul>
<li>Alanlar, ortalama veter, kuyruk hacimleri, V kuyruk karşılığı, kanat yüklemesi: geometri ve tanım.</li>
<li>Kuyruklu uçakta nötr nokta: <code>x = x(c/4) + η × (1 + 2/AR) ÷ (1 + 2/ARh) × (1 − 4/(AR + 2)) × Vh × c</code>. Bu, MIT'nin <i>Basic Aircraft Design Rules</i> notlarındaki 5 numaralı formülün kuyruk verimi η ile çarpılmış halidir: 0,8, T kuyrukta 0,9.</li>
<li>Kuyruksuz uçakta nötr nokta: ortalama veterin çeyrek noktası.</li>
<li>Kanard: iki çeyrek veterin alanla ağırlıklı ortalaması; kanard 1,4 kat sayılır. Bu katsayı temkinli bir kuraldır, ders kitabı formülü değildir.</li>
<li>Stall hızı: <code>√(2W ÷ (ρ S CLmax))</code>. CLmax değerini değiştirebilirsin. Profile ve yerleşime göre 0,8 veya altından başlar; gerçek uçak gösterilenden daha yavaş stall olmalıdır.</li>
<li>Burulma: Panknin. Spiral kararlılık: MIT notlarındaki B, yalnızca gerçek dihedralle.</li>
<li>Bu modda burun uzunluğu ve gövde CG hedefini değiştirmez.</li>
</ul>
<p>Nötr nokta, rcplanes.online ile beş kuyruklu uçakta ortalama veterin %1'i içinde uyuştu, dört kanardda %2–3 daha önde çıktı. Ayrı bir girdap kafesi çözücüsüne göre genellikle %0–20 daha öndeydi; bu güvenli yöndür. Uçan kanatlarda en çok %1,3 gerideydi; bu yüzden orada en az %5 pay bırak.</p>
<h3>Ayrıntılı mod ne kullanıyor?</h3>
<ul>
<li>Kanat ve kuyruk alanı, ortalama veter, çeyrek veter noktası: düz kenarlı paneller için kesindir.</li>
<li>Kaldırma eğimi: Helmbold ve DATCOM formülü; deltadan planöre geçerlidir.</li>
<li>Kuyruk hacimleri: <code>Vh = Sh·lh ÷ (S·c)</code> ve <code>Vv = Sv·lv ÷ (S·b)</code>. lh, kanadın çeyrek veterinden kuyruğun çeyrek veterine; lv, denge noktasından dikeyin çeyrek veterine ölçülür. Bazı kitaplar ikisini de denge noktasından ölçer; bu, Vh değerini birkaç yüzde değiştirir.</li>
<li>V kuyruk: yatay alan <code>S·cos²Γ</code>, dikey alan <code>S·sin²Γ</code>.</li>
<li>Nötr nokta: kaldırma eğimi ve alanla ağırlıklandırılmış kanat ve kuyruk, DATCOM aşağı akımı ve gövde düzeltmesi (Gilruth). T kuyruk %97, diğerleri %88–93 etkili sayılır.</li>
<li>Kanard: ana kanat, kanardın izinde kaldırma eğiminin bir kısmını kaybeder. Stall hızını, sınırına önce ulaşan yüzey belirler.</li>
<li>Spiral parametresi: <code>B = (lv ÷ b) × (dihedral° ÷ CL)</code>. Nötr değer 5'tir. Üst kanat 2° fazla, alt kanat 2° eksik sayılır; ok açısı da biraz ekler.</li>
<li>Stall hızı: <code>V = √(2W ÷ (ρ S CLmax))</code>; azami kaldırma düşük Reynolds, ok açısı ve kuyruksuz trim için azaltılır.</li>
<li>Sürükleme: profil, kuyruk, gövde, kiriş ve iniş takımı toplamı, artı indüklenmiş sürükleme.</li>
<li>Pervane: APC elektrik pervanelerinin UIUC rüzgâr tüneli ölçümlerine uydurulmuş itki ve güç katsayıları; motor KV × voltun %78'inde döner. Slow-flyer pervaneler aynı devirde yaklaşık %25–40 daha fazla itki verir ve daha çok akım ister.</li>
<li>Uçan kanat burulması: Panknin formülü.</li>
<li>Deniz seviyesi, 15 °C hava. 1000 m rakımda stall hızı yaklaşık %5 artar.</li>
</ul>
<h3>Nasıl kontrol edildi?</h3>
<p>Nötr nokta, buradaki her yerleşim, kuyruk ve gövde seçimini içeren 100 tasarımda ayrı bir girdap kafesi (vortex lattice) çözücüsüyle karşılaştırıldı. Tipik fark ortalama veterin %2,4'ü, en büyüğü %6 çıktı. Fark çoğunlukla öne, yani güvenli yöndedir; çünkü çözücü gerçek kuyruğun yavaşlamış havada çalıştığını bilmez. Kanard ve kanat şekli düzeltmeleri aynı çözücüyle uyduruldu. Panknin burulması altı kanatta %9 içinde tuttu. Pervane itkisi, on bir APC pervanesinin UIUC ölçümlerine %10, gücü %20 içinde uyuyor. Kuyruk hacmi, nötr nokta ve spiral tanımları MIT'nin <i>Basic Aircraft Design Rules</i> notlarını izler; tek fark, lh ölçüsünün kanadın çeyrek veterinden başlamasıdır.</p>
<h3>Neye ne kadar güvenmeli?</h3>
<p>Denge noktası: veterin birkaç yüzdesi kadar doğrudur, ön uçtan başla. Hız ve süzülme: yaklaşık %10–15. İtki ve akım: yaklaşık %20, mutlaka ölç. Uçuş süresi uçuş tarzına bağlıdır.</p>
<h3>Neyi yapmaz?</h3>
<p>Yapısal dayanım, flutter, çift kanatlı uçak, helikopter ve multikopter hesabı yapmaz. Daha derin inceleme için bu ölçüleri ücretsiz XFLR5 programına aktar.</p>`] },

{ id: 'glossary', g: 'ref', en: ['Glossary, English and Turkish', '@glossary'], tr: ['Sözlük, İngilizce ve Türkçe', '@glossary'] }
];
/* [English, Turkish, EN meaning, TR meaning] */
const GLOSS = [
  ['Aileron', 'Kanatçık', 'Outer wing surface that rolls the plane', 'Uçağı yatıran dış kanat yüzeyi'],
  ['Angle of attack', 'Hücum açısı', 'Angle between the wing and the oncoming air', 'Kanat ile gelen hava arasındaki açı'],
  ['Aspect ratio', 'Açıklık oranı', 'Span squared divided by area', 'Açıklığın karesi bölü alan'],
  ['AUW', 'Uçuşa hazır ağırlık', 'All-up weight, everything on board', 'Her şey dahil toplam ağırlık'],
  ['Camber', 'Kamburluk', 'Curvature of the airfoil', 'Profilin eğriliği'],
  ['Centre of gravity (CG)', 'Ağırlık merkezi', 'Point where the plane balances', 'Uçağın dengede durduğu nokta'],
  ['Chord', 'Veter', 'Front to back width of a wing', 'Kanadın önden arkaya genişliği'],
  ['Dihedral', 'Dihedral', 'Upward angle of the wings', 'Kanatların yukarı açısı'],
  ['Drag', 'Sürükleme', 'Resistance of the air', 'Havanın direnci'],
  ['Elevator', 'İrtifa dümeni', 'Tail surface that moves the nose up and down', 'Burnu yukarı-aşağı oynatan kuyruk yüzeyi'],
  ['Elevon', 'Elevon', 'Elevator and aileron in one, on tailless planes', 'Kuyruksuz uçakta irtifa ve kanatçık bir arada'],
  ['ESC', 'Hız kontrolcüsü', 'Electronic speed controller for the motor', 'Motorun elektronik hız kontrolcüsü'],
  ['Fin', 'Dikey stabilize', 'Fixed vertical tail surface', 'Sabit dikey kuyruk yüzeyi'],
  ['Flap', 'Flap', 'Inner wing surface that adds lift and drag', 'Kaldırma ve sürüklemeyi artıran iç kanat yüzeyi'],
  ['Flutter', 'Flutter (çırpınma)', 'Violent vibration of a surface at speed', 'Yüzeyin hızda şiddetli titreşimi'],
  ['Incidence', 'Takma açısı', 'Angle of the wing to the fuselage', 'Kanadın gövdeye göre açısı'],
  ['Leading edge', 'Hücum kenarı', 'Front edge of a wing', 'Kanadın ön kenarı'],
  ['Lift', 'Kaldırma', 'Force that holds the plane up', 'Uçağı havada tutan kuvvet'],
  ['MAC', 'Ortalama aerodinamik veter', 'Mean chord used for balance', 'Denge için kullanılan ortalama veter'],
  ['Neutral point', 'Nötr nokta', 'Rear limit for the balance point', 'Denge noktasının arka sınırı'],
  ['Pitch (motion)', 'Yunuslama', 'Nose up and down', 'Burnun yukarı-aşağı hareketi'],
  ['Pitch (propeller)', 'Hatve', 'Distance a propeller would advance per turn', 'Pervanenin bir turda ilerleyeceği mesafe'],
  ['Pusher', 'İtici motor', 'Motor behind the wing', 'Kanadın arkasındaki motor'],
  ['Reflex', 'Refleks', 'Upward curve at the rear of an airfoil', 'Profil arkasındaki yukarı kıvrım'],
  ['Roll', 'Yatış', 'Rotation around the fuselage axis', 'Gövde ekseni etrafında dönme'],
  ['Rudder', 'İstikamet dümeni', 'Fin surface that moves the nose sideways', 'Burnu yana çeviren dikey yüzey'],
  ['Ruddervator', 'V kuyruk kumandası', 'Rudder and elevator in one, on V-tails', 'V kuyrukta dümen ve irtifa bir arada'],
  ['Spar', 'Lonjeron', 'Main beam inside the wing', 'Kanadın içindeki ana kiriş'],
  ['Stabilizer', 'Yatay stabilize', 'Fixed horizontal tail surface', 'Sabit yatay kuyruk yüzeyi'],
  ['Stall', 'Stall (tutunma kaybı)', 'Loss of lift at too large an angle', 'Çok büyük açıda kaldırma kaybı'],
  ['Static margin', 'Kararlılık payı', 'Distance from balance to neutral point', 'Denge ile nötr nokta arası mesafe'],
  ['Sweep', 'Ok açısı', 'Wing slanted backwards', 'Kanadın geriye eğimi'],
  ['Thrust', 'İtki', 'Forward force from the propeller', 'Pervanenin ileri kuvveti'],
  ['Trailing edge', 'Firar kenarı', 'Rear edge of a wing', 'Kanadın arka kenarı'],
  ['Washout', 'Washout (negatif burulma)', 'Tip twisted nose down', 'Ucun burun aşağı burulması'],
  ['Yaw', 'Sapma', 'Nose left and right', 'Burnun sağa-sola hareketi']
];
