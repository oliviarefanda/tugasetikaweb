const recipes = [
  {
    id: "nasi-goreng-spesial",
    name: "Nasi Goreng Spesial",
    category: "Nasi & Mie",
    description: "Nasi goreng gurih dengan ayam, sayuran, dan telur mata sapi yang bikin semangat memulai hari.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=85",
    time: "25 menit",
    servings: "2 porsi",
    ingredients: ["2 piring nasi putih dingin", "100 g dada ayam, potong dadu", "2 butir telur", "2 siung bawang putih, cincang", "2 sdm kecap manis", "1 sdm saus tiram", "1 batang daun bawang, iris", "Garam dan minyak secukupnya"],
    steps: ["Panaskan sedikit minyak, lalu tumis bawang putih hingga harum.", "Masukkan ayam dan masak sampai berubah warna dan matang.", "Sisihkan ayam ke pinggir wajan. Orak-arik satu butir telur sampai berbutir.", "Masukkan nasi, kecap manis, saus tiram, garam, dan daun bawang. Aduk hingga bumbu merata.", "Sajikan hangat dengan telur mata sapi di atasnya."]
  },
  {
    id: "ayam-goreng-crispy",
    name: "Ayam Goreng Crispy",
    category: "Ayam",
    description: "Ayam goreng renyah berbumbu yang gurih di luar dan tetap juicy di dalam.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85",
    time: "45 menit",
    servings: "4 porsi",
    ingredients: ["500 g paha ayam, potong", "250 ml susu cair", "200 g tepung terigu", "50 g tepung maizena", "1 sdt paprika bubuk", "1 sdt bawang putih bubuk", "1/2 sdt merica", "Garam dan minyak goreng secukupnya"],
    steps: ["Lumuri ayam dengan garam dan merica, lalu rendam dalam susu selama 20 menit.", "Campur tepung terigu, maizena, paprika, bawang putih bubuk, dan sedikit garam.", "Gulingkan ayam ke campuran tepung sambil ditekan agar lapisan tepung menempel.", "Goreng dalam minyak panas dengan api sedang hingga keemasan dan matang.", "Tiriskan ayam dan nikmati selagi hangat."]
  },
  {
    id: "capcay-kuah",
    name: "Capcay Kuah",
    category: "Sayur",
    description: "Semangkuk sayuran warna-warni dalam kuah gurih yang segar dan menghangatkan.",
    image: "images/capcay-kuah.jpg",
    time: "30 menit",
    servings: "3 porsi",
    ingredients: ["1 buah wortel, iris tipis", "100 g kembang kol, potong", "100 g brokoli, potong", "6 buah bakso, iris", "2 siung bawang putih, cincang", "500 ml kaldu ayam", "1 sdm saus tiram", "1 sdt tepung maizena, larutkan"],
    steps: ["Tumis bawang putih hingga harum, lalu masukkan irisan bakso.", "Tuangkan kaldu ayam dan didihkan.", "Masukkan wortel dan kembang kol, masak selama 3 menit.", "Tambahkan brokoli dan saus tiram, lalu masak hingga sayuran empuk tetapi tetap renyah.", "Tuangkan larutan maizena, aduk hingga kuah sedikit mengental, lalu sajikan."]
  },
  {
    id: "brownies-cokelat",
    name: "Brownies Cokelat",
    category: "Dessert",
    description: "Brownies cokelat lembut dengan bagian atas renyah, pas untuk teman minum teh.",
    image: "images/brownies-cokelat.jpg",
    time: "50 menit",
    servings: "9 potong",
    ingredients: ["150 g dark chocolate, cincang", "100 g mentega", "2 butir telur", "120 g gula pasir", "80 g tepung terigu", "25 g cokelat bubuk", "1/2 sdt vanila", "Sejumput garam"],
    steps: ["Lelehkan dark chocolate bersama mentega dengan cara ditim, lalu dinginkan sebentar.", "Kocok telur dan gula hingga tercampur rata, tidak perlu sampai mengembang.", "Masukkan lelehan cokelat dan vanila, aduk perlahan.", "Ayak tepung, cokelat bubuk, dan garam. Campurkan ke adonan hingga rata.", "Tuang ke loyang beralas kertas roti dan panggang pada suhu 170°C selama 25–30 menit."]
  },
  {
    id: "ikan-bakar-kecap",
    name: "Ikan Bakar Kecap",
    category: "Ikan",
    description: "Ikan bakar dengan olesan kecap berbumbu, harum dan nikmat disantap bersama sambal.",
    image: "images/ikan-bakar-kecap.jpg",
    time: "40 menit",
    servings: "2 porsi",
    ingredients: ["2 ekor ikan kembung, bersihkan", "2 sdm kecap manis", "1 sdm air jeruk nipis", "3 siung bawang merah", "2 siung bawang putih", "1 sdt ketumbar bubuk", "1/2 sdt garam", "1 sdm minyak"],
    steps: ["Lumuri ikan dengan air jeruk nipis dan garam, diamkan selama 10 menit.", "Haluskan bawang merah, bawang putih, dan ketumbar, lalu campur dengan kecap dan minyak.", "Buat tiga sayatan pada badan ikan dan olesi dengan bumbu hingga merata.", "Panggang ikan sambil dibolak-balik dan diolesi sisa bumbu sampai matang.", "Sajikan dengan nasi hangat dan sambal favorit."]
  },
  {
    id: "sup-ayam-bening",
    name: "Sup Ayam Bening",
    category: "Sup",
    description: "Sup ayam rumahan dengan kuah bening yang ringan, gurih, dan penuh sayuran.",
    image: "images/sup-ayam-bening.jpg",
    time: "45 menit",
    servings: "4 porsi",
    ingredients: ["300 g ayam, potong kecil", "1,2 liter air", "2 buah wortel, potong", "2 buah kentang, potong dadu", "2 siung bawang putih, memarkan", "1 batang daun bawang, iris", "1 batang seledri", "Garam dan merica secukupnya"],
    steps: ["Rebus ayam dalam air hingga mendidih, lalu buang buih yang muncul di permukaan.", "Masukkan bawang putih dan masak dengan api kecil hingga ayam empuk.", "Tambahkan kentang dan wortel, masak sampai sayuran lunak.", "Bumbui dengan garam dan merica, lalu masukkan daun bawang serta seledri.", "Matikan api dan sajikan sup selagi hangat."]
  },
  {
    id: "lumpia-goreng",
    name: "Lumpia Sayur",
    category: "Camilan",
    description: "Lumpia renyah berisi tumisan sayur yang gurih, cocok untuk camilan keluarga.",
    image: "images/lumpia-goreng.jpg",
    time: "35 menit",
    servings: "10 buah",
    ingredients: ["10 lembar kulit lumpia", "150 g tauge", "1 buah wortel, serut", "2 batang daun bawang, iris", "2 siung bawang putih, cincang", "1 sdm kecap asin", "1 sdm tepung terigu dan sedikit air untuk perekat", "Minyak untuk menggoreng"],
    steps: ["Tumis bawang putih hingga harum, lalu masukkan wortel dan tauge.", "Tambahkan daun bawang dan kecap asin, aduk sebentar lalu dinginkan.", "Ambil selembar kulit lumpia, isi dengan tumisan, lalu lipat kedua sisinya.", "Gulung rapat dan rekatkan ujungnya dengan larutan tepung.", "Goreng dalam minyak panas hingga kuning keemasan dan tiriskan."]
  },
  {
    id: "es-teh-lemon",
    name: "Es Teh Lemon",
    category: "Minuman",
    description: "Minuman teh lemon yang menyegarkan dengan rasa manis dan asam yang seimbang.",
    image: "images/es-teh-lemon.jpg",
    time: "10 menit",
    servings: "2 gelas",
    ingredients: ["2 kantong teh hitam", "400 ml air panas", "1 buah lemon, iris", "2 sdm madu atau gula cair", "Es batu secukupnya", "Daun mint untuk pelengkap"],
    steps: ["Seduh teh dengan air panas selama 3–4 menit, lalu angkat kantong teh.", "Tambahkan madu atau gula cair dan aduk hingga larut.", "Masukkan irisan lemon dan biarkan teh dingin.", "Siapkan gelas berisi es batu, tuang teh lemon ke dalamnya.", "Tambahkan daun mint dan irisan lemon sebagai pelengkap."]
  },
  {
    id: "mie-goreng-jawa",
    name: "Mie Goreng Jawa",
    category: "Nasi & Mie",
    description: "Mie goreng rumahan berbumbu rempah dengan sayuran segar dan telur.",
    image: "images/mie-goreng-jawa.jpg",
    time: "25 menit",
    servings: "2 porsi",
    ingredients: ["200 g mie telur, rebus dan tiriskan", "1 butir telur", "1 genggam kol, iris", "1 batang daun bawang, iris", "2 siung bawang putih", "3 siung bawang merah", "2 sdm kecap manis", "Garam dan merica secukupnya"],
    steps: ["Haluskan bawang putih dan bawang merah.", "Tumis bumbu halus hingga harum, lalu masukkan telur dan orak-arik.", "Tambahkan kol dan daun bawang, tumis sampai sedikit layu.", "Masukkan mie, kecap manis, garam, dan merica. Aduk hingga bumbu merata.", "Sajikan selagi hangat dengan taburan bawang goreng."]
  },
  {
    id: "soto-ayam",
    name: "Soto Ayam",
    category: "Sup",
    description: "Soto ayam berkuah kuning dengan suwiran ayam, soun, dan taburan bawang goreng.",
    image: "images/soto-ayam.jpg",
    time: "50 menit",
    servings: "4 porsi",
    ingredients: ["500 g ayam", "1,5 liter air", "4 siung bawang putih", "5 siung bawang merah", "2 cm kunyit", "2 batang serai", "2 lembar daun jeruk", "Soun, kol, dan telur rebus secukupnya"],
    steps: ["Rebus ayam hingga matang, lalu angkat dan suwir-suwir.", "Haluskan bawang putih, bawang merah, dan kunyit.", "Tumis bumbu halus bersama serai dan daun jeruk hingga harum.", "Masukkan tumisan bumbu ke dalam kaldu ayam, lalu masak hingga mendidih.", "Sajikan kuah bersama ayam suwir, soun, kol, dan pelengkap."]
  },
  {
    id: "nasi-kuning",
    name: "Nasi Kuning",
    category: "Nasi & Mie",
    description: "Nasi gurih beraroma kunyit dan santan yang cocok disajikan bersama lauk favorit.",
    image: "images/nasi-kuning.jpg",
    time: "45 menit",
    servings: "4 porsi",
    ingredients: ["500 g beras", "600 ml santan", "2 cm kunyit, haluskan", "2 batang serai, memarkan", "3 lembar daun salam", "2 lembar daun pandan", "1 sdt garam"],
    steps: ["Cuci beras hingga bersih dan tiriskan.", "Campurkan santan, kunyit, serai, daun salam, pandan, dan garam.", "Masak campuran santan hingga mendidih sambil diaduk.", "Masukkan beras dan masak hingga santan terserap.", "Kukus nasi selama sekitar 25 menit hingga matang."]
  },
  {
    id: "sayur-sop-bakso",
    name: "Sayur Sop Bakso",
    category: "Sup",
    description: "Sayur sop hangat dengan bakso, wortel, kentang, dan kuah kaldu yang gurih.",
    image: "images/sayur-sop-bakso.jpg",
    time: "30 menit",
    servings: "3 porsi",
    ingredients: ["8 buah bakso, belah dua", "2 buah wortel, potong", "2 buah kentang, potong dadu", "100 g kol, potong", "1 liter air", "3 siung bawang putih, cincang", "Daun bawang, seledri, garam, dan merica secukupnya"],
    steps: ["Tumis bawang putih hingga harum.", "Didihkan air, lalu masukkan wortel dan kentang.", "Tambahkan bakso dan masak hingga sayuran mulai empuk.", "Masukkan kol, daun bawang, seledri, garam, dan merica.", "Masak sebentar hingga matang, lalu sajikan hangat."]
  },
  {
    id: "sop-iga-sapi",
    name: "Sop Iga Sapi",
    category: "Sup",
    description: "Sop iga sapi dengan kuah kaldu gurih, dilengkapi wortel dan kentang.",
    image: "images/sop-iga-sapi.jpg",
    time: "90 menit",
    servings: "4 porsi",
    ingredients: ["500 g iga sapi", "1,5 liter air", "2 buah wortel, potong", "2 buah kentang, potong", "4 siung bawang putih", "1/2 sdt merica", "1 batang daun bawang", "Garam dan seledri secukupnya"],
    steps: ["Rebus iga sapi hingga empuk dan buang buih yang muncul.", "Haluskan bawang putih dan merica, lalu tumis hingga harum.", "Masukkan bumbu tumis ke dalam rebusan iga.", "Tambahkan wortel dan kentang, lalu masak hingga empuk.", "Beri garam, daun bawang, dan seledri sebelum disajikan."]
  },
  {
    id: "tumis-kangkung",
    name: "Tumis Kangkung",
    category: "Sayur",
    description: "Kangkung tumis sederhana dengan bawang dan sedikit cabai, praktis untuk lauk sehari-hari.",
    image: "images/tumis-kangkung.jpg",
    time: "15 menit",
    servings: "2 porsi",
    ingredients: ["2 ikat kangkung, petik", "3 siung bawang putih, iris", "4 siung bawang merah, iris", "3 buah cabai merah", "1 sdm saus tiram", "Garam dan minyak secukupnya"],
    steps: ["Cuci kangkung hingga bersih dan tiriskan.", "Panaskan minyak, tumis bawang putih, bawang merah, dan cabai.", "Masukkan kangkung dan aduk hingga mulai layu.", "Tambahkan saus tiram dan garam, lalu aduk rata.", "Masak sebentar dan sajikan selagi hangat."]
  },
  {
    id: "urap-sayur",
    name: "Urap Sayur",
    category: "Sayur",
    description: "Aneka sayuran rebus dengan kelapa parut berbumbu yang gurih dan sedikit pedas.",
    image: "images/urap-sayur.jpg",
    time: "30 menit",
    servings: "3 porsi",
    ingredients: ["100 g kacang panjang", "100 g tauge", "1 ikat bayam", "150 g kelapa parut", "3 siung bawang putih", "4 siung bawang merah", "2 buah cabai merah", "1 cm kencur", "Garam dan gula secukupnya"],
    steps: ["Rebus kacang panjang, tauge, dan bayam secara terpisah hingga matang.", "Haluskan bawang putih, bawang merah, cabai, kencur, garam, dan gula.", "Campurkan bumbu halus dengan kelapa parut.", "Kukus kelapa berbumbu selama sekitar 15 menit.", "Campurkan kelapa dengan sayuran rebus dan sajikan."]
  },
  {
    id: "gado-gado",
    name: "Gado-Gado",
    category: "Sayur",
    description: "Sayuran rebus dan tahu yang disiram saus kacang gurih dengan rasa manis dan sedikit pedas.",
    image: "images/gado-gado.jpg",
    time: "35 menit",
    servings: "3 porsi",
    ingredients: ["100 g kacang panjang", "100 g tauge", "1 buah kentang, rebus", "100 g kol", "2 potong tahu, goreng", "150 g kacang tanah goreng", "2 siung bawang putih", "2 buah cabai", "2 sdm gula merah", "Air asam jawa dan garam secukupnya"],
    steps: ["Rebus kacang panjang, tauge, kol, dan kentang hingga matang.", "Haluskan kacang tanah, bawang putih, cabai, dan gula merah.", "Tambahkan air asam jawa, garam, dan air secukupnya hingga menjadi saus.", "Susun sayuran rebus dan tahu goreng di atas piring.", "Siram dengan saus kacang dan sajikan."]
  },
  {
    id: "tumis-buncis-wortel",
    name: "Tumis Buncis Wortel",
    category: "Sayur",
    description: "Tumis buncis dan wortel yang renyah dengan bumbu bawang sederhana.",
    image: "images/tumis-buncis-wortel.jpg",
    time: "20 menit",
    servings: "2 porsi",
    ingredients: ["150 g buncis, iris serong", "1 buah wortel, iris tipis", "3 siung bawang putih", "3 siung bawang merah", "1 sdm saus tiram", "50 ml air", "Garam dan merica secukupnya"],
    steps: ["Cuci buncis dan wortel, lalu potong sesuai selera.", "Tumis bawang putih dan bawang merah hingga harum.", "Masukkan wortel dan sedikit air, masak hingga setengah empuk.", "Tambahkan buncis, saus tiram, garam, dan merica.", "Aduk hingga sayuran matang tetapi tetap renyah."]
  },
  {
    id: "risoles-mayo",
    name: "Risoles Mayo",
    category: "Camilan",
    description: "Risoles berkulit lembut dan renyah dengan isian sosis, telur, dan mayones.",
    image: "images/risoles-mayo.jpg",
    time: "45 menit",
    servings: "8 buah",
    ingredients: ["8 lembar kulit risoles", "2 buah sosis, potong kecil", "2 butir telur rebus, potong", "5 sdm mayones", "50 g keju parut", "100 g tepung panir", "1 butir telur untuk pelapis", "Minyak untuk menggoreng"],
    steps: ["Campurkan mayones dan keju parut untuk isian.", "Letakkan sosis, telur, dan campuran mayones di atas kulit risoles.", "Lipat kulit risoles hingga isian tertutup rapat.", "Celupkan ke telur kocok, lalu balurkan dengan tepung panir.", "Goreng hingga keemasan dan tiriskan."]
  },
  {
    id: "cireng-bumbu-rujak",
    name: "Cireng Bumbu Rujak",
    category: "Camilan",
    description: "Cireng renyah di luar dan kenyal di dalam, disajikan dengan bumbu rujak pedas manis.",
    image: "images/cireng-bumbu-rujak.jpg",
    time: "30 menit",
    servings: "4 porsi",
    ingredients: ["200 g tepung tapioka", "2 siung bawang putih, haluskan", "200 ml air", "1 batang daun bawang, iris", "1/2 sdt garam", "50 g gula merah", "3 buah cabai rawit", "1 sdm air asam jawa"],
    steps: ["Masak air bersama bawang putih dan garam hingga mendidih.", "Campurkan sebagian tepung tapioka dengan daun bawang.", "Tuangkan air panas sedikit demi sedikit, lalu tambahkan sisa tapioka.", "Bentuk adonan pipih dan goreng hingga matang.", "Haluskan gula merah, cabai, dan air asam jawa untuk bumbu rujak, lalu sajikan bersama cireng."]
  },
  {
    id: "tahu-crispy",
    name: "Tahu Crispy",
    category: "Camilan",
    description: "Potongan tahu goreng berbalut tepung renyah yang cocok dinikmati sebagai camilan.",
    image: "images/tahu-crispy.jpg",
    time: "25 menit",
    servings: "3 porsi",
    ingredients: ["5 buah tahu putih", "100 g tepung terigu", "50 g tepung maizena", "1 sdt bawang putih bubuk", "1/2 sdt merica", "1/2 sdt garam", "150 ml air", "Minyak untuk menggoreng"],
    steps: ["Potong tahu menjadi bentuk kotak kecil.", "Campurkan tepung terigu, maizena, bawang putih bubuk, merica, dan garam.", "Tambahkan air sedikit demi sedikit hingga menjadi adonan pelapis.", "Celupkan tahu ke adonan dan goreng dalam minyak panas.", "Goreng hingga berwarna keemasan dan sajikan."]
  },
  {
    id: "chocolate-lava-cake",
    name: "Chocolate Lava Cake",
    category: "Dessert",
    description: "Kue cokelat lembut dengan bagian tengah cokelat leleh yang nikmat saat disajikan hangat.",
    image: "images/chocolate-lava-cake.jpg",
    time: "30 menit",
    servings: "2 porsi",
    ingredients: ["100 g dark chocolate", "50 g mentega", "1 butir telur", "1 butir kuning telur", "40 g gula pasir", "25 g tepung terigu", "1 sdm cokelat bubuk"],
    steps: ["Lelehkan dark chocolate bersama mentega, lalu dinginkan sebentar.", "Kocok telur, kuning telur, dan gula hingga tercampur.", "Masukkan lelehan cokelat dan aduk rata.", "Tambahkan tepung terigu dan cokelat bubuk, lalu aduk perlahan.", "Tuang ke cetakan dan panggang pada suhu 200°C selama sekitar 10–12 menit."]
  },
  {
    id: "strawberry-cheesecake",
    name: "Strawberry Cheesecake",
    category: "Dessert",
    description: "Cheesecake lembut dengan lapisan stroberi segar yang manis dan sedikit asam.",
    image: "images/strawberry-cheesecake.jpg",
    time: "60 menit",
    servings: "6 potong",
    ingredients: ["150 g biskuit, hancurkan", "60 g mentega cair", "200 g cream cheese", "100 ml whipped cream", "60 g gula halus", "1 sdt air lemon", "150 g stroberi", "2 sdm selai stroberi"],
    steps: ["Campurkan biskuit dengan mentega cair, lalu tekan ke dasar loyang.", "Kocok cream cheese dan gula hingga lembut.", "Tambahkan whipped cream dan air lemon, lalu aduk rata.", "Tuangkan adonan ke atas dasar biskuit dan ratakan.", "Dinginkan hingga mengeras, lalu beri topping stroberi dan selai."]
  },
  {
    id: "salad-buah",
    name: "Salad Buah",
    category: "Dessert",
    description: "Campuran buah segar dengan saus creamy yang manis dan menyegarkan.",
    image: "images/salad-buah.jpg",
    time: "15 menit",
    servings: "3 porsi",
    ingredients: ["1 buah apel, potong dadu", "100 g anggur, belah dua", "100 g melon, potong dadu", "100 g semangka, potong dadu", "100 g mayones", "100 g yoghurt plain", "2 sdm susu kental manis", "Keju parut secukupnya"],
    steps: ["Cuci semua buah hingga bersih dan potong sesuai selera.", "Campurkan mayones, yoghurt, dan susu kental manis dalam wadah.", "Masukkan potongan buah ke dalam mangkuk besar.", "Tuangkan saus dan aduk perlahan hingga merata.", "Taburkan keju parut dan simpan di kulkas sebelum disajikan."]
  },
  {
    id: "es-cokelat",
    name: "Es Cokelat",
    category: "Minuman",
    description: "Minuman cokelat dingin dengan rasa manis dan creamy untuk menemani waktu santai.",
    image: "images/es-cokelat.jpg",
    time: "10 menit",
    servings: "2 gelas",
    ingredients: ["4 sdm bubuk cokelat", "300 ml susu cair", "2 sdm gula pasir", "2 sdm air panas", "Es batu secukupnya", "Whipped cream untuk pelengkap"],
    steps: ["Larutkan bubuk cokelat dan gula dengan air panas.", "Aduk hingga tidak ada gumpalan.", "Tambahkan susu cair dan aduk hingga tercampur rata.", "Siapkan gelas berisi es batu, lalu tuangkan minuman cokelat.", "Tambahkan whipped cream jika suka dan sajikan."]
  },
  {
    id: "es-buah",
    name: "Es Buah",
    category: "Minuman",
    description: "Minuman segar berisi potongan aneka buah dengan sirup dan susu.",
    image: "images/es-buah.jpg",
    time: "15 menit",
    servings: "3 gelas",
    ingredients: ["100 g melon, potong dadu", "100 g semangka, potong dadu", "100 g pepaya, potong dadu", "100 g nata de coco", "3 sdm sirup cocopandan", "3 sdm susu kental manis", "300 ml air matang", "Es batu secukupnya"],
    steps: ["Cuci dan potong semua buah menjadi ukuran kecil.", "Masukkan buah dan nata de coco ke dalam wadah.", "Tambahkan air matang, sirup, dan susu kental manis.", "Aduk perlahan hingga tercampur rata.", "Tambahkan es batu dan sajikan dingin."]
  },
  {
    id: "jus-mangga",
    name: "Jus Mangga",
    category: "Minuman",
    description: "Jus mangga segar dengan tekstur lembut dan rasa manis alami.",
    image: "images/jus-mangga.jpg",
    time: "10 menit",
    servings: "2 gelas",
    ingredients: ["2 buah mangga matang", "200 ml air dingin", "2 sdm gula atau madu", "100 ml susu cair", "Es batu secukupnya"],
    steps: ["Kupas mangga dan potong daging buahnya.", "Masukkan mangga ke dalam blender.", "Tambahkan air, gula atau madu, dan susu cair.", "Blender hingga halus dan tercampur rata.", "Tuangkan ke gelas berisi es batu dan sajikan."]
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    category: "Minuman",
    description: "Minuman matcha dengan campuran susu yang lembut dan aroma teh hijau khas.",
    image: "images/matcha-latte.jpg",
    time: "10 menit",
    servings: "1 gelas",
    ingredients: ["2 sdt bubuk matcha", "50 ml air hangat", "200 ml susu cair", "1–2 sdm gula cair", "Es batu secukupnya"],
    steps: ["Ayak bubuk matcha agar tidak menggumpal.", "Tuangkan air hangat dan aduk hingga matcha larut.", "Siapkan gelas berisi es batu dan susu cair.", "Tambahkan gula cair sesuai selera.", "Tuangkan larutan matcha ke dalam gelas dan sajikan."]
  },
  {
    id: "ayam-bakar-kecap",
    name: "Ayam Bakar Kecap",
    category: "Ayam",
    description: "Ayam bakar dengan bumbu kecap manis yang meresap dan aroma panggangan menggugah selera.",
    image: "images/ayam-bakar-kecap.jpg",
    time: "50 menit",
    servings: "4 porsi",
    ingredients: ["500 g ayam, potong", "4 sdm kecap manis", "4 siung bawang merah", "3 siung bawang putih", "2 cm jahe", "1 sdt ketumbar", "2 lembar daun salam", "Garam dan minyak secukupnya"],
    steps: ["Haluskan bawang merah, bawang putih, jahe, dan ketumbar.", "Tumis bumbu halus bersama daun salam hingga harum.", "Masukkan ayam, kecap manis, garam, dan sedikit air.", "Masak hingga ayam empuk dan bumbu meresap.", "Bakar ayam sambil diolesi sisa bumbu hingga kecokelatan."]
  },
  {
    id: "ayam-rica-rica",
    name: "Ayam Rica-Rica",
    category: "Ayam",
    description: "Olahan ayam berbumbu cabai dan rempah dengan rasa pedas yang kaya.",
    image: "images/ayam-rica-rica.jpg",
    time: "45 menit",
    servings: "4 porsi",
    ingredients: ["500 g ayam, potong", "8 buah cabai merah", "5 buah cabai rawit", "5 siung bawang merah", "3 siung bawang putih", "2 cm jahe", "2 batang serai", "2 lembar daun jeruk", "Garam dan gula secukupnya"],
    steps: ["Haluskan cabai merah, cabai rawit, bawang merah, bawang putih, dan jahe.", "Tumis bumbu halus bersama serai dan daun jeruk hingga harum.", "Masukkan potongan ayam dan aduk hingga berubah warna.", "Tambahkan sedikit air, garam, dan gula.", "Masak hingga ayam matang dan bumbu meresap."]
  },
  {
    id: "ayam-teriyaki",
    name: "Ayam Teriyaki",
    category: "Ayam",
    description: "Potongan ayam dengan saus teriyaki manis gurih yang mudah dibuat di rumah.",
    image: "images/ayam-teriyaki.jpg",
    time: "30 menit",
    servings: "2 porsi",
    ingredients: ["300 g dada ayam, iris tipis", "3 sdm saus teriyaki", "1 sdm kecap manis", "2 siung bawang putih, cincang", "1/2 buah bawang bombai, iris", "1 sdt minyak wijen", "100 ml air", "Minyak dan wijen secukupnya"],
    steps: ["Campurkan ayam dengan saus teriyaki dan kecap manis, diamkan 10 menit.", "Panaskan minyak, tumis bawang putih dan bawang bombai hingga harum.", "Masukkan ayam beserta bumbu rendamannya.", "Tambahkan air dan minyak wijen, lalu masak hingga ayam matang dan saus mengental.", "Taburi wijen dan sajikan bersama nasi hangat."]
  },
  {
    id: "ikan-balado",
    name: "Ikan Balado",
    category: "Ikan",
    description: "Ikan goreng yang disiram sambal balado merah dengan rasa pedas dan gurih.",
    image: "images/ikan-balado.jpg",
    time: "35 menit",
    servings: "3 porsi",
    ingredients: ["3 ekor ikan kembung", "8 buah cabai merah", "5 siung bawang merah", "2 siung bawang putih", "1 buah tomat", "1 sdm air jeruk nipis", "Garam secukupnya", "Minyak untuk menggoreng"],
    steps: ["Bersihkan ikan, lumuri dengan jeruk nipis dan garam.", "Goreng ikan hingga matang dan sisihkan.", "Haluskan cabai merah, bawang merah, bawang putih, dan tomat.", "Tumis bumbu halus hingga matang dan harum, lalu beri garam.", "Masukkan ikan goreng dan balurkan sambal hingga merata."]
  },
  {
    id: "ikan-saus-tiram",
    name: "Ikan Saus Tiram",
    category: "Ikan",
    description: "Ikan dengan saus tiram gurih yang dimasak bersama bawang dan bumbu sederhana.",
    image: "images/ikan-saus-tiram.jpg",
    time: "30 menit",
    servings: "2 porsi",
    ingredients: ["2 ekor ikan nila, bersihkan", "2 sdm saus tiram", "2 siung bawang putih, cincang", "1/2 buah bawang bombai, iris", "1 sdm kecap manis", "100 ml air", "1 sdt tepung maizena, larutkan", "Garam dan minyak secukupnya"],
    steps: ["Lumuri ikan dengan sedikit garam, lalu goreng hingga matang.", "Tumis bawang putih dan bawang bombai hingga harum.", "Tambahkan saus tiram, kecap manis, dan air.", "Masukkan larutan maizena dan aduk hingga saus mengental.", "Siram saus di atas ikan goreng dan sajikan."]
  }
];

const categories = [
  { name: "Nasi & Mie", icon: "ti-bowl-chopsticks" },
  { name: "Ayam", icon: "ti-meat" },
  { name: "Ikan", icon: "ti-fish" },
  { name: "Sup", icon: "ti-soup" },
  { name: "Sayur", icon: "ti-carrot" },
  { name: "Camilan", icon: "ti-cookie" },
  { name: "Dessert", icon: "ti-cake" },
  { name: "Minuman", icon: "ti-cup" }
];

const app = document.querySelector("#app");
const categoryList = document.querySelector("#category-list");
const recipeGrid = document.querySelector("#recipe-grid");
const recipeHeading = document.querySelector("#recipe-heading");
const resultsMessage = document.querySelector("#results-message");
const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector("#recipe-search");
let activeCategory = "";
let searchTerm = "";
let showAll = false;

function recipeUrl(recipe) {
  return `?resep=${encodeURIComponent(recipe.id)}`;
}

function renderCategories() {
  categoryList.innerHTML = categories.map(({ name, icon }) => `
    <button class="category-button${activeCategory === name ? " selected" : ""}" type="button" data-category="${name}" aria-pressed="${activeCategory === name}">
      <i class="ti ${icon} category-icon" aria-hidden="true"></i>
      <span class="category-name">${name}</span>
    </button>
  `).join("");
}

function renderRecipes() {
  let visibleRecipes = recipes.filter((recipe) => {
    const matchesCategory = !activeCategory || recipe.category === activeCategory;
    const searchableText = `${recipe.name} ${recipe.category} ${recipe.description}`.toLocaleLowerCase("id");
    const matchesSearch = !searchTerm || searchableText.split(/\s+/).some(
      (word) => word.replace(/[^\p{L}\p{N}]/gu, "").startsWith(searchTerm.toLocaleLowerCase("id"))
    );
    return matchesCategory && matchesSearch;
  });

  recipeHeading.textContent = activeCategory ? `Resep ${activeCategory}` : searchTerm ? "Hasil Pencarian" : "Resep Populer";
  resultsMessage.textContent = searchTerm ? `${visibleRecipes.length} resep ditemukan untuk "${searchTerm}".` : "";
  if (!showAll && !activeCategory && !searchTerm) visibleRecipes = visibleRecipes.slice(0, 4);

  if (!visibleRecipes.length) {
    recipeGrid.innerHTML = `<div class="empty-state"><h3>Resep belum ditemukan</h3><p>Coba kata kunci lain atau pilih kategori yang berbeda.</p></div>`;
    return;
  }

  recipeGrid.innerHTML = visibleRecipes.map((recipe) => `
    <article class="recipe-card">
      <a href="${recipeUrl(recipe)}" aria-label="Lihat resep ${recipe.name}">
        <img class="recipe-card-image" src="${recipe.image}" alt="${recipe.name}" loading="lazy">
      </a>
      <div class="recipe-card-content">
        <h3>${recipe.name}</h3>
        <p>${recipe.description}</p>
        <a class="recipe-link" href="${recipeUrl(recipe)}">Lihat Resep <span aria-hidden="true">→</span></a>
      </div>
    </article>
  `).join("");
}

function renderDetail(recipe) {
  app.innerHTML = `
    <div class="detail-page page-width">
      <a class="back-link" href="./"><span aria-hidden="true">←</span> Kembali ke daftar resep</a>
      <article>
        <section class="detail-hero">
          <img class="detail-image" src="${recipe.image}" alt="${recipe.name}">
          <div class="detail-intro">
            <span class="recipe-category-label">${recipe.category}</span>
            <h1>${recipe.name}</h1>
            <p>${recipe.description}</p>
            <div class="recipe-meta"><span>⏱ ${recipe.time}</span><span>🍽 ${recipe.servings}</span></div>
          </div>
        </section>
        <div class="detail-columns">
          <section class="detail-panel">
            <h2>Bahan-bahan</h2>
            <ul class="ingredient-list">${recipe.ingredients.map((item) => `<li>${item}</li>`).join("")}</ul>
          </section>
          <section class="detail-panel">
            <h2>Langkah Memasak</h2>
            <ol class="steps-list">${recipe.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
          </section>
        </div>
      </article>
    </div>`;
  document.title = `${recipe.name} — ResepKu`;
}

function renderAbout() {
  app.innerHTML = `
    <section class="about-page page-width">
      <a class="back-link" href="./"><span aria-hidden="true">←</span> Kembali ke beranda</a>
      <div class="about-card">
        <span class="recipe-category-label">Kenalan dengan kami</span>
        <h1>Tentang ResepKu</h1>
        <p>ResepKu adalah kumpulan resep masakan praktis yang membantu siapa saja menemukan inspirasi hidangan untuk setiap hari. Di sini, setiap resep dilengkapi daftar bahan dengan takaran dan langkah memasak yang mudah diikuti.</p>
        <p>Website ini dibuat untuk membantu pengunjung menemukan berbagai resep makanan serta panduan memasak yang jelas, agar memasak di rumah terasa lebih mudah, menyenangkan, dan penuh rasa.</p>
        <div class="about-values">
          <div><span aria-hidden="true">🍳</span>Resep mudah diikuti</div>
          <div><span aria-hidden="true">🥕</span>Bahan yang mudah dicari</div>
          <div><span aria-hidden="true">♡</span>Inspirasi untuk setiap hari</div>
        </div>

        <div class="about-author">
          <h2>Dibuat oleh</h2>
          <dl>
            <div><dt>Nama</dt><dd>Refanda Olivia</dd></div>
            <div><dt>NIM</dt><dd>19241120</dd></div>
            <div><dt>Program Studi</dt><dd>Sistem Informasi</dd></div>
            <div><dt>Kampus</dt><dd>Universitas Bina Sarana Informatika</dd></div>
          </dl>
        </div>
      </div>
    </section>`;
  document.title = "Tentang ResepKu";
}

function renderHome() {
  renderCategories();
  renderRecipes();
  document.title = "ResepKu — Resep Masakan Favoritmu";
}

function renderRoute() {
  const params = new URLSearchParams(window.location.search);
  const recipeId = params.get("resep");
  if (recipeId) {
    const recipe = recipes.find((item) => item.id === recipeId);
    if (recipe) {
      renderDetail(recipe);
      return;
    }
  }
  if (params.get("halaman") === "tentang") {
    renderAbout();
    return;
  }
  renderHome();
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = activeCategory === button.dataset.category ? "" : button.dataset.category;
  searchTerm = "";
  searchInput.value = "";
  showAll = true;
  renderCategories();
  renderRecipes();
  document.querySelector("#resep").scrollIntoView({ behavior: "smooth", block: "start" });
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchTerm = searchInput.value.trim();
  activeCategory = "";
  showAll = true;
  renderCategories();
  renderRecipes();
  document.querySelector("#resep").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll("[data-show-all]").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = "";
    searchTerm = "";
    searchInput.value = "";
    showAll = true;
    renderCategories();
    renderRecipes();
    document.querySelector("#resep").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  document.querySelector(".nav-links").classList.toggle("open", !isOpen);
});

renderRoute();
