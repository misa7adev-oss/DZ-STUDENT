// Wilayas (69) + school types. New wilayas (no number) are keyed by slug because sources disagree on their numbering.
const WILAYAS=[
["adrar","أدرار","Adrar",1],["chlef","الشلف","Chlef",2],["laghouat","الأغواط","Laghouat",3],["oum-el-bouaghi","أم البواقي","Oum El Bouaghi",4],
["batna","باتنة","Batna",5],["bejaia","بجاية","Béjaïa",6],["biskra","بسكرة","Biskra",7],["bechar","بشار","Béchar",8],["blida","البليدة","Blida",9],
["bouira","البويرة","Bouira",10],["tamanrasset","تمنراست","Tamanrasset",11],["tebessa","تبسة","Tébessa",12],["tlemcen","تلمسان","Tlemcen",13],
["tiaret","تيارت","Tiaret",14],["tizi-ouzou","تيزي وزو","Tizi Ouzou",15],["alger","الجزائر","Alger",16],["djelfa","الجلفة","Djelfa",17],
["jijel","جيجل","Jijel",18],["setif","سطيف","Sétif",19],["saida","سعيدة","Saïda",20],["skikda","سكيكدة","Skikda",21],
["sidi-bel-abbes","سيدي بلعباس","Sidi Bel Abbès",22],["annaba","عنابة","Annaba",23],["guelma","قالمة","Guelma",24],["constantine","قسنطينة","Constantine",25],
["medea","المدية","Médéa",26],["mostaganem","مستغانم","Mostaganem",27],["msila","المسيلة","M'Sila",28],["mascara","معسكر","Mascara",29],
["ouargla","ورقلة","Ouargla",30],["oran","وهران","Oran",31],["el-bayadh","البيض","El Bayadh",32],["illizi","إليزي","Illizi",33],
["bordj-bou-arreridj","برج بوعريريج","Bordj Bou Arréridj",34],["boumerdes","بومرداس","Boumerdès",35],["el-tarf","الطارف","El Tarf",36],
["tindouf","تندوف","Tindouf",37],["tissemsilt","تيسمسيلت","Tissemsilt",38],["el-oued","الوادي","El Oued",39],["khenchela","خنشلة","Khenchela",40],
["souk-ahras","سوق أهراس","Souk Ahras",41],["tipaza","تيبازة","Tipaza",42],["mila","ميلة","Mila",43],["ain-defla","عين الدفلى","Aïn Defla",44],
["naama","النعامة","Naâma",45],["ain-temouchent","عين تموشنت","Aïn Témouchent",46],["ghardaia","غرداية","Ghardaïa",47],["relizane","غليزان","Relizane",48],
["timimoun","تيميمون","Timimoun",49],["bordj-badji-mokhtar","برج باجي مختار","Bordj Badji Mokhtar",50],["ouled-djellal","أولاد جلال","Ouled Djellal",51],
["beni-abbes","بني عباس","Béni Abbès",52],["in-salah","عين صالح","In Salah",53],["in-guezzam","عين قزام","In Guezzam",54],["touggourt","تقرت","Touggourt",55],
["djanet","جانت","Djanet",56],["el-mghair","المغير","El M'Ghair",57],["el-meniaa","المنيعة","El Meniaa",58],
["aflou","أفلو","Aflou",null],["barika","بريكة","Barika",null],["el-kantara","القنطرة","El Kantara",null],["bir-el-ater","بئر العاتر","Bir El Ater",null],
["el-aricha","العريشة","El Aricha",null],["ksar-chellala","قصر الشلالة","Ksar Chellala",null],["ksar-el-boukhari","قصر البخاري","Ksar El Boukhari",null],
["bou-saada","بوسعادة","Bou Saâda",null],["ain-oussera","عين وسارة","Aïn Oussera",null],["messaad","مسعد","Messaad",null],
["el-abiodh-sidi-cheikh","الأبيض سيدي الشيخ","El Abiodh Sidi Cheikh",null]
].map(([id,ar,fr,num])=>({id,ar,fr,num}));
const SCHOOL_TYPES=[
 {id:"secondary",ar:"ثانوية",fr:"Lycée",en:"High school",alias:["secondary","lycee","lycée","ثانوية","ثانويه","lyc"]},
 {id:"middle",ar:"متوسطة",fr:"CEM",en:"Middle school",alias:["middle","cem","متوسطة","متوسطه"]},
 {id:"primary",ar:"ابتدائية",fr:"École primaire",en:"Primary school",alias:["primary","primaire","ecole","école","ابتدائية","ابتدائيه","مدرسة ابتدائية"]}];
const normKey=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f\u064B-\u0652]/g,"").toLowerCase().replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^a-z0-9\u0600-\u06FF]/g,"");
const wName=w=>getLang()==="ar"?w.ar:w.fr;
const tName=x=>x[getLang()]||x.en;
const findWilaya=v=>{const k=normKey(v);if(!k)return null;const n=/^\d+$/.test(String(v).trim())?+v:null;
 return WILAYAS.find(w=>(n&&w.num===n)||normKey(w.id)===k||normKey(w.ar)===k||normKey(w.fr)===k)||null};
const findType=v=>{const k=normKey(v);return SCHOOL_TYPES.find(x=>x.alias.some(a=>normKey(a)===k))||null};
