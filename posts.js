const allPosts = [
{
    "id": "the-geometry-of-forgetting",
    "aliases": [
        "forgetting"
    ],
    "title": "The geometry of forgetting — o perspectivă computațională asupra bolii Alzheimer.",
    "category": "medicine",
    "date": "2026-11-29",
    "excerpt": "De la microstările EEG și biomarkerii bolii Alzheimer la geometria riemanniană a matricelor de covarianță: o perspectivă asupra reorganizării funcționale a creierului.",
    "tags": [
        "ComputationalNeuroscience",
        "AlzheimerDisease",
        "RiemannianGeometry",
        "Neuroinformatics",
        "EEG",
        "neurodegeneration"
    ],
    "content": "<p>Un aspect care mă interesează din ce în ce mai mult în studiul patologiilor neurodegenerative este relația dintre modificările neuropatologice și reorganizarea funcțională a creierului.</p>\n\n<p>În boala Alzheimer, acumularea extracelulară de β-amiloid și hiperfosforilarea proteinei tau sunt însoțite de disfuncție sinaptică, alterarea plasticității neuronale și perturbarea echilibrului dintre excitație și inhibiție. Implicit, aceste fenomene au repercusiuni asupra dinamicii rețelelor neuronale, cu modificări cuantificabile inclusiv prin electroencefalografie (EEG).</p>\n\n<p>Dincolo de fenomenul de spectral slowing, caracterizat prin redistribuirea puterii spectrale către frecvențele joase, o particularitate interesantă este alterarea dinamicii microstărilor EEG.</p>\n\n<figure style=\"margin:26px auto 34px;max-width:760px;\"><a href=\"https://www.frontiersin.org/files/Articles/687053/xml-images/fnins-15-687053-g004.webp\" target=\"_blank\" rel=\"noopener\"><img src=\"https://www.frontiersin.org/files/Articles/687053/xml-images/fnins-15-687053-g004.webp\" alt=\"Spectrele densității de putere absolute și relative și hărțile topografice EEG pentru HC, EOAD și FTD\" loading=\"lazy\" decoding=\"async\" style=\"display:block;width:100%;height:auto;margin:0 auto;background:#fff;\"></a><figcaption style=\"font-size:0.85em;line-height:1.55;margin-top:10px;\">Analiza spectrală EEG: densitatea spectrală de putere (PSD) absolută și relativă și distribuția topografică pe benzi de frecvență. În ambele grupuri cu demență, puterea relativă delta este crescută, iar puterea relativă alfa și beta este redusă comparativ cu grupul de control. Sursa: <a href=\"https://doi.org/10.3389/fnins.2021.687053\" target=\"_blank\" rel=\"noopener\">Lin et al. (2021), figura 4</a>. © Lin, Gao, Mao, Sun, Lu și Cui; <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>.</figcaption></figure>\n\n<p>Microstările reprezintă configurații topografice ale câmpului electric cerebral, relativ stabile pentru intervale de ordinul zecilor de milisecunde. Succesiunea acestora oferă informații despre organizarea temporală a activității cerebrale la scară largă.</p>\n\n<figure style=\"margin:26px auto 34px;max-width:760px;\"><a href=\"https://www.frontiersin.org/files/Articles/687053/xml-images/fnins-15-687053-g001.webp\" target=\"_blank\" rel=\"noopener\"><img src=\"https://www.frontiersin.org/files/Articles/687053/xml-images/fnins-15-687053-g001.webp\" alt=\"Topografiile microstărilor EEG A–D în grupurile HC, EOAD și FTD\" loading=\"lazy\" decoding=\"async\" style=\"display:block;width:100%;height:auto;margin:0 auto;background:#fff;\"></a><figcaption style=\"font-size:0.85em;line-height:1.55;margin-top:10px;\">Topografiile celor patru clase de microstări EEG la persoane sănătoase (HC), pacienți cu Alzheimer cu debut precoce (EOAD) și pacienți cu demență frontotemporală (FTD). Sursa: <a href=\"https://doi.org/10.3389/fnins.2021.687053\" target=\"_blank\" rel=\"noopener\">Lin et al. (2021), figura 1</a>. © Lin, Gao, Mao, Sun, Lu și Cui; <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>.</figcaption></figure>\n\n<p>Lin et al. (2021) au identificat o creștere a duratei medii a microstărilor de la 66,9 ms în grupul de control la 77,8 ms în cazul pacienților cu Alzheimer cu debut precoce, concomitent cu reducerea frecvenței de apariție a acestora. Mai mult, proporția timpului ocupat de microstarea B a prezentat o corelație negativă cu concentrația Aβ42 din lichidul cefalorahidian (r = −0,833; p = 0,010).</p>\n\n<figure style=\"margin:26px auto 34px;max-width:760px;\"><a href=\"https://www.frontiersin.org/files/Articles/687053/xml-images/fnins-15-687053-g003.webp\" target=\"_blank\" rel=\"noopener\"><img src=\"https://www.frontiersin.org/files/Articles/687053/xml-images/fnins-15-687053-g003.webp\" alt=\"Grafice de corelație Spearman între parametrii microstărilor, ADL și biomarkerii din lichidul cefalorahidian\" loading=\"lazy\" decoding=\"async\" style=\"display:block;width:100%;height:auto;margin:0 auto;background:#fff;\"></a><figcaption style=\"font-size:0.85em;line-height:1.55;margin-top:10px;\">Corelații între parametrii microstărilor EEG, scorurile activităților vieții cotidiene (ADL) și biomarkerii din lichidul cefalorahidian în EOAD și FTD. Panoul B ilustrează corelația negativă dintre acoperirea temporală a microstării B și Aβ42 în EOAD. Sursa: <a href=\"https://doi.org/10.3389/fnins.2021.687053\" target=\"_blank\" rel=\"noopener\">Lin et al. (2021), figura 3</a>. © Lin, Gao, Mao, Sun, Lu și Cui; <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>.</figcaption></figure>\n\n<p>Firește, aceste modificări nu sunt exclusiv caracteristice bolii Alzheimer, dinamici similare fiind identificate și în demența frontotemporală.</p>\n\n<p>Din perspectiva computational neuroscience, devine relevantă maniera în care alegem să reprezentăm matematic activitatea electrofiziologică.</p>\n\n<p>O abordare complementară analizei microstărilor presupune utilizarea geometriei riemanniene. Prin estimarea matricelor de covarianță ale semnalelor EEG multicanal, putem reprezenta configurațiile electrofiziologice într-un manifold al matricelor simetrice pozitiv definite (SPD).</p>\n\n<p>Distanțele geodezice în acest spațiu permit cuantificarea diferențelor dintre structurile de covarianță, respectând proprietățile geometrice ale acestora.</p>\n\n<p>Extinderea unei asemenea abordări către analiza longitudinală ar putea permite investigarea traiectoriilor individuale de neurodegenerare, a deviației față de populația sănătoasă și, eventual, a particularităților electrofiziologice asociate diferitelor etiologii ale demenței.</p>\n\n<p>Rămân, evident, probleme importante de specificitate, variabilitate interindividuală și validare clinică.</p>\n\n<p>Personal, găsesc fascinantă posibilitatea de a utiliza geometria diferențială și procesarea semnalelor biologice pentru a investiga mecanismele prin care un sistem neuronal își pierde progresiv capacitatea de organizare funcțională.</p>\n\n<p><strong>Referință:</strong> Lin N, Gao J, Mao C, Sun H, Lu Q, Cui L (2021). <a href=\"https://doi.org/10.3389/fnins.2021.687053\" target=\"_blank\" rel=\"noopener\">Differences in Multimodal Electroencephalogram and Clinical Correlations Between Early-Onset Alzheimer’s Disease and Frontotemporal Dementia.</a> <em>Frontiers in Neuroscience</em>, 15:687053. DOI: 10.3389/fnins.2021.687053.</p>"
},
{
    "id": "oamenii-carora-le-cerem-sa-nu-oboseasca",
    "aliases": [
        "grija"
    ],
    "title": "Eseu despre oamenii cărora le cerem să nu obosească",
    "category": "reflections",
    "date": "2026-10-12",
    "excerpt": "Despre grijă, munca invizibilă și medicii rezidenți cărora le cerem să continue chiar și atunci când sistemul îi împinge la limită.",
    "tags": [
        "reflections",
        "medicine",
        "residency",
        "burnout",
        "healthcare"
    ],
    "content": "<img\n    src=\"images/essay-oamenii-nu-obosesc.jpg\"\n    alt=\"Ilustrație alb-negru cu o vulpe surprinsă într-un vizor roșu\"\n    loading=\"eager\"\n    decoding=\"async\"\n    style=\"display:block;width:100%;max-width:680px;height:auto;margin:8px auto 34px;\"\n>\n\n<p><em>Despre grijă, muncă și oamenii pe care îi observăm abia atunci când nu mai funcționează perfect.</em></p>\n\n<p>În ultimele zile mi-am supravegheat corpul ca pe o casă în care auzisem, cândva în timpul nopții, un zgomot. Mă durea capul; pulsa, apăsa. Fiecare senzație a dobândit gravitatea unui indiciu, iar eu am devenit în același timp pacientul, medicul și detectivul incompetent al unei crime care, cel mai probabil, nici nu avusese loc.</p>\n\n<p>O durere de cap poate fi surprinzător de încăpătoare. În ea intră câteva zile, toate diagnosticele pe care nu vrei să le cauți, promisiunea că nu vei mai căuta nimic pe internet și încă o căutare făcută douăzeci de minute mai târziu. Intră pupile, sinusuri, tensiuni, tumori imaginare, anevrisme și fiecare lucru improbabil care devine brusc posibil.</p>\n\n<p>Dar încape oare și altcineva?</p>\n\n<h2>O dimineață care nu încerca să demonstreze nimic</h2>\n\n<p>Duminică dimineață am ieșit la plimbare prin Parcul Izvor. Bucureștiul avea liniștea aceea rară a unui oraș care nu se trezise încă de tot. Parcul — de obicei plin de adolescenți de la Lazăr sau Sava, copii și familiile lor, bărbați de douăzeci de ani care se cred Usain Bolt — era tăcut fără să fie gol. Pe iarbă stăteau oameni cu câinii lor, oameni întinși la soare, oameni care făceau yoga. Nu se petrecea nimic spectaculos. Mi-era teribil de greu să-mi iau ochii de la ei.</p>\n\n<p>În timp ce eu îmi inventariam corpul și îmi clasificam iar simptomele, ei păreau să-și trăiască viața fără să ceară explicații nimănui.</p>\n\n<p>Nu păreau sănătoși într-un mod triumfător și nici fericiți într-un fel care ar fi meritat fotografiat. Pur și simplu erau… acolo. Un border collie își trăgea stăpânul spre un miros numai de el cunoscut. Cineva își îndrepta spatele spre soare. Altcineva dormea cu un braț pus peste ochi. Un cuplu își făcea poze. Era o dimineață alcătuită din gesturi care nu urmau să devină realizări, amintiri decisive sau povești bune de spus mai târziu.</p>\n\n<p>Poate că tocmai aceasta este una dintre formele cele mai pure ale vieții: aceea care nu încearcă să demonstreze că este vie.</p>\n\n<p>Cât de ciudat este că grija poate părea atât de firească atunci când este oferită liber? Un buchet purtat prin ploaie ni se pare tandru. Un om care își așteaptă câinele să termine de mirosit același petic de iarbă ni se pare răbdător. Recunoaștem imediat frumusețea grijii atunci când nu ne este destinată și când nu credem că ni se cuvine.</p>\n\n<p>Lucrurile se schimbă însă în clipa în care grija devine profesie.</p>\n\n<h2>Când omul din fața noastră devine infrastructură</h2>\n\n<p>În aceeași dimineață am intrat în cafeneaua de lângă mine. Este una dintre cafenelele acelea cunoscute — un profesor de-al meu bea cafea numai de acolo, kudos — așezată într-o zonă centrală plină de apartamente închiriate turiștilor. În weekend se formează cozi cu oameni abia coborâți din Airbnb-uri, încă adormiți, care comandă cafele mari și sandvișuri înainte de a porni să vadă orașul.</p>\n\n<p>Fata care lua comenzile părea bolnavă.</p>\n\n<p>O văd acolo de aproape doi ani, dar nu pot spune că o cunosc. Cunoaștem adesea oamenii care ne servesc în același fel în care cunoaștem o ușă: ne-am obișnuit să fie acolo și observăm existența ei mai ales atunci când nu se deschide suficient de repede.</p>\n\n<p>Era palidă, obosită și puțin dezorientată. Greșea câte ceva, se mișca mai încet, încerca să țină pasul cu comenzile. Oamenii din fața mea păreau deja iritați de lipsa ei de precizie. Iar eu mă gândeam: „A dat Domnul să nu fiu eu barista; cine știe ce crize aveam.”</p>\n\n<p>Când mi-a venit rândul, am comandat ca de obicei. Nu spun aproape niciodată „vreau un latte”, ci „ai putea, te rog, să-mi faci un latte?”, poate pentru că mi s-a părut întotdeauna straniu să formulezi o dorință ca pe un ordin numai fiindcă există o tejghea — un spațiu, o punte — între tine și celălalt om.</p>\n\n<p>Mi-am luat cafeaua și am pornit spre ieșire. Apoi m-am oprit.</p>\n\n<p>Fata aceea era probabil de vârsta mea sau cu numai câțiva ani mai mare. Era bolnavă. Poate dormise prea puțin. Poate nu-și permitea să lipsească. Poate că dimineața ei începuse cu mult înainte ca turiștii să coboare după cafea și urma să continue mult după ce paharele lor goale aveau să fie aruncate. Nu știam nimic despre ea, dar tocmai aceasta era problema: vreme de aproape doi ani, nu trebuise să știu.</p>\n\n<p>M-am întors, i-am lăsat niște bani — vreo douăzeci de lei — și i-am spus că sunt pentru ea.</p>\n\n<p>Nu a urmat o scenă cinematografică. Era prinsă într-o conversație cu o colegă. A văzut banii, a încercat să spună ceva… dar eu am plecat, iar cafeneaua a continuat să funcționeze.</p>\n\n<p>Poate că generozitatea nici nu începe atunci când oferim ceva. Poate începe cu o secundă mai devreme, în clipa în care persoana din fața noastră încetează să mai fie parte din infrastructură.</p>\n\n<h2>Oamenii cărora le cerem să nu obosească</h2>\n\n<p>Există oameni cărora le cerem, în fiecare zi, să nu obosească. Oameni a căror muncă presupune să rămână disponibili atunci când noi suntem grăbiți, bolnavi, speriați, flămânzi sau pur și simplu prost dispuși. Barista trebuie să fie amabilă. Casiera trebuie să se miște repede. Profesorul trebuie să aibă răbdare. Asistenta trebuie să răspundă. Medicul trebuie să știe, să decidă, să explice și, de preferat, să nu pară niciodată tulburat de nimic.</p>\n\n<p>Nu îi plătim numai pentru munca lor. Fără să spunem asta direct, îi plătim să-și ascundă condiția umană.</p>\n\n<p>Ne deranjează când mâna care ne întinde cafeaua tremură. Ne irită când vocea de la recepție pare obosită. Ne neliniștește când medicul din fața noastră trebuie să se gândească înainte de a răspunde, deși tocmai gândirea, și nu certitudinea instantanee, ar trebui să ne inspire încredere. Am transformat competența într-o formă de impecabilitate, iar impecabilitatea într-o obligație morală.</p>\n\n<p>În medicină, această așteptare nu mai este numai nepoliticoasă. Devine structură.</p>\n\n<h2>Rezidentul: medicul căruia îi cerem totul înainte de a-i oferi aproape nimic</h2>\n\n<p>Rezidentul este deja medic atunci când trebuie să ia sânge, să urmărească evoluții, să răspundă chemărilor, să observe deteriorarea unui pacient și să știe când trebuie cerut ajutorul. Dar, în ierarhia spitalului, rămâne suficient de „în formare” încât oboseala lui să poată fi tratată ca parte din curriculum, gărzile ca probă de caracter, iar limitele ca insuficiență personală.</p>\n\n<p>Îi cerem să vadă zilnic durerea, frica și moartea, dar să nu ducă nimic din toate acestea acasă. Îi cerem să ia decizii sub presiune, să explice familiilor ceea ce nimeni nu vrea să audă, să lucreze noaptea și să revină în sistem ca și când corpul lui nu ar avea memorie. Dacă se oprește, „nu rezistă”. Dacă cere ajutor, „nu este făcut pentru medicină”. Dacă tace și continuă, numim asta vocație.</p>\n\n<p>Un studiu românesc publicat în 2026, realizat pe 108 medici rezidenți din mai multe centre, a găsit că majoritatea participanților efectuau trei-patru gărzi lunar, predominant de 24 de ore. Gărzile erau asociate cu oboseală semnificativă, mai puțin timp pentru studiu și îngrijorări privind siguranța; peste jumătate dintre respondenți au raportat lipsa remunerării pentru ele.<sup><a href=\"#sursa-3\">3</a></sup></p>\n\n<p>Nu este o lecție despre reziliență să ceri unui om să muncească până când oboseala devine mediul lui natural. Nu este pregătire profesională să transformi privarea de somn într-o tradiție și nici mentorat să răspunzi suferinței cu „și noi am trecut prin asta”. Faptul că o nedreptate este veche nu o face pedagogie.</p>\n\n<p>Într-un alt studiu, dedicat medicilor și rezidenților din medicina de urgență din România, ambele grupuri au raportat niveluri moderate spre ridicate de burnout, dezangajare și epuizare.<sup><a href=\"#sursa-4\">4</a></sup> Când cei aflați la începutul profesiei învață atât de repede să se desprindă emoțional ca să poată continua, problema nu mai poate fi redusă la fragilitatea câtorva indivizi.</p>\n\n<h2>De data aceasta, reflectorul rămâne pe medici</h2>\n\n<p>În România există un reflex aproape automat: de îndată ce vorbești despre protejarea medicilor, cineva simte nevoia să mute discuția spre greșelile lor. Apar imediat șpaga, aroganța, cazurile de malpraxis, experiența unei rude, o gardă în care nimeni nu a explicat suficient.</p>\n\n<p>Există spațiu pentru toate aceste discuții. Există mecanisme de reclamație, anchetă, răspundere profesională și penală. Abuzul medical trebuie numit și sancționat. Dar acesta nu este un text despre obligația medicilor de a fi buni. Este un text despre dreptul lor de a nu fi abuzați.</p>\n\n<p>Nu trebuie să demonstrăm că fiecare medic este blând, competent și incoruptibil înainte de a spune că niciun medic nu trebuie insultat, scuipat, amenințat sau lovit. Dreptul la siguranță nu este un premiu pentru perfecțiune.</p>\n\n<p>Putem condamna șpaga fără să folosim „șpăgar” ca nume generic pentru o profesie, inclusiv sub postarea unui proaspăt absolvent care încă nu a apucat să intre bine în spital. Putem reclama o eroare fără să ne purtăm ca și cum halatul ar anula persoana dinăuntrul lui.</p>\n\n<p>Datele arată că nu vorbim numai despre impresii izolate. Într-un studiu realizat pe mii de medici și asistenți medicali din România, 56% dintre medicii participanți au declarat că trecuseră prin violență verbală la locul de muncă în ultimele douăsprezece luni. Munca în ture și gărzile de noapte au fost asociate unui risc mai mare, iar pacienții și aparținătorii s-au numărat printre principalii agresori.<sup><a href=\"#sursa-1\">1</a></sup></p>\n\n<p>Într-o cercetare privind serviciile publice de ambulanță, realizată pentru perioada ianuarie 2025–ianuarie 2026 pe un eșantion de 1.000 de respondenți, 674 au declarat că fuseseră personal victime ale agresiunilor. Au fost raportate 542 de cazuri de hărțuire verbală, 370 de amenințări, 297 de agresiuni fizice și 267 de tentative de agresiune fizică, inclusiv situații de sechestrare a echipajelor.<sup><a href=\"#sursa-2\">2</a></sup></p>\n\n<p>Aceste cifre nu devin mai acceptabile dacă repetăm că oamenii ajung la spital speriați. Frica explică multe lucruri. Nu acordă dreptul de a le face.</p>\n\n<p>Un sistem care nu își apără medicii transmite un mesaj simplu: viața lor interioară, siguranța lor și corpul lor contează numai atât timp cât continuă să producă îngrijire pentru altcineva.</p>\n\n<h2>Eroul este omul căruia i-am interzis să obosească</h2>\n\n<p>În timpul pandemiei, personalul medical a fost numit eroic. Societatea are o slăbiciune pentru acest cuvânt. „Erou” sună mai frumos decât „om care are nevoie de odihnă, siguranță, colegi suficienți și o viață în afara serviciului”. Uneori, coroana de erou nu este o formă de recunoștință, ci o metodă elegantă de a-i interzice cuiva să se plângă.</p>\n\n<p>Eroul nu obosește. Eroul nu greșește. Eroul nu cere. Eroul continuă.</p>\n\n<p>Iar când nu mai poate continua, îl acuzăm că nu și-a respectat rolul.</p>\n\n<p>Numai că medicina nu are nevoie de martiri. Are nevoie de oameni vii, odihniți suficient cât să poată gândi, protejați suficient cât să poată munci și liberi să ceară ajutor înainte ca suferința lor să devină o urgență.</p>\n\n<h2>Când ajunge „destul” să însemne destul?</h2>\n\n<p>În 2026, moartea mai multor medici rezidenți din București a readus în discuție ceea ce colegii lor spun de ani întregi. După decesul unui rezident de la Spitalul Floreasca, Societatea Multidisciplinară a Medicilor Rezidenți a vorbit despre „un sistem care își epuizează și își abandonează tinerii medici”. Câteva luni mai târziu, Spitalul Universitar a confirmat decesul prin suicid al unui alt medic rezident.<sup><a href=\"#sursa-5\">5</a>, <a href=\"#sursa-6\">6</a></sup></p>\n\n<p>Nu vreau să transform acești oameni în argumente. Nu le cunosc viețile și nu avem dreptul să comprimăm cauzele unui suicid într-o singură explicație convenabilă. Dar nici nu mai putem folosi caracterul complex al suicidului pentru a refuza orice discuție despre factorii profesionali modificabili: privarea de somn, umilirea ierarhică, izolarea, stigmatizarea suferinței psihice, gărzile excesive, lipsa sprijinului confidențial și ideea că un medic care cere ajutor devine mai puțin medic.</p>\n\n<p>A spune că suicidul este multifactorial nu absolvă sistemul. Îl obligă să intervină asupra factorilor pe care îi poate schimba.</p>\n\n<p>Nu este suficient să publicăm condoleanțe după fiecare deces. Nu este suficient să numim tragedia „un caz izolat”, apoi să trimitem rezidenții înapoi în aceleași gărzi, sub aceleași ierarhii și în aceeași cultură care confundă tăcerea cu puterea.</p>\n\n<p><strong>#WhenEnoughIsEnough</strong> nu ar trebui să fie numai o frază spusă după ce am pierdut pe cineva. Ar trebui să fie întrebarea pusă înainte: de câte semnale mai avem nevoie ca să credem că epuizarea medicilor este o urgență medicală în sine?</p>\n\n<h2>Cum arată, de fapt, reciprocitatea</h2>\n\n<p>A oferi ceva înapoi nu înseamnă, în medicină, să lași bani pe tejghea. Din fericire, nu acesta este raportul pe care trebuie să-l avem cu cel care ne tratează.</p>\n\n<p>Reciprocitatea, pentru un medic rezident, înseamnă gărzi plătite și limite reale ale timpului de lucru. Înseamnă odihnă după gardă, supervizare care nu umilește, acces confidențial la îngrijire psihologică și psihiatrică, proceduri funcționale pentru raportarea abuzului, protecție fizică în spital și consecințe atunci când personalul medical este agresat. Colegiul Medicilor din România a publicat deja o procedură dedicată medicilor agresați; existența ei trebuie să devină practică, nu simplu document.<sup><a href=\"#sursa-7\">7</a></sup></p>\n\n<p>La nivel individual, reciprocitatea poate fi mai puțin spectaculoasă: să vorbești fără să umilești; să mulțumești unui rezident care ți-a explicat ceva la sfârșitul unei gărzi; să nu transformi halatul într-o țintă; să aperi un coleg înainte să se prăbușească, nu să-i scrii frumos după.</p>\n\n<p>Oamenii nu pot fi remunerați cu aplauze și protejați prin discursuri. Respectul adevărat trebuie să ajungă în program, în salariu, în numărul de angajați, în siguranța gărzilor, în calitatea formării și în felul în care instituțiile răspund atunci când cineva spune: „Nu mai pot.”</p>\n\n<p>Același principiu se aplică, la altă scară, și fetei de la cafenea. Bacșișul meu nu îi rezolva oboseala, nu îi trata răceala și nu îi schimba programul. Ar fi comod să transform gestul într-o poveste despre propria mea bunătate. Poate că a însemnat numai atât: pentru câteva secunde, nu ai fost mecanismul prin care dimineața mea produce o cafea.</p>\n\n<p>Poate că acesta este lucrul pe care îl datorăm oamenilor care sunt mereu disponibili pentru ceilalți: nu admirație abstractă, ci dreptul de a exista în fața noastră ca persoane întregi. Dreptul de a fi obosiți fără să devină inutili. Dreptul de a avea o zi proastă fără ca întreaga lor valoare să fie anulată. Dreptul de a nu zâmbi convingător în timp ce ne poartă, la propriu sau la figurat, prin propriile noastre urgențe.</p>\n\n<h2>Oamenii dinăuntrul funcțiilor</h2>\n\n<p>Durerea mea de cap nu dispăruse când am ieșit din cafenea. Nici anxietatea nu se vindecase printr-o plimbare, un buchet de flori și un gest mărunt. Dar, pentru o vreme, durerea a încetat să mai fie singura realitate disponibilă.</p>\n\n<p>Anxietatea îmi restrânsese lumea până la dimensiunea propriului corp. Atenția i-a adus pe ceilalți înapoi.</p>\n\n<p>Poate că reciprocitatea începe exact acolo: nu în clipa în care răsplătim spectaculos grija primită, ci în aceea în care refuzăm să lăsăm omul care are grijă de noi să dispară în interiorul funcției sale.</p>\n\n<p>Uneori, cel care ne ține în picioare are nevoie doar să observăm că și el stă, de fapt, tot în picioare.</p>\n\n<p><strong>#WhenEnoughIsEnough</strong> — pentru medicii rezidenți pe care i-am pierdut prin suicid și pentru cei care continuă lupta. Noi trebuie să fim lumina de la capătul tunelului. Dar, înainte de toate, trebuie să ne asigurăm că ajungem vii până acolo.</p>\n\n<h2>Surse</h2>\n\n<ol class=\"article-sources\">\n    <li id=\"sursa-1\">\n        <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC11988497/\" target=\"_blank\" rel=\"noopener noreferrer\">\n            Workplace Verbal Violence Toward Romanian Doctors and Nurses: Prevalence, Contributing Factors, and Psychological Correlates\n        </a>.\n    </li>\n    <li id=\"sursa-2\">\n        <a href=\"https://agerpres.ro/sanatate/2026/02/24/federatia-nationala-sindicala-ambulanta-cere-masuri-de-protejare-a-cadrelor-medicale-e-necesara-impl--1531399\" target=\"_blank\" rel=\"noopener noreferrer\">\n            AGERPRES — Federația Națională Sindicală „Ambulanța” cere măsuri de protejare a cadrelor medicale\n        </a>.\n    </li>\n    <li id=\"sursa-3\">\n        <a href=\"https://www.medichub.ro/reviste-de-specialitate/medic-ro/-id-11571-cmsid-51\" target=\"_blank\" rel=\"noopener noreferrer\">\n            Rotari, Huțanu și Moldovan — Impactul activității în serviciile de gardă asupra pregătirii profesionale a medicilor rezidenți din România\n        </a>.\n    </li>\n    <li id=\"sursa-4\">\n        <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC12189392/\" target=\"_blank\" rel=\"noopener noreferrer\">\n            Burnout, Work Addiction and Stress-Related Growth Among Emergency Physicians and Residents: A Comparative Study\n        </a>.\n    </li>\n    <li id=\"sursa-5\">\n        <a href=\"https://tvrinfo.ro/societatea-medicilor-rezidenti-moartea-colegului-de-la-floreasca-semnal-de-alarma-al-unui-sistem-care-ii-abandoneaza-pe-rezidenti/\" target=\"_blank\" rel=\"noopener noreferrer\">\n            TVR Info — Societatea Medicilor Rezidenți: moartea colegului de la Floreasca, semnal de alarmă\n        </a>.\n    </li>\n    <li id=\"sursa-6\">\n        <a href=\"https://www.euronews.ro/articole/un-medic-rezident-de-la-spitalul-universitar-din-bucuresti-s-a-sinucis-cazul-este\" target=\"_blank\" rel=\"noopener noreferrer\">\n            Euronews România — Decesul unui medic rezident de la Spitalul Universitar și condițiile reclamate de rezidenți\n        </a>.\n    </li>\n    <li id=\"sursa-7\">\n        <a href=\"https://www.cmr.ro/procedura-medici-agresati/\" target=\"_blank\" rel=\"noopener noreferrer\">\n            Colegiul Medicilor din România — Procedură pentru medici agresați\n        </a>.\n    </li>\n</ol>"
},

{
    "id": "ai",
    "aliases": ["ai-in-medicine-oncology-field-guide"],
    "title": "So you want to do AI in medicine: an oncology field guide",
    "category": "medicine",
    "date": "2026-10-10",
    "excerpt": "A practical way into AI and translational oncology: choosing a clinical question, learning the tools, avoiding misleading results, and planning your first twelve weeks.",
    "tags": [
        "medicine",
        "AI",
        "oncology",
        "bioinformatics",
        "research"
    ],
    "content": "<p>I know how easy it is to feel overwhelmed by AI in medicine. You open one paper, meet six unfamiliar acronyms, and somehow end up watching a tutorial on attention mechanisms before you have worked out what the original study was trying to answer.</p>\n\n<p>Meanwhile, someone on the internet has apparently built a diagnostic model over the weekend.</p>\n\n<p>If you are a medical student, a clinician, or a biology student trying to find your way into translational research, it can feel as though everyone else arrived with a computer science degree and a fully formed research agenda. You can begin with something much smaller: one clinical question, enough code to investigate it, and the patience to check whether your answer holds up.</p>\n\n<p>I work somewhere between medicine and computation, and I wanted to put together the sort of guide that makes that crossing feel a little less mysterious. Oncology is the main example here: how to choose a question, learn enough to investigate it, and develop research that could eventually become useful in patient care.</p>\n\n<h2>1. Give the model a clinical job</h2>\n\n<p>“I want to use AI in cancer research” is an interest. A research question needs a few more coordinates.</p>\n\n<p>Which cancer? Which patients? What information is available, and when? What are you trying to measure or predict? Who would use the result, and what could they do with it?</p>\n\n<p>Consider a hypothetical colorectal cancer project. You want to measure the proportion of stroma in routine histology slides, then investigate whether that measurement adds information about recurrence beyond established clinical variables. That gives you a tissue type, a measurable feature, an outcome, and a comparison. It also gives you several separate questions.</p>\n\n<p>Can the software measure stroma consistently against an agreed reference? Does the measurement relate to recurrence in new patients? Would using it actually improve a decision? These correspond broadly to <strong>analytical validity, clinical validity, and clinical utility</strong>. A convincing answer to the first question leaves the other two open.</p>\n\n<p>That is the work of translation: carrying a finding through the evidence needed for a defined clinical use. A model can be excellent at recognising a pattern while the clinical value of that pattern remains uncertain.</p>\n\n<p>I like to bring the question back to one sentence before getting carried away with an architecture. If the sentence keeps changing, give yourself time to understand the problem. A GPU cannot make that decision for you.</p>\n\n<h2>2. Learn enough to do the work in front of you</h2>\n\n<p>You need three foundations: the medical context, statistics, and programming. Learn them together, through a small project, rather than waiting to finish three imaginary degrees.</p>\n\n<p>For programming, start with Python: variables, functions, tables, plots, reading files, and debugging. Then get comfortable with pandas for working with tabular data, NumPy for numerical operations, and scikit-learn for conventional machine learning. Being able to explain where every column came from is already useful research competence.</p>\n\n<p>For statistics, I’d prioritise study design, selection bias, confounding, missing data, regression, uncertainty, and validation. Learn what a confidence interval means and why a significant association can still have little practical value. <a href=\"https://www.statlearning.com/\" target=\"_blank\" rel=\"noopener noreferrer\"><em>An Introduction to Statistical Learning</em></a> is a useful starting point, with freely available Python and R editions.</p>\n\n<p>For oncology, follow the question. A recurrence study requires an understanding of staging, treatment, follow-up, and what counts as recurrence. A pathology project requires an understanding of how tissue is sampled, processed, stained, and annotated. A molecular project requires an understanding of the assay and its limitations.</p>\n\n<p>Choose one kind of data initially. For histology, <a href=\"https://qupath.readthedocs.io/en/stable/\" target=\"_blank\" rel=\"noopener noreferrer\">QuPath</a> can help you inspect slides and annotations. For clinical tables, begin with a modest regression model. For gene expression, learn how preprocessing and batch effects shape the analysis. Deep learning becomes easier to learn when you have a reason to use it.</p>\n\n<p>A manageable first task might be loading twenty slides, checking their metadata, and documenting what an annotation means. It might be comparing a simple clinical model with and without one additional variable. These tasks teach you where research gets difficult.</p>\n\n<h2>3. Find out what your dataset really contains</h2>\n\n<p>A dataset is a record of decisions: who was included, which tests were ordered, how tissue was collected, what was documented, and who remained in follow-up. Those decisions travel into the model.</p>\n\n<p>Start by counting patients, then count their samples. Ask whether several slides belong to one patient, whether labels were assessed consistently, whether treatment information is complete, and whether some hospitals or patient groups are poorly represented.</p>\n\n<p>In pathology, ten thousand image tiles might come from a small number of patients. The tiles are useful training material, but they do not become ten thousand independent people.</p>\n\n<p>This leads to <strong>data leakage</strong>: information entering development or evaluation in a way that makes the result look better than it would in genuine use. If tiles from the same patient appear in both training and testing, the model may benefit from similarities it would not have with a new patient. If a variable was recorded after recurrence, it cannot fairly help predict recurrence at diagnosis.</p>\n\n<p>Split at the level of the intended use, usually the patient. Keep a test set untouched while developing the model. Fit learned preprocessing steps, including imputation and feature selection, within the training data and within each training fold during cross-validation. The <a href=\"https://scikit-learn.org/stable/common_pitfalls.html\" target=\"_blank\" rel=\"noopener noreferrer\">scikit-learn guide to common pitfalls</a> explains why pipelines help enforce this.</p>\n\n<a href=\"https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"Figure: © the scikit-learn developers, BSD-3-Clause\"><img src=\"images/ai-medicine/grouped-cross-validation.png\" alt=\"scikit-learn illustration of GroupKFold: coloured training and test partitions keep each group together across four folds.\" loading=\"lazy\" decoding=\"async\" style=\"width:100%;max-width:760px;height:auto;margin:36px auto;\"></a>\n\n<p>Testing on patients from another hospital or a later period gives you a better chance of discovering dependence on local practice. A model might otherwise recognise a scanner, a staining protocol, or the way a hospital records diagnoses. It can learn those patterns very enthusiastically.</p>\n\n<p>For an educational project, public resources such as the <a href=\"https://gdc.cancer.gov/access-data/data-access-processes-and-tools\" target=\"_blank\" rel=\"noopener noreferrer\">Genomic Data Commons</a>, <a href=\"https://www.cancerimagingarchive.net/access-data/\" target=\"_blank\" rel=\"noopener noreferrer\">The Cancer Imaging Archive</a>, and <a href=\"https://www.ncbi.nlm.nih.gov/geo/info/overview.html\" target=\"_blank\" rel=\"noopener noreferrer\">Gene Expression Omnibus</a> are worth exploring. Check the particular collection’s access conditions, permitted uses, labels, and patient identifiers before designing the analysis. Public availability does not guarantee suitability for your question.</p>\n\n<h2>4. A good score needs a useful interpretation</h2>\n\n<p>Start with a baseline: a simple model or existing clinical approach that your proposed method should improve on. In the colorectal example, compare established clinical variables with the same model plus the stromal measurement. This helps you ask what the new feature contributes.</p>\n\n<p>I don’t find a good score particularly reassuring until I know what it means in practice. Choose evaluation measures that match the intended use. <strong>Discrimination</strong> describes how well a model separates or ranks outcomes. <strong>Calibration</strong> asks whether its predicted probabilities agree with what happens. If patients given a 20% risk experience the outcome much less often, that probability needs attention even if the ranking looks impressive.</p>\n\n<a href=\"https://scikit-learn.org/stable/auto_examples/calibration/plot_compare_calibration.html\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"Figure: © the scikit-learn developers, BSD-3-Clause\"><img src=\"images/ai-medicine/probability-calibration.png\" alt=\"scikit-learn synthetic-data example: calibration curves compare predicted probabilities with observed frequencies; histograms show each classifier’s probability distribution.\" loading=\"lazy\" decoding=\"async\" style=\"width:100%;max-width:760px;height:auto;margin:36px auto;\"></a>\n\n<p>Also examine sensitivity, specificity, and predictive values at a relevant threshold. Here is a deliberately simplified example: in 1,000 people, suppose 10 have the condition. At 90% sensitivity and 90% specificity, a test would identify about nine true positives and 99 false positives. Only about one in twelve positive results would be correct. Prevalence changes the meaning of a positive result.</p>\n\n<p>In oncology, outcomes often involve time. A patient who has not had a recurrence by their last visit may have one later. If observation ends before the event is seen, their follow-up is <strong>censored</strong>; you cannot simply label them “never recurred”. A survival analysis uses both event information and observed follow-up, with assumptions that need checking. The <a href=\"https://scikit-survival.readthedocs.io/en/stable/user_guide/evaluating-survival-models.html\" target=\"_blank\" rel=\"noopener noreferrer\">scikit-survival evaluation guide</a> is a useful technical introduction.</p>\n\n<p>Report uncertainty and inspect errors. Which patients does the model miss? Do results differ across hospitals or relevant subgroups? Are there enough events to support the conclusions? For a model that would trigger action, investigate the consequences of those actions and whether the proposed threshold improves decisions.</p>\n\n<h2>5. Predicting an outcome does not establish treatment benefit</h2>\n\n<p>This distinction deserves its own space because it is easy to blur in oncology.</p>\n\n<p>A <strong>prognostic biomarker</strong> gives information about the likelihood of an outcome. A <strong>treatment-predictive biomarker</strong> identifies differences in benefit or harm from a particular treatment. The <a href=\"https://www.ncbi.nlm.nih.gov/books/NBK402283/\" target=\"_blank\" rel=\"noopener noreferrer\">FDA–NIH BEST framework</a> sets out the predictive biomarker concept.</p>\n\n<p>If a model predicts poor survival, it does not follow that the patients it identifies will benefit more from a particular drug. To make that claim, you need evidence comparing treatment effects across biomarker groups, with a design that supports the comparison. Randomised evidence is especially valuable because treatment choices in observational data can be tied to disease severity, fitness, and other factors.</p>\n\n<p>Keep three claims separate: predicting a molecular feature, predicting a patient outcome, and predicting treatment benefit.</p>\n\n<p>For example, <a href=\"https://doi.org/10.1038/s41591-019-0462-y\" target=\"_blank\" rel=\"noopener noreferrer\">Kather and colleagues’ 2019 study</a> investigated whether deep learning could predict microsatellite instability from routine histology in gastrointestinal cancer. That is an interesting route from morphology towards a molecular feature. It does not, by itself, establish that an image model can replace the relevant clinical assays or determine who should receive immunotherapy.</p>\n\n<p>When reading a paper, write down the claim the study actually tested. Then compare it with the claim in the headline. The gap between the two is often where the useful discussion begins.</p>\n\n<h2>6. Give yourself a twelve-week first project</h2>\n\n<p>Twelve weeks is a suggested structure for a learning project, with approved or suitably public data already available. It is enough to practise a complete research cycle on a modest question. Access applications, annotation, and clinical validation can take much longer.</p>\n\n<ul>\n<li><strong>Weeks 1–2: define the question.</strong> Choose one cancer and one task. Read several relevant studies. Write down the population, input data, outcome, comparator, and intended use. Discuss the scope with a clinician or researcher who understands the setting.</li>\n<li><strong>Weeks 3–4: audit the data.</strong> Learn the Python needed to load and explore it. Create a data dictionary. Count patients and events, inspect missingness, and check labels. Decide how patients will be separated for development and testing.</li>\n<li><strong>Weeks 5–6: build a baseline.</strong> Use a simple approach and record your choices. Make the analysis runnable from the original permitted data through to the figures. Keep the test set closed.</li>\n<li><strong>Weeks 7–8: examine failures.</strong> Inspect errors and sensitivity to reasonable analysis choices. Investigate why performance changes. Decide whether a more complex model addresses an observed limitation.</li>\n<li><strong>Weeks 9–10: evaluate the frozen approach.</strong> Assess the measures relevant to the task, with uncertainty. If available, test on an independent cohort. Distinguish external validation from a held-out subset of the development population.</li>\n<li><strong>Weeks 11–12: explain what you found.</strong> Write a short report describing the data, methods, results, limitations, and next study needed. Include findings that weaken your initial idea. They are part of the result.</li>\n</ul>\n\n<p>In our hypothetical stromal project, the first phase might establish reproducible measurement against pathologist annotations. Investigating recurrence would require appropriately linked outcomes, adequate follow-up, enough events, and a separate validation plan. You can learn a great deal from the measurement phase without claiming to have developed a clinical risk tool.</p>\n\n<p>When approaching a supervisor, bring a one-page proposal: the question, why it matters, what data might be available, the simplest feasible analysis, and where you need help. Specificity makes it easier for someone to see how you could contribute.</p>\n\n<h2>7. Learn to recognise what still separates a model from patient care</h2>\n\n<p>A retrospective study tests performance on existing records. Real clinical use introduces different questions: whether the right input arrives on time, whether people understand the output, whether errors are caught, and whether the tool changes workload or decisions in useful ways.</p>\n\n<p>The <a href=\"https://doi.org/10.1136/bmj-2022-070904\" target=\"_blank\" rel=\"noopener noreferrer\">DECIDE-AI guideline</a> addresses early clinical evaluation, including the interaction between people and AI. The <a href=\"https://doi.org/10.1136/bmj-2023-078378\" target=\"_blank\" rel=\"noopener noreferrer\">TRIPOD+AI guideline</a> helps structure transparent reporting of prediction-model studies. Use these resources while planning, so you notice missing information before the paper is written.</p>\n\n<p>For a clinical project, involve the people who know the workflow, the data, the statistics, and the relevant governance requirements. Check consent or other applicable authorisation, access controls, and institutional rules. Use approved systems for sensitive patient information. Document model versions and a plan for monitoring performance if the system enters use.</p>\n\n<p>You can contribute before you know how to build a large neural network. Clarifying a label, checking a cohort definition, spotting an implausible result, or writing a reproducible analysis can materially improve a study.</p>\n\n<p>For me, a worthwhile first project is something another person can inspect: a clear question, a documented dataset, a defensible analysis, and an honest account of what remains uncertain. Choose one oncology problem this week, read three papers about it, and write that first page. You will have something concrete to learn from, and something concrete to bring to the next conversation.</p>"
},



{

    id: "ce-transforma-o-infectie-intr-un-cancer",
    title: "Ce transformă o infecție într-un cancer?",
    category: "medicine",
    date: "2026-10-03",
    excerpt: "Cum poate o infecție cu HPV să contribuie la cancerul cervical, deși majoritatea infecțiilor nu duc niciodată la cancer?",
    tags: [
        "gynaecology",
        "oncology",
        "HPV",
        "cancer-biology"
    ],
    content: `
        <p>
            <em>Despre HPV, controlul celular și diferența dintre posibilitate și inevitabilitate.</em>
        </p>

        <img
            src="images/hpv-clinic-snoopy.jpg"
            alt="Snoopy într-un halat alb, cu stetoscop și clipboard"
            style="width:100%;max-width:420px;height:auto;"
        >

        <p>Câți dintre noi nu am auzit de HPV? Este adesea prezentat drept unul dintre cele mai periculoase virusuri, însă această formulare simplifică prea mult problema.</p>

        <p>Un virus pătrunde într-o celulă. Ani mai târziu, în același țesut, poate apărea o tumoră.</p>

        <p>Între aceste două evenimente se află aproape întreaga problemă a cauzalității în biologie. Virusul nu se transformă într-un cancer. Celula infectată nu devine automat malignă. Iar trecerea timpului, singură, nu explică schimbarea.</p>

        <p>Atunci ce se întâmplă între ele?</p>

        <p>
            În cazul colului uterin, infecția persistentă cu anumite tipuri de papilomavirus uman, HPV, explică marea majoritate a cancerelor. Totuși, cele mai multe infecții sunt controlate de organism și devin nedetectabile, adesea în unul sau doi ani.
            <sup><a href="#sursa-1">1</a>, <a href="#sursa-2">2</a></sup>
        </p>

        <p>Avem, așadar, două propoziții adevărate: un virus poate cauza cancer, dar cei mai mulți oameni infectați nu dezvoltă cancer din cauza acelei infecții.</p>

        <p>Pentru a înțelege cum pot coexista aceste afirmații, trebuie să coborâm sub nivelul organului, până la regulile după care funcționează o celulă.</p>

        <h2>O celulă trebuie să primească permisiunea de a continua</h2>

        <p>Un epiteliu sănătos își înlocuiește celulele fără să-și piardă organizarea. Diviziunea, diferențierea și eliminarea celulelor sunt reglate prin rețele moleculare.</p>

        <p>HPV depinde de această infrastructură: nu dispune de propria mașinărie completă pentru replicarea ADN-ului. În ciclul său productiv, folosește celulele epiteliale și le modifică programele pentru a crea condiții favorabile copierii genomului viral.</p>

        <p>
            Un mecanism util pentru replicarea virusului poate destabiliza țesutul care îl găzduiește. Cancerul nu este un obiectiv al virusului, ci un posibil rezultat al perturbării persistente a controlului celular.
            <sup><a href="#sursa-3">3</a></sup>
        </p>

        <p>Două proteine ale tipurilor HPV cu risc oncogen înalt sunt esențiale pentru această poveste: E6 și E7.</p>

        <h2>Cum poate fi depășit un control fără modificarea instrucțiunilor?</h2>

        <p>Proteina celulară pRB ajută la controlul momentului în care celula începe să-și copieze ADN-ul. Ea funcționează ca o frână: când este activă, ține sub control proteinele care pornesc programul de diviziune.</p>

        <p>
            E7 poate slăbi această frână prin legarea de pRB. În cazul tipurilor HPV cu risc înalt, E7 poate favoriza și distrugerea pRB. Astfel, celula poate primi semnale de diviziune chiar atunci când nu ar trebui.
            <sup><a href="#sursa-4">4</a>, <a href="#sursa-5">5</a></sup>
        </p>

        <p>Stimularea proliferării nu înlătură însă toate obstacolele. Celulele au și sisteme care răspund la stres și la deteriorarea ADN-ului. Unul dintre principalii ‘gardieni’ este p53. El poate opri temporar diviziunea pentru a permite repararea problemelor sau, dacă acestea sunt prea grave, poate contribui la eliminarea celulei.</p>

        <p>
            E6 intervine în acest punct. În cazul HPV16, E6 se leagă de o enzimă celulară numită E6AP. Împreună, ele pot marca p53 pentru distrugere într-un sistem celular specializat, numit proteazom.
            <sup><a href="#sursa-6">6</a></sup>
        </p>

        <p>Consecința este importantă: o cale de protecție poate fi compromisă chiar dacă gena pentru p53 nu a fost distrusă sau modificată. Instrucțiunea genetică poate rămâne prezentă, dar proteina produsă este îndepărtată.</p>

        <p>Cancerul nu presupune întotdeauna distrugerea instrucțiunilor. Uneori începe prin blocarea sau deturnarea modului în care acestea sunt folosite.</p>

        <h2>De ce două proteine nu explică întregul cancer</h2>

        <p>
            E6 și E7 nu acționează doar asupra p53 și pRB. Ele pot influența mai multe procese din celulă, favorizând instabilitatea genomului și alte modificări relevante pentru transformarea celulară. Totuși, aceste efecte nu fac progresia inevitabilă. Contează persistența infecției, contextul țesutului, răspunsul imun și modificările suplimentare acumulate în celulele gazdei.
            <sup><a href="#sursa-3">3</a>, <a href="#sursa-5">5</a></sup>
        </p>

        <p>Imaginează-ți o populație de celule, fiecare cu mici diferențe biologice. Unele dispar. Altele supraviețuiesc și produc mai mulți descendenți. Dacă anumite modificări oferă un avantaj de proliferare sau de supraviețuire, populația se poate schimba în timp.</p>

        <p>Acesta este un proces evolutiv local. Nu are nevoie de intenție sau de un plan final. Are nevoie de variație și de condiții în care unele variante se reproduc mai eficient.</p>

        <p>De aceea, identificarea unei cauze nu echivalează cu predicția unui destin individual. O condiție poate contribui decisiv la un proces fără să fie suficientă pentru a-l produce singură.</p>

        <p>
            Pentru cancerele cervicale asociate HPV, infecția cu tipuri oncogene este o componentă cauzală fundamentală. Există însă și forme cervicale independente de HPV; afirmația că toate cancerele de col uterin sunt produse de HPV ar elimina această distincție.
            <sup><a href="#sursa-2">2</a>, <a href="#sursa-7">7</a></sup>
        </p>

        <h2>Când ADN-ul virusului devine parte din ADN-ul celulei</h2>

        <p>
            În unele tumori, secvențe virale sunt integrate în genomul gazdei. Această integrare poate perturba reglarea genelor virale și poate favoriza producerea E6 și E7, inclusiv prin afectarea regulatorului viral E2. De asemenea, poate fi asociată cu modificări ale genomului celular.
            <sup><a href="#sursa-8">8</a></sup>
        </p>

        <p>
            Integrarea nu este însă un pas universal și obligatoriu. Studiile genomice identifică și cancere HPV-pozitive fără integrare detectabilă. Există mai multe trasee către perturbarea persistentă a acestor programe.
            <sup><a href="#sursa-7">7</a></sup>
        </p>

        <p>O explicație biologică bună trebuie să păstreze aceste ramificații. O succesiune clară de etape poate fi utilă într-o schemă și, totuși, prea rigidă pentru a descrie un țesut real.</p>

        <h2>O limită microscopică schimbă diagnosticul</h2>

        <p>
            Modificările precanceroase ale epiteliului nu sunt sinonime cu un cancer invaziv. Invazia apare atunci când celulele tumorale traversează membrana bazală și pătrund în țesutul aflat dedesubt, numit stromă.
            <sup><a href="#sursa-9">9</a></sup>
        </p>

        <p>O structură microscopică marchează astfel o diferență importantă: proliferarea anormală rămâne limitată la epiteliu sau începe să ocupe țesutul din jur.</p>

        <p>
            Între infecție și invazie există posibilități de intervenție. Vaccinarea previne infecții noi cu tipurile HPV vizate; screeningul cervical urmărește riscul și modificările celulare, iar tratarea leziunilor precanceroase relevante poate împiedica progresia către cancer. Un test HPV pozitiv, luat singur, nu reprezintă un diagnostic de cancer.
            <sup><a href="#sursa-1">1</a></sup>
        </p>

        <p>Revenim, astfel, la celula de la început.</p>

        <p>În ea nu se află un viitor deja scris. Se află mecanisme care pot fi perturbate, procese care pot persista și o populație celulară care se poate modifica.</p>

        <p>Întrebarea „ce transformă o infecție într-un cancer?” cere mai mult decât numele unui virus. Cere să înțelegem cum o perturbare moleculară poate deveni, treptat, o schimbare a comportamentului unui țesut.</p>

        <p>Iar tocmai pentru că între cele două există un proces, există și locuri în care acesta poate fi întrerupt.</p>

        <h2>Surse</h2>

        <ol class="article-sources">
            <li id="sursa-1">
                <a href="https://www.cancer.gov/about-cancer/causes-prevention/risk/infectious-agents/hpv-and-cancer">
                    National Cancer Institute — HPV and Cancer
                </a>.
            </li>

            <li id="sursa-2">
                <a href="https://www.cancer.gov/types/cervical/causes-risk-prevention">
                    National Cancer Institute — Cervical Cancer Causes, Risk Factors, and Prevention
                </a>.
            </li>

            <li id="sursa-3">
                <a href="https://pubmed.ncbi.nlm.nih.gov/38630576/">
                    McBride, 2024 — Human malignancies associated with persistent HPV infection
                </a>.
            </li>

            <li id="sursa-4">
                <a href="https://pubmed.ncbi.nlm.nih.gov/2537532/">
                    Dyson et al., 1989 — The human papilloma virus-16 E7 oncoprotein is able to bind to the retinoblastoma gene product
                </a>.
            </li>

            <li id="sursa-5">
                <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC523272/">
                    Münger et al., 2004 — Mechanisms of Human Papillomavirus-Induced Oncogenesis
                </a>.
            </li>

            <li id="sursa-6">
                <a href="https://pubmed.ncbi.nlm.nih.gov/8221889/">
                    Scheffner et al., 1993 — The HPV-16 E6 and E6-AP complex functions as a ubiquitin-protein ligase in the ubiquitination of p53
                </a>.
            </li>

            <li id="sursa-7">
                <a href="https://www.nature.com/articles/nature21386">
                    The Cancer Genome Atlas Research Network, 2017 — Integrated genomic and molecular characterization of cervical cancer
                </a>.
            </li>

            <li id="sursa-8">
                <a href="https://www.nature.com/articles/npjgenmed20164">
                    Holmes et al., 2016 — Mechanistic signatures of HPV insertions in cervical carcinomas
                </a>.
            </li>

            <li id="sursa-9">
                <a href="https://www.cancer.gov/types/cervical/hp/cervical-treatment-pdq">
                    National Cancer Institute — Cervical Cancer Treatment (PDQ)
                </a>.
            </li>
        </ol>
    `
},
{
    "id": "este-spatiul-facut-din-pixeli",
    "title": "Este spațiul făcut din pixeli?",
    "category": "science",
    "date": "2026-10-03",
    "excerpt": "Un pixel al realității? Despre lungimea Planck, infinit și posibilitatea ca spațiul să apară din ceva mai fundamental.",
    "tags": [
        "physics",
        "mathematics",
        "space",
        "science"
    ],
    "content": "<img src=\"images/space-pixels-galaxy.jpg\" alt=\"Galaxie cu o spirală și relații matematice suprapuse\" style=\"width:100%;max-width:650px;height:auto;\">\n\n<p>Imaginează-ți că dai zoom-in la o fotografie. La început vezi o față. Apoi vezi pielea, firele de păr, textura. În schimb, dacă o micșorăm, fotografia se destramă în pătrățele colorate: pixeli.</p>\n\n<p>Acum fă același lucru cu Universul.</p>\n\n<p>Micșorează o galaxie. Un om. O celulă. Un atom. Un nucleu. Continuă să micșorezi până când instrumentele noastre nu mai pot vedea ce se întâmplă. Ce-ai găsi atunci?</p>\n\n<p>Un pixel al realității?</p>\n\n<p>Întrebarea pare intuitivă. Dacă orice imagine digitală are o rezoluție minimă, poate că și spațiul are una. Poate că, la scară suficient de mică, distanțele nu mai pot fi împărțite. Poate că Universul nu este o pânză continuă, ci o imagine cu o rezoluție atât de ridicată încât nu-i putem vedea pixelii.</p>\n\n<p>Ar fi o idee frumoasă. Și, ca multe idei frumoase din fizică, e mai complicată decât pare. Încă un motiv pentru care nu am dat bacul la fizică…</p>\n\n<h2>Cât de mic este „mic”?</h2>\n\n<p>Există o lungime numită lungimea Planck: aproximativ 1,6 x 10^-35 metri.</p>\n\n<p>Ca să ne apropiem de ordinul ei de mărime, imaginează-ți că mărești un proton până devine cât Universul observabil. Chiar și atunci, lungimea Planck ar fi mult mai mică decât un fir de păr din imagine.</p>\n\n<p>Este scala la care ne așteptăm ca teoriile noastre actuale să nu mai funcționeze împreună fără probleme. Relativitatea generală descrie gravitația și relația spațiul-timp la “big scale”; mecanica cuantică descrie lumea particulelor. În condiții extreme, avem nevoie de o teorie care să le împace. Iar lungimea Planck indică scala la care efectele gravitației cuantice ar putea deveni importante.</p>\n\n<p>Dar aici apare o capcană: lungimea Planck nu dovedește că spațiul este alcătuit din cubulețe minuscule. Este o măsură caracteristică obținută combinând constante fundamentale ale naturii. Ce înseamnă exact ea pentru structura spațiului depinde de teoria pe care o construim. Unele abordări ale gravitației cuantice propun o geometrie discretă; altele descriu lucrurile diferit. Nu avem încă un răspuns experimental decisiv.</p>\n\n<p>Cu alte cuvinte, știm unde devin suspecte intuițiile noastre. Nu știm sigur ce găsim acolo.</p>\n\n<h2>Problema cu o distanță care se poate împărți la nesfârșit</h2>\n\n<p>Să luăm o riglă și să marcăm mijlocul dintre două puncte. Apoi mijlocul dintre unul dintre capete și acel mijloc. Apoi mijlocul segmentului nou format.</p>\n\n<p>Putem continua la nesfârșit.</p>\n\n<p>Matematica descrie acest lucru fără să se complice prea mult: între două numere reale există mereu alte numere reale. Între 0 și 1 există 0,5. Între 0 și 0,5 există 0,25. Între 0 și 0,25 există 0,125. Nu există un ultim număr înainte de 0.</p>\n\n<p>Asta pare să pună o problemă mișcării. Ca să ajungi la ușă, trebuie mai întâi să parcurgi jumătate din drum. Apoi jumătate din ce-a rămas. Apoi jumătate din rest. Dacă trebuie să treci printr-o infinitate de segmente, cum ajungi vreodată?</p>\n\n<p>Aceasta este familia de paradoxuri asociate cu Zenon. Răspunsul matematic modern este că o sumă infinită poate avea o valoare finită:</p>\n\n<img src=\"images/space-pixels-fractions.png\" alt=\"O jumătate plus un sfert plus o optime plus o șaisprezecime și așa mai departe este egal cu unu\" style=\"width:100%;max-width:650px;height:auto;\">\n\n<p>Poți împărți drumul în infinit de multe segmente tot mai mici, iar suma lor să fie totuși un metru. Calculul ne permite să descriem mișcarea într-un spațiu continuu fără să cerem să „punem stop” la fiecare segment, unul câte unul.</p>\n\n<p>Dar asta rezolvă paradoxul matematic. Nu ne spune automat dacă spațiul fizic este, în realitate, continuu.</p>\n\n<p>Iar aici matematica își schimbă rolul: nu mai e doar limbajul cu care descriem o hartă. Devine una dintre posibilitățile despre cum ar putea fi construit teritoriul.</p>\n\n<h2>Dacă spațiul are pixeli, de ce nu-i vedem?</h2>\n\n<p>Un pixel de pe ecran are o poziție într-o grilă. Dacă ai mări destul, ai putea identifica marginile pătrățelelor. Dar spațiul nu este un ecran așezat într-o cameră mai mare. Dacă are o structură discretă, nu e obligatoriu să fie o grilă cubică ascunsă în fundal.</p>\n\n<p>Unele modele tratează spațiul-timp ca fiind alcătuit, la nivel fundamental, din elemente discrete — relații sau structuri care, la scală mare, ar putea produce ceva ce seamănă cu spațiul neted descris de relativitatea generală. În abordarea numită teoria mulțimilor cauzale, de pildă, spațiul-timp este modelat printr-o colecție discretă de evenimente legate prin relații cauzale. Alte programe de cercetare pornesc de la alte ingrediente matematice.</p>\n\n<p>Metafora pixelilor ajută doar până la un punct. Un pixel există într-un spațiu continuu: îl putem mări, îl putem privi din afară, îl putem încadra într-o grilă. Dacă spațiul însuși este discret, nu există neapărat un „afară” de unde să-i observăm pixelii.</p>\n\n<p>Poate că întrebarea „care este cel mai mic pixel?” nici nu e bine pusă. Poate că distanța și geometria nu sunt fundalul pe care se întâmplă Universul. Poate că ele apar din ceva mai fundamental, așa cum temperatura apare din mișcarea colectivă a moleculelor.</p>\n\n<p>Nu există „molecula de temperatură”. Există particule, iar temperatura este o descriere a comportamentului lor colectiv.</p>\n\n<p>Poate că spațiul e asemănător: nu o substanță pe care o găsim, ci o proprietate care apare din relațiile dintre lucruri mai elementare.</p>\n\n<h2>Dar dacă „neted” e doar o iluzie foarte bună?</h2>\n\n<p>O foaie de hârtie pare netedă de la distanță. La microscop, are fibre, denivelări, defecte. Totuși, pentru a scrie o ecuație despre desenul de pe ea, nu trebuie să descrii fiecare fibră.</p>\n\n<p>Fizica folosește adesea descrieri eficiente: aproximări care funcționează foarte bine la scara potrivită. Apa pare continuă când o torni într-un pahar, deși este alcătuită din molecule. Un drum pare continuu, deși îl putem reprezenta matematic prin coordonate și puncte.</p>\n\n<p>Asta lasă deschisă o posibilitate fascinantă: poate că spațiul continuu pe care îl percepem este real în același fel în care este reală temperatura. Nu fundamental, poate, dar nici pur imaginar. Este o proprietate colectivă care descrie bine lumea la scara noastră.</p>\n\n<p>Și dacă așa stau lucrurile, întrebarea nu mai este doar „din ce sunt făcuți pixelii spațiului?”. Devine: ce fel de relații trebuie să existe ca să apară distanța, direcția și forma?</p>\n\n<h2>Un Univers cu sau fără ultima zecimală</h2>\n\n<p>Noi ne imaginăm adesea că realitatea trebuie să aibă un nivel final. Că, dacă tot micșorăm, la un moment dat vom găsi ultima cărămidă, cea mai mică bucată de existență.</p>\n\n<p>Dar poate că dorința de a găsi o „ultimă piesă” vine din obiectele pe care le-am construit noi. Jucăriile au piese. Ecranele au pixeli. Cărțile au pagini. Așa că ne imaginăm Universul ca pe un obiect complicat, făcut din piese minuscule.</p>\n\n<p>Natura nu ne datorează însă o “cărămidă finală”.</p>\n\n<p>Poate că spațiul este discret. Poate că este continuu. Poate că această opoziție nu descrie corect nivelul fundamental al realității. Deocamdată, matematica ne poate arăta ce presupune fiecare variantă, iar fizica încearcă să găsească moduri de a le deosebi.</p>\n\n<p>Până atunci, putem face un experiment simplu: privește distanța dintre două puncte de pe ecran. Între ele poți imagina o jumătate. Apoi jumătatea jumătății. Apoi încă una.</p>\n\n<p>Matematica nu se oprește.</p>\n\n<p>Universul, poate. Sau poate că întrebarea însăși se oprește înaintea lui.</p>"
},

{
    "id": "my-museum-of-failures",
    "title": "My Museum of Failures",
    "category": "reflections",
    "date": "2026-10-02",
    "excerpt": "Inventar incomplet al lucrurilor pe care n-am știut să le păstrez.",
    "tags": [
        "reflections",
        "friendship",
        "identity",
        "medicine",
        "mental-health"
    ],
    "content": "<p style=\"font-family: var(--display); font-size: 1.35rem; line-height: 1.35; color: var(--ink-soft); margin: 0 0 28px; text-align: center;\">Inventar incomplet al lucrurilor pe care n-am știut să le păstrez.</p>\n\n<img src=\"images/sovix-museum.jpg\" alt=\"\" style=\"width: 100%; max-width: 900px; height: auto; display: block; margin: 0 auto 32px;\">\n\n<p>Dacă aș avea un muzeu, n-aș pune la intrare diplomele. Ar fi prea previzibil. Și, sincer, diplomele au deja suficiente rame în viața reală.</p>\n\n<p>Aș pune lucrurile pentru care încă n-am găsit o explicație suficient de bună încât să mă lase în pace. Pe etichetele exponatelor aș scrie puțin. Anul aproximativ. Ce credeam atunci. Ce știu acum. Unde încă mă mint, pentru că, evident, și autoamăgirea merită un colț expozițional.</p>\n\n<p>Am o slăbiciune pentru explicații. Dacă ceva doare, vreau să-i înțeleg mecanismul, să-i identific piesa defectă, să aflu dacă putea fi reparat înainte să se rupă. Uneori această curiozitate mă ajută. Alteori doar mă ține într-o cameră goală, analizând de ce au plecat ceilalți, deși pe ușă scria destul de clar „ieșire”.</p>\n\n<p>Așa că muzeul acesta ar avea și program de închidere. Nu foarte devreme, dar nici non-stop. La un moment dat trebuie să pleci acasă.</p>\n\n<h2>Sala I. Prieteniile cumpărate cu o viață întreagă în avans</h2>\n\n<p>Există oameni cărora le-am rezervat un loc în viitor înainte să aflu dacă își doreau să rămână în prezent.</p>\n\n<p>Nu cred că am fost singura. La o anumită vârstă, „pentru totdeauna” se spune cu ușurința cu care alegi o masă la cafenea. Ne imaginăm adulți, ocupați, poate în alte orașe, dar cumva păstrând aceeași apropiere. Aproape suspect de optimist.</p>\n\n<p>Nu ne întrebăm cine va iniția conversația după câțiva ani, cine va suporta schimbarea celuilalt sau ce vom face când afecțiunea nu va mai fi ajutată de faptul că ne vedem zilnic. Cât timp suntem în aceeași clădire, aceleași cercuri sociale sau aceeași perioadă de viață, relația pare să aibă și infrastructură. După aceea aflăm dacă merge și fără ea.</p>\n\n<p>Eu am confundat uneori intensitatea unei perioade cu durabilitatea unei relații. Dacă ne înțelegeam atunci, îmi părea firesc că ne vom înțelege și după ce deveneam alte persoane. Pentru că, desigur, oamenii se schimbă, dar prieteniile adevărate au obligația să rămână exact la fel. Altfel, ce fel de prietenii adevărate mai sunt?</p>\n\n<p>În vitrina aceasta aș pune presupunerea.</p>\n\n<p>Ce s-ar fi întâmplat dacă aș fi spus mai devreme că mă doare? Dacă aș fi cerut explicații, în loc să aștept ca lipsa mea să fie observată? Poate că unele prietenii ar fi continuat. Poate că altele s-ar fi terminat mai limpede, cu mai puține luni petrecute citind printre rânduri ca la examen.</p>\n\n<p>Dar există și un „dacă” mai greu: dacă aș fi făcut totul bine și tot ar fi plecat?</p>\n\n<p>Învăț să las loc acestei posibilități. Relațiile presupun libertatea celuilalt, inclusiv libertatea lui de a nu ne alege. Știu, foarte nepoliticos din partea libertății. Pot să-mi examinez greșelile fără să-mi atribui puterea absurdă de a fi putut controla întregul deznodământ.</p>\n\n<p>Încă îmi doresc prietenii care durează. Doar că încerc să nu mai plătesc, din prima, cu toate versiunile mele viitoare. Să lăsăm și pentru mai târziu câteva părți din mine, da?</p>\n\n<h2>Sala II. Timiditatea și contabilitatea lucrurilor nefăcute</h2>\n\n<p>Timiditatea mea a avut mereu argumente foarte rezonabile.</p>\n\n<p>Nu acum. Nu deranja. Mai pregătește-te. Probabil au deja pe cineva. O să pară că te crezi prea importantă. Poate mâine. Mâine e o zi excelentă pentru aproape orice lucru pe care nu vrei să-l faci azi!</p>\n\n<p>Niciodată nu suna a frică. Suna ca o persoană bine crescută, cu discernământ și un calendar impecabil. Îmi promiteam că voi vorbi atunci când voi fi suficient de pregătită. Pragul acesta se muta, însă, imediat ce mă apropiam de el.</p>\n\n<p>Există oportunități pe care le-am pierdut fără să primesc vreun refuz. N-am întrebat. N-am trimis. N-am spus „m-ar interesa”. Nu m-am băgat destul în seamă. În absența unui răspuns real, am produs singură unul și apoi m-am comportat ca și cum fusese emis de o autoritate competentă. Ministerul imaginar al respingerilor, probabil..</p>\n\n<p>Mă întreb cine aș fi devenit dacă aș fi avut mai mult curaj. Întrebarea are un aer seducător: într-o viață alternativă , sunt spontană, sigură pe mine și perfect capabilă să intru într-o încăpere fără să-mi negociez mai întâi dreptul de a exista în ea.</p>\n\n<p>Desigur, acea femeie imaginară nu trebuie să suporte niciunul dintre riscurile mele reale. E foarte ușor să fii curajoasă într-o biografie care nu s-a întâmplat. Și foarte ușor să fii impresionantă când nu trebuie să trimiți efectiv mesajul.</p>\n\n<p>Ce pot face eu este mai puțin spectaculos. Să întreb înainte să mă declar respinsă. Să accept că pot avea o voce tremurată și o întrebare bună în aceeași propoziție. Să nu mai confund disconfortul de a mă expune cu dovada că ar trebui să tac.</p>\n\n<p>Poate că uneori voi fi refuzată. Șocant, știu! Dar măcar refuzul va aparține realității, nu departamentului meu intern de scenarii care nu s-au întâmplat încă.</p>\n\n<h2>Sala III. Abraziunea</h2>\n\n<p>În sala aceasta exponatele au margini. Unele chiar zgârie. Vă rog să nu vă sprijiniți de vitrine!</p>\n\n<p>Am gestionat uneori relațiile cu abraziune. Am vrut claritate și am apăsat prea tare. Am avut lucruri de spus, dar le-am însoțit de atâta tensiune încât interlocutorul ajungea să răspundă tonului meu, iar eu mă simțeam și mai puțin înțeleasă. Practic, încercam să deschid o conversație și reușeam să inaugurez un proces.</p>\n\n<p><em>When your baseline is depth, everything really is that deep.</em></p>\n\n<p>Pentru mine, gesturile au implicații. Consecvența contează. Considerarea celeilalte persoane contează. Intențiile contează. Ca să zicem că toți bărbații sunt proști și narcisiști, ar fi o exagerare. Contează ce promiți, ce retragi, ce lași intenționat neclar și cât de des îl obligi pe celălalt să ghicească. Nu pot trăi confortabil într-o relație în care orice întrebare serioasă primește replica „te gândești prea mult”. Uneori mă gândesc prea mult. Alteori chiar există ceva la care merită să ne gândim. Nu orice alarmă e falsă doar pentru că sună des.</p>\n\n<p>Și da, înțeleg atracția propoziției <em>the depth of a woman will drown a shallow man</em>. Îți oferă, după multă îndoială, permisiunea de a nu te mai micșora. Ar fi prea convenabil ca orice om care nu mă înțelege să devină, prin definiție, superficial. Ce coincidență extraordinară ar fi ca eu să am mereu profunzime, iar ceilalți să aibă mereu probleme de înot.</p>\n\n<p>Uneori suntem incompatibili. Alteori eu explic prost. Uneori celălalt evită responsabilitatea. Alteori aduc într-o conversație nouă furia strânsă în zece conversații vechi și mă mir că interlocutorul nu știe deja tot sezonul anterior.</p>\n\n<p>Dacă aș fi fost mai blândă, ar fi rămas? Poate. Dar merită întrebat și ce fel de blândețe mi-ar fi fost cerută: răbdare sau dispariție? Să formulez mai bine ori să nu mai cer nimic?</p>\n\n<p>Nu vreau să-mi tratez onestitatea și standardele mari ca pe niște defecte care trebuie eliminate ca să pot fi iubită. Vreau, însă, să-mi asum felul în care le pun în lume. Pot cere respect fără să transform fiecare discuție într-un proces. Pot pune o limită înainte să ajung atât de rănită încât s-o folosesc ca pe o armă.</p>\n\n<p>Aici păstrez responsabilitatea mea. Nu toată vina.</p>\n\n<h2>Sala IV. Coridorul academic care pare să nu ducă nicăieri</h2>\n\n<p>La medicină, progresul altora pare uneori foarte ușor de recunoscut.</p>\n\n<p>Practica potrivită, deseori pe chirurgie, adeseori când studentul nici la semiologie chirurgicală nu a fost, sau nu a exersat vreun nod înainte. Spitalul potrivit, medicul potrivit. Specialitatea despre care pot vorbi fără să înceapă printr-o explicație de zece minute. Îi vezi și ai impresia că înaintează într-o direcție verificabilă, cu indicatoare și oameni care au trecut deja pe acolo. Tu, în schimb, ai o hartă desenată pe spatele unei foi și cineva a vărsat cafea peste legendă, și mai e scrisă și în klingoniană.</p>\n\n<p>Eu deschid o pagină de Github.</p>\n\n<p>Scriu cod, încerc să înțeleg un model, mă întorc la biologie, apoi la statistică. Îmi trebuie timp să explic ce fac și încă mai mult timp să explic de ce are legătură cu medicina. Uneori mă împart între atâtea lucruri încât fiecare primește suficient din mine ca să mă obosească, dar prea puțin ca să mă mulțumească. O strategie excelentă dacă scopul este să fii simultan ocupată și nesigură.</p>\n\n<p>Așa apare sentimentul stagnării. Muncesc, însă nu mă recunosc în forma obișnuită a progresului colegului meu. El are un traseu. Eu am tab-uri deschise.</p>\n\n<p>Dacă aș fi ales un drum mai familiar, mi-ar fi fost mai ușor? Probabil, în anumite privințe. Aș fi avut mai puține lucruri de justificat. Poate și mai puține motive să mă îndoiesc. Poate și mai puține motive să mă întreb dacă nu cumva am confundat curiozitatea cu direcția.</p>\n\n<p>Totuși, nici interesul pentru coding în medicină nu mă scutește de o întrebare incomodă: chiar construiesc ceva sau mă refugiez în posibilități? Un domeniu nepavat poate deveni și o scuză elegantă pentru lipsa unei direcții. „Sunt interdisciplinară” sună foarte bine până când cineva întreabă: „Bine, și ce ai terminat?”</p>\n\n<p>De aceea încerc să mă uit la lucruri concrete. Ce am terminat? Ce înțeleg acum și nu înțelegeam acum trei luni? Ce poate fi verificat, folosit, corectat de altcineva? Ce există în afara capului meu și a celor șaptesprezece documente numite „final_final_acum_chiar_final”?</p>\n\n<p>Îmi permit să aleg un drum diferit. Îmi cer să merg pe el. Nu doar să-i studiez posibilitățile, să-i analizez riscurile și să-i fac o prezentare mentală foarte convingătoare.</p>\n\n<h2>Sala V. Lucrurile pe care trebuie să le numim</h2>\n\n<p>În sala aceasta trebuie să las metaforele să se oprească puțin. Nu pentru că metaforele ar fi inutile, ci pentru că uneori pot deveni o perdea foarte elegantă.</p>\n\n<p>Am avut gânduri suicidale.</p>\n\n<p>Nu mi-e rușine să scriu asta. Mi se pare mai greu de suportat ideea că asemenea lucruri trebuie ascunse până când devin o poveste suficient de ordonată pentru confortul celui care o ascultă. Ca să fie clară, coerentă, cu început, mijloc și concluzie. Eventual și cu o lecție la final, ca să nu fi suferit degeaba.</p>\n\n<p>Poți avea proiecte, ambiție, umor și planuri pentru anul următor, iar în același timp să treci printr-o suferință despre care cei din jur nu știu. Poți răspunde la mesaje, poți merge la cursuri, poți face glume și poți părea funcțională. Creierul uman este, printre altele, un actor foarte convingător. Faptul că pot vorbi coerent despre viața mea nu înseamnă că fiecare parte a ei a fost ușor de locuit.</p>\n\n<p>Nu voi pune aici o explicație perfectă. Nu vreau nici să transform această experiență într-un certificat de profunzime. Suferința psihică nu trebuie să producă artă, performanță sau o lecție memorabilă ca să merite luată în serios. Nu trebuie să iasă nimic frumos din ea. Uneori e doar durere. Atât. Foarte neproductivă, dar reală.</p>\n\n<p>Mă pot întreba ce s-ar fi întâmplat dacă aș fi vorbit mai devreme. Dacă cineva ar fi întrebat altfel. Dacă aș fi găsit cuvintele. Dar nu vreau ca această examinare să devină încă o formă de pedeapsă pentru mine. Nu vreau să transform fiecare „dacă” într-un mic tribunal cu program prelungit.</p>\n\n<p>Nici această sală nu ar trebui numită „eșec”. O includ fiindcă ar fi necinstit să fac inventarul vieții mele și să păstrez doar lucrurile care arată bine sub lumina unei reflecții literare.</p>\n\n<p>Vreau să pot spune ce am trăit fără să trebuiască să demonstrez imediat că am depășit totul. Vreau să existe loc pentru conversația aceasta și înainte de finalul fericit. Dacă există un final fericit. Dacă nu, măcar să existe oameni cu care să nu trebuiască să mă prefac că sunt bine ca să merit să rămân.</p>\n\n<h2>La ieșire</h2>\n\n<p>La sfârșit, vizitatorul ar putea observa că muzeul conține și obiecte etichetate greșit. Unele au fost puse în sala „eșecuri” doar pentru că nu știam unde altundeva să le așez.</p>\n\n<p>Unele lucruri din muzeu sunt greșeli. Altele sunt despărțiri, limite sau perioade de suferință. Multă vreme le-am pus pe toate sub același titlu fiindcă verdictul asupra mea venea mai repede decât înțelegerea. Era mai simplu să spun „am eșuat” decât să stau cu toate nuanțele. Nuanțele sunt obositoare. Nu au nici măcar o etichetă bună.</p>\n\n<p>Acum aș vrea să schimb etichetele, acolo unde pot.</p>\n\n<p>La ieșire n-aș pune o lecție mare. Aș pune un caiet deschis, în care să mai pot adăuga ceva după ce plec. Poate un afterthought, un epilog.</p>\n\n<p>Fiindcă am încă o viață de trăit, iar inventarul acesta, oricât de atent, nu are dreptul să-i țină locul. Și, între noi fie vorba, muzeul se închide la o oră decentă.</p>"
},

    {
        id: 'arta-sublima-de-a-face-lucruri-singura',
        title: 'Out-of-distribution: pot să exist dincolo de varietatea pe care a învățat-o grupul?',
        category: 'reflections',
        date: '2026-10-01',
        excerpt: 'No one is coming to save you. Get up.',
        tags: ['reflections', 'solitude', 'friendship', 'identity'],
        content: `
            <p style="font-family: var(--display); font-size: 1.35rem; line-height: 1.35; color: var(--ink-soft); margin: 0 0 28px; text-align: center;">Singurătatea ca stil. Independența ca punct de observație.</p>

            <img src="images/solitude-as-style.jpg" alt="" style="width: 100%; max-width: 720px; height: auto; display: block; margin: 0 auto 32px; border: 1px solid var(--border-color);">

            <p>N-am avut niciodată mulți prieteni. O spun fără să-mi construiesc o aură de personaj melancolic și fără să pretind că am descoperit, prin suferință, o formă superioară de luciditate. Multă vreme am privit faptul acesta ca pe o eroare de caracter, ca pe un detaliu pe care ar fi trebuit să-l corectez dacă voiam să particip la viața obișnuită a celorlalți. Îmi imaginam că există o formulă simplă: fii mai sociabilă, mai ușoară, mai puțin tu, îmbracă-te de la aceleași magazine de haine and call everybody ‘vere’. Apoi, într-o zi, oamenii vor începe să te aleagă fără ca tu să mai simți că trebuie să prezinți o cerere de înscriere. Sometimes, îmi doresc să fi existat o astfel de cerere, ca formularul de alegere ai marilor președinți de la SSMB.</p>

            <p>Cei care urmăresc blogul de mai multă vreme știu că am fost la Sava. Colegiul Regal, atitudinea de elitism neegalat și goana după ‘cine fumează iarbă și de unde?’. Nu e nevoie să reiau toată povestea; ajunge să spun că, pe măsură ce bisericuțele se formau, eu am rămas pe dinafară. Nu ca într-un moment cinematografic, cu o ușă trântită și o replică memorabilă, d-aia de te sufocă deși tu încă ai aer. Mai degrabă în felul lent, aproape administrativ, în care îți dai seama că oamenii au început să se caute între ei, iar numele tău nu prea mai apare în propozițiile lor, cel puțin, nu într-un mod bun.</p>

            <p>A fost dureros. Uf! Ce îmi mai place să mă plâng de asta! Ar fi comod să spun că am privit totul de la distanță cu o liniște aristocratică, snoabă, plină de mine, de parcă solitudinea îmi oferea un aer delicat; dar nu așa funcționează excluderea: întâi te întrebi ce ai făcut, apoi ce n-ai făcut, apoi dacă există o variantă a ta care ar fi fost suficient de plăcută încât să fi fost păstrată în cerc. Abia după aceea, poate, începi să vezi cercul însuși. Iar în afara lui a apărut un efect out-of-the-box: nu devenisem mai înțeleaptă decât ceilalți, dar puteam observa felul în care se lega apropierea fără să fiu obligată să-i spun prietenie doar fiindcă îmi doream să aparțin.</p>

            <h2>Ce se vede din afara cercului: Axioma marilor prietenii</h2>

            <p>Privită din afară, o bisericuță începe să semene cu un graf neural: oamenii sunt nodurile, iar micile loialități, muchiile. Se vede cine caută pe cine, cine păstrează un loc la masă, cine râde înainte să înțeleagă gluma și cine tace când gluma îl privește pe cel care nu e de față. Se văd prieteniile care cresc dintr-o afinitate reală, dar și alianțele de circumstanță, încheiate din nevoia simplă de a nu rămâne singurul om fără pereche la pauza de țigară (ah, dar ce mult au suferit după foișorul ăla!). Din afară, toate acestea sunt vizibile. Din afară, însă, nu sunt și pe deplin inteligibile.</p>

            <p>Și totuși, hai să fim serioși: uneori îi vezi pe aceiași oameni comportându-se atât de prost încât orice interpretare sofisticată pare un act de charity intelectual. Nu vorbesc despre răutate grandioasă, cu intenții articulate și muzică dramatică. Vorbesc despre prostia obișnuită, mică și sigură pe ea; despre cum un grup poate suspenda bunul-simț al fiecărui membru fără ca nimeni să observe că a fost suspendat. Oamenii spun lucruri pe care singuri poate le-ar fi considerat penibile, râd de lucruri pe care nu le-ar fi găsit amuzante în doi și confundă acordul dintre ei cu faptul că au dreptate. Apartenența, uneori, e un sedativ foarte eficient.</p>

            <p>Nu spun asta ca să pun propria mea opinie pe un piedestal. Când stai prea mult pe dinafară, există tentația de a transforma excluderea într-o tribună: ei sunt superficiali, eu văd mai departe; ei sunt proști, eu sunt doar neînțeleasă. E o poveste care poate proteja orgoliul exact în locul în care a fost rănit. Poate chiar să fie adevărată în anumite privințe; tot nu devine adevărul întreg. E posibil să vezi limpede unele lucruri și să ratezi altele. E posibil să fii exclusă pe nedrept și să nu fii, prin asta, scutită de propriile erori. Asta e partea neplăcută a lucidității: nu-ți oferă un certificat de superioritate, doar îți ia câteva scuze.</p>

            <h2>Prietenia nu e simpla proximitate</h2>

            <p>Aristotel ar fi recunoscut, probabil, diferența dintre a te afla lângă cineva și a-i fi prieten. În <em>Etica Nicomahică</em>, el vorbește despre prietenii întemeiate pe utilitate, pe plăcere și pe virtute. Primele două nu sunt neapărat false; sunt doar legate de ceea ce oamenii găsesc folositor sau plăcut unul la celălalt. Prietenia mai adâncă presupune să-i dorești celuilalt binele pentru el însuși, nu doar pentru ce îți oferă prezența lui. Mi se pare o distincție frumoasă și, în același timp, destul de nemiloasă. Ne obligă să ne întrebăm dacă ținem la omul din fața noastră sau la felul în care ne simțim când ne confirmă locul în grup.</p>

            <p>Poate că unele bisericuțe se formează tocmai fiindcă nimeni nu se oprește să pună întrebarea aceasta. Între oameni apare o înțelegere tacită: îți ofer apartenență, tu îmi oferi confirmare; râdem de aceleași lucruri, ne apărăm reciproc până când apărarea devine incomodă și, dacă unul dintre noi se schimbă, reevaluăm înțelegerea. Nu e neapărat un pact conștient. Tocmai de aceea merită privit cu atenție. Morala relațiilor nu se vede doar în declarațiile solemne despre loialitate, ci în gesturile repetitive: cine e ascultat, cine e făcut să se simtă ridicol, cine poate să spună „nu” fără să plătească pentru asta cu exilul.</p>

            <p>Kant ar fi pus, într-un alt limbaj, problema demnității: celălalt nu trebuie redus la un instrument pentru confortul, prestigiul sau siguranța noastră. Uneori folosim oamenii ca pe niște garanții împotriva singurătății: îi ținem aproape fiindcă ne confirmă că suntem acceptabili, îi părăsim când nu ne mai oferă aceeași funcție. Dar principiul acesta se întoarce și spre mine. Nu pot pretinde că îi văd pe ceilalți ca persoane întregi dacă îi reduc pe toți la „proștii care m-au lăsat pe dinafară”. Pot să recunosc că un comportament a fost prostesc, chiar crud, fără să pretind că am înțeles tot ce era în spatele lui. E o diferență mică în frază și destul de mare în conștiință.</p>

            <h2>Singurătatea și ce face mintea cu ea</h2>

            <p>Psihanaliza oferă o altă lentilă, nu un verdict. Freud a observat cât de mult se schimbă individul în interiorul unei mulțimi: identificarea cu grupul și cu persoana pe care grupul o urmează poate slăbi, pentru o vreme, distanța critică față de propriile impulsuri. Nu e nevoie de o mulțime uriașă. Uneori ajunge un cerc mic, destul de strâns cât să-și construiască un ideal comun și destul de nesigur cât să aibă nevoie de cineva în afara lui. Excluderea acelui cineva poate deveni o metodă de a confirma, fără discuții, cine aparține și cine nu.</p>

            <p>Nu spun că fiecare grup își alege conștient un outsider, nici că eu aș putea reconstitui psihanalitic viețile colegilor mei God forbid, pe unii de-abia i-am suportat, întrucât e arhi-dificil să pretinzi că știi ce gândește o persoană cu mărgele în cap, în loc de creier. Asta ar fi și absurd, și lipsit de modestie. Spun doar că apartenența are o parte afectivă pe care rareori o recunoaștem: ne apără de incertitudine. Când știm cine suntem „noi”, avem impresia că știm și cine suntem. Un „noi” bine sudat poate să aline frica, dar uneori o alină cerându-i cuiva să rămână în afara pronumelui.</p>

            <p>Și eu am avut mecanismele mele de apărare. Dacă nu mă includeau, puteam să spun că nici nu mi-ar fi plăcut să fiu acolo. Dacă mă durea, puteam să transform durerea într-o teorie despre cât de ridicoli sunt oamenii. Dacă nu primeam explicații, puteam să umplu golul cu explicația cea mai convenabilă pentru orgoliu. În termenii psihanalizei, se poate vorbi despre raționalizare, despre apărarea sinelui printr-o poveste coerentă. Uneori, chiar și „eu doar observ” e o haină elegantă pusă peste o rană. Nu e o minciună completă; e doar o propoziție care nu spune tot.</p>

            <p>Donald Winnicott scria despre capacitatea de a fi singur — o capacitate care, în dezvoltarea lui teoretică, nu se confundă cu abandonul și nici nu se naște din simpla lipsă a celorlalți. A putea rămâne cu tine însăți presupune, într-un fel, să fi cunoscut o prezență suficient de sigură încât absența ei să nu fie catastrofală. Mi se pare o idee delicată, fiindcă refuză să transforme independența într-un slogan. Nu devenim întregi fiindcă nu mai avem nevoie de nimeni. Dar putem învăța, treptat, să nu tratăm fiecare absență ca pe o sentință asupra valorii noastre.</p>

            <p>Poate că a face lucruri on your own a început pentru mine ca o formă de adaptare. Apoi a devenit un exercițiu de libertate. Nu mă refer la cine știe ce gesturi spectaculoase; mă refer la lucruri mici, aproape ridicol de simple: să merg într-un loc fiindcă vreau să-l văd, să-mi iau o cafea de la 5 fără să am nevoie de un companion, să nu anulez o zi întreagă fiindcă n-a apărut invitația care ar fi făcut-o să pară validă. La început, e stânjenitor. Apoi e liniște. După aceea, observi că nu s-a întâmplat nimic rău.</p>

            <h2>Nu o scuză a retragerii</h2>

            <p>Nu vreau să fac din singurătatea mea o ideologie. Ar fi prea simplu să declar că oamenii nu merită efortul, că orice grup e o convenție mediocră și că cel mai înțelept lucru e să te retragi din toate înainte să fii rănită. Asta nu ar fi independență, ci o frică purtând un palton foarte bine croit. Îmi doresc prietenii. Îmi doresc oameni în fața cărora nu trebuie să-mi editez fiecare propoziție, oameni care știu să rămână prezenți și când nu e nimic de câștigat din prezența lor. Doar că nu mai vreau să confund dorința de apropiere cu obligația de a păstra lângă mine orice om care a stat suficient de aproape.</p>

            <p>Unii oameni se dovedesc, pe zi ce trece, „urzici”. A te îndepărta de ei nu e întotdeauna o condamnare morală. Poate fi doar recunoașterea faptului că apropierea are costuri, iar costurile acestea nu devin nobile numai fiindcă sunt suportate în tăcere. Etica grijii, care ia în serios vulnerabilitatea și responsabilitatea dintre oameni, nu ne cere să ne oferim tuturor în aceeași măsură. Grija fără limite poate deveni o altă formă de dispariție a sinelui.</p>

            <p>Așa că încerc să mențin două adevăruri deodată. E bine să fii capabil să pleci singur. E bine și să-ți dorești ca, într-o zi, cineva să meargă lângă tine fără să trebuiască să-l convingi că meriți compania sa. Independența nu înseamnă să nu mai întinzi niciodată mâna; înseamnă să nu-ți pui întreaga viață în palma cuiva care poate să o închidă.</p>

            <p>Poate că nu e o sentință și nici o laudă a autosuficienței. Poate e doar clipa în care încetezi să aștepți ca ușa cercului să se deschidă înainte să ai voie să-ți continui drumul. Nu trebuie să-i ierți pe toți ca să pleci. Nu trebuie să te prefaci că nu te-a durut. Trebuie doar să nu lași durerea să-ți aleagă, pentru totdeauna, direcția.</p>

        `
    },

    {
        id: 'suferinta-si-arta',
        title: 'Sufletul omului se îmbogățește prin suferință',
        category: 'reflections',
        date: '2024-06-21',
        excerpt: 'O reflecție asupra suferinței ca stihie primordială și catalizator al creației, inspirată de omagiul adus lui Chadwick Boseman și viziunile filosofice ale lui Nietzsche și Kierkegaard.',
        tags: ['reflections', 'philosophy', 'art', 'existence'],
        content: `
             <img src="images/human-soul.png" alt="The Essence of the Human Soul" style="width: 100%; max-width: 400px; display: block; margin: 0 auto 30px; border: 1px solid var(--border-color);">
             
            <p>Sufletul omului se îmbogățește prin suferință, a zis Nietzsche odată. Acum câteva zile am văzut o postare despre galeria de artă creată în onoarea lui Chadwick Boseman din Los Angeles, menită nu numai să-l comemoreze pe unul dintre cei mai iubiți actori din era noastră, ci și să promoveze viziunea artistică a tinerilor afro-americani într-o industrie ostilă și lipsită de toleranță precum Hollywood. M-a pus pe gânduri și, dintr-una în alta, am ajuns să găsesc o adevărată pletoră de astfel de monumente, expoziții și evenimente artistice organizate pentru a onora moștenirea creativă unor lideri de opinie și călăuze în diverse domenii. Suferința este o stihie primordială, un animal fără stare și fără scop, ce umblă bezmetic și răscolește întreaga ființă umană, aducând cu ea o profundă schimbare. În mijlocul acestei furtuni totuși, omul a reușit să-și confrunte limitele propriei sale existențe și să-și sculpteze haotic o nouă formă de renaștere, prin artă.</p>

            <p>O să fiu sinceră, eu nu sunt un cititor avid de filosofie, dar puținii gânditori pe care i-am trecut prin filtrul minții, emblematici desigur pentru ideologiile promovate, sunt vitali a fi menționați în scopul acestui umil articol (scris între sesiuni de învățat la chimie și biologie), fix pentru a reuși să cuprind pe cât se poate “drama” sufletului uman. Kierkegaard, cel care mănâncă melancolie pe pâine dimineața , a văzut suferința ca pe o condiție necesară autenticității. Sub semnul acestei suferințe se nasc discuții fără de care noi nu ne-am putea bucura cu adevărat de viață. De câte ori n-am fost puși, deși într-o agonie cumplită, să ne recunoaștem cu adevărat intențiile față de altcineva, deoarece ne simțeam pur și simplu sufocați de un context social în care nu eram chiar noi? Kierkegaard oferă argumentul că prin suferință, individul se apropie mai mult de o înțelegere mai profundă a sinelui - așa cum considera Kant sinceritatea ca pe o datorie morală față de cei din jur, aceeași onestitate este valabilă și către noi înșine. Întrebarea e, trebuie să suferim ca să fim sinceri și, astfel, să ne dezvoltăm emoțional și spiritual? (Kierkegaard face referință și la o legătură cu divinitatea, dar trecem peste deoarece eu n-am fost niciodată încântată de argumente religioase) Da și nu. Este imperativ să fim sinceri de la început pentru a evita suferința, normal, dar această durere resimțită nu trebuie să ne fie fatală. Dimpotrivă, cu cât ne gândim mai mult la starea pe care o simțim (și nu doar “ne gândim” sau “analizăm lucid”, pentru că raționalizarea sentimentelor nu a ajutat niciodată pe nimeni, mă uit la tine Ștefan Gheorghidiu), cu atât ne apropiem de cunoașterea deplină a sinelui. Frumusețea umanității rezidă în capacitatea noastră de a transcende lumea fizică prin intermediul apanajului de emoții deopotrivă “bune și rele”, imortalizându-le de cele mai multe ori prin artă. E ceva dulce-amar să vezi cum lumina cântărețului sau pictorului tău preferat încă se reflectă ca printr-un caleidoscop al timpului în operele lor, însuflețite chiar de publicul ce le vede.</p>

            <p>În “Așa grăit-a Zarathustra”, Nietzsche vede suferința ca pe o parte esențială a vieții, susținând ideea de “eternă reîntoarcere”’, de ciclicitate a universului; suferința, după el, trebuie acceptată și transformată într-o forță creatoare. Și dacă este vorba de o astfel de viață dusă la infinit, în care tot ce s-a întâmplat, se întâmplă și se va întâmpla vreodată va continua să se repete la nesfârșit, vorbim atunci de o nevoie de “Amor fati”, o iubire a destinului - inclusiv suferințele și hopurile peste care dăm. Fără o astfel de abordare, ne-ar fi greu să credem că nu suntem subjugați de vreun monstru intergalactic care se hrănește cu visele rele ale oamenilor. De aceea, atâta timp cât trăim, învățăm să ne obișnuim cu suferința și, mai departe, să o canalizăm către ceva ce ne hrănește sufletul, ce ne aduce pacea primordială, liniște, bucurie. De asta creăm, pentru noi, pentru speranța că totul va fi bine, și pentru trecutul plin de amintiri ce nu se vor uitate.</p>
        `
    },
    {
        id: 'plasmyrage',
        title: 'Plasmyrage: O Odă închinată sângelui',
        category: 'coding',
        date: '2025-09-17',
        excerpt: 'Un proiect personal care a început din dorința de a crea ceva tangibil cu propriile mâini. Learning tools made by students for students.',
        content: `
            <p>O Oda închinată sângelui? Plasmyrage a pornit din dorința oricărui student la medicină, care încă din prima zi se visează „mare medic", de a face ceva TANGIBIL cu propriile mâini.</p>
            
            <p>Medicina, în esență, reprezintă dedicare și ambiție. Dedicare, evident, pentru a continua drumul deja început încă de la meditațiile din liceu pentru admitere, pentru menținerea acelui mindset de „best of the best". Iar ambiția? Ei bine, de obicei se rezumă la ambiția notelor, a burselor și la dorința de a-ți zdrobi competiția. Nimic greșit cu acest spirit de gladiator academic, desigur.</p>
            
            <p>Dar la mine ambiția nu a avut niciodată vreo legătură intimă cu educația formală. Tot ce am făcut până acum a fost o necesitate — ar fi fost „incomod" să nu reușesc în ceea ce îmi propun. Dar altceva mă rodea pe dinăuntru: extracurricularele, lucrurile „în plus" pe care aș fi putut să le creez cu adevărat. Cluburi? Nu aveam destulă personalitate pentru ele. Olimpiade? Da, poate, dar doar ca să alung plictiseala care mă lovea atunci când CHIAR trebuia să muncesc pentru rezultate (OLAV nu iartă haterii Anei Karenina). Proiecte personale, însă, 100% sub controlul meu, fără reguli stricte? Oh, da. Așa s-a născut ideea: **learning tools made by students for students**. Se poate? Short answer: da, cu încăpățânare, GitHub și Gemini care te privește ironic de fiecare dată când codul refuză să ruleze.</p>
            
            <p>Consider că oricine poate învăța să codeze. Însă de la a „coda" până la a „programa" e o distanță mare, străbătută de elemente de analiză, algebră, matematică pură, guys. Nu e imposibil. Dar ce e cu adevărat dificil? Brainstorming-ul și, implicit, structurarea proiectului. Poți avea cea mai spectaculoasă idee, dacă nu știi CE să faci cu ea, tot în sertar rămâne. Plasmyrage a fost conceput ca un *baby-project*, în sensul că nu mi-aș fi imaginat vreodată să îl realizez atât de repede și nici să îmi depășească așteptările privind funcționalitatea. Era un test drive, iar eu nu aveam nici măcar carnet de condus. Ce m-a motivat să continui? Ambiția. Dar nu ambiția hrănită de aplauze și recunoaștere, ci ambiția de a-mi dovedi mie că pot. Că nimic nu e imposibil cu suficientă încăpățânare (și, indirect, cu influența unui cadru didactic pasionat de domeniul hematologiei).</p>
            
            <p>Din punct de vedere tehnic, Plasmyrage s-a construit pe câteva piloni simpli dar deloc banali: **HTML și CSS** pentru partea vizuală minimalistă, **JavaScript** pentru interactivitate, și, inevitabil, repo-ul de pe **GitHub** care a fost atât teren de joacă, cât și câmp de bătălie. Am jonglat cu structuri de date și logica aplicației până să prindă contur ceva care să nu pară doar o machetă, ci un instrument funcțional. Nu am folosit framework-uri sofisticate — intenționat. A fost mai mult despre a înțelege „scheletul" din spatele aplicației, decât despre a masca imperfecțiunile cu unelte avansate. Partea tehnică a fost, paradoxal, mai puțin despre „a scrie cod" și mai mult despre a învăța să îți păstrezi calmul când ceva aparent banal refuză să funcționeze. În concluzie, Plasmyrage nu e doar un proiect, ci un exercițiu de răbdare, disciplină și (să recunoaștem) un strop de nebunie. Nu garantez că va schimba modul în care studenții privesc medicina sau învățarea. Dar garantez că m-a schimbat pe mine. Și cred că, în fond, asta e esența oricărui demers „tangibil": nu produsul final, ci omul care devii pe parcurs.</p>
        `,
        tags: ['coding', 'javascript', 'html', 'css', 'github', 'medical-education']
    },
    {
        id: 'despre-schimbare',
        title: 'Despre Schimbare și Autenticitate',
        date: '2024-07-14',
        category: 'reflections',
        tags: ['reflections', 'philosophy', 'identity'],
        excerpt: 'Lumea în care trăim este una în care schimbarea nu este doar inevitabilă, ci și vitală pentru supraviețuire. O reflecție despre identitate, măștile pe care le purtăm și curajul de a fi autentici într-o lume în continuă transformare.',
        content: `
            <img src="images/ouroboros.png" alt="Trogoautoegocrat" style="width: 100%; max-width: 400px; display: block; margin: 0 auto 30px; border: 1px solid var(--border-color);">
            
            <p>Lumea în care trăim este una în care schimbarea nu este doar inevitabilă, ci și vitală pentru supraviețuire. Suntem martori unei ere în care valorile noastre sociale se schimbă peste noapte, la fel cum se schimbă prețul la bitcoin sau discountul de pe Shein; întrebarea "ce înseamnă să fii om" devine tot mai urgentă și mai agasantă, iar singura constantă a peisajului contemporan este fix aceastǎ metamorfozǎ amețitoare ce ne amenință identitatea.</p>
            
            <p>Ne atașăm, de când suntem mici, de idealuri și stereotipuri pe care le întâlnim în nucleul familiei: un copil nu știe de bine sau rău, la fel cum nici o furnică nu cunoaște legile ecosistemului din care face parte. Subconștientul nostru nu vede și nici nu știe ce este de fapt lumea în care noi trăim. Toate "cunoștințele" pe care le acumulăm sunt datorate realității pe care noi i-o relatăm acestui subconștient, în mod indirect, prin plăceri, frici, credințe pe care le adoptăm, cum ar fi creștinismul, sau amintiri. Totul începe de când suntem capabili să înțelegem ce ne zice mama sau tata despre orice lucru. De aici până la a ne simți acaparați de așteptările societății nu mai e mult: omul a ajuns să fie condiționat de perfecțiunea falsă. Schimbarea însă, uneori chiar a întregii identități, are potențialul de a ne salva.</p>
            
            <p>Preluând de la alții trăsături agreabile și estetice în ochii publicului, ne transformăm într-un "homo deus", dar mai trist și poate chiar mai puțin interesant decât ne-am fi imaginat. Această dorință de a ne adapta este intrinsecă prin excelență, deoarece cum altfel am putea să facem față adversităților - doar adaptându-ne în funcție de mediu. Flexibilitatea și caracterul cameleonic al omului îl transforma într-un prădător apex, situat în vârful lanțului trofic- un pericol iminent mai ales pentru semenii săi. Ceea ce va distruge specia umană nu va fi neapărat un eveniment apocaliptic (deși at this point nimic nu e prea deplasat), ci tabloul sumbru al relațiilor interumane. Some food for thought: e inutil să încercăm să fim altceva decât suntem de fapt. Încet, ne pierdem firul propriei conștiințe și propriilor gânduri, care ne-au aparținut de când ne știm, înlocuindu-le cu ale unor străini. De aceea, mulți dintre noi simțim de parcă nu aparținem unui colectiv, pentru că, conștient sau nu, ne mulăm după cum vrem să fim văzuți de alții, mai ales în liceu, unde, din nefericire, ajungem într-un punct în care suntem două persoane diferite acasă versus la școală. Sau chiar trei persoane diferite, în funcție de cât de mult vă apreciați în colectiv de pe o scară de la 1 la 10. Partea cea mai tristă este că, de cele mai multe ori, nu putem să ne dăm jos aceste măști create pentru alții, nici măcar când suntem singuri; în oglindă nu rămâne să vedem decât două găuri negre în loc de ochi, care nu mai reflectă nimic din ce era odinioară.</p>
            
            <p>Pentru cei ce simt nevoia să se schimbe constant, așa cum sunt eu, e ok. Nimeni nu știe de fapt ce face- toți încercăm să ne păstrăm echilibrul în fața lumii ce oscilează constant între idealuri, de parcă ar trebui să fim experți la cum să socializăm, cum să ne alegem facultatea, sau chiar prietenii. Societatea noastră are nevoie de autenticitate și de curajul de a spune lucrurilor pe nume, mai ales când sunt atâtea cazuri de colegi care nu reușesc să se adapteze și sunt ostracizați, de cele mai multe ori indirect. În "1984", George Orwell ne arată cǎ, în fața unui regim opresiv, curajul nu rezidă doar în acțiuni eroice, ci și în capacitatea de a ne arăta fragilitatea umană. A recunoaște că nu avem toate răspunsurile deodată și că încă nu știm exact cine suntem nu ne face slabi, ci mai umani. În fața unor schimbări vertiginoase ale societății, a permite celorlalți să ne vadă așa cum suntem este un act de profundă încredere care evidențiază solidaritatea dintre oameni. Fiecare moment de ezitare, de frica de a fi văzuți, răniți, bârfiți, luați de proşti, toate acestea sunt dovada vie a unui curaj tăcut, dar de neclintit, de a înfrunta head on necunoscutul.</p>
            
            <p>Schimbarea mi-a fost deopotrivă prieten și dușman, dar acum, curajul meu stă în abilitatea de a scrie și de a recunoaște părțile mai puțin plăcute din viața unui "adult". Nu vă uitați pe voi înșiși doar pentru a fi ținuți minte pe moment- oricum soarele va exploda, deci singurii oameni care vor conta sunteți fie voi, fie cei la care țineți cu adevărat. Cei ce vă iubesc vă văd pe voi și aleg să se uite dincolo de aparențe superficiale sau de stilul vostru vestimentar. :)</p>
        `
    },
{
    id: 'esofagul-barrett',
    title: 'Esofagul Barrett: De la Metaplazie la Adenocarcinom',
    date: '2025-10-22',
    category: 'medicine',
    tags: ['histologie', 'oncologie', 'educație medicală', 'patologie'],
    excerpt: 'O incursiune educațională în transformarea malignă a esofagului - de la metaplazia benignă la adenocarcinomul invaziv. Explorăm secvența neoplazică, mecanismele moleculare și implicațiile clinice ale Esofagului Barrett.',
    content: `
       <h2>Introducere: Contextul Transformării Maligne</h2>

<p>De ceva zile, tot încerc să trec prin primele cursuri de histologie și să rămân cu ceva din ele. Inevitabilă îmi va fi dezamăgirea când o să aflu că neuronii mei au degenerat în procent de 60% la prima sesiune de acum un an și, în urma acestui fapt, nu voi fi capabilă să rețin decât faptul că există FOARTE mult mov în histologie! În onoarea deschiderii primului capitol de Ross and Pawlina Histology, vin aici cu o postare puțin diferită și, hopefully, educațională. Așa cum reiese din titlul extrem de sugestiv, subiectul va fi, bineînțeles, o patologie - una de care, dacă ați fost atenți măcar la o lucrare practică de Anatomie, ar fi trebuit să auziți. Și această patologie este niciuna alta decât Esofagul Barrett.</p>

<p>Esofagul Barrett reprezintă o metaplazie intestinală specializată, un proces prin care epiteliul scuamos stratificat normal al esofagului distal este înlocuit cu epiteliu columnar de tip intestinal, ca răspuns adaptativ la agresiunea cronică prin reflux gastroesofagian acid. Această transformare tisulară constituie fundamentul unei secvențe neoplazice bine definite: metaplazie, displazie de grad scăzut, displazie de grad înalt și, în final, adenocarcinom invaziv. La nivel molecular, această progresie implică acumularea succesivă de mutații în gene supresoare tumorale, în special p53 și p16, dar diagnosticul rămâne ancorat în evaluarea histopatologică microscopică. Conform Ross and Pawlina's Histology, metaplazia intestinală în Esofagul Barrett se caracterizează prin prezența celulelor caliciforme, care sunt absente în epiteliul esofagian normal, dar reprezintă markerul histologic definitiv al transformării metaplazice.</p>

<h2>Stadiul Inițial: Când Celulele Își Păstrează Încă Bunele Maniere</h2>

<p>Începem prin a vorbi de stadiul în care lucrurile par relativ sub control, o aparență înșelătoare, desigur, căci natura are o dragoste aparte pentru entropie. În forma sa inițială, Esofagul Barrett prezintă o structură relativ ordonată la microscop. Celulele sunt uniform aranjate, nucleii lor sunt mici și poziționați corect la baza celulelor, iar diviziunea celulară este minimă și limitată la zonele normale de regenerare. Această configurație benignă explică de ce riscul de progresie către cancer este foarte scăzut - sub 0.5% pe an. Din acest motiv, pacienții cu această formă necesită doar supraveghere endoscopică la intervale de trei până la cinci ani.</p>

<p>Însă, precum orice poveste medicală care se respectă, lucrurile nu rămân niciodată atât de simple. Tranziția către displazia de grad scăzut marchează primul semnal de alarmă, momentul în care celulele decid că nu mai au chef să fie basic. Nucleii celulari încep să se modifice: devin mai întunecați, se alungesc și încep să se suprapună ușor, ca niște studenți nerăbdători să iasă la țigară. Elementul cheie care diferențiază această etapă de stadiile mai avansate este că aceste modificări rămân limitate doar la jumătatea de jos a țesutului, iar celulele încă păstrează o anumită ordine în dezvoltarea lor - o ultimă fărâmă de decență celulară, if you will.</p>

<p>Este important ca medicii să distingă această displazie reală de modificările temporare cauzate de inflamație, deoarece cele din urmă dispar după tratament intensiv cu medicamente de tip IPP (inhibitori de pompe protonice) în timp ce displazia veritabilă persistă cu o determinare demnă de apreciat. Riscul de progresie crește la 1.7-13.4% pe an, ceea ce justifică o monitorizare mai atentă sau chiar intervenție terapeutică.</p>

<a href="https://www.dougsamuel.com.au/conditions/oesophagus-and-stomach/barretts/" target="_blank" rel="noopener noreferrer">             <img src="images/grading.png" alt="Barrett's Esophagus Grading System" style="width: 100%; max-width: 600px; display: block; margin: 30px auto; border: 1px solid var(--border-color); border-radius: 8px; cursor: pointer;">         </a>

<h2>Displazia de Grad Înalt: Când Lucrurile Devin Oficial Îngrijorătoare</h2>

<p>Dacă displazia de grad scăzut era un semnal de avertizare mai diplomatic, displazia de grad înalt este echivalentul celular al unei alarme de incendiu. Acest stadiu reprezintă pragul critic, momentul în care transformarea malignă își pune amprenta inconfundabilă asupra țesutului. Displazia de grad înalt se caracterizează prin schimbări dramatice la nivel celular, schimbări care ar face pe orice histopatolog să-și pună mâinile în cap. Nucleii devin foarte neregulați, variind extrem în mărime și formă, ocupând din ce în ce mai mult spațiu în celulă. Aspectul lor devine mult mai întunecat și neorganizat. Caracteristica cea mai importantă a acestui stadiu este pierderea completă a ordinii normale - celulele anormale sunt haotic distribuite pe toată înălțimea țesutului, de la bază până la suprafață. Vorbim de o anarhie morfologică de importanță vitală.</p>

<p>Din perspectivă moleculară, și aici intră în scenă protagonistul molecular al acestei drame, la acest nivel intervine o mutație critică în gena TP53, de care cred că ați mai auzit la cursurile de genetică (Kudos celor care au înțeles materia!)</p>

<p>Această genă produce o proteină esențială numită p53, considerată "gardianul genomului" deoarece oprește sau elimină celulele cu defecte grave. În celulele normale sau în EB-ND, p53 funcțional monitorizează constant integritatea genomică; când detectează anomalii, activează căi de reparare sau elimină celulele ireparabil deteriorate. Conform studiilor moleculare detaliate, mutațiile TP53 apar în aproximativ 50-70% din cazurile de HGD (High-Grade Dysplasia) și în peste 85% din adenocarcinoamele esofagiene, dar sunt rare în EB-ND (Non-Dysplasic) și LGD (Low-Grade Dysplasia) precoce. Studiul lui Bian et al. (2001) a demonstrat că mutațiile p53 apar predominant în tranziția de la displazie de grad scăzut la displazie de grad înalt, cu acumulare nucleară de p53 detectată prin imunohistochimie în 85% din cazurile de HGD și 71% din LGD, dar absent în leziunile metaplazice non-displazice. Aceste mutații sunt predominant de tip "missense" (substituții de aminoacizi în domeniul de legare la ADN al proteinei p53, poziții 102-292), rezultând într-o proteină aberantă, nefuncțională, care nu mai poate induce apoptoza sau opriri în ciclu. Pierderea funcției p53 permite celulelor cu aneuploidie (conținut anormal de ADN) și cu defecte severe ale reparării ADN să supraviețuiască și să prolifereze necontrolat, accelerând dramatic acumularea de noi mutații oncogenice (ERBB2, MYC, KRAS) și pierderi ale altor gene supresoare tumorale, creând instabilitatea genomică masivă caracteristică HGD și adenocarcinomului. Diferența crucială între displazia de grad înalt și cancer este integritatea membranei bazale - o barieră naturală care separă țesutul de structurile profunde. În displazia de grad înalt, celulele anormale nu au trecut încă peste această barieră, ultima linie de apărare care mai menține aparențele unei false ordini. Totuși, riscul de progresie este semnificativ, între 6.6% și 19% pe an, motiv pentru care acest diagnostic constituie o indicație clară pentru intervenție terapeutică imediată, fie prin proceduri endoscopice de ablație, fie prin chirurgie.</p>

<h2>Adenocarcinomul: Finalul Logic al Unei Povești Celulare Nefericite</h2> <a href="https://www.researchgate.net/figure/Histological-features-of-Barretts-esophagus-Hematoxylin-and-eosin-staining-of-biopsies_fig1_297889092" target="_blank" rel="noopener noreferrer">             <img src="images/histology.png" alt="Histological features of Barrett's esophagus" style="width: 100%; max-width: 600px; display: block; margin: 30px auto; border: 1px solid var(--border-color); border-radius: 8px; cursor: pointer;">         </a>

<p>Și ajungem, inevitabil, la capitolul pe care nimeni nu-l dorește dar care trebuie discutat. Adenocarcinomul invaziv apare în momentul în care celulele anormale pătrund prin membrana bazală și invadează țesuturile profunde, marcând momentul în care toate barierele protectoare au cedat definitiv. Acest eveniment transformă o leziune care putea fi tratată prin endoscopie într-un cancer cu potențial de diseminare în organism, o tranziție care schimbă radical prognosticul și opțiunile terapeutice. Clasificarea se bazează pe cât de adânc au penetrat celulele canceroase, cu cât invazia este mai profundă, cu atât riscul de metastaze ganglionare crește, urmând o regulă matematică pe care am prefera să nu o vedem aplicată în practică: regula dublării progresive a riscului. La microscop, cancerele prezintă toate modificările severe ale displaziei de grad înalt, plus evidența clară a invaziei în țesutul conjunctiv înconjurător - tabloul complet al anarhiei celulare.</p>

<p>Prognosticul variază considerabil în funcție de stadiul în care este diagnosticat cancerul, și aici statisticile ne oferă atât speranță, cât și motivație pentru vigilență. Pacienții cu invazie superficială, limitată la mucoasă și fără metastaze ganglionare, au o rată de supraviețuire la cinci ani de 80-90% - cifre care sunt, de fapt, destul de încurajatoare și care subliniază valoarea supravegherii regulate.</p>

<p>În contrast, stadiile avansate cu metastaze prezintă o supraviețuire sub 20%, o statistică sumbră care subliniază importanța critică a diagnosticului precoce și a supravegherii atente a pacienților cu Esofagul Barrett.</p>
        <h2>Concluzii: Ce Ar Trebui Să Reținem Din Această Incursiune Histopatologică</h2>
        <p>Esofagul Barrett ilustrează perfect tensiunea fundamentală a medicinei moderne, între certitudinea pe care o căutăm și incertitudinea cu care trebuie să trăim. Fiecare biopsie spune o poveste incompletă, fiecare marker molecular adaugă context, dar și complexitate. Și în final, decizia aparține omului: patologul care privește la microscop, clinicianul care recomandă tratamentul, pacientul care alege ce risc este dispus să accepte. Cu cât înțelegem mai bine mecanismele moleculare, cu atât descoperim mai multă heterogenitate. Cunoașterea adâncă ne apropie de certitudine clinică sau ne îndepărtează de ea? Și ce facem când știința avansată generează mai multe întrebări decât răspunsuri pentru pacientul din fața noastră?</p>
        <h2>Referințe și linkuri</h2>
        <ol>
        <li><a href="https://shop.lww.com/Histology--A-Text-and-Atlas/p/9781975181536" target="_blank" rel="noopener noreferrer">Ross and Pawlina's Histology: A Text and Atlas</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/23689523/" target="_blank">Molecular markers for Barrett’s esophagus and its progression to adenocarcinoma</a> — PubMed</li>
            <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1856460/" target="_blank">Molecular basis of Barrett’s oesophagus and oesophageal adenocarcinoma</a> — PMC</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/34757142/" target="_blank">Abnormal TP53 Predicts Risk of Progression in Patients With Barrett’s Esophagus Regardless of a Diagnosis of Dysplasia</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/12916666/" target="_blank">Biomarkers in Barrett’s esophagus</a> — PubMed</li>
            <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5198232/" target="_blank">Progression of Barrett’s esophagus toward esophageal adenocarcinoma</a> — PMC</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/40223170/" target="_blank">The future is now: advancing p53 immunohistochemistry in Barrett’s oesophagus</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/29608884/" target="_blank">Detection of Mutations in Barrett’s Esophagus Before Progression to High-Grade Dysplasia or Adenocarcinoma</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/11353048/" target="_blank">p53 Gene Mutation and Protein Accumulation During Neoplastic Progression in Barrett’s Esophagus</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/37259801/" target="_blank">Categorizing Risks within Barrett’s Esophagus To Guide Clinical Practice</a> — PubMed</li>
            <li><a href="https://www.mdpi.com/2073-4425/16/3/270" target="_blank">Molecular Abnormalities and Carcinogenesis in Barrett’s Esophagus</a> — MDPI</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/26104750/" target="_blank">Derivation of genetic biomarkers for cancer risk stratification in non-dysplastic Barrett’s oesophagus</a> — PubMed</li>
            <li><a href="https://www.wjgnet.com/1007-9327/full/v16/i45/5669.htm" target="_blank">Biomarkers in Barrett’s esophagus and esophageal adenocarcinoma: Predictors of progression and prognosis</a> — WJGNet</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/9155671/" target="_blank">Mutation analysis of the p53, APC, and p16 genes in the Barrett’s oesophagus, dysplasia, and adenocarcinoma</a> — PubMed</li>
        </ol>
    `
},
{
    id: 'takotsubo-inima-franta',
    title: 'Takotsubo: Ce Se Întâmplă Când Inima Crede Poveștile Creierului',
    date: '2026-07-22',
    category: 'medicine',
    tags: ['cardiologie', 'fiziopatologie', 'neurocardiologie', 'educație medicală'],
    excerpt: 'Un review în stil PubMed despre cardiomiopatia Takotsubo — "sindromul inimii frânte" — de la furtuna de catecolamine care paralizează ventriculul stâng, până la axa creier-inimă care explică de ce o durere emoțională poate arăta, la ecocardiografie, exact ca un infarct.',
    content: `
        <h2>Introducere: Metafora Care S-a Dovedit Literală</h2>

        <p>"Mi s-a frânt inima" a fost mereu, pentru mine, doar o figură de stil bună pentru caption-uri triste pe Instagram sau pentru orice roman rusesc citit la 2 dimineața. Apoi am dat, din întâmplare, peste un caz care m-a făcut să mă opresc din scrollat: o femeie de 68 de ani, fără nicio boală coronariană, ajunge la urgențe cu durere toracică, supradenivelare de segment ST și un ventricul stâng care, la ventriculografie, arată exact ca un <em>tako-tsubo</em> — vasul tradițional japonez folosit pentru prinderea caracatițelor, cu gât îngust și bază rotunjită și balonată. The trigger? Aflase, cu câteva ore înainte, de moartea soțului ei. Coronarele erau perfecte.. Nu exista infarct. Exista, în schimb, o inimă care, funcțional, se comporta ca și cum ar fi fost una.</p>

        <p>Asta este cardiomiopatia Takotsubo (TTS), cunoscută și sub numele mult mai poetic de "broken heart syndrome" sau "stress cardiomyopathy". Nu e un eveniment rar sau o curiozitate de manual — reprezintă aproximativ 1-2% din toate prezentările suspectate de sindrom coronarian acut, și până la 5-6% dintre femeile care se prezintă cu suspiciune de infarct miocardic <a href="https://pubmed.ncbi.nlm.nih.gov/36872594/" target="_blank" rel="noopener noreferrer">(Pelliccia et al., 2023)</a>. Iar partea cu adevărat interesantă, cea care m-a făcut să scriu postarea asta pentru secțiunea de Medicine în loc de Reflections, este că mecanismul din spate leagă direct sistemul nervos central de inimă — practic o dovadă fiziopatologică a faptului că un gând sau o emoție poate produce leziune miocardică reală, măsurabilă, vizibilă la RMN cardiac.</p>

        <h2>Fiziopatologia: Furtuna de Catecolamine</h2>

        <p>Mecanismul central acceptat astăzi este <strong>ipoteza catecolaminergică</strong>. La un declanșator emoțional (doliu, ceartă, veste proastă, situationshipul care se desparte de voi într-o marți random, sau un crush pe un profesor de care aflați că e căsătorit) sau fizic (sepsis, AVC, intervenție chirurgicală, chiar și o anestezie generală), glandele suprarenale și terminațiile nervoase simpatice eliberează o cantitate masivă de epinefrină și norepinefrină — de ordinul a de 2-3 ori mai mare decât în infarctul miocardic acut clasic <a href="https://pubmed.ncbi.nlm.nih.gov/28606950/" target="_blank" rel="noopener noreferrer">(Y-Hassan & Tornvall, 2018)</a>. Problema nu e doar cantitatea, ci și <em>unde</em> acționează: miocardul apical are o densitate mai mare de receptori β-adrenergici decât cel bazal.</p>

        <p>La concentrații foarte mari, catecolaminele nu mai activează doar căile Gs clasice(da, biocel, feblețea mea, evident), ci comută semnalizarea receptorului β2 către proteina Gi — un fenomen numit "stimulus trafficking". Rezultatul e ,practic, paradoxal: în loc să crească forța de contracție, această supra-stimulare deprimă contractilitatea, mai ales la vârf, unde receptorii sunt mai numeroși. Adaugă la asta supraîncărcarea cu calciu intracelular, toxicitatea directă a catecolaminelor asupra cardiomiocitelor și spasmul microvascular coronarian, și obții exact tabloul clinic clasic: balonizare apicală tranzitorie, cu bază hipercontractilă compensatorie — silueta de "tako-tsubo" <a href="https://pubmed.ncbi.nlm.nih.gov/35979181/" target="_blank" rel="noopener noreferrer">(Singh et al., 2022)</a>. Vestea (relativ) bună: spre deosebire de infarct, aici e vorba de "myocardial stunning" — leziune funcțională reversibilă, nu de necroză ireversibilă prin ocluzie coronariană. De-asta ventriculul, în marea majoritate a cazurilor, își revine complet în 1-4 săptămâni.</p>

        <h2>Axa Creier-Inimă: Când Insula Îi Trimite Inimii Un Semnal Prost</h2>

        <p>Aici e partea care mă interesează cel mai mult, pentru că se leagă direct de tot ce scriu de obicei despre creier pe blogul ăsta. Întrebarea evidentă e: de ce unii oameni, expuși la același stres emoțional, dezvoltă Takotsubo, iar alții nu? Răspunsul pare să stea, cel puțin parțial, în modul în care creierul lor procesează și reglează răspunsul autonom la stres — nu în inimă.</p>

        <p>Studii de neuroimagistică funcțională arată alterări structurale și funcționale în rețeaua autonomă centrală la pacienții cu TTS: modificări de volum și conectivitate în insula dreaptă, amigdală și cortexul cingulat anterior — exact regiunile care formează "creierul limbic-autonom" responsabil de integrarea emoției cu reglarea cardiovasculară <a href="https://pubmed.ncbi.nlm.nih.gov/30831580/" target="_blank" rel="noopener noreferrer">(Templin et al., 2019)</a>. Insula dreaptă în particular pare centrală, fiind implicată direct în tonusul simpatic; pacienții cu TTS prezintă atât modificări volumetrice, cât și funcționale ale acestei regiuni în faza acută <a href="https://pubmed.ncbi.nlm.nih.gov/32002630/" target="_blank" rel="noopener noreferrer">(Klein et al., 2020)</a>. Mai mult, în condiții de stres experimental (expunere la frig), pacienții cu TTS arată o conectivitate crescută, aberantă, între amigdala stângă și insula dreaptă, comparativ cu martorii sănătoși — o rețea limbic-autonomă care pare "prea reactivă" sau prost calibrată <a href="https://pubmed.ncbi.nlm.nih.gov/30862828/" target="_blank" rel="noopener noreferrer">(Radfar et al., 2021)</a>.</p>

        <p>Practic, inima nu face altceva decât să asculte de-a dreptul de un semnal transmis de un creier care, în acel moment, interpretează greșit sau amplifică o amenințare emoțională, traducând-o într-o furtună simpatică suficient de puternică încât să paralizeze temporar mușchiul cardiac. E genul de lucru care mă face să mă întreb dacă distincția pe care o facem instinctiv între "boală a minții" și "boală a corpului" mai are vreun sens fiziologic, sau dacă e doar o comoditate de textbook.</p>

        <h2>Diagnostic: Cum Deosebești o Inimă Frântă de Un Infarct Adevărat</h2>

        <p>Clinic, TTS mimează un infarct: durere toracică, dispnee, supradenivelare ST, troponină crescută. Diferența majoră e coronarografia normală. Cele mai folosite criterii de diagnostic sunt criteriile Mayo Clinic revizuite și scorul InterTAK. Criteriile Mayo cer patru elemente: (1) hipokinezie/akinezie/diskinezie tranzitorie a segmentelor ventriculului stâng, care depășește teritoriul unei singure artere coronare, adesea, dar nu obligatoriu, cu balonizare apicală; (2) absența unei leziuni coronariene obstructive sau a rupturii de placă acute care să explice anomalia de mișcare; (3) modificări ECG noi (supradenivelare ST și/sau inversare de undă T) sau creștere modestă a troponinei; (4) absența feocromocitomului sau a miocarditei <a href="https://pubmed.ncbi.nlm.nih.gov/20582391/" target="_blank" rel="noopener noreferrer">(Prasad, Lerman & Rihal, 2008)</a>.</p>

        <p>Scorul InterTAK e mai granular și util mai ales pentru triaj rapid la urgențe: combină sexul feminin, prezența unui declanșator emoțional sau fizic, absența subdenivelării ST (cu excepția derivației aVR), tulburări psihiatrice sau neurologice preexistente și prelungirea intervalului QT, atribuind un scor de la 0 la 100. Un scor ≥40 identifică TTS cu o sensibilitate de 81.8% și o specificitate de 100% față de sindromul coronarian acut clasic <a href="https://academic.oup.com/eurheartj/article/39/22/2047/5025411" target="_blank" rel="noopener noreferrer">(Ghadri et al., 2018)</a>. Observația care mi s-a părut cea mai contraintuitivă: chiar unele dintre "regulile" clasice (fără subdenivelare ST, femeie, declanșator emoțional) sunt ele însele criterii de diagnostic, nu doar factori de risc epidemiologici — TTS e una din puținele patologii cardiace unde demografia intră direct în scorul diagnostic.</p>

        <h2>Prognostic: De Ce "Reversibil" Nu Înseamnă "Fără Consecințe"</h2>

        <p>Multă vreme, TTS a fost predat ca o entitate esențial benignă — inima își revine, deci pacientul e bine. Datele mai recente complică tabloul. Supraviețuirea la un an raportată de Mayo Clinic e de 94.2%, dar într-un studiu de cohortă populațională, dintre pacienții externați în viață, 34.6% au decedat pe parcursul unei urmăriri medii de aproape 6 ani, iar 7.5% au avut un episod recurent de TTS <a href="https://pubmed.ncbi.nlm.nih.gov/29957259/" target="_blank" rel="noopener noreferrer">(Ghadri et al., 2018 — Natural History)</a>. Important! Mortalitatea pe termen lung e determinată predominant de cauze <em>non-cardiovasculare</em> — cancer, boli neurologice, depresie — nu de recidiva sindromului cardiac în sine <a href="https://pubmed.ncbi.nlm.nih.gov/27406446/" target="_blank" rel="noopener noreferrer">(Redfors et al., 2016)</a>.</p>

        <p>Cu alte cuvinte, inima aproape întotdeauna se vindecă. Dar TTS pare să fie mai degrabă un marker — un semnal că sistemul nervos autonom al acelui pacient e cronic dereglat sau vulnerabil — decât un eveniment izolat, autolimitat. Ceea ce mă duce înapoi la observația din secțiunea despre axa creier-inimă: dacă originea reală a bolii e o disfuncție de reglare limbic-autonomă, atunci tratarea doar a episodului acut cardiac, fără a adresa componenta neuropsihiatrică subiacentă, tratează simptomul și ignoră cauza.</p>

        <h2>Concluzii: Ce Ar Trebui Să Reținem</h2>

        <p>Takotsubo e, cred, cel mai bun argument fiziopatologic pe care ți-l poate oferi cardiologia pentru ideea că mintea și corpul nu sunt sisteme separate care doar "comunică" ocazional, ci un singur sistem integrat care poate fi observat direct pe o ecocardiografie. O veste proastă, procesată greșit undeva în amigdală și insula dreaptă, se traduce, prin nervul simpatic, într-o concentrație toxică de catecolamine care paralizează temporar un ventricul întreg. Rămâne întrebarea pe care mi-o pun tot mai des în ultima vreme, citind despre neurocardiologie: câte alte "boli ale inimii" pe care le tratăm astăzi ca fiind pur mecanice au, de fapt, o origine care începe în creier, doar că încă nu avem instrumentele să o vedem?</p>

        <h2>Referințe și linkuri</h2>
        <ol>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/36872594/" target="_blank" rel="noopener noreferrer">Pelliccia F et al. Epidemiology, Pathophysiology, Diagnosis, and Principles of Management of Takotsubo Cardiomyopathy: A Review.</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/35979181/" target="_blank" rel="noopener noreferrer">Singh T et al. Takotsubo cardiomyopathy: A comprehensive review.</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/28606950/" target="_blank" rel="noopener noreferrer">Y-Hassan S, Tornvall P. Pathophysiology of Takotsubo Syndrome.</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/30831580/" target="_blank" rel="noopener noreferrer">Templin C et al. Altered limbic and autonomic processing supports brain-heart axis in Takotsubo syndrome.</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/32002630/" target="_blank" rel="noopener noreferrer">Klein C et al. Functional neuroimaging in the acute phase of Takotsubo syndrome: volumetric and functional changes of the right insular cortex.</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/30862828/" target="_blank" rel="noopener noreferrer">Radfar A et al. Brain functional connectivity is altered in patients with Takotsubo Syndrome.</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/20582391/" target="_blank" rel="noopener noreferrer">Prasad A, Lerman A, Rihal CS. Proposed Mayo Clinic criteria for the diagnosis of Tako-Tsubo cardiomyopathy and long-term prognosis.</a> — PubMed</li>
            <li><a href="https://academic.oup.com/eurheartj/article/39/22/2047/5025411" target="_blank" rel="noopener noreferrer">Ghadri JR et al. International Expert Consensus Document on Takotsubo Syndrome (Part II): Diagnostic Workup, Outcome, and Management.</a> — European Heart Journal</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/29957259/" target="_blank" rel="noopener noreferrer">Ghadri JR et al. Natural history and predictors of mortality of patients with Takotsubo syndrome.</a> — PubMed</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/27406446/" target="_blank" rel="noopener noreferrer">Redfors B et al. In-hospital and long-term mortality in Takotsubo cardiomyopathy: a community hospital experience.</a> — PubMed</li>
        </ol>
    `
},
{

  id: 'mitophagy-power-plants-dying',
  title: 'Your Power Plants Are Dying: The Secret War Inside Every Cell',
  date: '2025-12-04',
  category: 'medicine',
  tags: ['cell biology', 'mitochondria', 'neurodegeneration', 'aging', 'metabolism'],
  excerpt: 'A deep dive into mitophagy — the cellular process that dismantles damaged mitochondria, and how its failure shapes aging, neurodegeneration, metabolic disease, and future therapeutic strategies.',
  content: `
    
    <h2>Introduction: When Cells Turn Against Their Own Power Plants</h2>
    
    <p>
      Among the silent dramas occurring within the human body, few are as significant ( or as intriguingly graceful ) as the instant a cell chooses to consume its own power plant. It's a minor act of biological prioritization that many of us overlook, but it influences our aging process, our susceptibility to illness, and ultimately our functional lifespan in the world. Mitochondria, the ancient bacterial tenants we've received from the beginnings of eukaryotic life, are essential yet perpetually susceptible. They drive each heartbeat, every synaptic event, every spark of metabolic purpose, yet with unsettling regularity, they deteriorate and waver.
    </p>
    
    <p>
      If neglected, these organelles would slowly contaminate the cells that rely on them. Thus, evolution engineered a merciless answer: <strong>mitophagy</strong>, the highly selective breakdown of faulty mitochondria before they can disrupt the system. What may seem like a trivial upkeep practice actually reveals itself as one of biology's crucial negotiations: the process by which cells maintain their health despite ongoing internal chaos.
    </p>
    
    <p>
      Grasping the age-old self-consumption route is not merely about cellular maintenance; it could be crucial in unraveling the reasons for bodily decline with age, and how aging processes might vary.
    </p>
    
    <h2>The Molecular Distress Signal</h2>
    
    <p>
      Mitochondria are evolutionary remnants: primitive bacteria that formed a symbiotic relationship with our early cells over a billion years ago. They continue to possess their own genome, operate their own machinery, and decompose in methods that seem very ancient and distinctly bacterial. When they fail, they do so with a lot of noise. They emit reactive oxygen species, trigger pro-apoptotic signals, such as DIABLO/SMAC and cytochrome c, and act as metabolic burdens pulling the entire cell down.
    </p>
    
    <p>
      Mitophagy developed as a balancing mechanism. When a mitochondrion loses its membrane potential, a protein known as <strong>PINK1</strong> abruptly ceases its import and begins to accumulate on the surface of the organelle. That accumulation functions as a warning light. It calls upon <strong>Parkin</strong>, an E3 ligase that adds ubiquitin to the mitochondrial surface until the organelle appears as though it has been covered in molecular graffiti.
    </p>
    
    <p>
      This was an unusual biochemical detail until scientists investigating rare hereditary Parkinson's disease linked the pieces together. Mutations in PINK1 and Parkin did not merely affect a theoretical pathway, but weakened the fundamental system responsible for removing damaged mitochondria. Two pivotal studies by Pickrell & Youle (2015, <em>Neuron</em>) and Nguyen et al. (2016, <em>Cell</em>) combined the findings into what is now regarded as the standard mitophagy model.
    </p>
    
    <p>
      The connection between Parkinson's disease: a disorder characterized by the gradual loss of dopamine neurons; Mitochondrial quality control suddenly changed the perspective on everything. When the cleanup system malfunctions, the cell does not die right away. It has difficulties. It gathers metabolic waste and ultimately, it sadly reaches the threshold of no return...
    </p>
    
    <h2>Everyone Bears the Cost</h2>
    
    <p>
      Once researchers understood what to seek, mitophagy dysfunction began to appear everywhere.
    </p>
    
    <h3>Neuronal Degeneration</h3>
    
    <p>
      Neurons are reliant on energy. Extended axonal projections require constant mitochondrial upkeep. When mitophagy decelerates, slight dysfunction turns into a chain reaction. Studies such as Cummins & Götz (2018, <em>Nat Rev Neurosci</em>) demonstrate that disrupted mitochondrial removal increases amyloid toxicity in Alzheimer's, exacerbates TDP-43 pathology in ALS, and renders dopaminergic neurons excessively susceptible. In other words: brains don't deteriorate due to aging. They grow old as their mitochondria do.
    </p>
    
    <h3>Diabetes and Metabolic Disorders</h3>
    
    <p>
      Next arrived the metabolic surprise. Research from the past ten years has shown that pancreatic beta cells, skeletal muscle, and brown fat depend significantly on finely regulated mitophagy for sustaining glucose balance. A study by Palikaras et al. (2022, <em>Nat Rev Endocrinol</em>) emphasizes that both too much and too little mitophagy exacerbate insulin resistance and poor glycemic control. Unexpectedly, hexokinase-2 and LDHA — once regarded as metabolic powerhouses — were redefined as regulators of mitophagy with potential for therapy.
    </p>
    
    <h3>Ferroptosis and the Mitochondrial Dilemma</h3>
    
    <p>
      Next is ferroptosis, a cell death pathway driven by iron and based on lipid peroxidation. Mitophagy can avert ferroptosis by eliminating mitochondria containing excess iron. However, ironically, the process of degrading mitochondria releases iron into lysosomes, potentially initiating ferroptosis.
    </p>
    
    <h2>The Missing Piece: What Controls Mitophagy in Real Life?</h2>
    
    <p>
      Almost everything we know about PINK1–Parkin comes from artificial mitochondrial poisoning with CCCP or antimycin. But when researchers turned to <em>in vivo</em> reporters like mito-QC and mt-Keima mice, they found something unexpected: Mammalian brains ( including dopamine neurons) show robust basal mitophagy even in the complete absence of PINK1 or Parkin (Pickrell AM, Youle RJ. Neuron, 2015 — The PINK1–Parkin pathway).
    </p>
    
    <p>
      So the grand pathway that dominates textbooks may be more of an emergency brake than an everyday maintenance crew. Basal mitophagy seems to run on a different, still-mysterious set of rules.
    </p>
    
    <p>
      That mystery becomes our frontier, and highlights never before seen approaches and therapeutic angles. If aging and disease stem partly from mitochondrial garbage accumulation, then enhancing mitophagy starts looking like a rejuvenation strategy. And the field is moving fast:
    </p>
    
    <h2>Therapeutic Directions: From Rapamycin to Repurposed Drugs</h2>
    
    <p>
      Rapamycin remains the quintessential autophagy inducer in longevity research, exerting its effects through inhibition of the mammalian target of rapamycin (mTOR) pathway, thereby upregulating both general autophagy and selective mitophagy. However, recent work has expanded the therapeutic landscape considerably.
    </p>
    
    <p>
      A study conducted by Landis et al. in <em>Fly</em> in 2024 demonstrated that mifepristone promotes mitophagy in <em>Drosophila</em> in a manner akin to rapamycin, questioning current assumptions regarding the mitophagic capabilities of existing medications. This implies that currently available medications can be redirected for novel treatments. Moreover, polyphenolic substances, such as resveratrol and ginsenosides, boost mitochondrial balance in diabetic models through the AMPK–SIRT1 pathway. While it doesn't cure, their capacity to promote mitophagy and reduce dysfunction warrants additional research considering their safety, bioavailability, and possible use in combination therapies.
    </p>
    
    <h2>Conclusion: Mitophagy as the Biology of Resilience</h2>
    
    <p>
      Ultimately, mitophagy compels us to face an uneasy reality regarding biological existence: survival does not rely solely on power, but on the ability for constant self-improvement.
    </p>
    
    <p>
      In a desperate attempt to preserve themselves, cells will resort to cannibalism, an act not so rarely seen in nature wregarding our mammalian relatives, many of whom will eat their young if they are deemed too weak or are incapacitated. In the molecular universe, when even that last-resort system fails, when broken mitochondria still persist to linger and cellular debris accumulates, when the body's cleanup mechanisms slow with each passing year, the inevitable decline ensues.
    </p>
    
    <p>
      What's striking is how simple it is: our quality of life decades from now depends on the invisible maintenance work happening in our cells today. Grasping and ultimately controlling this process is more than just a scholarly activity. It serves as a guide for strategies that may postpone neurodegeneration, stabilize metabolic disorders, and prolong the active years of human life.
    </p>
    

   <h2>References and Links</h2>
<ol>
  <li><a href="https://www.sciencedirect.com/science/article/pii/S0896627314010885" target="_blank" rel="noopener noreferrer">Pickrell AM, Youle RJ. Neuron, 2015 — The PINK1–Parkin pathway.</a></li>
  <li><a href="https://doi.org/10.1080/15548627.2016.1164297" target="_blank" rel="noopener noreferrer">Nguyen TN et al. Cell, 2016 — Parkin-mediated mitophagy mechanisms.</a></li>
  <li><a href="https://www.sciencedirect.com/science/article/pii/S0959437X16302155" target="_blank" rel="noopener noreferrer">Cummins N, Götz J. Nat Rev Neurosci, 2018 — Mitophagy in neurodegeneration.</a></li>
  <li><a href="https://www.frontiersin.org/journals/cell-and-developmental-biology/articles/10.3389/fcell.2020.00294/full" target="_blank" rel="noopener noreferrer">Palikaras K et al. Nat Rev Endocrinol, 2022 — Mitophagy and metabolic disease.</a></li>
  <li><a href="#" target="_blank" rel="noopener noreferrer">Landis N. et al. Fly, 2024 - Mifepristone and rapamycin have non-additive benefits for life span in mated female Drosophila</a></li>
</ol>

  `
},
    {
  id: 'hematoxylin-eosin-eigenvectors',
  title: 'Hematoxylin, Eosin, and Eigenvectors: Why You Shouldn’t Limit Yourself',
  date: '2025-12-10',
  category: 'medicine',
  tags: ['medical education', 'artificial intelligence', 'histopathology', 'data science', 'career development'],
  excerpt: 'A reflection on medicine, mathematics, and the artificial divide between memorization and creation — and why choosing one path should never mean abandoning another.',
  content: `
    <img src="images/courage.png" alt="courage" style="width: 100%; max-width: 400px; display: block; margin: 0 auto 30px; border: 1px solid var(--border-color);">
    
    <h2>Introduction: The Crossroads We Rarely Question</h2>
    
    <p>
    At eighteen, I stood at what felt like a decisive crossroads, the kind that demands certainty from someone who has barely had the time to question their own inclinations. Stability and prestige pointed clearly toward medicine. Other interests , (though ones I was certainly not excelling at ), mathematics, informatics, and the dreaded physics- quietly lingered in the background, less practical, perhaps less reassuring to those watching from the outside.
    </p>
    
    <p>
     But somewhere in the background of (one) particular biology textbook, and chemistry pathways, another voice lingered. One that was telling me all the endless possibilities of how my life could turn out, if only I were more ‘gifted’. I sadly envied my peers who pursued data science, automatics, engineering. They were building systems, writing code I could never understand fully, and solving equations. Creating, essentially.
    </p>
    
    <p>
      Meanwhile, I was memorizing 206 bones of the human body.
    </p>
    
    <p>
      And yet, the contrast was never as sharp as I imagined.
    </p>
    
    <h2>Where Mathematics Was Hiding All Along</h2>
    
    <p>
     Medicine, stripped to its essence, is pattern recognition. A neural network does something remarkably similar. At its mathematical core, a neuron computes: a weighted sum passed through a nonlinearity. It’s simple, yet powerful enough, when stacked deeply, to detect metastases in a lymph node slide.
    </p>
    
    <p>
      In histopathology, a convolutional neural network learns edges, nuclear pleomorphism, glandular distortion, becoming the same visual grammar pathologists spend years internalizing. Its training objective often minimizes cross-entropy, refining predictions until statistical noise becomes meaningful signal.
    </p>
    
    <p>
      This is not abstract theory. In fact, in challenges like CAMELYON16, researchers trained convolutional neural networks to detect micrometastases with near-human performance. They did not replace pathologists, as many feared. Instead, they augmented them, integrating heatmaps that guided attention and uncertainty estimates that triaged ambiguous slides.
    </p>
    
    <p>
      The lesson here is not about AI replacing medicine. Rather, it is about convergence. A delicate, mind boggling interaction, between fields that are, essentially, a threat to one another.
    </p>
    
    <h2>The Artificial Divide</h2>
    
    <p>
      The perceived divide between “memorizing medicine” and “understanding mathematics” is artificial. Clinical reasoning is statistical inference in disguise. Diagnostic workflows are decision trees, pathology slides are high-dimensional data spaces and eigenvectors(my personal favorite) are not distant from hematoxylin and eosin; they are mathematical descriptions of variation in stain intensity and tissue morphology.
    </p>
    
    <p>
      Can someone in medical school learn to code? Absolutely. The barrier is not intellectual capacity, but rather a certain toxic narrative that we have drilled into ourselves for decades now: doctors are ‘incompetent’ when it comes to anything tech related. We tell ourselves it is too late, that others started earlier and that the system is stagnant.
    </p>
    
    <p>
      <em>But stagnation invites disruption.</em>
    </p>
    
    <p>
     Healthcare systems may lack proper data infrastructure. Public hospitals may not yet host personalized AI agents, at least in Romania, yet young clinicians are quietly teaching themselves Python after lectures, training convolutional models on open datasets, questioning bias in large language models, and imagining equitable AI systems, all in hopes that someday, they too will amount to something far greater than themselves. The future of medicine will not be built solely by engineers, nor solely by clinicians. It will be built by those who refuse to accept that they must be only one thing.
    </p>
    
    <h2>Courage Over Conformity</h2>
    
    <p>
      Choosing medicine does not close doors to mathematics. It makes mathematics clinically meaningful, profound and fulfilling. It carves a path, much like the wind against a desert stone, that instantly enlarges your horizons and makes you gasp at the infinite possibilities that lie ahead.
    </p>
    
    <p>
      And it is not only mathematics. It is literature, art, music- every discipline that demands courage in a field that often rewards conformity. So to those that gawk at the empty space ahead of you, and wonder, "What is left of me when all the exams are finished, when all of my efforts were put into this degree, and when all my energy and luck runs out, what comes of me?"
    </p>
    
    <p>
      I can only say this:
    </p>
    
    <p>
      <em>Be brave enough to create more than what was prescribed to you.</em>
    </p>
    
    <p>
      <em>Courage— not inauthentic prestige, not hollow status, is what medicine truly requires.</em>
    </p>
    
    <h2>References and Links</h2>
    <ol>
      <li>
        <a href="https://camelyon16.grand-challenge.org/" target="_blank" rel="noopener noreferrer">
        CAMELYON16 Challenge — Automated Detection of Lymph Node Metastases
        </a>
      </li>
    </ol>

  `
}
    ,
    {
        id: 'alphafold-viral-proteins',
        title: 'Folding the Enemy: What AlphaFold Taught Us About Fighting Viruses',
        category: 'bioinformatics',
        date: '2026-04-26',
        excerpt: 'For fifty years, predicting how a protein folds from its amino acid sequence was considered one of the hardest unsolved problems in biology. Then a neural network figured it out in an afternoon. Here\'s why that changes everything for virology.',
        tags: ['bioinformatics', 'machine learning', 'structural biology', 'virology', 'drug discovery', 'alphafold'],
        content: `
            <p>
                Here is a fact that should bother you more than it does: a protein doesn't come with an instruction manual.
            </p>

            <p>
                You get a string of amino acids — maybe three hundred of them, maybe three thousand — tumbling freshly off the ribosome into the crowded, chaotic, violently aqueous interior of a cell. And within microseconds, that string folds itself into a precise three-dimensional shape. The shape determines everything: whether it's an enzyme, a receptor, a structural scaffold, a weapon. The shape <em>is</em> the function. Get the shape wrong and you get cystic fibrosis, Alzheimer's, cancer. Get it exactly right and you get life.
            </p>

            <p>
                The problem is: no one — not Anfinsen, not Levinthal, not fifty years of crystallographers and NMR spectroscopists and molecular dynamics simulators — could reliably predict the final shape from the sequence alone. The Levinthal paradox put a number on the humiliation: a 100-residue protein has roughly 10<sup>47</sup> possible conformations. Sampling all of them at one per nanosecond would take longer than the age of the universe. And yet the protein does it in microseconds (nature, being deeply inconvenient, doesn't read physics papers).
            </p>

            <p>
                Then, in November 2020, DeepMind's AlphaFold2 entered CASP14 — the biennial protein structure prediction Olympics — and basically ended the competition. Its median accuracy was comparable to experimental methods. The fifty-year-old "protein folding problem" was, if not solved, then cracked open so thoroughly that the field would never be the same.
            </p>

            <h2>What AlphaFold Actually Does</h2>

            <p>
                The honest answer is that AlphaFold is not one thing. It is a pipeline — a sequence of transformer-based neural network modules that work together to turn a raw amino acid sequence into atomic coordinates with confidence scores.
            </p>

            <p>
                The key insight is evolutionary. AlphaFold starts by searching for all known homologous sequences — proteins from other organisms that share evolutionary ancestry with your protein of interest. These sequences are aligned into a Multiple Sequence Alignment (MSA). The idea: if two positions in the alignment have been mutating together throughout evolution (if when residue A mutates, residue B also mutates to compensate), those two residues are probably physically close to each other in the folded structure. Co-evolution as a spatial constraint.
            </p>

            <p>
                From this MSA, AlphaFold builds a representation of <em>pairwise residue relationships</em> — essentially a map of which amino acids are likely near each other in space. This pairwise representation is fed through a stack of "Evoformer" blocks (the name is exactly what it sounds like: an Evolved Transformer), which iteratively refine both the sequence representation and the distance map. Finally, a "Structure Module" uses the refined representations to place each atom in three-dimensional space, using a frame-based approach borrowed from robotics (each residue gets a local coordinate frame, and the module learns to rotate and translate those frames into a globally consistent structure).
            </p>

            <p>
                Each predicted residue position comes with a per-residue confidence score called pLDDT (predicted local distance difference test), ranging from 0 to 100. Scores above 90 are considered highly reliable. Scores below 50 mean the model is guessing — which often corresponds to intrinsically disordered regions, and that's actually informative in itself. (More on that shortly.)
            </p>

            <h2>Why Viral Proteins Are a Particularly Interesting Target</h2>

            <p>
                Viruses are, structurally speaking, a nightmare. They evolve at rates that make bacterial evolution look leisurely. A single replication cycle of HIV introduces roughly one mutation per genome — which, across billions of viral particles in one infected person, means the virus is conducting its own constant, brutal experiment in sequence space. The influenza polymerase is so error-prone that every flu season produces a quasi-species swarm of variants rather than a single discrete strain.
            </p>

            <p>
                This is exactly what makes AlphaFold interesting for virology, and also exactly why the problem is harder than it first appears.
            </p>

            <p>
                Traditional structural biology methods — X-ray crystallography, cryo-electron microscopy, NMR — require substantial quantities of purified protein, expensive equipment, and timelines measured in months or years. When SARS-CoV-2 emerged in late 2019, the structural biology community worked at extraordinary speed; the first cryo-EM structure of the spike protein trimer was published in February 2020, a remarkable achievement that relied on pre-existing infrastructure and enormous institutional effort. But as variants accumulated — Alpha, Delta, Omicron BA.1, BA.2, BA.4/5, XBB.1.5, JN.1 — experimentally solving a new structure for each one became unfeasible at the pace the virus was evolving.
            </p>

            <p>
                AlphaFold changes this calculus. You can predict a structure from sequence alone, in minutes, on hardware that fits in a university compute cluster (or, with AlphaFold3 and its successors, on increasingly accessible cloud infrastructure). That doesn't replace experimental structures — a predicted structure needs experimental validation for critical applications — but it gives you a working model immediately, and that working model is often good enough to guide the next experiment.
            </p>

            <h2>Case Studies: Three Viruses, Three Problems</h2>

            <h3>SARS-CoV-2: The Spike Protein and the Moving Target</h3>

            <p>
                The SARS-CoV-2 spike protein is the primary target for neutralizing antibodies and, consequently, for vaccines. It mediates host cell entry by binding to ACE2 — the receptor found on lung epithelial cells, among other tissues — and fusing the viral and cell membranes. Its structure is a massive, heavily glycosylated trimeric protein, and its receptor-binding domain (RBD) is the most immunologically targeted region.
            </p>

            <p>
                The Omicron variant's RBD contained more than thirty mutations relative to the original Wuhan strain. This presented an immediate question: which of these mutations were structurally significant? Which altered the binding interface with ACE2? Which disrupted antibody recognition? Answering these questions experimentally takes months. AlphaFold-predicted structures — combined with docking and molecular dynamics simulations — allowed researchers to generate hypotheses within days, prioritizing which variants to characterize experimentally.
            </p>

            <p>
                One specific application worth noting: several groups used AlphaFold predictions of spike variant structures to model antibody-antigen interactions for existing monoclonal antibodies. The predictions correctly flagged several Omicron mutations (notably K417N, E484A, and Q493R) as likely to disrupt key antibody binding contacts — mutations that experimental data subsequently confirmed abolished activity of most first-generation monoclonals. Predicting immune escape, not just structure: that's a qualitatively different kind of insight.
            </p>

            <h3>HIV: Integrase and the Allosteric Problem</h3>

            <p>
                HIV integrase catalyzes the insertion of viral DNA into the host genome — one of the essential steps in establishing a permanent infection. It's also the target of the integrase strand transfer inhibitors (INSTIs), a class of antiretrovirals that now forms the backbone of first-line HIV treatment (dolutegravir, bictegravir, cabotegravir — the drugs that changed HIV from a death sentence to a chronic manageable condition in wealthy countries, and that remain inaccessible to most of the people who need them, but that's a different and more depressing essay).
            </p>

            <p>
                INSTI resistance is increasingly well-documented, and the mutations conferring it are concentrated in the active site. But integrase has another face that's therapeutically interesting: allosteric inhibitor binding sites, particularly the LEDGF/p75 binding interface. LEDGF is a cellular cofactor that integrase hijacks to tether itself to active chromatin. Block this interaction and you block integration through a completely different mechanism — one that might overcome INSTI resistance.
            </p>

            <p>
                Predicting the integrase-LEDGF interface and screening for small molecules that could wedge between them is exactly the kind of problem where AlphaFold structural predictions (combined with protein-protein docking tools like AlphaFold-Multimer, which extends the approach to protein complexes) provide genuine value. You're not just asking "what does integrase look like" but "what does the allosteric site look like when it's complexed with its natural partner, and where are the druggable pockets in that interface."
            </p>

            <h3>Influenza: Neuraminidase, Resistance, and the Mutational Landscape</h3>

            <p>
                Oseltamivir (Tamiflu) targets influenza neuraminidase — the enzyme that cleaves sialic acid from host cell receptors, allowing newly budded virions to escape and spread. The famous H274Y mutation in H1N1 (now renamed N1-H275Y in the N1 subtype numbering) confers oseltamivir resistance by subtly rearranging the active site in a way that prevents drug binding while barely affecting substrate binding. The virus finds the narrow path between "broken enzyme" and "resistant enzyme" with unnerving precision.
            </p>

            <p>
                What AlphaFold enabled here — alongside deep mutational scanning and phylogenetic analysis — is a more systematic mapping of the mutational landscape around the active site. Which mutations are structurally tolerated? Which ones perturb the active site enough to cause fitness costs? Generating predicted structures for a library of neuraminidase variants and assessing structural integrity in silico is feasible in a way that wasn't possible with experimental structural biology alone. This feeds directly into surveillance: when a new resistance-associated variant appears in clinical isolates, you have a structural framework for understanding it immediately.
            </p>

            <h2>Drug Discovery: From Structure to Pocket to Molecule</h2>

            <p>
                Structure prediction is only the first step. The drug discovery pipeline that follows looks something like this:
            </p>

            <p>
                <strong>1. Pocket identification.</strong> Given a predicted structure, computational tools (FPocket, SiteMap, DoGSiteScorer — there are many, and none of them are perfect) identify cavities on the protein surface that are likely to bind small molecules. Druggable pockets are typically concave, partially hydrophobic, and of sufficient size to accommodate a small molecule with reasonable affinity. Not every protein has one. Many viral proteins — particularly the flatter interfaces involved in protein-protein interactions — are notoriously difficult to drug for this reason.
            </p>

            <p>
                <strong>2. Virtual screening or de novo design.</strong> Once a pocket is identified, you can either screen a library of known compounds by docking (computational fitting of molecules into the pocket, scored by predicted binding affinity) or use generative models to design new molecules that specifically complement the pocket shape and chemistry. Both approaches have seen substantial AI-assisted advances in recent years — RoseTTAFold, DiffSBDD, and various transformer-based generative models have been applied to this problem with early promising results.
            </p>

            <p>
                <strong>3. Validation and iteration.</strong> Computational predictions require experimental validation: biochemical binding assays, cellular activity assays, and eventually animal models. The majority of computationally promising compounds fail. This is not a failure of the computational methods — it reflects the irreducible complexity of drug-likeness, bioavailability, selectivity, and the gap between isolated protein and intact virus. What computational approaches do is compress the early stages of the pipeline, so you fail faster and learn more cheaply.
            </p>

            <h2>The Honest Limitations</h2>

            <p>
                AlphaFold is extraordinary. It is also not magic, and the field has done itself some disservice by occasionally presenting it as such.
            </p>

            <p>
                <strong>Static structures, dynamic proteins.</strong> AlphaFold predicts a single conformation — essentially the lowest-energy state. But proteins are dynamic. Viral proteins often have multiple functional conformations: pre-fusion and post-fusion states (the SARS-CoV-2 spike adopts both, and both are therapeutically relevant); open and closed active sites; disordered regions that fold upon binding. AlphaFold captures none of this conformational ensemble. Molecular dynamics simulations can explore it, but they're computationally expensive and require the AlphaFold structure as a starting point, not a replacement.
            </p>

            <p>
                <strong>Intrinsically disordered proteins.</strong> Many viral proteins — or regions of them — are intrinsically disordered: they don't have a stable folded structure. The HIV-1 Tat protein is a classic example; its disordered N-terminal activation domain is essential for function but has no defined structure. AlphaFold will give you low-confidence predictions for these regions (pLDDT below 50), correctly signaling uncertainty, but it cannot tell you what the disordered region <em>does</em> functionally or what it looks like when it engages its partners.
            </p>

            <p>
                <strong>Viral novelty.</strong> AlphaFold's power comes from evolutionary co-variation signals — and those signals require homologous sequences in the training database. For highly novel viral proteins with no characterized homologs, or for early pandemic pathogens where database coverage is sparse, prediction accuracy degrades. This is precisely the scenario where you most desperately want structural information.
            </p>

            <p>
                <strong>The gap between structure and mechanism.</strong> Knowing a protein's shape tells you where the druggable pocket is. It does not tell you the protein's catalytic mechanism, its dynamics during function, the thermodynamics of ligand binding, or how the protein behaves in the context of the intact viral particle. Structure is necessary but not sufficient for understanding biology.
            </p>

            <h2>What It Means That a Neural Network Can See This</h2>

            <p>
                I keep coming back to something that feels philosophically significant, even if it resists clean articulation.
            </p>

            <p>
                Crystallography is a hundred years old. An X-ray crystallographer will tell you about the months of work that go into growing crystals of sufficient quality, the careful work of data collection at synchrotron light sources, the intellectual effort of solving the phase problem, the manual refinement of the model against electron density maps. It is craft in the deepest sense — embodied knowledge, accumulated over years, transmitted from mentor to student. There is something irreducibly human in it.
            </p>

            <p>
                AlphaFold learned the relationship between sequence and structure from the accumulated output of that human craft: every solved protein structure deposited in the PDB, representing decades of collective scientific labor. It distilled those patterns — the evolutionary constraints, the physical principles, the geometric regularities — into weights in a neural network. And then it generalized, in a way that humans explicitly could not.
            </p>

            <p>
                This is not a replacement for structural biology. The experimentalists who trained AlphaFold are not being made obsolete — they are being multiplied. Every protein structure deposited in the PDB is now not just one data point but a contribution to a model that can predict millions more. The work of the past hundred years of structural biology is alive inside AlphaFold2, rearranged into something that operates at a scale no individual human or laboratory could match.
            </p>

            <p>
                And the viruses are still evolving. Faster than we can crystallize them. Faster than we can collect cryo-EM data. Faster than we can sequence and characterize every new variant. For the first time, we have a tool that can at least <em>keep pace with</em> that evolutionary velocity — not perfectly, not without experimental validation, but well enough to ask better questions, faster.
            </p>

            <p>
                In medicine, being a few weeks ahead of the virus can mean the difference between a targeted therapeutic and an outbreak. The protein folding problem isn't solved. But we've changed the terms of engagement, and I think that matters more than the word "solved" ever could.
            </p>

            <h2>References</h2>
            <ol>
                <li>Jumper J et al. <a href="https://www.nature.com/articles/s41586-021-03819-2" target="_blank" rel="noopener noreferrer">Highly accurate protein structure prediction with AlphaFold. <em>Nature</em> 596, 583–589 (2021).</a></li>
                <li>Wrapp D et al. <a href="https://www.science.org/doi/10.1126/science.abb2507" target="_blank" rel="noopener noreferrer">Cryo-EM structure of the 2019-nCoV spike in the prefusion conformation. <em>Science</em> 367, 1260–1263 (2020).</a></li>
                <li>Baek M et al. <a href="https://www.science.org/doi/10.1126/science.abj8754" target="_blank" rel="noopener noreferrer">Accurate prediction of protein structures and interactions using a three-track neural network. <em>Science</em> 373, 871–876 (2021).</a></li>
                <li>Tuekprakhon A et al. <a href="https://www.cell.com/cell/fulltext/S0092-8674(22)00651-4" target="_blank" rel="noopener noreferrer">Antibody escape of SARS-CoV-2 Omicron BA.4 and BA.5 from vaccine and BA.1 serum. <em>Cell</em> 185, 2422–2433 (2022).</a></li>
                <li>Eswar N et al. Comparative Protein Structure Modeling Using Modeller. <em>Current Protocols in Bioinformatics</em> (2006).</li>
            </ol>
        `
    },
    {
        id: 'optimised-for-loneliness',
        title: 'Optimised for Loneliness',
        category: 'reflections',
        date: '2026-06-16',
        excerpt: 'We live in an era where you can scroll through a thousand human faces in ten minutes, and yet, when the lights go out and you are left with the ghosts of your past, we are lonelier than we have ever been.',
        tags: ['reflections', 'society', 'love'],
        content: `
            <p>
                We live in an era where you can order food at any hour, switch jobs with a single click, scroll through a thousand human faces in ten minutes, and yet we are lonelier than we have ever been. It's become so widespread, this chronic lonesome syndrome, that we can hardly call it abnormal. It has found its way through our hearts, our minds, infesting everything we hold dear and sabotaging even those few authentic connections we do have.
            </p>

            <p>
                The statistics are, if nothing else, funny in their sadness: 37% of people under 30 say they are not interested in dating at all. The share of people in relationships has dropped dramatically compared to twenty years ago, especially before the pandemic hit. And yet nobody seems surprised. We all know, instinctively, what happened: it is just more comfortable to blame circumstances than to look in the mirror.
            </p>

            <p>
                The problem is not that compatible people do not exist. The problem is that we no longer know how to wait, and we no longer want to work for anything that does not arrive instant-gratified.
            </p>

            <p>
                We have all internalized the logic of the free market and applied it to human relationships. If something feels "off" — because it does not match a mental template of perfection cultivated through years of scrolling — you move on. Next profile. Next person. Next potential. The algorithmic solution to the least algorithmic human problem that exists.
            </p>

            <p>
                Perhaps the most terrifying thing of them all? We have become estranged to ourselves. We cannot sit in boredom, in our own misery, without needing to distract ourselves with lustful, meaningless connections. Who hasn't done this, though? I see how so many people are quick to point fingers and advocate for pure, true love, but..let's be honest! The human connectome has evolved in such expansive ways over the centuries - we should be free of society's expectations of how relationships ought to be. But not at the cost of others. I am not saying standards are bad — they are fundamentally necessary. But somewhere along the way, the standard migrated from "I want someone who is present, honest, and attentive" to "I want someone who checks 47 criteria and displays zero symptoms of human imperfection." And imperfect people — which is to say, all people — will never pass that filter.
            </p>

            <p>
                The most interesting phenomenon, though, is not the exigency. It is the absence of effort.
            </p>

            <p>
                Love has always required presence. It has never asked for something heroic, something.. spectacular — but that slow, repetitive kind that means you show up even when you do not feel like it. That you listen to a story you have already heard. That you stay in the conversation when it would be easier to disappear. That small, constant, unapplauded work — that is what builds something durable. But it demands something our generation finds almost unbearable: voluntary discomfort.
            </p>

            <p>
                To let someone know you is to accept that they can hurt you. To invest is to accept that you can lose. To stay is to give up the illusion that something better is waiting around the corner. And that is precisely what we refuse to do. We are, probably, ordinary but inherently lonesome folks — but because we were taught that our personal value is something to be protected at all costs, we start seing that vulnerability is weakness. That anyone who does not get you in the first five minutes does not deserve minutes six, seven, and eight — the minutes where, usually, something real happens.
            </p>

            <p>
                There is an underground fear in all this romantic cynicism: the fear of being fully known and found insufficient. And instead of risking that, we choose not to be known at all. It is safer. Cleaner. Easier to frame loneliness as a conscious decision — "I chose to focus on myself" — than as a surrender to our own fear.
            </p>

            <p>
                I am not saying we should accept anything, or ignore genuine incompatibility. Love — the kind that matters, the kind that stays — has always required actively choosing someone. Day after day. Not one grand gesture, but a thousand small, unromantic choices: replying to a message even when you are tired, asking how someone's day went and actually listening to the answer, being inconvenient, sometimes, for another person.
            </p>

            <p>
                We have spent all our effort building an impenetrable self, and have nothing left to let anyone inside.
            </p>

            <p>
                Sometimes, love is waiting for someone from afar. knowing that, no matter the seconds that were wasted, nothing will come from it. That, perhaps, hiding one's feelings weren't going to yield results in the first place. 
            </p>
            <p>
                Maybe the solution is not a better algorithm or a new listicle of dating tips. Maybe it is simpler and more uncomfortable than that: learning, again, to bear the discomfort of loving something real, imperfect, and present — instead of the abstract perfection of someone who does not exist.
            </p>
        `
    }
    ,
    {
        id: 'neurons-in-a-dish',
        title: 'The Brain in a Dish: Neural Organoids and the Questions Nobody Wants to Answer',
        category: 'medicine',
        date: '2026-03-12',
        excerpt: 'Somewhere in a laboratory incubator, a cluster of human neurons is firing in rhythmic waves. It has never been inside a skull. It has no eyes, no body, no name. And we are not entirely sure what to do with that.',
        tags: ['neuroscience', 'neural organoids', 'tissue engineering', 'iPSC', 'bioethics', 'brain development'],
        content: `
            <p>
                Somewhere in a laboratory incubator, maintained at 37°C and 5% CO₂, a cluster of human neurons roughly the size of a lentil is firing in rhythmic, coordinated waves. It was derived from a skin cell. It has organized itself, without instruction, into layers that resemble a developing human cortex. It has never been inside a skull. It has no eyes, no sensory input, no body. No name.
            </p>

            <p>
                And we are not entirely sure what to do with that.
            </p>

            <p>
                This is the situation in neural organoid research circa 2026 — caught between genuinely extraordinary scientific achievement and a set of ethical questions that the field has, understandably but somewhat uncomfortably, been running slightly ahead of. Let us start with the science, because it is extraordinary, and then we will get to the part that keeps bioethicists awake at night (which is saying something, because bioethicists are already a chronically sleep-deprived demographic).
            </p>

            <h2>The Origin Story: Lancaster et al., 2013</h2>

            <p>
                The founding paper of the modern cerebral organoid field came from Madeline Lancaster and Juergen Knoblich's lab in Vienna, published in Nature in 2013. The core insight was deceptively simple: if you give pluripotent stem cells the right three-dimensional environment and withdraw the strong patterning signals that normally direct differentiation toward specific cell types, they will, to a remarkable degree, figure it out themselves. Self-organization — the same principle that builds an embryo out of a single cell — can be harnessed <em>in vitro</em>.
            </p>

            <p>
                Lancaster et al. grew induced pluripotent stem cells (iPSCs) in spinning bioreactors, embedded them in Matrigel scaffolds, and watched what happened. What happened was: cerebral organoids. Structures containing multiple brain regions — cortex, choroid plexus, retinal-like tissue — arranged in spatial relationships that partially recapitulated normal brain development. Ventricular zones, outer radial glia, nascent cortical layers. The cells were making decisions about identity and position using the same molecular logic they would use inside an actual skull, just without the skull (Lancaster MA et al., 2013).
            </p>

            <p>
                The demonstration experiment was grim in exactly the way good science sometimes is: organoids derived from a patient with microcephaly — a condition causing severely reduced brain size — were smaller than control organoids, and the defect could be traced to premature differentiation of progenitor cells. A patient's developmental disorder, modeled in a dish, twelve weeks of gestation compressed into weeks of lab time. The implications were immediate.
            </p>

            <h2>What Organoids Can Do Now</h2>

            <p>
                In the twelve years since Lancaster's paper, the field has progressed from "this is possible" to "this is sophisticated" with somewhat alarming speed.
            </p>

            <p>
                Cortical organoids now recapitulate not just cellular diversity but functional organization. In 2019, Trujillo and colleagues at the Muotri lab at UC San Diego published a remarkable paper in Cell Stem Cell: cortical organoids, allowed to mature over eight to ten months, developed spontaneous network activity that was not random but oscillatory — rhythmic waves of electrical activity that, when compared to EEG recordings from premature human infants, bore striking resemblance to the neural activity patterns of a developing brain at 25–39 weeks of gestational age (Trujillo CA et al., 2019). The oscillations even followed a developmental trajectory, increasing in complexity over time, and could be disrupted by antiepileptic drugs that also work in actual human brains. The organoid was not just made of the right cells in roughly the right arrangement — it was doing something that looked like coordinated neural activity.
            </p>

            <p>
                Giandomenico and colleagues extended this in a different direction: by culturing organoids at an air-liquid interface rather than fully submerged, they generated structures with axon tracts that could grow out of the organoid mass and, when connected to a spinal cord explant, drive muscle contractions. Input-output circuitry, self-assembled, in a dish (Giandomenico SL et al., 2019).
            </p>

            <p>
                And then there is the paper I think about with a mixture of fascination and mild existential distress: the DishBrain study.
            </p>

            <h2>Neurons Playing Pong</h2>

            <p>
                In 2022, Brett Kagan and colleagues at Cortical Labs published a paper in Neuron that attracted precisely the amount of media attention you might expect from a paper whose thesis is, essentially, "we taught neurons to play Pong." <em>In vitro</em> neurons — human and mouse cortical cells grown on multi-electrode arrays — were provided with sensory feedback representing their position of a ball and a paddle in a simplified Pong-like game, delivered as electrical stimulation. The neurons received stimulation indicating whether the ball was to their left or right; they could "move" the paddle by generating electrical activity on one side or the other of the array.
            </p>

            <p>
                The neurons learned. Not spectacularly — they were not beating grandmasters — but measurably and significantly better than random play, and they showed evidence of goal-directed adaptation: when given disrupted, unpredictable feedback, they generated more exploratory activity, as if seeking information to improve their model of the environment. The authors used the term "sentience" carefully and hedged extensively, but the use of it at all in a peer-reviewed neuroscience paper is notable (Kagan BJ et al., 2022).
            </p>

            <p>
                What does it mean for neurons outside any brain to exhibit adaptive, goal-directed behavior? Probably not what a panicked headline will tell you. Probably something that deserves more careful thought than either dismissal or alarm. We will come back to this.
            </p>

            <h2>Assembloids: Building the Brain by Parts</h2>

            <p>
                A parallel development has been the emergence of assembloids — structures made by fusing separately generated organoids representing different brain regions, allowing them to form the connections that would normally develop across developmental time.
            </p>

            <p>
                Sergiu Pasca's lab at Stanford has been particularly productive here. In 2017, they published a forebrain assembloid combining cortical spheroids (dorsal forebrain) with subpallial spheroids (ventral forebrain) — and watched interneurons, which normally migrate from the ventral to the dorsal forebrain during development, migrate across the fusion interface and integrate into the cortical tissue. Migration that takes months in a developing human brain was recapitulated in weeks in a fused spheroid (Birey F et al., 2017).
            </p>

            <p>
                The pathological applications followed quickly. Timothy syndrome — a severe neurodevelopmental disorder caused by a gain-of-function mutation in the L-type calcium channel — produces among other things a deficit in cortical interneuron migration. Assembloids from Timothy syndrome patient iPSCs recapitulated this migration deficit. The drug that partially rescued it in the assembloid was already a clinically approved compound. From patient biopsy to functional disease model to drug candidate identification, entirely <em>in vitro</em>. The translational potential is not theoretical.
            </p>

            <h2>The Vascularization Problem</h2>

            <p>
                Here is where honesty requires acknowledging what organoids cannot do, or cannot yet do, and why this matters clinically.
            </p>

            <p>
                The brain consumes roughly 20% of the body's oxygen budget. It requires a dense, finely regulated vascular network — capillaries every 40 microns or so across the cortical volume — to sustain neuronal activity. Organoids have no vasculature. They survive by diffusion, which limits viable tissue to the outer few hundred microns of the structure. The interior of any organoid larger than about a millimeter develops a necrotic core: cells that cannot access oxygen or nutrients, dying in the middle of an otherwise functional structure.
            </p>

            <p>
                This is not a minor technical inconvenience. It constrains organoid size, long-term maturation, and ultimately the degree to which they can model a full-thickness cortex. Several approaches are being pursued: engineering vascular networks into organoids using endothelial cells before embedding, transplantation into host organisms where host vasculature invades the graft, and microfluidic systems that mimic capillary flow. None has fully solved the problem yet.
            </p>

            <p>
                The transplantation approach, though, has produced some remarkable results. Mansour and colleagues transplanted human cerebral organoids into adult mouse cortex and showed that host blood vessels invaded the organoid within weeks, supporting neuronal survival and maturation to a degree not achievable in culture alone (Mansour AA et al., 2018). More recently, Revah et al. transplanted human cortical organoids into the somatosensory cortex of neonatal rats and observed functional integration: transplanted neurons sent axons into distant brain regions, formed synapses with host neurons, responded to sensory stimulation, and could influence the rat's behavior — their activity was detectable in the rat's EEG (Revah O et al., 2022). Human neurons, integrated into a rat brain, functionally active, responding to the world through the rat's sensory systems.
            </p>

            <p>
                This is where the science and the ethics begin to share a border.
            </p>

            <h2>The Questions Nobody Wants to Answer</h2>

            <p>
                In 2018, Nita Farahany, Henry Greely, and colleagues published a commentary in Nature arguing that the field needed to actively engage with ethical questions about neural organoids — not as an afterthought but as part of ongoing research practice. The specific concerns they identified were: the possibility that organoids might develop some form of sentience or capacity for suffering; the question of what moral status, if any, should be attributed to such structures; and the need for guidelines before the technology outpaced the ethics (Farahany NA et al., 2018).
            </p>

            <p>
                These are not trivial concerns dressed up as important ones. They are genuinely hard.
            </p>

            <p>
                We do not have a good theory of consciousness. We do not have a reliable test for suffering. We have strong intuitions — we are confident that a rock is not sentient and that a human adult is — but those intuitions provide limited guidance in novel biological cases. The criteria we use informally (behavioral complexity, neural integration, evolutionary relatedness) all produce different answers when applied to a cerebral organoid showing rhythmic oscillatory activity and adaptive learning behavior. We can observe that organoids show electrophysiological patterns resembling those of developing human brains without being able to determine what, if anything, that resemblance entails for moral status.
            </p>

            <p>
                The honest answer is that we do not know. And "we do not know" is not a comfortable place for a field to be when its experimental subjects might, under some philosophical frameworks, be the kinds of things that can have interests.
            </p>

            <p>
                The International Society for Stem Cell Research updated its guidelines in 2021 to address this, recommending that researchers growing neural organoids implement oversight mechanisms and actively monitor for signs of sentience-relevant activity — while acknowledging that we do not yet have consensus on what those signs would look like. It is a reasonable starting point. It is not a solution.
            </p>

            <h2>Where This Is Going</h2>

            <p>
                The trajectory of the field suggests that the complexity of what can be built <em>in vitro</em> will continue to increase. Vascularization solutions are improving. Long-term culture methods are extending the maturation of organoids into territory that begins to resemble postnatal rather than fetal brain. Multi-region assembloids are becoming more sophisticated. The technical constraints are real but not obviously permanent.
            </p>

            <p>
                The applications are similarly expanding: drug screening platforms where compounds can be tested against human neural tissue with patient-specific genetic backgrounds, without requiring either animal models or human participants; disease models for conditions — autism spectrum disorders, schizophrenia, rare neurodevelopmental syndromes — where the etiology is poorly understood and animal models are inadequate; and, in the longer term, possibly tissue for transplantation in cases of traumatic brain injury or neurodegeneration, though that application remains far more speculative than the modeling uses.
            </p>

            <p>
                None of this is science fiction. All of it is happening, in some form, in laboratories right now.
            </p>

            <h2>What I Actually Think</h2>

            <p>
                There is something that bothers me about the framing of neural organoid ethics as primarily a question about the organoids themselves. It is a necessary question, but it risks obscuring a different question: what does it mean that we are building these things?
            </p>

            <p>
                Humanity has been trying to understand the brain for as long as we have known we have one. We have dissected it, stained it, imaged it, simulated it, and mapped its connectivity at nanometer resolution. We have always been studying it from the outside. Neural organoids are the first time we have been able to study it from within the process of becoming — watching neurons make decisions about what to be, observing circuits form their first connections, seeing activity patterns emerge from silence.
            </p>

            <p>
                That is a qualitatively different kind of knowledge. Not just more data about a structure that already exists, but access to the process of construction. And with that comes a version of the question that has been circling the field since Lancaster's 2013 paper, only now harder to avoid: if we can build something that works like a brain — if we can grow the hardware that produces human cognition, outside of a human body — what exactly is it that we are working with?
            </p>

            <p>
                I do not think organoids are conscious. I think the structural and functional gap between a lentil-sized cluster of neurons and a developed human brain is vast enough to make that claim implausible with current technology. But I think the trajectory of the field — toward larger, more complex, longer-lived, better-vascularized, more functionally integrated structures — means that the question will not remain obviously answerable forever.
            </p>

            <p>
                And I think the fact that we are building something that asks this question of us, before we have answered it, is either a sign that we are moving very fast or that the question is harder than we thought. Possibly both.
            </p>

            <h2>References</h2>
            <ol>
                <li>Lancaster MA, Renner M, Martin CA, et al. <a href="https://www.nature.com/articles/nature12517" target="_blank" rel="noopener noreferrer">Cerebral organoids model human brain development and microcephaly. <em>Nature</em> 501, 373–379 (2013).</a></li>
                <li>Trujillo CA, Gao R, Negraes PD, et al. <a href="https://www.sciencedirect.com/science/article/pii/S1934590919303376" target="_blank" rel="noopener noreferrer">Complex Oscillatory Waves Emerging from Cortical Organoids Model Early Human Brain Network Development. <em>Cell Stem Cell</em> 25, 558–569 (2019).</a></li>
                <li>Giandomenico SL, Mierau SB, Gibbons GM, et al. <a href="https://www.nature.com/articles/s41593-019-0350-2" target="_blank" rel="noopener noreferrer">Cerebral organoids at the air-liquid interface generate diverse nerve tracts with functional output. <em>Nature Neuroscience</em> 22, 669–679 (2019).</a></li>
                <li>Kagan BJ, Kitchen AC, Tran NT, et al. <a href="https://www.cell.com/neuron/fulltext/S0896-6273(22)00806-6" target="_blank" rel="noopener noreferrer">In vitro neurons learn and exhibit sentience when embodied in a simulated game-world. <em>Neuron</em> 110, 3952–3969 (2022).</a></li>
                <li>Birey F, Andersen J, Makinson CD, et al. <a href="https://www.nature.com/articles/nature22330" target="_blank" rel="noopener noreferrer">Assembly of functionally integrated human forebrain spheroids. <em>Nature</em> 545, 54–59 (2017).</a></li>
                <li>Mansour AA, Gonçalves JT, Bloyd CW, et al. <a href="https://www.nature.com/articles/nbt.4233" target="_blank" rel="noopener noreferrer">An in vivo model of functional and vascularized human brain organoids. <em>Nature Biotechnology</em> 36, 432–441 (2018).</a></li>
                <li>Revah O, Gore F, Kelley KW, et al. <a href="https://www.nature.com/articles/s41586-022-05277-2" target="_blank" rel="noopener noreferrer">Maturation and circuit integration of transplanted human cortical organoids. <em>Nature</em> 610, 319–326 (2022).</a></li>
                <li>Farahany NA, Greely HT, Hyman S, et al. <a href="https://www.nature.com/articles/d41586-018-02175-2" target="_blank" rel="noopener noreferrer">The ethics of experimenting with human brain tissue. <em>Nature</em> 556, 429–432 (2018).</a></li>
                <li>International Society for Stem Cell Research. <a href="https://www.isscr.org/guidelines" target="_blank" rel="noopener noreferrer">ISSCR Guidelines for Stem Cell Research and Clinical Translation (2021 update).</a></li>
            </ol>
        `
    },
    {
        id: 'on-invisible-planets',
        title: 'On Invisible Planets',
        category: 'reflections',
        date: '2026-08-16',
        excerpt: 'Before Neptune was ever seen, astronomers already knew it was there — because Uranus kept leaning toward something in the dark. A short, romantic meditation on love as gravity: the things we know only by how they bend us.',
        tags: ['reflections', 'astronomy', 'love'],
        content: `
            <p>I have always loved that some of the most astonishing things in the sky were found before anyone actually laid eyes on them.</p>

            <p>Long before Neptune ever swam into a telescope's eyepiece, astronomers already suspected it was out there. Uranus kept drifting, ever so slightly, off the path the mathematics had drawn for it — not dramatically, just enough to suggest that something unseen, somewhere past the known edge of the Solar System, was reaching for it. Quietly. Insistently. Pulling.</p>

            <p>So they stopped looking for the light and followed the pull instead.</p>

            <p>Astronomy keeps telling this same story, in different disguises. A star's brightness dips at the same interval, night after night, and we say: something is passing in front of it. A star seems to sway ever so slightly on its axis, tracing a small, patient circle, and we say: something invisible is dancing with it, close enough to matter. Starlight bends around a patch of what should be nothing, and that bend becomes its own quiet confession — there is a mass hidden in that darkness, and it wants, in its own way, to be known.</p>

            <p>We like to imagine discovery as the moment something finally steps into the light. But it almost never starts there. It starts earlier, in the dark, with an absence that behaves so much like a presence that it becomes impossible to ignore — a gravity with no visible source, a tug you cannot explain and cannot quite dismiss either.</p>

            <p>I wonder how much of the universe we only ever know this way. Not seen. Not even reached. Only felt, in the small, involuntary way it bends everything that orbits near it. A planet does not need to be seen to be real. It only needs to leave its fingerprints on the things that love it enough to circle back.</p>

            <p>I have been reading about space again lately, the way I do in certain seasons, and it keeps happening: I come across some small, glittering fact — the kind that would mean almost nothing said aloud to no one, but everything said aloud to someone who already knows the sky better than I do — and some part of me quietly sets it aside. Saves it. As if for later. As if for someone in particular.</p>

            <p>It is a strange, stubborn habit, the way the mind keeps making these small offerings out of nowhere, to no one in particular, and yet clearly, always, for somebody.</p>

            <p>Perhaps that is its own kind of astronomy — noticing the small, persistent pull of something no longer within sight, and understanding, only by the shape of your own orbit, how much it must have mattered all along. Perhaps love behaves the same way planets do. You do not always get to see it. You only get to watch yourself bend.</p>
        `
    },
    {
        id: 'the-disapproval-matrix',
        title: 'The Disapproval Matrix',
        category: 'reflections',
        date: '2026-09-13',
        excerpt: 'A summer internship at IVB, told through a hand-drawn diagram taped to a wall — and its Bayesian rewrite. On mentorship, collaboration, learning to translate across disciplines, and recalibrating who gets to occupy the quadrant of people who actually want to see you improve.',
        tags: ['reflections', 'mentorship', 'research', 'identity'],
        content: `
            <p>There is a sheet of paper taped to the tiled wall beside the Cartographer's desk.</p>

            <p>It is neither framed nor laminated, which is perhaps the first indication of its importance. The handwriting is uneven, the axes have been drawn by hand, and the whole thing looks like the result of a conversation that began as a joke and ended with someone accidentally revealing an entire philosophy of human relationships.</p>

            <p>At the top, in capital letters, it says: THE DISAPPROVAL MATRIX.</p>

            <p>The horizontal axis separates people who know you from people who do not. The vertical one separates rational criticism from irrational criticism—already an ambitious undertaking, considering the human tendency to become spectacularly irrational as soon as another person develops an opinion.</p>

            <p>There are four quadrants. Critics are experts who do not know you personally and criticise the work rather than its author. Frenemies know you but do not necessarily want to see you improve. Haters—YouTube commenters, jealous ignoramuses and "lesser apes," according to the original diagram—occupy the predictable corner.</p>

            <p>The remaining quadrant belongs to people who know you, want to see you improve and, to preserve the scientific precision of the original wording, "give a fuck about you." The Cartographer gave that quadrant a name I have chosen to retire for the benefit of everyone's reading comprehension.</p>

            <p>I understood the matrix immediately.</p>

            <p>More accurately, I understood why he had drawn it.</p>

            <p>I should probably explain why I was standing in that room at IVB, reading the things taped beside the head of the laboratory's desk in the first place.</p>

            <p>The first time I saw the Cartographer was during a cellular-biology lecture. Nothing terribly cinematic happened. He spoke; I listened; something about the way he arranged ideas irritated my brain in precisely the right direction.</p>

            <p>The second time was during my first-year oral examination.</p>

            <p>When I discovered that he would be examining our group, I had a small crisis in the hallway. My friends responded with the exhausted affection of people who had already heard quite enough about this particular professor.</p>

            <p>There she goes again. Another completely proportionate emotional reaction.</p>

            <p>I eventually sat across from him and answered his questions. I loved cellular biology, which helped. At that point, I would have recited entire sections of the seventh edition of Alberts if someone had asked nicely—or, frankly, if someone had simply remained seated long enough.</p>

            <p>At one point, after I had produced another suspiciously complete paragraph, I looked towards the window behind him. I remember the university car park below it. I remember knowing that he was watching me think and refusing, for whatever reason, to look directly back at him.</p>

            <p>Then he told me that I needed to recognise when I was capable of operating beyond the level currently being asked of me.</p>

            <p>I finally looked at him.</p>

            <p>Perhaps it was one comment among thousands he has made to students. To me, it became a practical instruction.</p>

            <p>During the following year, I returned seriously to informatics. I took courses, reopened VS Code, learnt Python properly, refreshed skills I had allowed to become slightly dusty and began building my own projects. I moved from saying that I was interested in artificial intelligence to having actual evidence that I could make something with it.</p>

            <p>Much of this education was self-taught and slightly feral. I did not have a technical university arranging the curriculum around me. I had online courses, public datasets, an unreasonable number of browser tabs and the conviction that enough stubbornness could compensate for an imperfectly linear education.</p>

            <p>During my second year, histology gave me the entry point I needed. I began talking to one of my professors about my code, the projects I had attempted and the kind of research I wanted to pursue. Eventually, in the middle of an English seminar, my phone rang. I stepped into the hallway and learnt that she had spoken to the Cartographer about me. He was interested in my work and wanted to talk.</p>

            <p>I returned to the seminar physically.</p>

            <p>Mentally, I had already left the building.</p>

            <p>Our first proper conversation moved between mathematics, informatics, medicine and the things I wanted to build. At some point, he stopped and remarked that I appeared to be interviewing him more than he was interviewing me.</p>

            <p>I could hardly tell him that I had already completed the background research.</p>

            <p>Not then, anyway.</p>

            <p>When I eventually arrived at IVB, there was no neat artificial-intelligence project waiting with my name attached. Very few people at the institute worked directly within the overlap I had chosen between machine learning, medicine and histopathology. The Cartographer wanted me to look for opportunities, but even he could not initially tell me precisely what shape my work there would take.</p>

            <p>Then, approximately two weeks later, I received a message:</p>

            <p>Can you come to the institute today? There's someone I think you could work with.</p>

            <p>That was how I met the Counterweight.</p>

            <p>He came from the direction I had spent years envying: formal technical education, postgraduate training, professional experience and the proper vocabulary for things I had learnt by opening documentation and refusing to close it until something worked.</p>

            <p>During our first conversation—with the Cartographer looking rather pleased to be placing two unusual specimens in the same enclosure—I felt distinctly outmatched.</p>

            <p>Fortunately, that feeling becomes difficult to maintain once you begin working beside another person.</p>

            <h3>407 Slides and No Map</h3>

            <p>Our project did not arrive as a beautifully formulated research question. It arrived as 407 whole-slide histology images and one essential problem: potentially valuable tissue data could not be allowed to disappear unused.</p>

            <p>"Find something we can do with them," we were told.</p>

            <p>It was less a project brief and more like being handed the remains of a research question and asked whether we could build backwards.</p>

            <p>The images came from colorectal tissue. Gradually, our aim became teaching a deep-learning model to distinguish meaningful histological regions: normal glands, stroma, adenocarcinoma invasion, low-grade dysplasia and high-grade dysplasia.</p>

            <p>In theory: image in, segmented tissue out.</p>

            <p>In practice: why has the model decided that this gland is stroma? Why does high-grade dysplasia cease to exist whenever its appearance would be most convenient? Why can a metric look respectable while the corresponding tissue mask commits crimes against morphology?</p>

            <p>At first, the Counterweight and I worked mostly in parallel. We tried different approaches, read papers, documented everything we could and attempted to build a direction while the semester was ending and examinations were approaching.</p>

            <p>We began with a YOLO-based semantic-segmentation pipeline. We prepared the data, trained models and eventually moved towards five-fold cross-validation so our conclusions would not depend on one unusually friendly train–test split. We produced predictions, class-specific results and confusion matrices, then compared what the numbers claimed with what the model had actually drawn over the tissue.</p>

            <p>The public data behaved one way.</p>

            <p>Our internal slides behaved another.</p>

            <p>External validation, like most useful forms of criticism, has no interest in protecting your feelings.</p>

            <p>The poorer internal results forced us to ask better questions. Was the problem staining variation? Resolution? Annotation quality? Class definitions? The architecture itself? Were we asking a model designed for efficient localisation to understand subtle differences in glandular morphology and histological grading?</p>

            <p>Eventually, the project moved beyond its original YOLO baseline and towards a ConvNeXt-based approach better suited to capturing broader structural context. What began as can we segment this tissue? developed into something more clinically interesting: can information about tissue architecture and regions of interest help distinguish low- from high-grade dysplasia?</p>

            <p>A spreadsheet treats those as separate labels.</p>

            <p>Biology, inconveniently, does not always respect spreadsheets.</p>

            <p>This was one of the first things IVB taught me about research: projects rarely begin where their final abstract claims they began. They start with inconvenient data, abandoned directions, code that refuses to cooperate and conversations in which nobody quite knows the answer yet. The clean scientific narrative comes later. First comes the wandering.</p>

            <p>When the exams ended and we began spending actual afternoons at the institute, the Counterweight and I discovered that we worked much better sitting beside one another than exchanging messages online. I began seeing the limits of his knowledge. More importantly, I allowed myself to notice where I could fill them.</p>

            <p>He had been formally trained in things I had taught myself. I understood medical contexts he had only recently begun entering. Once we stopped experiencing those differences as evidence that either of us was deficient, they became the structure of the collaboration.</p>

            <p>He could see the system.</p>

            <p>I could keep asking what the system meant inside actual tissue.</p>

            <p>Until then, I had known how to work beside people. I had not often known how to think alongside them.</p>

            <p>The institute taught me that working with somebody at your level does not mean discovering an identical copy of yourself. Sometimes it means finding the person whose strengths begin precisely where yours become uncertain.</p>

            <h3>Learning to Translate</h3>

            <p>The technical work was only half of the internship.</p>

            <p>At some point, the Cartographer told me that I needed to change the way I presented ideas. I could not address every audience as though they already shared my background, vocabulary or speed of thought. The people listening would come from different disciplines and would not necessarily understand why a particular architectural choice, validation result or histological distinction mattered.</p>

            <p>I needed to explain without sounding superior.</p>

            <p>To change forms without diluting the idea.</p>

            <p>To become understandable without becoming smaller.</p>

            <p>At first, I heard this as criticism of how I sounded. Later, I understood it as instruction in how to become useful.</p>

            <p>The test came during one of our laboratory presentations. There were roughly twenty people in the room: physicians, biologists, doctoral researchers, technical specialists and a senior professor whose approval was not especially easy to manufacture.</p>

            <p>The Counterweight presented the technical parts of our project. He understood what he was explaining, and I understood what he was explaining, but I could feel the discussion moving deeper into details that meant increasingly little to anyone who had not spent the preceding weeks living inside our notebooks.</p>

            <p>So I began interrupting him.</p>

            <p>Gently.</p>

            <p>"What the Counterweight means is—"</p>

            <p>Then I would translate. What was happening in the tissue. Why the distinction mattered. Why the model confused particular classes. What the numerical result meant histologically and what it definitely did not allow us to claim.</p>

            <p>I watched people begin to understand.</p>

            <p>The senior professor smiled. People asked questions. At the end, we were encouraged to take the work beyond the institute and present it to a larger audience.</p>

            <p>That moment mattered because it made something rather obvious finally feel real: communicating scientific work is not something added after the research has been completed. It is part of the research. If I cannot explain why we performed an experiment, what its limitations are and what its result means biologically, then I probably do not understand it as well as I think I do.</p>

            <h3>After Six</h3>

            <p>The moments I remember most clearly, however, are not always the experiments or presentations.</p>

            <p>They happened after six.</p>

            <p>By then, most people were leaving the institute. The corridors became quieter, the official part of the day began dissolving, and sometimes it would be the Cartographer, the Counterweight, the Mariner and me still sitting there.</p>

            <p>We would ostensibly be discussing work. The Mariner would say something ridiculous. Somebody would answer. Then all of us would be laughing much too loudly for a nearly empty institute.</p>

            <p>That was when I realised I was no longer trying to enter the room.</p>

            <p>These were my people.</p>

            <p>That sounds dramatic for an internship. But it had stopped being merely an internship some time before I noticed.</p>

            <p>Around the main project were other questions, other fields and other people: viral proteins, molecular docking, computational virology, nephrology, immunofluorescence, biostatistics and the possibility that artificial intelligence could connect problems that had previously lived in separate rooms. An ordinary afternoon could move from colorectal histology to Marburg virus and somehow make both subjects feel like parts of the same conversation.</p>

            <p>The institute did not give me one fixed niche. It showed me that I could build one at the intersection.</p>

            <p>I arrived imagining that the meaningful outcomes would be publication, congresses, a thesis completed suspiciously early or an entrance into the relatively narrow Romanian world of artificial intelligence in medicine. Those things still matter. I am ambitious; there is no morally impressive reason to pretend otherwise. I want the paper. I want the presentation. I want the work to survive peer review and become useful beyond the machines on which we trained it.</p>

            <p>But those are not the only things that changed me.</p>

            <p>I had spent years learning how to be exceptional alone. At IVB, I began learning how to belong to a team without making myself intellectually smaller.</p>

            <p>I learnt that my strange, self-assembled technical education still counted. I learnt that the medical context I brought into the project was not decorative. I learnt that another person's competence did not threaten mine; it enlarged the range of what we could build together.</p>

            <p>I learnt that admitting we did not know where a project was going was not evidence that we had failed to design it. Sometimes it meant we were still doing the honest part.</p>

            <p>Most importantly, I felt that something I knew how to do mattered there.</p>

            <p>Not in an inflated or heroic sense. I was not indispensable, nor did I single-handedly rescue 407 slides while dramatic orchestral music played in the background. I mean important in the quiet sense: if I did not arrive, some small element would be missing from the room. My questions could alter the direction of the work. My understanding of the medical problem could change how we interpreted the model. I was contributing rather than merely completing an assignment.</p>

            <p>Maybe that is what belonging feels like when you encounter it after expecting only opportunity.</p>

            <p>I am about to begin my clinical years now. Soon, medicine will stop arriving primarily as courses, diagrams, tissue slides and molecular pathways. I will enter hospitals, meet patients and begin learning semiology—the difficult practice of turning what another person experiences into signs one can recognise without reducing the person to them.</p>

            <p>I know I will enter that world differently because of this summer.</p>

            <p>Once you have learnt to question the ground truth, you begin seeing uncertain labels everywhere. Once you have watched a model fail on data from outside the environment that trained it, you become suspicious of people who generalise confidently from one familiar population. Once you have learnt to translate between disciplines, it becomes difficult to accept that medicine and mathematics were ever truly separate.</p>

            <p>And once you have found a room in which your mind makes sense, you begin carrying its coordinates with you.</p>

            <h3>Posterior Update</h3>

            <p>The original Disapproval Matrix classified other people's opinions.</p>

            <p>Mine, after one summer at IVB, became a matrix of calibration.</p>

            <p>The question was no longer simply who knew me, who judged me rationally or whose opinion deserved to survive contact with evidence. I became more interested in what certain people's attention had done to my internal measurements.</p>

            <p>Some people distort you. Some evaluate your work competently from a distance. A small number know enough to notice where your understanding of yourself has become poorly calibrated—and care enough to interfere.</p>

            <p>So here is my revised model:</p>

            <p>The Calibration Matrix: A Longitudinal Bayesian Update with Relational Priors, Temporal Drift and Sigmoid-Calibrated Trust.</p>

            <p>Posterior estimates following one summer of inadequate sample size and excessive inference.</p>

            <img src="images/calibration-matrix.jpg" alt="The Calibration Matrix, a hand-drawn diagram taped to the wall" style="width: 100%; max-width: 500px; display: block; margin: 0 auto 30px; border: 1px solid var(--border-color);">

            <p>I have replaced Critics with Validators: people who may not know you personally but understand the field well enough to evaluate the work rather than construct a story about its author.</p>

            <p>I have retained Frenemies and Haters, because scientific progress does not require the removal of every funny variable. The Haters may remain with the YouTube commenters, jealous ignoramuses and lesser apes. Their contribution to the model is negligible but visually satisfying.</p>

            <p>The new upper-left quadrant is called Calibrators.</p>

            <p>They know you. They challenge you accurately. They want to see you improve without requiring you to become smaller.fri They recognise potential before it becomes performance, criticise without diminishing and make room for versions of you that do not exist yet.</p>

            <p>The Counterweight belongs there. So do the Mariner, the Vector and the Filter.</p>

            <p>The Counterweight taught me that complementary knowledge is not unequal knowledge. The Mariner and the Vector helped turn separate scientific interests into a shared laboratory language. The Filter demonstrated that rigorous standards and genuine encouragement can occupy the same person.</p>

            <p>Together, they taught me that collaboration does not mean distributing one mind across several bodies. It means allowing different minds to change what the work can become.</p>

            <p>I have moved yourself too.</p>

            <p>In the original matrix, the self occupied the Frenemies quadrant: intimately informed, emotionally compromised and capable of producing an impressive quantity of undermining commentary.</p>

            <p>I understood immediately why it had been placed there.</p>

            <p>For most of my life, I had been my most informed and least charitable observer.</p>

            <p>But models are supposed to change when new evidence arrives.</p>

            <p>I am beginning to want my own improvement without treating my present self as the principal obstacle. I am learning that work assembled from online courses, improvised projects and stubbornness still constitutes work. I am learning that belonging somewhere does not require arriving there already complete.</p>

            <p>The self remains highly correlated with Hockey every insecurity in the dataset and should therefore be interpreted cautiously. Nevertheless, accumulating evidence suggests that she wants to see me improve and thrive.</p>

            <p>For now, that is enough to reclassify her as a Calibrator.</p>

            <p>Finally, there is the Cartographer.</p>

            <p>Statistically, he is a problem.</p>

            <p>He designed the original coordinate system, influenced several other observations and cannot reasonably be treated as an independent variable. His presence introduces obvious leakage and a completely unacceptable conflict of interest. Any respectable reviewer would request his exclusion.</p>

            <p>I have retained him anyway.</p>

            <p>He belongs among the Calibrators because he recognised a direction before there was a project to prove it. He created room for work that did not yet have an obvious place inside the laboratory, connected people who could build it together and continued asking what the work might become beyond its first result.</p>

            <p>The Cartographer may have supplied the original coordinate system.</p>

            <p>The institute populated it.</p>

            <p>The model remains overfitted. The sample is small. The conclusions may not generalise.</p>

            <p>But they changed the subject on whom they were trained.</p>
        `
    },
    {
        id: 'vivim-laparoscopic-liver-resection',
        title: 'The liver is not a map: what AI vision is learning to see in surgery',
        category: 'medicine',
        date: '2026-09-30',
        excerpt: 'A 2026 real-time video-segmentation model for laparoscopic liver resection—and why anatomy recognition is not the same as surgical autonomy.',
        tags: ['general surgery', 'laparoscopic surgery', 'computer vision', 'AI', 'surgical data science'],
        content: "<figure style=\"margin: 0 auto 30px; max-width: 760px;\"><img src=\"images/vivim-laparoscopic-liver.jpg\" alt=\"Conceptual illustration of a laparoscopic liver view with subtle vessel segmentation overlays\" style=\"width: 100%; display: block; border: 1px solid var(--border-color);\"><figcaption style=\"font-size: 0.85em; color: var(--ink-soft); margin-top: 8px;\">A conceptual illustration of what video segmentation can look like. This is not an image from the Vivim study or an operative recording.</figcaption></figure>\n\n<p>I don’t see myself as a future surgeon. That has never stopped me from being curious about the operating theatre as a place where some of the hardest problems in medicine become visible: anatomy is moving, the view is partial, and the next decision has to be made before anyone can pause the scene and inspect it properly.</p>\n\n<p>That is why a paper published this July caught my attention. In laparoscopic liver resection, the question was not whether AI could produce a polished answer after surgery. It was whether a model could follow anatomy in the live video feed quickly enough to be useful while the operation was happening.</p>\n\n<h2>The problem is a moving field, not a missing scan</h2>\n\n<p>Laparoscopic liver resection is performed through small incisions using a camera and long instruments. The surgeon sees a magnified two-dimensional view of tissue that moves as it is grasped, retracted, divided or obscured. Inside the liver, vessels branch in patterns that vary between people. The Glissonean pedicles carry portal triad structures into liver segments; hepatic veins drain blood out. Knowing which structure is which matters when planning a safe line of transection.</p>\n\n<p>A pre-operative CT or MRI can show the patient’s anatomy, but it is a static map. The operative field changes. A tool covers part of a vessel; the camera angle shifts; tissue deforms. The computer-vision problem is therefore to interpret the current video, frame by frame, while using enough context from neighbouring frames to avoid treating every image as an unrelated photograph.</p>\n\n<h2>What Vivim does</h2>\n\n<p>Tao and colleagues developed <em>Vivim</em>, a video-segmentation model built around Mamba, a state-space sequence architecture. In plain terms, segmentation means assigning pixels to structures of interest: rather than saying “there is a hepatic vein somewhere in this frame”, the model traces the visible region of that structure. Because the input is video, the model can use temporal information—the way a structure appears across successive frames—to help maintain a coherent interpretation as the camera and tissue move.</p>\n\n<p>The study used 15,865 annotated frames from 45 laparoscopic liver-resection videos. The model was evaluated on recognising Glissonean pedicles and hepatic veins, compared with several image- and video-based baselines, and tested on data from another centre. The authors report inference at 25 frames per second, which is fast enough for a standard video stream, and Dice scores of 0.71 for single-target segmentation and 0.66 when segmenting multiple targets.</p>\n\n<p>Dice is an overlap score: 1 means the predicted region matches the reference mask perfectly; 0 means no overlap. Scores in the mid-0.60s to low-0.70s are useful evidence that the model can identify anatomy in a difficult visual setting. They are not evidence that every vessel is correctly labelled, or that the model makes the operation safer by itself.</p>\n\n<figure style=\"margin: 26px auto 30px; max-width: 760px;\"><img src=\"images/liver-vascular-segmentation-concept.jpg\" alt=\"Conceptual anatomical illustration of branching hepatic vessels with segmentation boundaries\" style=\"width: 100%; display: block; border: 1px solid var(--border-color);\"><figcaption style=\"font-size: 0.85em; color: var(--ink-soft); margin-top: 8px;\">Conceptual anatomy illustration: the task is to outline structures in a changing video image, not to generate a perfect three-dimensional map.</figcaption></figure>\n\n<h2>What is genuinely new here?</h2>\n\n<p>“AI in surgery” can mean anything from a model that labels old videos to a robot that moves an instrument. Those are very different claims. Vivim sits in the middle: it attempts real-time anatomical recognition and overlays structure on the surgeon’s own video. It does not decide where to cut, control an instrument or replace the surgeon’s judgement.</p>\n\n<p>The technical choice is also interesting. Mamba uses selective state-space processing to model sequences with computational efficiency that scales linearly with sequence length. The appeal here is not that a newer architecture is automatically better. It is that operative video has time built into it: a useful system needs to keep track of what it has just seen without making latency itself a safety problem.</p>\n\n<p>The paper also reports evaluation by 13 surgeons, with improvements in recognition speed and accuracy. That is encouraging human-factors evidence. But a surgeon performing a recognition task with AI assistance is not the same experiment as showing fewer injuries, fewer complications or better oncological margins in routine operations.</p>\n\n<h2>The part I would watch most closely</h2>\n\n<p>The authors note difficulty separating visually similar vessels. That is not a minor edge case. In a liver operation, the model’s output has to remain dependable when the view is blurred, partly blocked, bloodied, smoke-filled or simply outside the cases represented in its training data. A confident-looking overlay can be more dangerous than no overlay if it is wrong and the user has no easy way to recognise the error.</p>\n\n<p>That makes external testing and uncertainty display as important as headline Dice. The next questions are practical: does performance hold across different hospitals, cameras and surgical styles? Does the overlay help without distracting or anchoring the surgeon? When the model is unsure, does it say so clearly? And in prospective studies, does assistance change anything patients would notice—such as complications, operative time or conversion to open surgery?</p>\n\n<h2>Why I care, even if I don’t want to operate</h2>\n\n<p>I’m more drawn to computational medicine than to the idea of standing at the operating table for a living. Still, this is exactly the kind of work that makes the boundary between clinical medicine and computer science feel porous. A surgical video is not just a record of a procedure. It is a stream of decisions made under changing visual conditions, and a model has to earn its place in that stream one frame—and one failure mode—at a time.</p>\n\n<p>The useful ambition is not “AI will do surgery”. It is much more specific: can software make a surgeon’s view easier to interpret without taking responsibility away from the person who understands the whole patient, the whole operation and the cost of being wrong? For now, Vivim is an early but concrete answer to that question: real-time anatomy segmentation is technically feasible in laparoscopic liver surgery. Whether it improves patient outcomes remains to be demonstrated.</p>\n\n<p><strong>Paper:</strong> Tao H, Guo K, Yang Y, et al. <a href=\"https://doi.org/10.1038/s41746-026-02989-5\" target=\"_blank\" rel=\"noopener\">Real-time anatomy recognition in laparoscopic liver resection using video segmentation AI model</a>. <em>npj Digital Medicine</em>. Published 10 July 2026. The article reports the model, multicentre video evaluation and surgeon assessment discussed above.</p>"
    }
].sort((a, b) => new Date(b.date) - new Date(a.date));
































