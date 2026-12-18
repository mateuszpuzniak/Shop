const productsData = [
	{
		name: 'Słuchawki bezprzewodowe',

		price: 199,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
	},

	{
		name: 'Smartwatch Pro',

		price: 299,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
	},

	{
		name: 'Klawiatura mechaniczna',

		price: 249,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
	},

	{
		name: 'Mysz gamingowa',

		price: 129,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
	},

	{
		name: 'Głośnik Bluetooth',

		price: 159,

		category: 'Elektronika',

		gender: 'Women',

		image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
	},

	{
		name: 'Monitor LED 27"',

		price: 699,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
	},

	{
		name: 'Powerbank 20000 mAh',

		price: 119,

		category: 'Elektronika',

		gender: 'Women',

		image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
	},

	{
		name: 'Kamera internetowa',

		price: 189,

		category: 'Elektronika',

		gender: 'Women',

		image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=500',
	},

	{
		name: 'Pad bezprzewodowy',

		price: 179,

		category: 'Elektronika',

		gender: 'Children',

		image: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=500',
	},

	{
		name: 'Laptop Gamingowy',

		price: 3499,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
	},

	{
		name: 'Aparat cyfrowy',

		price: 1299,

		category: 'Elektronika',

		gender: 'Women',

		image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
	},

	{
		name: 'Tablet 10 cali',

		price: 899,

		category: 'Elektronika',

		gender: 'Children',

		image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
	},

	{
		name: 'Telefon Smartphone',

		price: 1599,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
	},

	{
		name: 'Okulary przeciwsłoneczne',

		price: 149,

		category: 'Akcesoria',

		gender: 'Women',

		image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500',
	},

	{
		name: 'Plecak miejski',

		price: 179,

		category: 'Akcesoria',

		gender: 'Children',

		image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
	},

	{
		name: 'Buty sportowe',

		price: 299,

		category: 'Obuwie',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
	},

	{
		name: 'Zegarek klasyczny',

		price: 399,

		category: 'Akcesoria',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
	},

	{
		name: 'Portfel skórzany',

		price: 89,

		category: 'Akcesoria',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500',
	},

	{
		name: 'Kamera sportowa',

		price: 599,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500',
	},

	{
		name: 'Lampa biurkowa LED',

		price: 99,

		category: 'Akcesoria',

		gender: 'Women',

		image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
	},

	{
		name: 'Kubek termiczny',

		price: 69,

		category: 'Akcesoria',

		gender: 'Women',

		image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500',
	},

	{
		name: 'Mikrofon studyjny',

		price: 349,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500',
	},

	{
		name: 'Konsola do gier',

		price: 1999,

		category: 'Elektronika',

		gender: 'Children',

		image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500',
	},

	{
		name: 'Drukarka domowa',

		price: 449,

		category: 'Elektronika',

		gender: 'Women',

		image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500',
	},

	{
		name: 'Dron z kamerą',

		price: 899,

		category: 'Elektronika',

		gender: 'Children',

		image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500',
	},

	{
		name: 'Powerbank solarny',

		price: 159,

		category: 'Elektronika',

		gender: 'Women',

		image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=500',
	},

	{
		name: 'Słuchawki gamingowe',

		price: 259,

		category: 'Elektronika',

		gender: 'Children',

		image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=500',
	},

	{
		name: 'Butelka filtrująca',

		price: 49,

		category: 'Akcesoria',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/water%20,bottle',
	},

	{
		name: 'Walizka podróżna',

		price: 349,

		category: 'Akcesoria',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/suitcase%20,luggage',
	},

	{
		name: 'Torba sportowa',

		price: 129,

		category: 'Akcesoria',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/duffel%20,sports%20,bag',
	},

	{
		name: 'Pasek skórzany',

		price: 79,

		category: 'Akcesoria',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/leather%20,belt',
	},

	{
		name: 'Czapka z daszkiem',

		price: 59,

		category: 'Odzież',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/baseball%20,cap',
	},

	{
		name: 'Bluza oversize',

		price: 159,

		category: 'Odzież',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/hoodie%20,sweatshirt',
	},

	{
		name: 'Kurtka zimowa',

		price: 399,

		category: 'Odzież',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/winter%20,jacket',
	},

	{
		name: 'Koszulka basic',

		price: 49,

		category: 'Odzież',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/plain%20,t%20,shirt',
	},

	{
		name: 'Jeansy klasyczne',

		price: 179,

		category: 'Odzież',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/blue%20,jeans',
	},

	{
		name: 'Sukienka letnia',

		price: 149,

		category: 'Odzież',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/summer%20,dress',
	},

	{
		name: 'Buty trekkingowe',

		price: 329,

		category: 'Obuwie',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/hiking%20,boots',
	},

	{
		name: 'Sneakersy białe',

		price: 249,

		category: 'Obuwie',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/white%20,sneakers',
	},

	{
		name: 'Buty eleganckie',

		price: 299,

		category: 'Obuwie',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/formal%20,leather%20,shoes',
	},

	{
		name: 'Sandały damskie',

		price: 119,

		category: 'Obuwie',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/women%20,sandals',
	},

	{
		name: 'Buty dziecięce',

		price: 139,

		category: 'Obuwie',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/kids%20,shoes',
	},

	{
		name: 'Piłka nożna',

		price: 89,

		category: 'Sport',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/soccer%20,ball',
	},

	{
		name: 'Mata do jogi',

		price: 79,

		category: 'Sport',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/yoga%20,mat',
	},

	{
		name: 'Hantle 5 kg',

		price: 99,

		category: 'Sport',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/dumbbell%20,weights',
	},

	{
		name: 'Skakanka treningowa',

		price: 39,

		category: 'Sport',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/jump%20,rope',
	},

	{
		name: 'Bidon sportowy',

		price: 35,

		category: 'Sport',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/sports%20,water%20,bottle',
	},

	{
		name: 'Rower miejski',

		price: 1499,

		category: 'Sport',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/city%20,bicycle',
	},

	{
		name: 'Deskorolka',

		price: 249,

		category: 'Sport',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/skateboard',
	},

	{
		name: 'Piłka do koszykówki',

		price: 79,

		category: 'Sport',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/basketball',
	},

	{
		name: 'Mikser kuchenny',

		price: 199,

		category: 'Dom',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/stand%20,mixer%20,kitchen',
	},

	{
		name: 'Ekspres do kawy',

		price: 899,

		category: 'Dom',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/espresso%20,coffee%20,machine',
	},

	{
		name: 'Czajnik elektryczny',

		price: 129,

		category: 'Dom',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/electric%20,kettle',
	},

	{
		name: 'Zestaw garnków',

		price: 299,

		category: 'Dom',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/cooking%20,pots%20,pans',
	},

	{
		name: 'Poduszka dekoracyjna',

		price: 59,

		category: 'Dom',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/decorative%20,cushion%20,pillow',
	},

	{
		name: 'Koc bawełniany',

		price: 99,

		category: 'Dom',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/cotton%20,blanket',
	},

	{
		name: 'Wazon ceramiczny',

		price: 89,

		category: 'Dom',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/ceramic%20,vase',
	},

	{
		name: 'Zegar ścienny',

		price: 119,

		category: 'Dom',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/wall%20,clock',
	},

	{
		name: 'Organizer na biurko',

		price: 49,

		category: 'Dom',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/desk%20,organizer',
	},

	{
		name: 'Lampka nocna',

		price: 89,

		category: 'Dom',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/bedside%20,table%20,lamp',
	},

	{
		name: 'Zestaw klocków',

		price: 159,

		category: 'Zabawki',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/building%20,blocks%20,toy',
	},

	{
		name: 'Miś pluszowy',

		price: 69,

		category: 'Zabawki',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/teddy%20,bear%20,plush%20,toy',
	},

	{
		name: 'Samochód zdalnie sterowany',

		price: 199,

		category: 'Zabawki',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/remote%20,control%20,toy%20,car',
	},

	{
		name: 'Puzzle 1000 elementów',

		price: 49,

		category: 'Zabawki',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/jigsaw%20,puzzle',
	},

	{
		name: 'Lalka kolekcjonerska',

		price: 119,

		category: 'Zabawki',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/doll%20,toy',
	},

	{
		name: 'Zestaw kreatywny',

		price: 79,

		category: 'Zabawki',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/kids%20,craft%20,kit',
	},

	{
		name: 'Klocki magnetyczne',

		price: 139,

		category: 'Zabawki',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/magnetic%20,building%20,blocks',
	},

	{
		name: 'Gra planszowa',

		price: 99,

		category: 'Zabawki',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/board%20,game',
	},

	{
		name: 'Zestaw farb akrylowych',

		price: 59,

		category: 'Hobby',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/acrylic%20,paint%20,set',
	},

	{
		name: 'Szkicownik A4',

		price: 29,

		category: 'Hobby',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/blank%20,sketchbook',
	},

	{
		name: 'Aparat Instax',

		price: 499,

		category: 'Elektronika',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/instant%20,film%20,camera',
	},

	{
		name: 'Gimbal do telefonu',

		price: 399,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/smartphone%20,gimbal%20,stabilizer',
	},

	{
		name: 'Ładowarka indukcyjna',

		price: 89,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/wireless%20,charging%20,pad',
	},

	{
		name: 'Router Wi-Fi',

		price: 229,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/wifi%20,router',
	},

	{
		name: 'Mysz bezprzewodowa',

		price: 89,

		category: 'Elektronika',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/wireless%20,computer%20,mouse',
	},

	{
		name: 'Dysk SSD 1TB',

		price: 349,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/portable%20,solid%20,state%20,drive',
	},

	{
		name: 'Głośniki komputerowe',

		price: 149,

		category: 'Elektronika',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/desktop%20,computer%20,speakers',
	},

	{
		name: 'Projektor domowy',

		price: 799,

		category: 'Elektronika',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/home%20,projector',
	},

	{
		name: 'Czytnik e-booków',

		price: 549,

		category: 'Elektronika',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/ebook%20,reader',
	},

	{
		name: 'Smart żarówka',

		price: 39,

		category: 'Dom',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/smart%20,light%20,bulb',
	},

	{
		name: 'Oczyszczacz powietrza',

		price: 699,

		category: 'Dom',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/air%20,purifier%20,appliance',
	},

	{
		name: 'Odkurzacz pionowy',

		price: 599,

		category: 'Dom',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/stick%20,vacuum%20,cleaner',
	},

	{
		name: 'Suszarka do włosów',

		price: 179,

		category: 'Uroda',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/hair%20,dryer',
	},

	{
		name: 'Prostownica',

		price: 149,

		category: 'Uroda',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/hair%20,straightener',
	},

	{
		name: 'Zestaw pędzli do makijażu',

		price: 69,

		category: 'Uroda',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/makeup%20,brushes%20,set',
	},

	{
		name: 'Perfumy damskie',

		price: 249,

		category: 'Uroda',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/perfume%20,bottle',
	},

	{
		name: 'Perfumy męskie',

		price: 229,

		category: 'Uroda',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/mens%20,cologne%20,bottle',
	},

	{
		name: 'Plecak szkolny',

		price: 119,

		category: 'Akcesoria',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/school%20,backpack',
	},

	{
		name: 'Etui na telefon',

		price: 39,

		category: 'Akcesoria',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/smartphone%20,case',
	},

	{
		name: 'Naszyjnik srebrny',

		price: 179,

		category: 'Biżuteria',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/silver%20,necklace%20,jewelry',
	},

	{
		name: 'Bransoletka stalowa',

		price: 99,

		category: 'Biżuteria',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/steel%20,bracelet%20,jewelry',
	},

	{
		name: 'Kolczyki srebrne',

		price: 129,

		category: 'Biżuteria',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/silver%20,earrings%20,jewelry',
	},

	{
		name: 'Pierścionek minimalistyczny',

		price: 149,

		category: 'Biżuteria',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/minimalist%20,ring%20,jewelry',
	},

	{
		name: 'Zegarek sportowy',

		price: 299,

		category: 'Akcesoria',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/sports%20,wristwatch',
	},

	{
		name: 'Portfel damski',

		price: 109,

		category: 'Akcesoria',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/womens%20,wallet',
	},

	{
		name: 'Okulary zerówki',

		price: 89,

		category: 'Akcesoria',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/clear%20,frame%20,eyeglasses',
	},

	{
		name: 'Rękawiczki zimowe',

		price: 69,

		category: 'Odzież',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/winter%20,gloves',
	},

	{
		name: 'Szalik wełniany',

		price: 89,

		category: 'Odzież',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/wool%20,scarf',
	},

	{
		name: 'Legginsy sportowe',

		price: 99,

		category: 'Odzież',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/sports%20,leggings',
	},

	{
		name: 'Spodenki treningowe',

		price: 79,

		category: 'Odzież',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/training%20,shorts',
	},

	{
		name: 'Zestaw klocków konstrukcyjnych',

		price: 189,

		category: 'Zabawki',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/construction%20,building%20,blocks%20,toy',
	},

	{
		name: 'Hulajnoga dziecięca',

		price: 249,

		category: 'Sport',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/kids%20,scooter',
	},

	{
		name: 'Zestaw do badmintona',

		price: 89,

		category: 'Sport',

		gender: 'Children',

		image: 'https://loremflickr.com/600/600/badminton%20,racket%20,shuttlecock',
	},

	{
		name: 'Młynek do kawy',

		price: 119,

		category: 'Dom',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/coffee%20,grinder',
	},

	{
		name: 'Patelnia ceramiczna',

		price: 99,

		category: 'Dom',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/ceramic%20,frying%20,pan',
	},

	{
		name: 'Zestaw ręczników',

		price: 89,

		category: 'Dom',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/folded%20,bath%20,towels',
	},

	{
		name: 'Pudełko na biżuterię',

		price: 79,

		category: 'Akcesoria',

		gender: 'Women',

		image: 'https://loremflickr.com/600/600/jewelry%20,box',
	},

	{
		name: 'Termos stalowy',

		price: 69,

		category: 'Akcesoria',

		gender: 'Men',

		image: 'https://loremflickr.com/600/600/stainless%20,steel%20,thermos%20,flask',
	},
]
