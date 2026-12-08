/* ============================================================
   Biodiversity of Chatlam — app.js
   Safe DOM & SVG rendering (textContent, createElement, createElementNS).
   Zero innerHTML. Includes 103 species, full details, & Geographic Bird Map!
   ============================================================ */

var BIRDS = [
  {
    "no": 1,
    "english": "Little Grebe",
    "scientific": "Tachybaptus ruficollis",
    "kashmiri": "Pind",
    "kashmiriScript": "پِنٛڈ",
    "category": "Grebes & Cormorants",
    "localImage": "images/01.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Little_grebe_Zwergtaucher.jpg/960px-Little_grebe_Zwergtaucher.jpg",
    "description": "A small, plump waterbird with chestnut-red cheeks and neck in breeding season, and a distinctive pale yellow gape spot. Famous in Kashmir for diving underwater instantaneously without making a splash.",
    "wikipedia": "https://en.wikipedia.org/wiki/Little_grebe",
    "photographer": "Andreas Trepte",
    "status": "Resident & Local Migrant",
    "season": "Year-round at Chatlam",
    "habitat": "Open wetland pools, lotus beds & reed edges",
    "diet": "Aquatic insects, tadpoles, mollusks & small fish",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The little grebe, also known as the dabchick, is a member of the grebe family of water birds. The genus name is from Ancient Greek takhus \"fast\" and bapto \"to sink under\". The specific ruficollis is from Latin rufus \"red\" and Modern Latin -collis, \"-necked\", itself derived from Latin collum \"neck\".",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley & Central Asia",
      "fromCoords": [
        72,
        39.5
      ],
      "toLabel": "Jhelum Basin & Ice-free Lakes (Winter)",
      "toCoords": [
        74.5,
        33.6
      ],
      "summary": "Breeds in Chatlam's reed edges in summer; winter numbers grow with regional arrivals and shift locally to ice-free lakes and rivers during peak frost."
    },
    "audio": "Recordings/Recordings/Pind.m4a"
  },
  {
    "no": 2,
    "english": "Great Cormorant",
    "scientific": "Phalacrocorax carbo",
    "kashmiri": "Mong",
    "kashmiriScript": "موٚنٛگ",
    "category": "Grebes & Cormorants",
    "localImage": "images/02.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2021-05-05_Phalacrocorax_carbo_carbo%2C_Killingworth_Lake%2C_Northumberland_1-1.jpg/960px-2021-05-05_Phalacrocorax_carbo_carbo%2C_Killingworth_Lake%2C_Northumberland_1-1.jpg",
    "description": "A large, heavy black waterbird with a hooked bill and yellow throat pouch. Often seen standing on wooden posts or wetland banks with its wings spread wide to dry in the sun after diving for fish.",
    "wikipedia": "https://en.wikipedia.org/wiki/Great_cormorant",
    "photographer": "MPF",
    "status": "Winter Migrant & Regional Visitor",
    "season": "Oct – Mar (Peak winter)",
    "habitat": "Open deep water, wooden stakes & banks",
    "diet": "Fish caught by deep underwater pursuit diving",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The great cormorant, also known as just cormorant in Britain, as black shag or kawau in New Zealand, formerly also known as the great black cormorant across the Northern Hemisphere, the black cormorant in Australia, and the large cormorant in India, is a widespread member of the cormorant family of seabirds. It breeds in much of the Old World, Australasia, and the Atlantic coast of North America.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Southern Siberia",
      "fromCoords": [
        70,
        52
      ],
      "toLabel": "Returns North to Central Asia (Spring)",
      "toCoords": [
        78,
        53
      ],
      "summary": "Arrives from Central Asian and Eurasian lakes via the Central Asian Flyway to winter across Kashmir wetlands and northern Indian rivers."
    },
    "audio": "Recordings/Recordings/Mong.m4a"
  },
  {
    "no": 3,
    "english": "Indian Pond Heron",
    "scientific": "Ardeola grayii",
    "kashmiri": "Broku",
    "kashmiriScript": "برٛوکوٗ",
    "category": "Herons & Bitterns",
    "localImage": "images/03.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Indian_pond_heron_%28Ardeola_grayii%29_non_breeding.jpg/960px-Indian_pond_heron_%28Ardeola_grayii%29_non_breeding.jpg",
    "description": "Master of camouflage. Looks drab, streaked earthy-brown when hunched quietly on the water edge, but flashes startling pure white wings the instant it takes off.",
    "wikipedia": "https://en.wikipedia.org/wiki/Indian_pond_heron",
    "photographer": "Charles J. Sharp",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Shallow marsh edges, ditches & muddy banks",
    "diet": "Frogs, small fish, dragonflies & aquatic crustaceans",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Indian pond heron or paddybird is a small heron. It is of Old World origins, breeding in southern Iran and east to the Indian subcontinent, Burma, and Sri Lanka. They are widespread and common but can be easily missed when they stalk prey at the edge of small water-bodies or even when they roost close to human habitations.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley Wetlands",
      "fromCoords": [
        74.5,
        34.3
      ],
      "toLabel": "Local Valley Waterways & Plains",
      "toCoords": [
        75.3,
        32.9
      ],
      "summary": "Resident across Chatlam and Kashmir's wetlands year-round, dispersing short distances along ice-free streams and lower valleys in harsh winters."
    },
    "audio": "Recordings/Recordings/Broku.m4a"
  },
  {
    "no": 4,
    "english": "Black-crowned Night Heron",
    "scientific": "Nycticorax nycticorax",
    "kashmiri": "Bor",
    "kashmiriScript": "بور",
    "category": "Herons & Bitterns",
    "localImage": "images/04.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Nycticorax_nycticorax_457953189.jpg/960px-Nycticorax_nycticorax_457953189.jpg",
    "description": "A stocky, thick-necked heron with a black crown and back, grey wings, white underparts, and glowing ruby-red eyes. Roosts quietly in willow trees by day and hunts fish during dusk and night.",
    "wikipedia": "https://en.wikipedia.org/wiki/Black-crowned_night_heron",
    "photographer": "ramidos",
    "status": "Resident & Summer Breeder",
    "season": "Mar – Oct (Some winter locally)",
    "habitat": "Dense willow groves & reedbed margins",
    "diet": "Fish, frogs & aquatic insects hunted at dusk/night",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The black-crowned night heron or black-capped night heron, commonly shortened to just night heron in Eurasia, is a medium-sized heron found throughout a large part of the world, including parts of Africa, Asia, Europe, and North and South America. In Australasia it is replaced by the closely related Nankeen night heron, with which it has hybridised in the area of contact.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "North Indian Plains & Valley",
      "fromCoords": [
        76.5,
        29
      ],
      "toLabel": "Returns South to Plains (Oct–Nov)",
      "toCoords": [
        78,
        26
      ],
      "summary": "Roosts in willow thickets around Chatlam by day; many individuals disperse southwards toward the plains when valley marshes freeze."
    },
    "audio": "Recordings/Recordings/Bor.m4a"
  },
  {
    "no": 5,
    "english": "Grey Heron",
    "scientific": "Ardea cinerea",
    "kashmiri": "Brag",
    "kashmiriScript": "براگ",
    "category": "Herons & Bitterns",
    "localImage": "images/05.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Il_pescatore_solitario.jpg/960px-Il_pescatore_solitario.jpg",
    "description": "A tall, majestic grey wading bird with long skinny legs, a slender S-curved neck, and a sharp dagger-like yellow bill. Stands motionless in shallow water waiting for fish, giving rise to the famous Kashmiri proverb 'Brag hyoosh behoon'.",
    "wikipedia": "https://en.wikipedia.org/wiki/Grey_heron",
    "photographer": "Giacomo Cimino",
    "status": "Resident & Winter Visitor",
    "season": "Year-round (Peak Oct–Mar)",
    "habitat": "Shallow wetland margins & flooded paddy edges",
    "diet": "Fish, frogs, small reptiles & aquatic invertebrates",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The grey heron is a long-legged wading bird of the heron family, Ardeidae, native throughout Europe, Asia, and most of Africa. It is resident in much of its range, but some populations from the more northern parts migrate southwards in autumn. A bird of wetland areas, it can be seen around lakes, rivers, ponds, marshes and on the sea coast. It feeds mostly on aquatic creatures which it catches after standing stationary beside or in the water, or stalking its prey through the shallows.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Kashmir Lakes",
      "fromCoords": [
        69,
        44
      ],
      "toLabel": "North Indian Wetlands (Winter)",
      "toCoords": [
        77,
        27.5
      ],
      "summary": "Both breeds in Kashmir wetlands and receives winter migrants from Central Asia; some birds continue south to North Indian wetlands."
    },
    "audio": "Recordings/Recordings/Brag.m4a"
  },
  {
    "no": 6,
    "english": "Little Bittern",
    "scientific": "Ixobrychus minutus",
    "kashmiri": "Goi",
    "kashmiriScript": "گوی",
    "category": "Herons & Bitterns",
    "localImage": "images/06.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Zwergdommel.jpg/960px-Zwergdommel.jpg",
    "description": "A small, shy heron of dense reedbeds. The male has a black crown and back with creamy-buff wing patches. Freezes vertically with its neck stretched upward to blend into the surrounding reeds.",
    "wikipedia": "https://en.wikipedia.org/wiki/Little_bittern",
    "photographer": "Andreas Trepte",
    "status": "Summer Breeding Visitor",
    "season": "Apr – Sep",
    "habitat": "Dense Phragmites & Typha reedbeds",
    "diet": "Small fish, frogs & marsh insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The little bittern is a wading bird in the heron family, Ardeidae. This species was formerly placed in the genus Ixobrychus.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Indian Subcontinent & East Africa",
      "fromCoords": [
        44,
        10
      ],
      "toLabel": "Migrates South for Winter (Sep–Oct)",
      "toCoords": [
        76.5,
        20
      ],
      "summary": "Arrives in spring to nest discreetly inside Chatlam's dense reeds; departs southwards after breeding toward southern India and Africa."
    },
    "audio": "Recordings/Recordings/Goi.m4a"
  },
  {
    "no": 7,
    "english": "Greylag Goose",
    "scientific": "Anser anser",
    "kashmiri": "Anz",
    "kashmiriScript": "آنٛز",
    "category": "Ducks & Geese",
    "localImage": "images/07.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Greylag_Goose_-_St_James%27s_Park%2C_London_-_Nov_2006.jpg/960px-Greylag_Goose_-_St_James%27s_Park%2C_London_-_Nov_2006.jpg",
    "description": "A massive wild goose with grey-brown plumage, a heavy pink-orange bill, and pink legs. Flocks arrive in winter across the Himalayas from Central Asia and are celebrated widely in Kashmiri folk poetry and idioms.",
    "wikipedia": "https://en.wikipedia.org/wiki/Greylag_goose",
    "photographer": "Diliff",
    "status": "Winter Migrant (Central Asian Flyway)",
    "season": "Nov – Mar",
    "habitat": "Open marsh, grassy shores & wet meadows",
    "diet": "Grasses, sedge shoots, submerged weeds & grains",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The greylag goose is a species of large goose in the waterfowl family Anatidae and the type species of the genus Anser. It has mottled and barred grey and white plumage and an orange beak and pink legs. A large bird, it measures between 74 and 91 centimetres in length, with an average weight of 3.3 kilograms. Its distribution is widespread, with birds from the north of its range in Europe and Asia often migrating southwards to spend the winter in warmer places, although many populations are resident, even in the north. It is the ancestor of most breeds of domestic goose, having been domesticated at least as early as 1360 BCE. The genus name and specific epithet are from anser, the Latin for \"goose\". In the USA, its name has been spelled \"graylag\".",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberia & Central Asian Steppes",
      "fromCoords": [
        71,
        53
      ],
      "toLabel": "Returns North to Siberia (Mar)",
      "toCoords": [
        79,
        54
      ],
      "summary": "Migrates south from Central Asian and Siberian lakes across the Himalayas to winter at Chatlam before flying north in March."
    },
    "audio": "Recordings/Recordings/Anz 2.m4a"
  },
  {
    "no": 8,
    "english": "Mallard",
    "scientific": "Anas platyrhynchos",
    "kashmiri": "Niluj / Thuj",
    "kashmiriScript": "نِلِج / تھُج",
    "category": "Ducks & Geese",
    "localImage": "images/08.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Anas_platyrhynchos_male_female_quadrat.jpg/960px-Anas_platyrhynchos_male_female_quadrat.jpg",
    "description": "The most common and familiar wild duck at Chatlam. The male (Niluj) has a brilliant emerald-green head, white neck ring, and yellow bill; the female (Thuj) is mottled brown with an orange and black bill.",
    "wikipedia": "https://en.wikipedia.org/wiki/Mallard",
    "photographer": "Richard Bartz",
    "status": "Winter Migrant & Breeder",
    "season": "Oct – Mar (Breeds locally in summer)",
    "habitat": "Open water, shallow marshes & reed margins",
    "diet": "Aquatic plants, seeds, snails & water insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The mallard or wild duck is a dabbling duck that breeds throughout temperate and subtropical North America, Eurasia, and North Africa. It has been introduced to New Zealand, Australia, Peru, Brazil, Uruguay, Argentina, Chile, Colombia, the Falkland Islands, and South Africa. Belonging to the subfamily Anatinae of the waterfowl family Anatidae, mallards live in wetlands, eat water plants and small animals, and are social animals preferring to congregate in groups or flocks of varying sizes.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberia & Central Asia",
      "fromCoords": [
        76,
        57
      ],
      "toLabel": "Returns North in Spring (Mar–Apr)",
      "toCoords": [
        83,
        57
      ],
      "summary": "Chatlam's most iconic winter duck arriving in thousands from Siberia and Central Asia; a small local population also nests in the reeds."
    },
    "audio": "Recordings/Recordings/Niluj.m4a"
  },
  {
    "no": 9,
    "english": "Northern Pintail",
    "scientific": "Anas acuta",
    "kashmiri": "Sukh Pachan",
    "kashmiriScript": "سُکھ پاچَن",
    "category": "Ducks & Geese",
    "localImage": "images/09.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Northern_Pintails_%28Male_%26_Female%29_I_IMG_0911.jpg/960px-Northern_Pintails_%28Male_%26_Female%29_I_IMG_0911.jpg",
    "description": "An exceptionally slender, elegant duck with a long neck and needle-pointed tail. The male has a chocolate-brown head, white breast, and a white stripe running up each side of the neck.",
    "wikipedia": "https://en.wikipedia.org/wiki/Northern_pintail",
    "photographer": "Wikimedia Commons",
    "status": "Winter Migrant (Central Asian Flyway)",
    "season": "Oct – Mar",
    "habitat": "Open shallow water & flooded marshes",
    "diet": "Seeds, aquatic vegetation & mudflat invertebrates",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The pintail or northern pintail is a duck species with wide geographic distribution that breeds in the northern areas of Europe and across the Palearctic and North America. It is migratory and winters south of its breeding range as far as the equator. Unusually for a bird with such a large range, it has no geographical subspecies, although the possibly conspecific duck Eaton's pintail is considered to be a separate species.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Northern Eurasia & Siberia",
      "fromCoords": [
        82,
        61
      ],
      "toLabel": "Peninsular & North Indian Wetlands",
      "toCoords": [
        78,
        21
      ],
      "summary": "Long-distance migrant from northern Siberia that winters at Chatlam and across Indian wetlands before returning north in spring."
    },
    "audio": "Recordings/Recordings/Sukh pachan.m4a"
  },
  {
    "no": 10,
    "english": "Common Teal",
    "scientific": "Anas crecca",
    "kashmiri": "Kues",
    "kashmiriScript": "کئوٗس",
    "category": "Ducks & Geese",
    "localImage": "images/10.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Eurasian_teal_%28Anas_crecca_crecca%29_male_Qingshui.jpg/960px-Eurasian_teal_%28Anas_crecca_crecca%29_male_Qingshui.jpg",
    "description": "The smallest dabbling duck in Kashmir. The male has a chestnut head with a broad dark-green eye patch, finely pencilled grey sides, and a bright green wing patch (speculum). Very fast in flight.",
    "wikipedia": "https://en.wikipedia.org/wiki/Eurasian_teal",
    "photographer": "Charles J. Sharp",
    "status": "Winter Migrant (Central Asian Flyway)",
    "season": "Oct – Mar",
    "habitat": "Shallow marsh pools & reed-bordered lagoons",
    "diet": "Seeds, duckweed, midge larvae & small crustaceans",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Eurasian teal, common teal, or Eurasian green-winged teal is a common and widespread duck that breeds in temperate Eurosiberia and migrates south in winter. The Eurasian teal is often called simply the teal due to being the only one of these small dabbling ducks in much of its range. The bird gives its name to the blue-green colour teal.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberia & Northern Asia",
      "fromCoords": [
        84,
        58
      ],
      "toLabel": "South Asian & Indian Wetlands",
      "toCoords": [
        78.5,
        22
      ],
      "summary": "Fast-flying dabbling duck arriving from Siberian wetlands in October; winters abundantly at Chatlam and across India."
    },
    "audio": "Recordings/Recordings/Kovus.m4a"
  },
  {
    "no": 11,
    "english": "Northern Shoveler",
    "scientific": "Spatula clypeata",
    "kashmiri": "Honk",
    "kashmiriScript": "ہونٛک",
    "category": "Ducks & Geese",
    "localImage": "images/11.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Northern_shoveler_%28Spatula_clypeata%29_male_Marken.jpg/960px-Northern_shoveler_%28Spatula_clypeata%29_male_Marken.jpg",
    "description": "Easily identified by its oversized, spatulate spoon bill used for filter-feeding on the water surface. The male has an iridescent bottle-green head, white breast, and chestnut-red belly.",
    "wikipedia": "https://en.wikipedia.org/wiki/Northern_shoveler",
    "photographer": "Charles J. Sharp",
    "status": "Winter Migrant & Occasional Breeder",
    "season": "Oct – Apr",
    "habitat": "Shallow muddy lagoons & nutrient-rich water",
    "diet": "Plankton, tiny crustaceans & aquatic seeds strained by bill",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The northern shoveler, often known simply as the shoveler where other related species do not occur, is a common and widespread duck. It breeds in northern areas of Europe and throughout the Palearctic and across most of North America, and winters in southern Europe, the Indian subcontinent, Southeast Asia, Central America, the Caribbean, and northern South America. It is a rare vagrant to Australia. In North America, it breeds along the southern edge of Hudson Bay and west of this body of water, and as far south as the Great Lakes west to Colorado, Nevada, and Oregon.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Kazakhstan & Southern Siberia",
      "fromCoords": [
        73,
        54
      ],
      "toLabel": "Indian Subcontinent Wetlands",
      "toCoords": [
        78,
        20.5
      ],
      "summary": "Migrates via the Central Asian Flyway from Eurasian steppes; notable breeding records have also been documented at Chatlam."
    },
    "audio": "Recordings/Recordings/Honk.m4a"
  },
  {
    "no": 12,
    "english": "Eurasian Wigeon",
    "scientific": "Mareca penelope",
    "kashmiri": "Shierene Budun",
    "kashmiriScript": "شیٖریٖن بُدُن",
    "category": "Ducks & Geese",
    "localImage": "images/12.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Eurasian_wigeon_in_Sakai%2C_Osaka%2C_February_2016.jpg/960px-Eurasian_wigeon_in_Sakai%2C_Osaka%2C_February_2016.jpg",
    "description": "A compact duck where the male has a warm chestnut-red head with a creamy-yellow forehead stripe, a pinkish-grey breast, and pale grey flanks. Well known for its clear whistling flight call.",
    "wikipedia": "https://en.wikipedia.org/wiki/Eurasian_wigeon",
    "photographer": "Laitche",
    "status": "Winter Migrant (Central Asian Flyway)",
    "season": "Nov – Mar",
    "habitat": "Open wetland water & grassy marsh shores",
    "diet": "Grazes tender marsh grasses & submerged plants",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Eurasian wigeon or European wigeon, also known as the widgeon or wigeon, is one of three extant species of wigeon in the dabbling duck genus Mareca. It is common and widespread within its Palearctic range.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Northern Siberia & Taiga",
      "fromCoords": [
        86,
        61.5
      ],
      "toLabel": "North Indian Reservoirs & Marshes",
      "toCoords": [
        77.5,
        26.5
      ],
      "summary": "Travels thousands of kilometers from northern Siberian breeding wetlands to winter on Chatlam's open waters."
    },
    "audio": "Recordings/Recordings/Sheerne budun.m4a"
  },
  {
    "no": 13,
    "english": "Gadwall",
    "scientific": "Mareca strepera",
    "kashmiri": "Budun",
    "kashmiriScript": "بُدُن",
    "category": "Ducks & Geese",
    "localImage": "images/13.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Gadwall-Anas-strepera.jpg/960px-Gadwall-Anas-strepera.jpg",
    "description": "A medium-sized duck with intricate grey and brown vermiculated plumage, a contrasting jet-black rear end, and a prominent white wing speculum visible in flight.",
    "wikipedia": "https://en.wikipedia.org/wiki/Gadwall",
    "photographer": "Andreas Trepte",
    "status": "Winter Migrant & Breeder",
    "season": "Oct – Apr (Breeds locally)",
    "habitat": "Open marshes, reedbeds & flooded fields",
    "diet": "Submerged aquatic macrophytes, seeds & small insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The gadwall is a common and widespread dabbling duck in the family Anatidae.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Southern Siberia",
      "fromCoords": [
        69,
        50
      ],
      "toLabel": "North Indian Plains & Wetlands",
      "toCoords": [
        77,
        26
      ],
      "summary": "Migrates from Central Asian steppes to winter across Chatlam; also noted as one of the breeding waterfowl species of Pampore wetlands."
    },
    "audio": "Recordings/Recordings/Budun.m4a"
  },
  {
    "no": 14,
    "english": "Garganey",
    "scientific": "Spatula querquedula",
    "kashmiri": "Noer",
    "kashmiriScript": "نویر",
    "category": "Ducks & Geese",
    "localImage": "images/14.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Garganey%2C_Israel.jpg/960px-Garganey%2C_Israel.jpg",
    "description": "A small migratory dabbling duck. The male has a distinctive broad white crescent curving from above the eye to the back of the neck, a brown breast, and pale blue-grey forewings.",
    "wikipedia": "https://en.wikipedia.org/wiki/Garganey",
    "photographer": "YedidyaPopper",
    "status": "Passage & Spring/Autumn Migrant",
    "season": "Aug – Oct & Mar – Apr",
    "habitat": "Shallow vegetated marshes & flooded sedges",
    "diet": "Water beetles, larvae, seeds & floating plants",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The garganey is a small dabbling duck. It breeds in much of Europe and across the Palearctic, but is strictly migratory, with the entire population moving to Africa, India, Bangladesh and Australasia during the winter of the Northern hemisphere, where large flocks can occur. This species was first described by Carl Linnaeus in his landmark 1758 10th edition of Systema Naturae. Like other small ducks such as the Eurasian teal, this species rises easily from the water with a fast twisting wader-like flight.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberia & Central Asian Steppes",
      "fromCoords": [
        78,
        55
      ],
      "toLabel": "Winters in Peninsular India & Sri Lanka",
      "toCoords": [
        78.5,
        14
      ],
      "summary": "Stops over at Chatlam mainly on autumn and spring passage between northern Asian breeding grounds and southern Indian wintering wetlands."
    },
    "audio": "Recordings/Recordings/Noer.m4a"
  },
  {
    "no": 15,
    "english": "Tufted Duck",
    "scientific": "Aythya fuligula",
    "kashmiri": "Thauther",
    "kashmiriScript": "تھوتھر",
    "category": "Ducks & Geese",
    "localImage": "images/15.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Tufted_Duck_09_05_2025_02.jpg/960px-Tufted_Duck_09_05_2025_02.jpg",
    "description": "A medium-sized diving duck. The male is entirely black with contrasting clean white flanks, bright yellow eyes, and a drooping crest (tuft) at the back of its head.",
    "wikipedia": "https://en.wikipedia.org/wiki/Tufted_duck",
    "photographer": "Alexis Lours",
    "status": "Winter Migrant (Central Asian Flyway)",
    "season": "Nov – Mar",
    "habitat": "Deeper open wetland basins",
    "diet": "Mollusks, aquatic insects & submerged weeds by diving",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The tufted duck is a small diving duck with a population of nearly one million birds, found in northern Eurasia. They are partially migratory. The scientific name is derived from Ancient Greek aithuia, an unidentified seabird mentioned by authors such as Hesychius and Aristotle, and Latin fuligo 'soot' and gula 'throat'. It is a game bird.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Boreal Siberia & Northern Eurasia",
      "fromCoords": [
        81,
        60
      ],
      "toLabel": "North & Central Indian Lakes",
      "toCoords": [
        77.5,
        25.5
      ],
      "summary": "Arrives from northern boreal lakes in late autumn to spend winter diving in Chatlam's deeper clear-water zones."
    },
    "audio": "Recordings/Recordings/Thauther.m4a"
  },
  {
    "no": 16,
    "english": "Common Pochard",
    "scientific": "Aythya ferina",
    "kashmiri": "Khrokh",
    "kashmiriScript": "کھروٚکھ",
    "category": "Ducks & Geese",
    "localImage": "images/16.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Common_Pochard_2025_11_15_04.jpg/960px-Common_Pochard_2025_11_15_04.jpg",
    "description": "An expert diving duck. The male has a rich rusty reddish-chestnut head, piercing red eyes, black breast, and pale silvery-grey body. Dives to the lake bed to feed on aquatic plants.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_pochard",
    "photographer": "Alexis Lours",
    "status": "Winter Migrant (Central Asian Flyway)",
    "season": "Nov – Mar",
    "habitat": "Deep open water & vegetated lake beds",
    "diet": "Submerged pondweeds, roots, snails & insect larvae",
    "iucn": "Vulnerable (VU)",
    "wikiExtract": "The common pochard, known simply as pochard in the United Kingdom, is a medium-sized diving duck in the family Anatidae. It is widespread across the Palearctic. It breeds primarily in Scandinavia and the steppe regions of Siberia, and winters farther south and west.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Western Siberia",
      "fromCoords": [
        71,
        53
      ],
      "toLabel": "Indian Subcontinent Lakes",
      "toCoords": [
        77.5,
        24.5
      ],
      "summary": "Expert diving duck migrating across the Pamirs and Himalayas from Central Asian steppes to winter in Kashmir."
    },
    "audio": "Recordings/Recordings/Khrokh.m4a"
  },
  {
    "no": 17,
    "english": "Red-crested Pochard",
    "scientific": "Netta rufina",
    "kashmiri": "Tsarow",
    "kashmiriScript": "ژارَو",
    "category": "Ducks & Geese",
    "localImage": "images/17.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Netta_rufina_%28Red-crested_Pochard%29_Male%2C_London_Wetland_Centre_-_Diliff.jpg/960px-Netta_rufina_%28Red-crested_Pochard%29_Male%2C_London_Wetland_Centre_-_Diliff.jpg",
    "description": "A stunning diving duck. The male has a rounded, fluffy golden-orange head, a bright coral-red bill, a black breast and belly, and pure white flanks.",
    "wikipedia": "https://en.wikipedia.org/wiki/Red-crested_pochard",
    "photographer": "Diliff",
    "status": "Winter Migrant & Local Breeder",
    "season": "Oct – Apr",
    "habitat": "Deep open water with rich submerged flora",
    "diet": "Submerged aquatic plants, Charophytes & pondweeds",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The red-crested pochard is a large diving duck. The scientific name is derived from Greek Netta \"duck\", and Latin rufina, \"golden-red\". Its breeding habitat is lowland marshes and lakes in southern Europe and it extends from the steppe and semi-desert areas on the Black Sea to Central Asia and Mongolia, wintering in the Indian subcontinent and Africa. It is somewhat migratory, and northern birds winter further south into north Africa.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Caspian – Central Asian Steppes",
      "fromCoords": [
        63,
        45.5
      ],
      "toLabel": "North Indian Reservoirs & Marshes",
      "toCoords": [
        77.5,
        26
      ],
      "summary": "Migrates from Central Asian brackish and freshwater lakes to winter at Chatlam, with occasional pairs staying to breed."
    },
    "audio": "Recordings/Recordings/Tsarow.m4a"
  },
  {
    "no": 18,
    "english": "Ferruginous Pochard",
    "scientific": "Aythya nyroca",
    "kashmiri": "Harwat",
    "kashmiriScript": "ہَروَت",
    "category": "Ducks & Geese",
    "localImage": "images/18.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Aythya_nyroca_at_Martin_Mere.jpg/960px-Aythya_nyroca_at_Martin_Mere.jpg",
    "description": "A small, rich chestnut-brown diving duck with pure white undertail feathers, striking white eyes in males, and a bright white wing bar visible when flying.",
    "wikipedia": "https://en.wikipedia.org/wiki/Ferruginous_duck",
    "photographer": "Francis C. Franklin",
    "status": "Resident Breeder & Winter Migrant",
    "season": "Year-round (Peak Oct–Mar)",
    "habitat": "Dense reed-fringed shallow pools",
    "diet": "Aquatic seeds, roots, snails & water insects",
    "iucn": "Near Threatened (NT)",
    "wikiExtract": "The ferruginous duck, also known as the ferruginous pochard, common white-eye or white-eyed pochard, is a medium-sized diving duck native to the Palearctic. The scientific name is derived from the Ancient Greek word, αἴθυιᾰ, an unknown seabird mentioned by authors including Hesychius and Aristotle, and the Russian word, нырок, the Russian word for pochard, which occurs in the bird's Russian common name.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Kashmir Valley",
      "fromCoords": [
        62,
        45
      ],
      "toLabel": "Winters across Northern & Central India",
      "toCoords": [
        78.5,
        23
      ],
      "summary": "Classified Near Threatened; breeds in Kashmir's dense reedbeds and receives winter migrants before birds shift south into India."
    },
    "audio": "Recordings/Recordings/Harwat.m4a"
  },
  {
    "no": 19,
    "english": "Ruddy Shelduck",
    "scientific": "Tadorna ferruginea",
    "kashmiri": "Tsakaow",
    "kashmiriScript": "ژَکاو",
    "category": "Ducks & Geese",
    "localImage": "images/19.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/2021-01-30_Ruddy_Shelduck_pair_at_Keoladeo%2C_Rajasthan%2C_India.jpg/960px-2021-01-30_Ruddy_Shelduck_pair_at_Keoladeo%2C_Rajasthan%2C_India.jpg",
    "description": "A distinct, large orange-brown (cinnamon) duck with a pale buff head, black tail, and white wing patches with glossy green feathers. Almost always seen in devoted pairs.",
    "wikipedia": "https://en.wikipedia.org/wiki/Ruddy_shelduck",
    "photographer": "Rohit Sharma & MPF",
    "status": "Winter & Trans-Himalayan Migrant",
    "season": "Nov – Mar",
    "habitat": "Open marsh edges, mudflats & nearby fields",
    "diet": "Grasses, sprouting shoots, insects & aquatic mollusks",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The ruddy shelduck is a bird species in the family Anatidae. It is a distinctive waterfowl, 58 to 70 cm in length with a wingspan of 110 to 135 cm. It has orange-brown body plumage with a paler head, while the tail and the flight feathers in the wings are black, contrasting with the white wing-coverts. It is a migratory bird, wintering in the Indian subcontinent and breeding in southeastern Europe and central Asia, though there are small resident populations in North Africa. It has a loud honking call.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Ladakh & Tibetan Plateau Lakes",
      "fromCoords": [
        81,
        33.5
      ],
      "toLabel": "Indian Riverbanks (Winter)",
      "toCoords": [
        78,
        26.5
      ],
      "summary": "Breeds on high-altitude lakes of Ladakh and Tibet in summer, crossing high passes into Chatlam and Indian rivers for winter."
    },
    "audio": "Recordings/Recordings/Tsakaw.m4a"
  },
  {
    "no": 20,
    "english": "Common Merganser",
    "scientific": "Mergus merganser",
    "kashmiri": "Gagur",
    "kashmiriScript": "گَگُر",
    "category": "Ducks & Geese",
    "localImage": "images/20.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Mergus_merganser_merganser_2078_%285561922560%29.jpg/960px-Mergus_merganser_merganser_2078_%285561922560%29.jpg",
    "description": "A large, fish-eating duck with a slender, serrated red bill. The male has a bottle-green head, black back, and creamy-white body with a salmon-pink blush.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_merganser",
    "photographer": "Bengt Nyman",
    "status": "Winter Visitor",
    "season": "Nov – Mar",
    "habitat": "Clear open water & larger river channels",
    "diet": "Fish caught using serrated saw-like bill",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common merganser or goosander is a large sea duck of rivers and lakes in forested areas of Europe, Asia, and North America. The common merganser eats mainly fish. It nests in holes in trees. The name \"common merganser\" is used in North America, while \"goosander\" is used in Eurasia.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Ladakh, Indus & Upper Himalayan Rivers",
      "fromCoords": [
        78,
        34.2
      ],
      "toLabel": "Kashmir Wetlands & Foothill Rivers",
      "toCoords": [
        75.2,
        33.1
      ],
      "summary": "Moves down from freezing high-altitude Himalayan rivers and northern lakes into Kashmir's open water bodies each winter."
    },
    "audio": "Recordings/Recordings/Gagur.m4a"
  },
  {
    "no": 21,
    "english": "Pallas's Fish Eagle",
    "scientific": "Haliaeetus leucoryphus",
    "kashmiri": "Goda grad / Loz",
    "kashmiriScript": "گۄڈٕ گراد / لوز",
    "category": "Birds of Prey",
    "localImage": "images/21.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Pallas%27s_Fish_Eagle_%28_Haliaeetus_leucoryphus%29_2.jpg/960px-Pallas%27s_Fish_Eagle_%28_Haliaeetus_leucoryphus%29_2.jpg",
    "description": "A large, powerful eagle with dark brown wings, a pale buff-white head and throat, and a wide black tail with a broad white central band. An apex predator that snatches fish and waterbirds from the wetland.",
    "wikipedia": "https://en.wikipedia.org/wiki/Pallas%27s_fish_eagle",
    "photographer": "Wikimedia Commons",
    "status": "Rare Winter & Wetland Visitor",
    "season": "Nov – Mar",
    "habitat": "Open wetland shores & large trees near water",
    "diet": "Large fish, waterbirds & carrion",
    "iucn": "",
    "wikiExtract": "Pallas's fish eagle, also known as Pallas's sea eagle or band-tailed fish eagle, is a large, brownish sea eagle. It breeds in the east Palearctic in Kazakhstan, Russia, Tajikistan, Turkmenistan, Uzbekistan, Mongolia, China, India, Nepal, Bangladesh, Myanmar and Bhutan. It is listed as Endangered on the IUCN Red List. It is partially migratory, with Central Asian birds wintering among the southern Asian birds in northern India, and also further west to the Persian Gulf.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Himalayan Foothill Lakes",
      "fromCoords": [
        68,
        44
      ],
      "toLabel": "North Indian River Basins",
      "toCoords": [
        78.5,
        26
      ],
      "summary": "Endangered fish-eating eagle recorded historically around large Himalayan wetlands and river basins across northern India."
    },
    "audio": "Recordings/Recordings/Goda grad.m4a"
  },
  {
    "no": 22,
    "english": "Black Kite",
    "scientific": "Milvus migrans",
    "kashmiri": "Gaunt",
    "kashmiriScript": "گونٛٹ",
    "category": "Birds of Prey",
    "localImage": "images/22.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Schwarzmilan.jpg/960px-Schwarzmilan.jpg",
    "description": "A familiar, medium-sized raptor with dark brown plumage and a distinctive shallowly forked tail. Frequently seen soaring effortlessly on thermal updrafts over water and nearby fields.",
    "wikipedia": "https://en.wikipedia.org/wiki/Black_kite",
    "photographer": "Andreas Trepte",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Wetland skies, trees & surrounding settlements",
    "diet": "Fish, carrion, small rodents & scraps",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The black kite or fire kite is a medium-sized bird of prey in the family Accipitridae, which also includes many other diurnal raptors. It is thought to be the world's most abundant species of Accipitridae, although some populations have experienced dramatic declines or fluctuations. Current global population estimates run up to 6.7 million individuals.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley & Foothills",
      "fromCoords": [
        74.8,
        34.2
      ],
      "toLabel": "Lower Valleys / Plains in Severe Winter",
      "toCoords": [
        75,
        32.8
      ],
      "summary": "Ubiquitous resident soaring over Chatlam throughout the year, with some valley birds shifting toward Jammu foothills in peak snow."
    },
    "audio": "Recordings/Recordings/Gount.m4a"
  },
  {
    "no": 23,
    "english": "Himalayan Griffon",
    "scientific": "Gyps himalayensis",
    "kashmiri": "Gred",
    "kashmiriScript": "گرؠد",
    "category": "Birds of Prey",
    "localImage": "images/23.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Himalayan_Griffon_%28Gyps_himalayensis%29.jpg/960px-Himalayan_Griffon_%28Gyps_himalayensis%29.jpg",
    "description": "A massive mountain vulture with broad wings, a pale creamy-buff body, dark wing feathers, and a feathered white neck ruff. Often seen cruising high over the surrounding mountain ridges.",
    "wikipedia": "https://en.wikipedia.org/wiki/Himalayan_vulture",
    "photographer": "Sahana M",
    "status": "Resident & Altitudinal Wanderer",
    "season": "Year-round (Soars over hills)",
    "habitat": "Mountain ridges & open skies near wetlands",
    "diet": "Carrion (scavenger across Himalayan slopes)",
    "iucn": "Near Threatened (NT)",
    "wikiExtract": "The Himalayan vulture or Himalayan griffon vulture is an Old World vulture native to the Himalayas and foothills in North and Northeastern India, as well as the adjacent Tibetan Plateau. After the cinereous vulture, it is the second-largest Old World vulture species, and among the world's largest true raptors. It is listed as Near Threatened on the IUCN Red List. It is not to be confused with the Eurasian griffon vulture, which is a visually similar, sympatric species.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Greater Himalayas & Zabarwan Cliffs",
      "fromCoords": [
        75.8,
        34.4
      ],
      "toLabel": "Forages over Valley & Foothills",
      "toCoords": [
        75.3,
        33.1
      ],
      "summary": "Nests on high Himalayan cliffs and glides effortlessly on thermal updrafts over Pampore ridges and valley pastures."
    },
    "audio": "Recordings/Recordings/Gred.m4a"
  },
  {
    "no": 24,
    "english": "Common Crane",
    "scientific": "Grus grus",
    "kashmiri": "Hillaw",
    "kashmiriScript": "ہِلَو",
    "category": "Waders, Crakes & Rails",
    "localImage": "images/24.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Common_crane_grus_grus.jpg/960px-Common_crane_grus_grus.jpg",
    "description": "A tall, stately slate-grey bird with long legs, a long neck, a black and white head with a red crown patch, and drooping tail plumes. Celebrated for its bugling calls on migration.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_crane",
    "photographer": "Andreas Trepte",
    "status": "Passage & Rare Winter Migrant",
    "season": "Oct – Nov & Feb – Mar",
    "habitat": "Open marsh fringes & harvested fields",
    "diet": "Grains, tubers, roots, insects & frogs",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common crane, also known as the Eurasian crane, is a bird of the family Gruidae, the cranes. A medium-sized species, it is the only crane commonly found in Europe besides the demoiselle crane and the Siberian crane that only are regular in the far eastern part of the continent. Along with the sandhill crane, demoiselle crane and the brolga, it is one of only four crane species not currently classified as threatened with extinction or conservation dependent on the species level. Despite the species' large numbers, local extinctions and extirpations have taken place in part of its range, and an ongoing reintroduction project is underway in the United Kingdom.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberia & Northern Central Asia",
      "fromCoords": [
        77,
        56
      ],
      "toLabel": "Winters in Western & Central India",
      "toCoords": [
        72,
        23.5
      ],
      "summary": "Migrates in V-formations from Siberian wetlands across the Himalayas toward Gujarat and Rajasthan, pausing at Kashmir marshes."
    },
    "audio": "Recordings/Recordings/Hillow.m4a"
  },
  {
    "no": 25,
    "english": "Baillon's Crake",
    "scientific": "Zapornia pusilla",
    "kashmiri": "Grettu / Grallu",
    "kashmiriScript": "گرؠٹُو / گرَلُو",
    "category": "Waders, Crakes & Rails",
    "localImage": "images/25.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Porzana_pusilla_-_Mount_Annan_Botanical_Garden.jpg/960px-Porzana_pusilla_-_Mount_Annan_Botanical_Garden.jpg",
    "description": "A tiny, secretive marsh bird with a brown back flecked with white, blue-grey face and breast, and bold black-and-white barred flanks. Creeps unobtrusively through dense marsh grass.",
    "wikipedia": "https://en.wikipedia.org/wiki/Baillon%27s_crake",
    "photographer": "JJ Harrison",
    "status": "Summer Breeder & Passage Migrant",
    "season": "Apr – Oct",
    "habitat": "Dense flooded sedges & thick marsh grass",
    "diet": "Aquatic insects, tiny snails & marsh seeds",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "Baillon's crake, also known as the marsh crake, is a small waterbird of the family Rallidae.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Kashmir Marshes",
      "fromCoords": [
        69,
        43
      ],
      "toLabel": "Winters in Peninsular India",
      "toCoords": [
        77.5,
        19
      ],
      "summary": "Secretive crake breeding in thick Kashmir marshes in summer before migrating south across the Indian subcontinent for winter."
    },
    "audio": "Recordings/Recordings/Grallu.m4a"
  },
  {
    "no": 26,
    "english": "Ruddy-breasted Crake",
    "scientific": "Zapornia fusca",
    "kashmiri": "Gillu",
    "kashmiriScript": "گِلُو",
    "category": "Waders, Crakes & Rails",
    "localImage": "images/26.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Ruddy-breasted_Crake_%28Porzana_fusca%29_in_Kolkata_I_IMG_2677.jpg/960px-Ruddy-breasted_Crake_%28Porzana_fusca%29_in_Kolkata_I_IMG_2677.jpg",
    "description": "A small rail with a dark olive-brown back, rich reddish-chestnut head and breast, and white barring on its rear flanks and undertail coverts.",
    "wikipedia": "https://en.wikipedia.org/wiki/Ruddy-breasted_crake",
    "photographer": "Wikimedia Commons",
    "status": "Resident & Summer Breeder",
    "season": "Apr – Oct (Some winter locally)",
    "habitat": "Thick reeds, paddy margins & swampy grass",
    "diet": "Water beetles, mollusks, worms & shoots",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The ruddy-breasted crake, or ruddy crake, is a waterbird in the rail and crake family Rallidae, formerly included in the genus Porzana.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "North Indian Wetlands & Plains",
      "fromCoords": [
        77,
        28.5
      ],
      "toLabel": "Returns to Plains in Winter",
      "toCoords": [
        78,
        25.5
      ],
      "summary": "Frequents dense reedbeds of Chatlam during warmer months, retreating partly to lower wetland basins during winter freezes."
    },
    "audio": "Recordings/Recordings/Gillu.m4a"
  },
  {
    "no": 27,
    "english": "Common Moorhen",
    "scientific": "Gallinula chloropus",
    "kashmiri": "Tech",
    "kashmiriScript": "ٹیٖچ",
    "category": "Waders, Crakes & Rails",
    "localImage": "images/27.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Common_moorhen_%28Gallinula_chloropus%29_France.jpg/960px-Common_moorhen_%28Gallinula_chloropus%29_France.jpg",
    "description": "A dark charcoal marsh bird with white flank streaks, white under the tail, and a bright red frontal shield with a yellow bill tip. Bobs its head continuously while swimming near reed margins.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_moorhen",
    "photographer": "Alexis Lours",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Reedbed edges, ditches & floating weeds",
    "diet": "Water plants, seeds, snails & aquatic insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common moorhen, also known as the waterhen, is a bird species in the rail family (Rallidae). It is distributed across many parts of the Old World, across Africa, Europe, and Asia. It lives around well-vegetated marshes, ponds, canals and other wetlands. The species is not found in the polar regions or many tropical rainforests; generally it is one of the most common Old World rail species, together with the Eurasian coot in some regions.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Chatlam & Kashmir Valley Marshes",
      "fromCoords": [
        74.7,
        34.2
      ],
      "toLabel": "Remains Year-round / Ice-free Channels",
      "toCoords": [
        74.9,
        33.9
      ],
      "summary": "Common resident breeder at Chatlam that stays along unfrozen reed channels and spring-fed marshes all year."
    },
    "audio": "Recordings/Recordings/Tech.m4a"
  },
  {
    "no": 28,
    "english": "Common Coot",
    "scientific": "Fulica atra",
    "kashmiri": "Kollur / Kavput",
    "kashmiriScript": "کولُر / کاوپُت",
    "category": "Waders, Crakes & Rails",
    "localImage": "images/28.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Eurasian_Coot_2023_11_25_03.jpg/960px-Eurasian_Coot_2023_11_25_03.jpg",
    "description": "A sooty-black waterbird with a prominent white beak and white forehead shield. Feeds on submerged lake weeds and gathers in large groups on open water.",
    "wikipedia": "https://en.wikipedia.org/wiki/Eurasian_coot",
    "photographer": "Alexis Lours",
    "status": "Resident & Abundant Winter Migrant",
    "season": "Year-round (Huge flocks Oct–Mar)",
    "habitat": "Open deep and shallow wetland basins",
    "diet": "Submerged water weeds, algae & mollusks",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Eurasian coot, also known as the common coot or Australian coot, is a member of the rail and crake bird family, the Rallidae. It is found in Europe, Asia, Australia, New Zealand and parts of North Africa. It has a slaty-black body, a glossy black head and a white bill with a white frontal shield. The sexes are similar in appearance.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Siberia (Winter Influx)",
      "fromCoords": [
        70,
        50
      ],
      "toLabel": "North Indian Wetlands & Local Breeding",
      "toCoords": [
        77.5,
        27
      ],
      "summary": "A resident breeder at Chatlam whose numbers swell dramatically in winter with thousands of Central Asian migrants."
    },
    "audio": "Recordings/Recordings/Kollur.m4a"
  },
  {
    "no": 29,
    "english": "Pheasant-tailed Jacana",
    "scientific": "Hydrophasianus chirurgus",
    "kashmiri": "Gund Kaw",
    "kashmiriScript": "گونٛد کاو",
    "category": "Waders, Crakes & Rails",
    "localImage": "images/29.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Pheasant-tailed_jacanas_%28Hydrophasianus_chirurgus%29_pair_cr.jpg/960px-Pheasant-tailed_jacanas_%28Hydrophasianus_chirurgus%29_pair_cr.jpg",
    "description": "A summer visitor with an elongated pheasant-like tail, silky golden-yellow nape, and pure white wings. Its extraordinarily elongated toes enable it to walk gracefully over floating lotus leaves.",
    "wikipedia": "https://en.wikipedia.org/wiki/Pheasant-tailed_jacana",
    "photographer": "Charles J. Sharp",
    "status": "Summer Breeding Visitor",
    "season": "Apr – Sep",
    "habitat": "Floating lotus, water lily & Trapa pads",
    "diet": "Aquatic insects, snails & floating plant seeds",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The pheasant-tailed jacana is a jacana in the monotypic genus Hydrophasianus. Like all other jacanas, they have elongated toes and nails that enable them to walk on floating vegetation in shallow lakes, their preferred habitat. They may also swim or wade in water reaching their body while foraging mainly for invertebrate prey. They are found in tropical Asia from Yemen in the west to the Philippines in the east and move seasonally in parts of their range. They are the only jacanas that migrate long distances and have different non-breeding and breeding plumages. The pheasant-tailed jacana forages by swimming or by walking on aquatic vegetation. Females are larger than males and are polyandrous, laying several clutches that are raised by different males in their harem.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Peninsular & Central Indian Wetlands",
      "fromCoords": [
        78,
        23
      ],
      "toLabel": "Returns South to Indian Plains (Sep–Oct)",
      "toCoords": [
        78,
        21
      ],
      "summary": "Arrives in Kashmir in spring from warmer Indian wetlands to breed on Chatlam's floating lily pads, returning south in autumn."
    },
    "audio": "Recordings/Recordings/Gund kaw.m4a"
  },
  {
    "no": 30,
    "english": "Greater Painted-Snipe",
    "scientific": "Rostratula benghalensis",
    "kashmiri": "Gug / Gugu",
    "kashmiriScript": "گوٗگ / گوٗگوٗ",
    "category": "Shorebirds & Snipes",
    "localImage": "images/30.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Greater_Painted-snipe_%28Rostratula_benghalensis%29_male%2C_Kruger_NP_%2853247730001%29.jpg/960px-Greater_Painted-snipe_%28Rostratula_benghalensis%29_male%2C_Kruger_NP_%2853247730001%29.jpg",
    "description": "A striking, plump wader with large eyes and a curved bill tip. The female is more brightly colored than the male, with rich chestnut throat, white 'spectacles' around the eye, and dark bronze-green wings.",
    "wikipedia": "https://en.wikipedia.org/wiki/Greater_painted-snipe",
    "photographer": "Bernard DUPONT",
    "status": "Resident & Local Migrant",
    "season": "Year-round (More visible Apr–Oct)",
    "habitat": "Muddy marsh fringes & flooded paddy reed edges",
    "diet": "Earthworms, snails, insects & marsh seeds",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The greater painted-snipe is a species of wader in the small painted-snipe family Rostratulidae. It widely distributed across Africa and southern Asia and is found in a variety of wetland habitats, including swamps and the edges of larger water bodies such as lakes and rivers. This species is sexually dimorphic with the female being larger and more brightly coloured than the male. The female is normally polyandrous with the males incubating the eggs and caring for the young.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Marshes & North Indian Plains",
      "fromCoords": [
        76,
        30
      ],
      "toLabel": "Shifts to Lower Plains in Winter Freeze",
      "toCoords": [
        76.5,
        28.5
      ],
      "summary": "Crepuscular wader inhabiting muddy marsh covers; local birds shift slightly south or to lower altitudes during winter frost."
    },
    "audio": "Recordings/Recordings/Gug.m4a"
  },
  {
    "no": 31,
    "english": "Little Ringed Plover",
    "scientific": "Charadrius dubius",
    "kashmiri": "Kola Katij",
    "kashmiriScript": "کولہٕ کٔتِج",
    "category": "Shorebirds & Snipes",
    "localImage": "images/31.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Charadrius_dubius_-_Little_ringed_plover_05.jpg/960px-Charadrius_dubius_-_Little_ringed_plover_05.jpg",
    "description": "A small, active shoreline plover with brown upperparts, clean white underparts, a complete black neck ring, and a bright yellow ring around each eye. Runs in quick spurts along muddy shores.",
    "wikipedia": "https://en.wikipedia.org/wiki/Little_ringed_plover",
    "photographer": "Zeynel Cebeci",
    "status": "Summer Breeder & Migrant",
    "season": "Mar – Oct",
    "habitat": "Muddy shores, shingle bars & drying banks",
    "diet": "Tiny beetles, flies & shoreline worms",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The little ringed plover is a small plover native to the Old World. It has mostly brown upperparts, a black neckband and a black mask around the eye with a noticeable yellow eyering. Its forehead, belly and the rest of the breast are white. A migratory species, it breeds in open gravel areas near freshwater, including gravel pits, islands and river edges. Its diet consists mainly of insects and worms, which it forages for in muddy areas.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Plains of India & Pakistan",
      "fromCoords": [
        76.5,
        26
      ],
      "toLabel": "Returns South to Indian Plains (Oct)",
      "toCoords": [
        77.5,
        22
      ],
      "summary": "Breeds on gravelly riverbeds and muddy wetland margins around Kashmir in spring and summer, wintering across the Indian plains."
    },
    "audio": "Recordings/Recordings/Kola katij.m4a"
  },
  {
    "no": 32,
    "english": "Red-wattled Lapwing",
    "scientific": "Vanellus indicus",
    "kashmiri": "Hatatut",
    "kashmiriScript": "ہَتاتُت",
    "category": "Shorebirds & Snipes",
    "localImage": "images/32.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Red-wattled_lapwing_%28Vanellus_indicus%29_Photograph_by_Shantanu_Kuveskar.jpg/960px-Red-wattled_lapwing_%28Vanellus_indicus%29_Photograph_by_Shantanu_Kuveskar.jpg",
    "description": "A conspicuous brown and white ground bird with a glossy black breast, white ear patches, long yellow legs, and fleshy red wattles in front of each eye. Known for its loud 'did-he-do-it' alarm call.",
    "wikipedia": "https://en.wikipedia.org/wiki/Red-wattled_lapwing",
    "photographer": "Shantanu Kuveskar",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Wetland bunds, dry banks & saffron field edges",
    "diet": "Beetles, caterpillars, snails & field insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The red-wattled lapwing is an Asian lapwing or large plover, a wader in the family Charadriidae. Like other lapwings they are ground birds that are incapable of perching. Their characteristic loud alarm calls are indicators of human or animal movements and the sounds have been variously rendered as did he do it or pity to do it leading to the colloquial name of did-he-do-it bird. Usually seen in pairs or small groups not far from water, they sometimes form large aggregations in the non-breeding season (winter). They nest in a ground scrape laying three to four camouflaged eggs. Adults near the nest fly around, diving at potential predators while calling noisily. The cryptically patterned chicks hatch and immediately follow their parents to feed, hiding by lying low on the ground or in the grass when threatened.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley & Pampore Plains",
      "fromCoords": [
        74.7,
        34.1
      ],
      "toLabel": "Local Valley Farmlands & Meadows",
      "toCoords": [
        75.1,
        33.7
      ],
      "summary": "Noisy year-round sentinel of Chatlam's embankments and surrounding agricultural fields, moving only locally during snow."
    },
    "audio": "Recordings/Recordings/Hatatut.m4a"
  },
  {
    "no": 33,
    "english": "Northern Lapwing",
    "scientific": "Vanellus vanellus",
    "kashmiri": "Greese Maharaz",
    "kashmiriScript": "گریٖس مہاراز",
    "category": "Shorebirds & Snipes",
    "localImage": "images/33.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Northern-Lapwing-Vanellus-vanellus.jpg/960px-Northern-Lapwing-Vanellus-vanellus.jpg",
    "description": "A spectacular wader with an unmistakable long, upcurved crest, iridescent green-purple upperparts, black chest, and white belly. Named 'Greese Maharaz' (Peasant King) in Kashmiri for its regal appearance.",
    "wikipedia": "https://en.wikipedia.org/wiki/Northern_lapwing",
    "photographer": "Andreas Trepte",
    "status": "Winter Migrant",
    "season": "Nov – Mar",
    "habitat": "Damp pastures, muddy flats & open marshes",
    "diet": "Earthworms, beetles & grassland invertebrates",
    "iucn": "Near Threatened (NT)",
    "wikiExtract": "The northern lapwing, also known as the peewit or pewit, tuit or tewit, green plover, or pyewipe or just lapwing, is a bird in the lapwing subfamily. It is common through temperate Eurosiberia.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Eurasian Steppes",
      "fromCoords": [
        67,
        51
      ],
      "toLabel": "Returns North in Spring (Mar)",
      "toCoords": [
        77,
        52
      ],
      "summary": "Regal crested lapwing arriving in late autumn from Central Asian grasslands to forage in wet Pampore fields before flying north."
    },
    "audio": "Recordings/Recordings/Grees mahraz.m4a"
  },
  {
    "no": 34,
    "english": "Common Snipe",
    "scientific": "Gallinago gallinago",
    "kashmiri": "Chah",
    "kashmiriScript": "چاہ",
    "category": "Shorebirds & Snipes",
    "localImage": "images/34.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Common_snipe_%28Gallinago_gallinago%29_2022.jpg/960px-Common_snipe_%28Gallinago_gallinago%29_2022.jpg",
    "description": "A cryptically patterned wading bird with an extraordinarily long, straight bill. Feeds by probing deeply into wet mud for earthworms and flies up in an explosive zigzag trajectory when flushed.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_snipe",
    "photographer": "TRinaud",
    "status": "Winter Migrant & Passage Visitor",
    "season": "Sep – Apr",
    "habitat": "Boggy marsh edges & muddy reed margins",
    "diet": "Earthworms, insect larvae & mud invertebrates",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common snipe is a small, stocky wader native to the Old World, where it breeds in marshes, bogs, tundra and wet meadows. It is usually shy and well-camouflaged, foraging in soft mud mainly for insects and earthworms but also some plant material. During courtship, males perform a \"winnowing\" display; flying high in circles and then taking shallow dives to produce a \"drumming\" sound by vibrating the tail feathers.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberia & Northern Central Asia",
      "fromCoords": [
        82,
        59
      ],
      "toLabel": "Indian Marshes & Flooded Plains",
      "toCoords": [
        78,
        22.5
      ],
      "summary": "Migrates from northern Eurasian bogs to winter throughout muddy Kashmir marshes and wetlands across the Indian subcontinent."
    },
    "audio": "Recordings/Recordings/Chah.m4a"
  },
  {
    "no": 35,
    "english": "Common Sandpiper",
    "scientific": "Actitis hypoleucos",
    "kashmiri": "Kola Kavin",
    "kashmiriScript": "کولہٕ کاوِن",
    "category": "Shorebirds & Snipes",
    "localImage": "images/35.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Actitis_hypoleucos_-_Laem_Pak_Bia.jpg/960px-Actitis_hypoleucos_-_Laem_Pak_Bia.jpg",
    "description": "A small, energetic wader with grey-brown upperparts, white underparts, and a distinctive white spur extending onto the shoulder. Constantly bobs its tail and flies with stiff, bowed wings low over water.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_sandpiper",
    "photographer": "JJ Harrison",
    "status": "Summer Breeder & Passage Migrant",
    "season": "Apr – Oct",
    "habitat": "Muddy banks, culverts & rocky stream edges",
    "diet": "Insects, spiders & small crustaceans",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common sandpiper is a small Palearctic wader. This bird and its American sister species, the spotted sandpiper, make up the genus Actitis. They are parapatric and replace each other geographically; stray birds of either species may settle down with breeders of the other and hybridize. Hybridization has also been reported between the common sandpiper and the green sandpiper, a member of the closely related genus Tringa.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Peninsular India & Coastal Wetlands",
      "fromCoords": [
        77.5,
        19
      ],
      "toLabel": "Winters across Southern India",
      "toCoords": [
        77.5,
        14.5
      ],
      "summary": "Breeds along Kashmiri streams and wetland shores in summer (as well as northern ranges), migrating south across India for winter."
    },
    "audio": "Recordings/Recordings/Kola kavin.m4a"
  },
  {
    "no": 36,
    "english": "Eurasian Woodcock",
    "scientific": "Scolopax rusticola",
    "kashmiri": "Zar Batchi",
    "kashmiriScript": "زَر بَچی",
    "category": "Shorebirds & Snipes",
    "localImage": "images/36.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Woodcock_earthworm.jpg/960px-Woodcock_earthworm.jpg",
    "description": "A stocky woodland and wet-scrub wading bird with beautifully mottled leaf-brown plumage, large dark eyes set high on its head for 360-degree vision, and a long straight bill.",
    "wikipedia": "https://en.wikipedia.org/wiki/Eurasian_woodcock",
    "photographer": "Wikimedia Commons",
    "status": "Altitudinal & Winter Migrant",
    "season": "Oct – Mar (Breeds higher forests)",
    "habitat": "Damp willow thickets, scrub & marsh woods",
    "diet": "Earthworms, slugs & soil insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Eurasian woodcock is a medium-small wading bird found in temperate and subarctic Eurasia. It has cryptic camouflage to suit its woodland habitat, with reddish-brown upperparts and buff-coloured underparts. Its eyes are set far back on its head to give it 360-degree vision and it probes in the ground for food with its long, sensitive bill, making it vulnerable to cold weather when the ground remains frozen.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Upper Himalayan Forests & Central Asia",
      "fromCoords": [
        75.6,
        34.4
      ],
      "toLabel": "Valley Willows & Foothill Scrub",
      "toCoords": [
        75.2,
        32.9
      ],
      "summary": "Nests in damp upper Himalayan forests in summer and descends to valley willow thickets and lower foothills in autumn and winter."
    },
    "audio": "Recordings/Recordings/Zara batchi.m4a"
  },
  {
    "no": 37,
    "english": "Black-winged Stilt",
    "scientific": "Himantopus himantopus",
    "kashmiri": "Longzeyat",
    "kashmiriScript": "لونٛگزیات",
    "category": "Shorebirds & Snipes",
    "localImage": "images/37.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Black-winged_stilt_%28Himantopus_himantopus%29_Pearaing.jpg/960px-Black-winged_stilt_%28Himantopus_himantopus%29_Pearaing.jpg",
    "description": "A graceful black-and-white wading bird with extraordinarily long, pink legs, a thin straight black bill, and contrasting glossy black wings. Wades delicately through shallows.",
    "wikipedia": "https://en.wikipedia.org/wiki/Black-winged_stilt",
    "photographer": "Charles J. Sharp",
    "status": "Spring/Summer & Passage Visitor",
    "season": "Mar – Oct",
    "habitat": "Shallow muddy lagoons & flooded marshes",
    "diet": "Aquatic insects, brine flies & tadpoles",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The black-winged stilt is a widely distributed, very long-legged wader in the avocet and stilt family Recurvirostridae. Its scientific name is sometimes used to generalize a single, almost cosmopolitan species. Alternatively, it is restricted to the form that is widespread in Europe, Asia and Africa, which equals the nominate subspecies group of H. himantopus sensu lato. Meanwhile, the black-necked and white-backed stilts both inhabit the Americas; the pied stilt ranges from Australia and New Zealand. Today, most sources accept between one and four actual species.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "North & Central Indian Plains",
      "fromCoords": [
        76.5,
        25.5
      ],
      "toLabel": "Returns South to Indian Wetlands",
      "toCoords": [
        77,
        21
      ],
      "summary": "Moves northward into Kashmir wetlands during warmer months from the Indian plains and returns south before winter freezes."
    },
    "audio": "Recordings/Recordings/Longzeyat.m4a"
  },
  {
    "no": 38,
    "english": "Whiskered Tern",
    "scientific": "Chlidonias hybrida",
    "kashmiri": "Krew / Kresh",
    "kashmiriScript": "کرؠو / کرؠش",
    "category": "Shorebirds & Snipes",
    "localImage": "images/38.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Whiskered_tern_%28Chlidonias_hybrida_delalandii%29.jpg/960px-Whiskered_tern_%28Chlidonias_hybrida_delalandii%29.jpg",
    "description": "A marsh tern that swoops low over the water surface to pick insects and tiny fish. In summer plumage, it has a black cap, contrasting white cheeks, dark grey belly, and red bill.",
    "wikipedia": "https://en.wikipedia.org/wiki/Whiskered_tern",
    "photographer": "Charles J. Sharp",
    "status": "Summer Breeder & Passage Migrant",
    "season": "Apr – Sep",
    "habitat": "Open water surface & floating vegetation",
    "diet": "Small surface fish, dragonflies & tadpoles",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The whiskered tern is a tern in the family Laridae. The genus name is from Ancient Greek khelidonios, \"swallow-like\", from khelidon, \"swallow\". The specific hybridus is Latin for hybrid; Peter Simon Pallas thought it might be a hybrid of white-winged black tern and common tern, writing \"Sterna fissipes [Chlidonias leucopterus] et Hirundine [Sterna hirundo] natam\".",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Peninsular India & Coastal Marshes",
      "fromCoords": [
        78,
        17.5
      ],
      "toLabel": "Winters along Indian Coasts & Lakes",
      "toCoords": [
        77.5,
        13
      ],
      "summary": "Arrives at Kashmir lakes and Chatlam in summer to breed near floating vegetation, migrating south to Indian coasts for winter."
    },
    "audio": "Recordings/Recordings/Krash.m4a"
  },
  {
    "no": 39,
    "english": "Blue Rock Pigeon",
    "scientific": "Columba livia",
    "kashmiri": "Jungli Kotur",
    "kashmiriScript": "جَنٛگلی کوتُر",
    "category": "Pigeons, Doves & Parakeets",
    "localImage": "images/39.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Columba_livia_%28Rock_Dove%2C_wild%29%2C_Duncansby_Head%2C_Caithness%2C_Scotland_1.jpg/960px-Columba_livia_%28Rock_Dove%2C_wild%29%2C_Duncansby_Head%2C_Caithness%2C_Scotland_1.jpg",
    "description": "A bluish-grey pigeon with iridescent feathers on its neck and two prominent black bars across each wing. Common around rocky hills and wetland perimeters.",
    "wikipedia": "https://en.wikipedia.org/wiki/Rock_dove",
    "photographer": "william_stephens",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Cliffs, village buildings & open fields",
    "diet": "Grains, weed seeds & pulses",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The rock dove, also known as the common pigeon or rock pigeon, is a member of the bird family Columbidae. In common usage, it is often simply referred to as the \"pigeon\", although the rock dove is the wild form of the bird; the pigeons familiar to most people are the domesticated forms of the wild rock dove.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley & Zabarwan Ridges",
      "fromCoords": [
        74.9,
        34.08
      ],
      "toLabel": "Local Valley Farmlands",
      "toCoords": [
        74.93,
        33.95
      ],
      "summary": "Non-migratory resident throughout Pampore, rocky foothills, and nearby villages year-round."
    },
    "audio": "Recordings/Recordings/Jungli kotur.m4a"
  },
  {
    "no": 40,
    "english": "Eurasian Collared Dove",
    "scientific": "Streptopelia decaocto",
    "kashmiri": "Kukil",
    "kashmiriScript": "کُکِل",
    "category": "Pigeons, Doves & Parakeets",
    "localImage": "images/40.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/2022-04-06_Streptopelia_decaocto%2C_Plovdiv%2C_Bulgaria_1.jpg/960px-2022-04-06_Streptopelia_decaocto%2C_Plovdiv%2C_Bulgaria_1.jpg",
    "description": "A pale, sandy-grey dove with a narrow black half-collar edged in white around the back of its neck. Known for its gentle cooing call in gardens and willow groves.",
    "wikipedia": "https://en.wikipedia.org/wiki/Eurasian_collared_dove",
    "photographer": "stevem4560",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Willow groves, orchards & village gardens",
    "diet": "Seeds, fallen grains & berries",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Eurasian collared dove, often called the collared dove, is a dove species from the genus Streptopelia. It is grey-buff to pinkish-grey, and has a black half-collar edged with white on its nape, alluding to the name. It is native to Europe, Asia, and North Africa. It has also been introduced to Japan, North and Central America, and select Caribbean islands.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley",
      "fromCoords": [
        74.8,
        34.1
      ],
      "toLabel": "Local Foothills & Farmlands",
      "toCoords": [
        75,
        33.8
      ],
      "summary": "Resident breeder across Pampore orchards and trees around Chatlam throughout all seasons."
    },
    "audio": "Recordings/Recordings/Kukil.m4a"
  },
  {
    "no": 41,
    "english": "Oriental Turtle Dove",
    "scientific": "Streptopelia orientalis",
    "kashmiri": "Wan Kukil",
    "kashmiriScript": "وَن کُکِل",
    "category": "Pigeons, Doves & Parakeets",
    "localImage": "images/41.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/2026-08-27_Streptopelia_orientalis_in_Chitose.jpg/960px-2026-08-27_Streptopelia_orientalis_in_Chitose.jpg",
    "description": "A larger woodland dove with warm rufous-scalloped wing feathers and a distinct black-and-silver striped patch on each side of the neck.",
    "wikipedia": "https://en.wikipedia.org/wiki/Oriental_turtle_dove",
    "photographer": "J. Patrick Fischer",
    "status": "Summer Breeder & Altitudinal Migrant",
    "season": "Mar – Oct (Some winter in foothills)",
    "habitat": "Wooded groves, willow edges & open fields",
    "diet": "Seeds, grains & weed shoots",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Oriental turtle dove or rufous turtle dove is a member of the bird family Columbidae. The species has a wide native distribution range from Central Asia east across Asia to Japan. The populations show variations in the patterning of plumage and have been designated into at least six named subspecies. Populations in the higher latitudes tend to migrate south in winter, while those closer to the tropics are sedentary. Vagrants have been recorded in North America and Europe. The species is predominantly granivorous and forages on the ground.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Northern & Central Indian Plains",
      "fromCoords": [
        77,
        25
      ],
      "toLabel": "Returns to Indian Foothills & Plains",
      "toCoords": [
        76.5,
        27
      ],
      "summary": "Breeds across Kashmiri woodlands and valley margins in spring and summer before shifting down to Indian plains for winter."
    },
    "audio": "Recordings/Recordings/wan kukil.m4a"
  },
  {
    "no": 42,
    "english": "Slaty-headed Parakeet",
    "scientific": "Psittacula himalayana",
    "kashmiri": "Shoga",
    "kashmiriScript": "شوگہٕ",
    "category": "Pigeons, Doves & Parakeets",
    "localImage": "images/42.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Slaty-headed_Parakeet_%2846098374481%29.jpg/960px-Slaty-headed_Parakeet_%2846098374481%29.jpg",
    "description": "A Himalayan parakeet with vivid green body plumage, a dark slate-grey head, an orange-yellow bill, and a long blue tail with a yellow tip.",
    "wikipedia": "https://en.wikipedia.org/wiki/Slaty-headed_parakeet",
    "photographer": "Koshy Koshy",
    "status": "Resident & Seasonal Valley Visitor",
    "season": "Oct – Apr in Valley (Breeds hills)",
    "habitat": "Orchards, tall willows & wooded slopes",
    "diet": "Fruits, tree buds, nuts & seeds",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The slaty-headed parakeet is the only psittacid species to exhibit altitudinal migration. The species' range extends from Pakistan, to Western Himalayas in India through Nepal and Bhutan and up to the Eastern Himalayas in the northeastern Indian state of Arunachal Pradesh. They descend to the valleys in winter, approximately during the last week of October.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Forested Zabarwan & Himalayan Slopes",
      "fromCoords": [
        75.4,
        34.15
      ],
      "toLabel": "Descends to Valley Orchards & Towns",
      "toCoords": [
        74.9,
        33.95
      ],
      "summary": "Nests in mid-elevation Himalayan forests in summer and descends in noisy flocks into valley groves during autumn and winter."
    },
    "audio": "Recordings/Recordings/Shoga.m4a"
  },
  {
    "no": 43,
    "english": "Rose-ringed Parakeet",
    "scientific": "Psittacula krameri",
    "kashmiri": "Tota",
    "kashmiriScript": "توتہٕ",
    "category": "Pigeons, Doves & Parakeets",
    "localImage": "images/43.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/African_Rose-ringed_Parakeet%2C_Tendaba%2C_Gambia_1.jpg/960px-African_Rose-ringed_Parakeet%2C_Tendaba%2C_Gambia_1.jpg",
    "description": "A bright green parakeet with a heavy red hooked beak and long tail. Adult males exhibit a distinct pink and black neck ring.",
    "wikipedia": "https://en.wikipedia.org/wiki/Rose-ringed_parakeet",
    "photographer": "danielskatz",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Orchards, poplar avenues & gardens",
    "diet": "Fruits, blossoms, buds & cereal seeds",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The rose-ringed parakeet, also known as the ring-necked parakeet, or colloquially as the Indian ringneck, is a medium-sized parrot in the genus Psittacula, of the family Psittaculidae. It has a disjunct native range in tropical northern Africa and the Indian subcontinent, and is now introduced into many other parts of the world where populations have established themselves having been bred for the exotic pet trade and then escaped.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley Towns & Orchards",
      "fromCoords": [
        74.82,
        34.08
      ],
      "toLabel": "Local Valley & Lower Foothills",
      "toCoords": [
        75,
        33.85
      ],
      "summary": "Adaptable resident cavity-nester inhabiting tall trees and orchards near Chatlam year-round."
    },
    "audio": "Recordings/Recordings/Tota.m4a"
  },
  {
    "no": 44,
    "english": "Common Cuckoo",
    "scientific": "Cuculus canorus",
    "kashmiri": "Hor Kuk",
    "kashmiriScript": "ہور کُک",
    "category": "Pigeons, Doves & Parakeets",
    "localImage": "images/44.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Cuckoo_%2851169010335%29.jpg/960px-Cuckoo_%2851169010335%29.jpg",
    "description": "A dove-like grey bird with barred underparts, famous for its iconic two-note 'cuck-oo' call echoing across the valley in spring.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_cuckoo",
    "photographer": "Andy Morffew",
    "status": "Summer Breeding Visitor",
    "season": "Apr – Aug",
    "habitat": "Willow thickets, orchards & reed margins",
    "diet": "Hairy caterpillars, beetles & large insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The cuckoo, common cuckoo, European cuckoo or Eurasian cuckoo is a member of the cuckoo order of birds, Cuculiformes, which includes the roadrunners, the anis and the coucals.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Eastern & Southern Africa",
      "fromCoords": [
        35,
        -5
      ],
      "toLabel": "Returns to East & Southern Africa (Sep)",
      "toCoords": [
        40,
        -7
      ],
      "summary": "Remarkable long-distance migrant flying across Arabia and the Indian Ocean from Africa to breed in Kashmir each spring."
    },
    "audio": "Recordings/Recordings/Kor kuk.m4a"
  },
  {
    "no": 45,
    "english": "Small Blue Kingfisher",
    "scientific": "Alcedo atthis",
    "kashmiri": "Kola Tonch",
    "kashmiriScript": "کولہٕ ٹونٛچ",
    "category": "Kingfishers",
    "localImage": "images/45.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Alcedo_atthis_-England-8_%28cropped%29.jpg/960px-Alcedo_atthis_-England-8_%28cropped%29.jpg",
    "description": "A tiny, dazzling jewel-like bird with sparkling cobalt-blue upperparts and bright rufous-orange underparts. Darts like an arrow over water, plunge-diving to catch small fish.",
    "wikipedia": "https://en.wikipedia.org/wiki/Small_blue_kingfisher",
    "photographer": "Tony Wood",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Clear wetland channels, willow perches & streams",
    "diet": "Tiny fish, tadpoles & aquatic insects",
    "iucn": "",
    "wikiExtract": "Small blue kingfisher is a common name for several birds and may refer to:Alcedo atthis, widely distributed in Eurasia and North Africa\nAlcedo coerulescens, native to Indonesia",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Chatlam Channels & Kashmir Streams",
      "fromCoords": [
        74.8,
        34.1
      ],
      "toLabel": "Ice-free Springs & Jhelum Tributaries",
      "toCoords": [
        74.95,
        33.85
      ],
      "summary": "Resident along Chatlam's spring-fed outflow channels year-round, shifting locally to running streams if shallow water freezes."
    },
    "audio": "Recordings/Recordings/Kola toonch.m4a"
  },
  {
    "no": 46,
    "english": "White-breasted Kingfisher",
    "scientific": "Halcyon smyrnensis",
    "kashmiri": "Bud Kola Tonch",
    "kashmiriScript": "بَڈ کولہٕ ٹونٛچ",
    "category": "Kingfishers",
    "localImage": "images/46.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/White-throated_kingfisher_%28Halcyon_smyrnensis%29_Galle.jpg/960px-White-throated_kingfisher_%28Halcyon_smyrnensis%29_Galle.jpg",
    "description": "A large, magnificent kingfisher with electric-blue wings and back, dark chocolate head and belly, bright white throat and breast, and a large red dagger bill. Perches on willows overlooking water.",
    "wikipedia": "https://en.wikipedia.org/wiki/White-throated_kingfisher",
    "photographer": "Charles J. Sharp",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Wetland edges, fields, perches & gardens",
    "diet": "Fish, frogs, lizards, grasshoppers & beetles",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The white-throated kingfisher also known as the white-breasted kingfisher is a tree kingfisher, widely distributed in Asia from the Sinai east through the Indian subcontinent to China and Indonesia. This kingfisher is a resident over much of its range, although some populations may make short distance movements. It can often be found well away from water where it feeds on a wide range of prey that includes small reptiles, amphibians, crabs, small rodents and even birds. During the breeding season they call loudly in the mornings from prominent perches including the tops of buildings in urban areas or on wires.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley & Pampore",
      "fromCoords": [
        74.85,
        34.05
      ],
      "toLabel": "Local Valley Fields & Streams",
      "toCoords": [
        75.05,
        33.85
      ],
      "summary": "Bold year-round resident often perched conspicuously on willows and poles overlooking Chatlam and adjacent fields."
    },
    "audio": "Recordings/Recordings/Bus kola toonch.m4a"
  },
  {
    "no": 47,
    "english": "Little Cormorant",
    "scientific": "Microcarbo niger",
    "kashmiri": "Lokut Mong",
    "kashmiriScript": "لوکُٹ موٚنٛگ",
    "category": "Grebes & Cormorants",
    "localImage": "images/47.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Little_Cormorant%2C_Nalbari_District%2C_Assam_280714.jpg/960px-Little_Cormorant%2C_Nalbari_District%2C_Assam_280714.jpg",
    "description": "A smaller, compact all-black cormorant with a shorter bill and longer tail than the Great Cormorant. Commonly seen perched on wetland stakes or diving for small fish in shallow marsh waters.",
    "wikipedia": "https://en.wikipedia.org/wiki/Little_cormorant",
    "photographer": "Wikimedia Commons",
    "status": "Resident & Regional Visitor",
    "season": "Year-round",
    "habitat": "Shallow wetland lagoons & submerged branches",
    "diet": "Small fish & frogs caught underwater",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The little cormorant is a member of the cormorant family of seabirds. Slightly smaller than the Indian cormorant it lacks a peaked head and has a shorter beak. It is widely distributed across the Indian subcontinent and extends east to Java, where it is sometimes called the Javanese cormorant. It forages singly or sometimes in loose groups in lowland freshwater bodies, including small ponds, large lakes, streams and sometimes coastal estuaries. Like other cormorants, it is often found perched on a waterside rock with its wings spread out after coming out of the water. The entire body is black in the breeding season but the plumage is brownish, and the throat has a small whitish patch in the non-breeding season. These birds breed gregariously in trees, often joining other waterbirds at heronries.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "North Indian Rivers & Kashmir Lakes",
      "fromCoords": [
        75.5,
        31.5
      ],
      "toLabel": "Valley Wetlands & Jhelum Basin",
      "toCoords": [
        74.7,
        34.2
      ],
      "summary": "Frequent across Kashmir's lower wetlands and rivers, shifting locally among ice-free water bodies during mid-winter."
    },
    "audio": "Recordings/Recordings/Lokut mong.m4a"
  },
  {
    "no": 48,
    "english": "Great Egret",
    "scientific": "Ardea alba",
    "kashmiri": "Dodh Brag",
    "kashmiriScript": "دۄدھ براگ",
    "category": "Herons & Bitterns",
    "localImage": "images/48.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Great_Egret_%28Ardea_alba%29_in_Breeding_Plumage%2C_Cape_May_County%2C_New_Jersey%2C_USA_%28cropped%29.png/960px-Great_Egret_%28Ardea_alba%29_in_Breeding_Plumage%2C_Cape_May_County%2C_New_Jersey%2C_USA_%28cropped%29.png",
    "description": "A tall, stately pure-white heron with a long S-curved neck, sharp yellow bill, and dark legs. Stalks patiently through shallow wetland water in search of fish and amphibians.",
    "wikipedia": "https://en.wikipedia.org/wiki/Great_egret",
    "photographer": "Wikimedia Commons",
    "status": "Resident & Winter Migrant",
    "season": "Oct – Mar (Some year-round)",
    "habitat": "Open marsh shallows & flooded edges",
    "diet": "Fish, amphibians, large insects & small mammals",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The great egret, also known as the common egret, large egret, great white egret, or great white heron, is a large, widely distributed egret. The four subspecies occur in Asia, Africa, the Americas, and southern Europe. Recently, it has also been spreading to more northern areas of Europe. Distributed across most of the tropical and warmer temperate regions of the world, it builds tree nests in colonies close to water.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & North Indian Plains",
      "fromCoords": [
        68,
        44
      ],
      "toLabel": "North Indian Plains & Marshes",
      "toCoords": [
        77.5,
        27
      ],
      "summary": "Widespread heron foraging solitarily in Chatlam's shallows; regional and Central Asian individuals augment valley numbers in winter."
    },
    "audio": "Recordings/Recordings/Dodh brag.m4a"
  },
  {
    "no": 49,
    "english": "Little Egret",
    "scientific": "Egretta garzetta",
    "kashmiri": "Brate / Neel Braght",
    "kashmiriScript": "بریٹ / نیٖل براغت",
    "category": "Herons & Bitterns",
    "localImage": "images/49.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Little_egret_%28Egretta_garzetta%29_Photograph_by_Shantanu_Kuveskar.jpg/960px-Little_egret_%28Egretta_garzetta%29_Photograph_by_Shantanu_Kuveskar.jpg",
    "description": "A slender snow-white heron distinguished by its slender black bill, long black legs, and bright yellow feet used to stir up prey in muddy shallows.",
    "wikipedia": "https://en.wikipedia.org/wiki/Little_egret",
    "photographer": "Shantanu Kuveskar",
    "status": "Resident & Local Migrant",
    "season": "Year-round (Peak spring–autumn)",
    "habitat": "Shallow mudflats, paddy edges & marshes",
    "diet": "Small fish, tadpoles & aquatic insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The little egret is a species of small heron in the family Ardeidae. It is a white bird with a slender black beak, long black legs and, in the western race, yellow feet. As an aquatic bird, it feeds in shallow water and on land, consuming a variety of small creatures. It breeds colonially, often with other species of water birds, making a platform nest of sticks in a tree, bush or reed bed. A clutch of three to five bluish-green eggs is laid and incubated by both parents for about three weeks. The young fledge at about six weeks of age.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley & North Indian Plains",
      "fromCoords": [
        75.8,
        31
      ],
      "toLabel": "Returns to Lower Plains in Winter Frost",
      "toCoords": [
        76.2,
        29.5
      ],
      "summary": "Forages actively in Chatlam shallows; parts of the valley population disperse southward when winter temperatures drop."
    },
    "audio": "Recordings/Recordings/Neel braght.m4a"
  },
  {
    "no": 50,
    "english": "Cattle Egret",
    "scientific": "Bubulcus ibis",
    "kashmiri": "Brate",
    "kashmiriScript": "بریٹ",
    "category": "Herons & Bitterns",
    "localImage": "images/50.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Kuhreiher_am_Strand_in_%C3%84gypten_9528BE.jpg/960px-Kuhreiher_am_Strand_in_%C3%84gypten_9528BE.jpg",
    "description": "A stocky white egret with a yellow bill that often forages in flocks near grazing livestock and damp pastures bordering wetlands and paddy fields.",
    "wikipedia": "https://en.wikipedia.org/wiki/Western_cattle_egret",
    "photographer": "Kora27",
    "status": "Resident & Summer Breeder",
    "season": "Mar – Oct (Some winter in foothills)",
    "habitat": "Grazing pastures, marsh banks & paddy fields",
    "diet": "Grasshoppers, crickets, flies & frogs",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The western cattle egret is a species of heron found in the tropics, subtropics and warm temperate zones. Formerly, most taxonomic authorities lumped this species and the eastern cattle egret together, but the two cattle egrets are now treated as separate species. Despite the similarities in plumage to the egrets of the genus Egretta, it is more closely related to the herons of Ardea. Originally native to parts of Africa, southwest Asia and southern Europe, it has undergone a rapid expansion in its distribution and successfully colonised much of the New World in the last century.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Plains of Punjab & North India",
      "fromCoords": [
        75.5,
        30.5
      ],
      "toLabel": "Returns South in Autumn",
      "toCoords": [
        76.5,
        28.5
      ],
      "summary": "Commonly follows grazing livestock around Chatlam's borders during warm months, shifting to lower plains in severe winter."
    },
    "audio": "Recordings/Recordings/Brate.m4a"
  },
  {
    "no": 51,
    "english": "Purple Heron",
    "scientific": "Ardea purpurea",
    "kashmiri": "Braeg",
    "kashmiriScript": "بریگ",
    "category": "Herons & Bitterns",
    "localImage": "images/51.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Ardpur2_%28cropped%29.jpg/960px-Ardpur2_%28cropped%29.jpg",
    "description": "A tall, slender heron with rich chestnut-purple plumage, dark slate wings, and a striped snake-like neck. Favors dense reedbeds where it hunts quietly among aquatic vegetation.",
    "wikipedia": "https://en.wikipedia.org/wiki/Purple_heron",
    "photographer": "Pierre Dalous",
    "status": "Summer Breeder & Local Migrant",
    "season": "Apr – Oct",
    "habitat": "Dense tall reedbeds & cattail stands",
    "diet": "Fish, frogs, snakes & water insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The purple heron is a wide-ranging heron species. It breeds in Africa, central and southern Europe, and southern and eastern Palearctic. The Western Palearctic populations migrate between breeding and wintering habitats whereas the African and tropical-Asian populations are primarily sedentary, except for occasional dispersive movements.\nIt is similar in appearance to the more common grey heron but is slightly smaller, more slender and has darker plumage. It is also a more evasive bird, favouring densely vegetated habitats near water, particularly reed beds. It hunts for a range of prey including fish, rodents, frogs and insects, either stalking them or standing waiting in ambush.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "North & Central Indian Marshes",
      "fromCoords": [
        77.5,
        26
      ],
      "toLabel": "Returns South to Indian Wetlands",
      "toCoords": [
        78,
        23
      ],
      "summary": "Skulks among tall emergent reeds around Kashmir wetlands in spring and summer before migrating south to Indian marshes."
    },
    "audio": "Recordings/Recordings/Braeg.m4a"
  },
  {
    "no": 52,
    "english": "Bar-headed Goose",
    "scientific": "Anser indicus",
    "kashmiri": "Anz",
    "kashmiriScript": "آنٛز",
    "category": "Ducks & Geese",
    "localImage": "images/52.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Bar-headed_Goose_in_Kaziranga_National_Park_March_2025_by_Tisha_Mukherjee_02.jpg/960px-Bar-headed_Goose_in_Kaziranga_National_Park_March_2025_by_Tisha_Mukherjee_02.jpg",
    "description": "A pale grey migratory goose marked by two bold black bars across the back of its white head. Famous for migrating over the high Himalayan peaks to winter across Kashmir's wetlands.",
    "wikipedia": "https://en.wikipedia.org/wiki/Bar-headed_goose",
    "photographer": "Wikimedia Commons",
    "status": "Trans-Himalayan Winter Visitor",
    "season": "Nov – Mar",
    "habitat": "Open marshes, sandbars & winter crop fields",
    "diet": "Marsh grasses, sedges & young cereal shoots",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The bar-headed goose is a goose that breeds in Central Asia in colonies of thousands near mountain lakes and winters in South Asia, as far south as peninsular India. It lays three to eight eggs at a time in a ground nest. It is known for the extreme altitudes it reaches when migrating across the Himalayas.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Ladakh & Tibetan Plateau Lakes",
      "fromCoords": [
        82,
        33.5
      ],
      "toLabel": "North & Central Indian Wetlands",
      "toCoords": [
        78.5,
        25.5
      ],
      "summary": "World's highest-flying goose; crosses the Himalayas from Ladakh and Tibet to visit Kashmir and winter across North India."
    },
    "audio": "Recordings/Recordings/Anz.m4a"
  },
  {
    "no": 53,
    "english": "Common Shelduck",
    "scientific": "Tadorna tadorna",
    "kashmiri": "Chaakav",
    "kashmiriScript": "چاکاو",
    "category": "Ducks & Geese",
    "localImage": "images/53.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Common_Shelduck_%28Tadorna_tadorna%29_%2826499348215%29.jpg/960px-Common_Shelduck_%28Tadorna_tadorna%29_%2826499348215%29.jpg",
    "description": "A striking goose-like duck with contrasting white body plumage, a broad chestnut breast band, a glossy dark-green head, and a bright red bill. An uncommon but notable winter visitor at Chatlam.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_shelduck",
    "photographer": "Wikimedia Commons",
    "status": "Uncommon Winter Migrant",
    "season": "Dec – Feb",
    "habitat": "Open water & brackish/muddy shores",
    "diet": "Aquatic invertebrates, mollusks & small crustaceans",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common shelduck is a waterfowl species of the shelduck genus Tadorna. It is widespread and common in the Palearctic, in Europe and northwest Africa mainly breeding on temperate coasts, saline pools and estuaries, and in Asia on inland salt lakes; increasingly it is also using open freshwater habitats inland. Wintering is in temperate to subtropical regions.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asian Saline Lakes & Steppes",
      "fromCoords": [
        65,
        46.5
      ],
      "toLabel": "Returns to Central Asia in Spring",
      "toCoords": [
        73,
        48
      ],
      "summary": "Rare but celebrated winter migrant recorded at Chatlam, traveling from Central Asian steppe lakes via the Central Asian Flyway."
    },
    "audio": "Recordings/Recordings/Chaakav.m4a"
  },
  {
    "no": 54,
    "english": "Western Marsh Harrier",
    "scientific": "Circus aeruginosus",
    "kashmiri": "Alurh",
    "kashmiriScript": "اَلُرھ",
    "category": "Birds of Prey",
    "localImage": "images/54.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/M%C3%A4nnliche_Rohrweihe_im_Flug_04.jpg/960px-M%C3%A4nnliche_Rohrweihe_im_Flug_04.jpg",
    "description": "A medium-sized wetland raptor that quarters low over reedbeds with its wings held in a shallow V-shape while scanning for frogs, rodents, and waterbirds.",
    "wikipedia": "https://en.wikipedia.org/wiki/Western_marsh_harrier",
    "photographer": "Stephan Sprinz",
    "status": "Winter Migrant",
    "season": "Oct – Apr",
    "habitat": "Soars low over reedbeds & marshes",
    "diet": "Frogs, small waterbirds, voles & marsh reptiles",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The western marsh harrier is a large harrier, a bird of prey from temperate and subtropical western Eurasia and adjacent Africa. It is also known as the Eurasian marsh harrier. Formerly, a number of relatives were included in C. aeruginosus, which was then known as \"marsh harrier\". The related taxa are now generally considered to be separate species: the eastern marsh harrier, the Papuan harrier of eastern Asia and the Wallacea, the swamp harrier of Australasia and the Madagascar marsh harrier of the western Indian Ocean islands.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Southern Siberia",
      "fromCoords": [
        72,
        51
      ],
      "toLabel": "Indian Wetlands & Grasslands",
      "toCoords": [
        78,
        22
      ],
      "summary": "Iconic wetland raptor arriving in autumn from Central Asian reedbeds to patrol Chatlam's Typha marshes all winter."
    },
    "audio": "Recordings/Recordings/Alurh.m4a"
  },
  {
    "no": 55,
    "english": "Eurasian Sparrowhawk",
    "scientific": "Accipiter nisus",
    "kashmiri": "Varyul / Tseri Suh",
    "kashmiriScript": "ؤریُل / ژیری سُہ",
    "category": "Birds of Prey",
    "localImage": "images/55.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/%D0%AF%D1%81%D1%82%D1%80%D0%B5%D0%B1-%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B5%D0%BB%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%28Accipiter_nisus%2C_m%29%2C_%D0%98%D0%B7%D0%BC%D0%B0%D0%B9%D0%BB%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D0%B0%D1%80%D0%BA.jpg/960px-%D0%AF%D1%81%D1%82%D1%80%D0%B5%D0%B1-%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B5%D0%BB%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%28Accipiter_nisus%2C_m%29%2C_%D0%98%D0%B7%D0%BC%D0%B0%D0%B9%D0%BB%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D0%B0%D1%80%D0%BA.jpg",
    "description": "An agile, short-winged hawk built for weaving rapidly through willow groves and orchards in pursuit of small songbirds.",
    "wikipedia": "https://en.wikipedia.org/wiki/Eurasian_sparrowhawk",
    "photographer": "Dion Art",
    "status": "Resident & Winter Visitor",
    "season": "Year-round",
    "habitat": "Willow groves, gardens & woodland edges",
    "diet": "Small songbirds & sparrows",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Eurasian sparrowhawk, also known as the northern sparrowhawk or simply the sparrowhawk, is a small bird of prey in the family Accipitridae. Adult male Eurasian sparrowhawks have bluish grey upperparts and orange-barred underparts; females and juveniles are brown above with brown barring below. The female is up to 25% larger than the male – one of the greatest size differences between the sexes in any bird species. Though it is a predator which specialises in catching woodland birds, the Eurasian sparrowhawk can be found in any habitat and often hunts garden birds in towns and cities. Males tend to take smaller birds, including tits, finches and sparrows; females catch primarily thrushes and starlings but are capable of killing birds weighing 500 g (18 oz) or more.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Himalayan Forests & Central Asia",
      "fromCoords": [
        74,
        42
      ],
      "toLabel": "Kashmir Valley & Foothills (Winter)",
      "toCoords": [
        75.3,
        32.8
      ],
      "summary": "Breeds in forested slopes and receives northern migrants in winter, hunting silently along Chatlam's willow borders."
    },
    "audio": "Recordings/Recordings/Vaaryul.m4a"
  },
  {
    "no": 56,
    "english": "Common Kestrel",
    "scientific": "Falco tinnunculus",
    "kashmiri": "Boher",
    "kashmiriScript": "بوہَر",
    "category": "Birds of Prey",
    "localImage": "images/56.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Common_kestrel_falco_tinnunculus.jpg/960px-Common_kestrel_falco_tinnunculus.jpg",
    "description": "A small rufous-backed falcon easily recognized by its habit of hovering stationary in mid-air over open meadows and saffron fields before dropping onto insects or voles.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_kestrel",
    "photographer": "Andreas Trepte",
    "status": "Resident & Winter Visitor",
    "season": "Year-round",
    "habitat": "Open meadows, saffron fields & embankments",
    "diet": "Grasshoppers, beetles, voles & lizards",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common kestrel, also known as the European kestrel, Eurasian kestrel, Old World kestrel, is a species of predatory bird belonging to the kestrel group of the falcon family Falconidae. In the United Kingdom, where no other kestrel species commonly occurs, it is generally just called the \"kestrel\".",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Kashmir Ridges",
      "fromCoords": [
        71,
        44
      ],
      "toLabel": "Valley Farmlands & Indian Plains",
      "toCoords": [
        76.5,
        28
      ],
      "summary": "Resident along hillsides and saffron fields around Pampore, with additional migrants arriving from Central Asia in autumn."
    },
    "audio": "Recordings/Recordings/Boher.m4a"
  },
  {
    "no": 57,
    "english": "Peregrine Falcon",
    "scientific": "Falco peregrinus",
    "kashmiri": "Baz",
    "kashmiriScript": "باز",
    "category": "Birds of Prey",
    "localImage": "images/57.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Falco_peregrinus_m_Humber_Bay_Park_Toronto.jpg/960px-Falco_peregrinus_m_Humber_Bay_Park_Toronto.jpg",
    "description": "A powerful, slate-backed falcon with a bold black moustache stripe and barred underparts. Capable of breathtaking high-speed aerial stoops over open wetland expanses.",
    "wikipedia": "https://en.wikipedia.org/wiki/Peregrine_falcon",
    "photographer": "Mykola Swarnyk",
    "status": "Winter Visitor & Resident",
    "season": "Oct – Mar (Resident foothills)",
    "habitat": "Open skies over wetlands & roost trees",
    "diet": "Ducks, waders & pigeons hunted in mid-air",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The peregrine falcon, sometimes referred to simply as the peregrine, is a bird of prey (raptor) in the family Falconidae known for its speed. A large, crow-sized falcon, it has a blue-grey back, barred white underparts and a black head. As is typical for bird-eating (avivore) raptors, peregrine falcons are sexually dimorphic, with females being considerably larger than males. Historically, the bird has also been known as the \"black-cheeked falcon\" in Australia and the \"duck hawk\" in North America.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberia & Northern Central Asia",
      "fromCoords": [
        78,
        58
      ],
      "toLabel": "Indian Plains & Wetland Valleys",
      "toCoords": [
        77,
        24.5
      ],
      "summary": "Arctic and Siberian subspecies migrate across the Himalayas to hunt waterfowl over Kashmir wetlands during winter."
    },
    "audio": "Recordings/Recordings/Baz.m4a"
  },
  {
    "no": 58,
    "english": "Chukar Partridge",
    "scientific": "Alectoris chukar",
    "kashmiri": "Chakor / Kak",
    "kashmiriScript": "چکور / کاک",
    "category": "Game Birds",
    "localImage": "images/58.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Chukarhuhn_Weltvogelpark_Walsrode_2010.jpg/960px-Chukarhuhn_Weltvogelpark_Walsrode_2010.jpg",
    "description": "A plump, sandy-brown upland game bird with a striking black necklace framing its white throat, barred flanks, and coral-red bill and legs, common on the dry hillsides bordering Pampore.",
    "wikipedia": "https://en.wikipedia.org/wiki/Chukar_partridge",
    "photographer": "Olaf Oliviero Riemer",
    "status": "Year-round Resident",
    "season": "All year (Zabarwan slopes)",
    "habitat": "Dry stony hillsides & karewa slopes near Pampore",
    "diet": "Seeds, shoots, bulbs & insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The chukar partridge, or simply chukar, is a Palearctic upland gamebird in the pheasant family Phasianidae. It has been considered to form a superspecies complex along with the rock partridge, Philby's partridge and Przevalski's partridge and treated in the past as conspecific particularly with the first. This partridge has well-marked black and white bars on the flanks and a black band running from the forehead across the eye down the head to form a necklace that encloses a white throat. Native to Asia, the species has been introduced into many other places and feral populations have established themselves in parts of North America, Malta and New Zealand. This bird can be found in parts of Middle East and temperate Asia.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Zabarwan Foothills & Pampore Karewas",
      "fromCoords": [
        75.05,
        34.05
      ],
      "toLabel": "Lower Slopes in Heavy Snow",
      "toCoords": [
        74.95,
        33.98
      ],
      "summary": "Resident covey bird of the dry rocky foothills bordering Pampore; moves slightly downslope only during deep winter snow."
    },
    "audio": "Recordings/Recordings/Chakor.m4a"
  },
  {
    "no": 59,
    "english": "Grey-headed Swamphen",
    "scientific": "Porphyrio poliocephalus",
    "kashmiri": "Van Tech / Kolaur",
    "kashmiriScript": "وَن ٹیٖچ / کولور",
    "category": "Waders, Crakes & Rails",
    "localImage": "images/59.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Grey-headed_swamphen_%28Porphyrio_poliocephalus%29_male.jpg/960px-Grey-headed_swamphen_%28Porphyrio_poliocephalus%29_male.jpg",
    "description": "A large, unmistakable marsh rail with brilliant purplish-blue plumage, a pale grey head, bright red frontal shield and bill, and long red legs used to climb reed stems.",
    "wikipedia": "https://en.wikipedia.org/wiki/Grey-headed_swamphen",
    "photographer": "Wikimedia Commons",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Dense Typha & Phragmites marsh edges",
    "diet": "Tender reed shoots, roots & aquatic buds",
    "iucn": "",
    "wikiExtract": "The grey-headed swamphen is a species of swamphen occurring from the Middle East and the Indian subcontinent to southern China and northern Thailand. It used to be considered a subspecies of the purple swamphen, but was elevated to full species status in 2015; today the purple swamphen is considered a superspecies and each of its six subspecies groups are designated full species.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Chatlam & Kashmir Wetlands",
      "fromCoords": [
        74.75,
        34.15
      ],
      "toLabel": "Local Marshes & Reedbeds",
      "toCoords": [
        74.93,
        34.02
      ],
      "summary": "Colorful resident breeder thriving among Chatlam's thick cattails and reedbeds throughout the year."
    },
    "audio": "Recordings/Recordings/Van tech.m4a"
  },
  {
    "no": 60,
    "english": "White-breasted Waterhen",
    "scientific": "Amaurornis phoenicurus",
    "kashmiri": "Wontech",
    "kashmiriScript": "وَن ٹیٖچ",
    "category": "Waders, Crakes & Rails",
    "localImage": "images/60.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Amaurornis_phoenicurus_-_Singapore_Botanic_Gardens.jpg/960px-Amaurornis_phoenicurus_-_Singapore_Botanic_Gardens.jpg",
    "description": "A dark slate-grey marsh bird with a crisp white face, throat, and breast, and rusty-red undertail feathers. Frequently flicks its upright tail along reed edges.",
    "wikipedia": "https://en.wikipedia.org/wiki/White-breasted_waterhen",
    "photographer": "JJ Harrison",
    "status": "Resident & Local Migrant",
    "season": "Year-round (Peak Mar–Oct)",
    "habitat": "Reed fringes, wet hedges & village ditches",
    "diet": "Marsh insects, snails, worms & seeds",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The white-breasted waterhen is a waterbird of the rail and crake family, Rallidae, that is widely distributed across South and Southeast Asia. They are dark slaty birds with a clean white face, breast and belly. They are somewhat bolder than most other rails and are often seen stepping slowly with their tail cocked upright in open marshes or even drains near busy roads. They are largely crepuscular in activity and during the breeding season, just after the first rains, make loud and repetitive croaking calls.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "North Indian Plains & Valley",
      "fromCoords": [
        75.8,
        31.2
      ],
      "toLabel": "Foothills & Valley Marshes",
      "toCoords": [
        74.9,
        33.9
      ],
      "summary": "Frequents dense reed-lined ditches bordering Chatlam; seasonal shifts occur toward warmer foothills during severe frost."
    },
    "audio": "Recordings/Recordings/Van tech.m4a"
  },
  {
    "no": 61,
    "english": "Green Sandpiper",
    "scientific": "Tringa ochropus",
    "kashmiri": "Tont Kon",
    "kashmiriScript": "ٹونٛٹ کوٚن",
    "category": "Shorebirds & Snipes",
    "localImage": "images/61.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Green_Sandpiper_%28Tringa_ochropus%29_%2854004981892%29_%28cropped%29.jpg/960px-Green_Sandpiper_%28Tringa_ochropus%29_%2854004981892%29_%28cropped%29.jpg",
    "description": "A dark-backed migratory shorebird with greenish-grey legs and a contrasting pure white rump and barred tail visible when flushed from muddy ditches and marsh pools.",
    "wikipedia": "https://en.wikipedia.org/wiki/Green_sandpiper",
    "photographer": "Birds of Gilgit-Baltistan from Aliabad, Hunza, Pakistan",
    "status": "Winter & Passage Migrant",
    "season": "Aug – Apr",
    "habitat": "Muddy ditches, marsh pools & stream edges",
    "diet": "Aquatic worms, water beetles & larvae",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The green sandpiper is a small wader (shorebird) of the Old World.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberian Taiga Wetlands",
      "fromCoords": [
        80,
        60
      ],
      "toLabel": "Indian Streams & Marshes",
      "toCoords": [
        78,
        21
      ],
      "summary": "Solitary shorebird breeding in northern Eurasian forests that migrates south in late summer to winter along Kashmir ditches."
    },
    "audio": "Recordings/Recordings/Tont kon.m4a"
  },
  {
    "no": 62,
    "english": "Brown-headed Gull",
    "scientific": "Chroicocephalus brunnicephalus",
    "kashmiri": "Kreend",
    "kashmiriScript": "کریٖنٛد",
    "category": "Gulls & Terns",
    "localImage": "images/62.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Brown-headed_Gull._in_breeding_plumage.jpg/960px-Brown-headed_Gull._in_breeding_plumage.jpg",
    "description": "A medium-sized high-altitude gull with pale grey wings tipped with black and white mirrors, red bill and legs, and a chocolate-brown hood in breeding plumage.",
    "wikipedia": "https://en.wikipedia.org/wiki/Brown-headed_gull",
    "photographer": "Mvshreeram",
    "status": "Passage & Winter Visitor",
    "season": "Oct – Nov & Mar – Apr",
    "habitat": "Open lake basins & flooded wetlands",
    "diet": "Small fish, insects & wetland scraps",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The brown-headed gull is a small gull which breeds in the high plateaus of central Asia from Tajikistan to Ordos in Inner Mongolia. It is migratory, wintering on the coasts and large inland lakes of the Indian subcontinent. As is the case with many gulls, was traditionally placed in the genus Larus.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Tibetan Plateau & Ladakh Lakes",
      "fromCoords": [
        83,
        33
      ],
      "toLabel": "Winters along Indian Coasts & Rivers",
      "toCoords": [
        74.5,
        19
      ],
      "summary": "Breeds on high Tibetan and Ladakh lakes in summer and migrates across the valley toward Indian coasts and large rivers."
    },
    "audio": "Recordings/Recordings/Kreend.m4a"
  },
  {
    "no": 63,
    "english": "Black-headed Gull",
    "scientific": "Chroicocephalus ridibundus",
    "kashmiri": "Krind",
    "kashmiriScript": "کرِنٛد",
    "category": "Gulls & Terns",
    "localImage": "images/63.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Chroicocephalus_ridibundus_%28summer%29.jpg/960px-Chroicocephalus_ridibundus_%28summer%29.jpg",
    "description": "A graceful winter gull showing a bright white leading wedge along its wingtips, dark red bill and legs, and a dark ear spot behind the eye in winter plumage.",
    "wikipedia": "https://en.wikipedia.org/wiki/Black-headed_gull",
    "photographer": "Hans Hillewaert",
    "status": "Winter Migrant & Passage Visitor",
    "season": "Oct – Mar",
    "habitat": "Open wetland water & flooded basins",
    "diet": "Small fish, worms & flying insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The black-headed gull is a small gull that breeds in much of the Palearctic in Europe and Asia, and also locally in smaller numbers in coastal eastern Canada. Most of the population is migratory and winters further south, but many also remain in the milder areas of northwestern Europe. It was formerly sometimes cited as \"common black-headed gull\" to distinguish it from \"great black-headed gull\".",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Southern Siberia",
      "fromCoords": [
        74,
        53
      ],
      "toLabel": "Indian Lakes & Coastal Estuaries",
      "toCoords": [
        76.5,
        22
      ],
      "summary": "Migrates south from Eurasian wetlands across the Himalayas to winter on Kashmir lakes and larger Indian reservoirs."
    },
    "audio": "Recordings/Recordings/Krind.m4a"
  },
  {
    "no": 64,
    "english": "Common Tern",
    "scientific": "Sterna hirundo",
    "kashmiri": "Kreu",
    "kashmiriScript": "کرؠو",
    "category": "Gulls & Terns",
    "localImage": "images/64.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/2014-05-18_Sterna_hirundo%2C_Killingworth_Lake%2C_Northumberland_04.jpg/960px-2014-05-18_Sterna_hirundo%2C_Killingworth_Lake%2C_Northumberland_04.jpg",
    "description": "A slim, buoyant waterbird with long pointed wings, deeply forked tail, black cap, and orange-red bill, diving cleanly from flight to catch surface fish.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_tern",
    "photographer": "MPF",
    "status": "Summer Breeder & Passage Migrant",
    "season": "Apr – Sep",
    "habitat": "Open water & gravel river islands",
    "diet": "Small surface fish & aquatic insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common tern is a seabird in the family Laridae. This bird has a circumpolar distribution, its four subspecies breeding in temperate and subarctic regions of Europe, Asia and North America. It is strongly migratory, wintering in coastal tropical and subtropical regions. Breeding adults have light grey upperparts, white to very light grey underparts, a black cap, orange-red legs, and a narrow pointed bill. Depending on the subspecies, the bill may be mostly red with a black tip or all black. There are several similar species, including the partly sympatric Arctic tern, which can be separated on plumage details, leg and bill colour, or vocalisations.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Indian Ocean Coasts & Arabia",
      "fromCoords": [
        66,
        20
      ],
      "toLabel": "Returns to Coasts in Autumn (Sep–Oct)",
      "toCoords": [
        72,
        17
      ],
      "summary": "Summer visitor to Kashmir and Ladakh river basins before undertaking long southward migrations to coastal waters for winter."
    },
    "audio": "Recordings/Recordings/Kreu.m4a"
  },
  {
    "no": 65,
    "english": "Pied Kingfisher",
    "scientific": "Ceryle rudis",
    "kashmiri": "Hora Kola Tonch / Safed Toonch",
    "kashmiriScript": "ہورٕ کولہٕ ٹونٛچ / سفید ٹونٛچ",
    "category": "Kingfishers",
    "localImage": "images/65.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Pied_kingfisher_%28Ceryle_rudis_leucomelanurus%29_male.jpg/960px-Pied_kingfisher_%28Ceryle_rudis_leucomelanurus%29_male.jpg",
    "description": "An unmistakable black-and-white kingfisher with a shaggy crest and dagger bill. Frequently hovers above open wetland pools before plunging vertically for fish.",
    "wikipedia": "https://en.wikipedia.org/wiki/Pied_kingfisher",
    "photographer": "Charles J. Sharp",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Open wetland basins & slow streams",
    "diet": "Fish caught by hovering plunge-dives",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The pied kingfisher is a species of water kingfisher widely distributed across Africa and Asia. Originally described by Carl Linnaeus in 1758, it has five recognised subspecies, and is the only member of the genus Ceryle. Its black-and white-plumage and crest, as well as its habit of hovering over clear lakes and rivers before diving for fish, make it distinctive. Males have a double band across the breast, while females have a single broken breast band. They are usually found in pairs or small family groups. When perched, they often bob their heads and flick up their tails.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley & Jhelum Basin",
      "fromCoords": [
        74.7,
        34.18
      ],
      "toLabel": "Ice-free Lakes & Rivers",
      "toCoords": [
        75.05,
        33.85
      ],
      "summary": "Distinctive black-and-white resident hovering tirelessly over Chatlam's open water pools and nearby Jhelum waterways."
    },
    "audio": "Recordings/Recordings/Safed toonch.m4a"
  },
  {
    "no": 66,
    "english": "Asian Koel",
    "scientific": "Eudynamys scolopaceus",
    "kashmiri": "Koyal",
    "kashmiriScript": "کوئل",
    "category": "Cuckoos & Owls",
    "localImage": "images/66.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Asian_koel.jpg/960px-Asian_koel.jpg",
    "description": "A slender, long-tailed cuckoo where the male is glossy bluish-black with ruby-red eyes and pale green bill, famed across Kashmir gardens for its ascending 'ku-oo' spring calls.",
    "wikipedia": "https://en.wikipedia.org/wiki/Asian_koel",
    "photographer": "Challiyan",
    "status": "Summer Breeding Visitor",
    "season": "Apr – Aug",
    "habitat": "Willow groves, orchards & village trees",
    "diet": "Fruits, figs, berries & caterpillars",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Asian koel is a member of the cuckoo family of birds, the Cuculidae. It is found in the Indian subcontinent, China, and Southeast Asia. It forms a superspecies with the closely related black-billed koels, and Pacific koels which are sometimes treated as subspecies. The Asian koel, like many of its related cuckoo kin, is a brood parasite that lays its eggs in the nests of crows and other hosts, who raise its young. They are unusual among the cuckoos in being largely frugivorous as adults. The name koel is echoic in origin with several language variants. The bird is a widely used symbol in Indian, Pakistani and Nepali poetry.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Northern & Central Indian Plains",
      "fromCoords": [
        77.5,
        25
      ],
      "toLabel": "Returns South to Indian Plains (Sep)",
      "toCoords": [
        77.5,
        22.5
      ],
      "summary": "Arrives in Kashmir Valley orchards and willow groves each spring with its rising song, returning to the plains before winter."
    },
    "audio": "Recordings/Recordings/Koyal.m4a"
  },
  {
    "no": 67,
    "english": "Barn Owl",
    "scientific": "Tyto alba",
    "kashmiri": "Raat Mogul",
    "kashmiriScript": "رات موگُل",
    "category": "Cuckoos & Owls",
    "localImage": "images/67.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/American_Barn_Owl_%28Tyto_furcata_guatemalae%29%2C_Orange_Walk.jpg/960px-American_Barn_Owl_%28Tyto_furcata_guatemalae%29%2C_Orange_Walk.jpg",
    "description": "A pale nocturnal owl with a characteristic heart-shaped white facial disc, golden-buff wings, and silent, buoyant flight while hunting rodents over fields at dusk.",
    "wikipedia": "https://en.wikipedia.org/wiki/Barn_owl",
    "photographer": "Charles J. Sharp",
    "status": "Year-round Resident",
    "season": "All year (Nocturnal)",
    "habitat": "Old buildings, willow hollows & saffron fields",
    "diet": "Field mice, voles & shrews hunted at night",
    "iucn": "",
    "wikiExtract": "The barn owls are owls in the genus Tyto, the most widely distributed genus of owls in the world. They are medium-sized owls with large heads and characteristic heart-shaped faces. They have long, strong legs with powerful talons. The term may be used to describe the whole family Tytonidae, which also includes the bay owls in the genus Phodilus.\nTyto is the largest genus of the Tytonidae and includes these species:Three species that are sometimes considered to be a single species known as barn owl or common barn owl:\nWestern barn owl T. alba in Europe, Africa, and West Asia\nAmerican barn owl T. furcata in the Americas\nEastern barn owl T. javanica in Southeast Asia and Australasia\nAndaman masked owl T. deroepstorffi endemic to the southern Andaman Islands\nNew Caledonian barn owl T. letocarti on the islands of New Caledonia in Melanesia, extinct\nRivero's barn owl T. riveroi in Cuba, extinct",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Pampore & Kashmir Valley",
      "fromCoords": [
        74.88,
        34.04
      ],
      "toLabel": "Local Farmlands & Marsh Edges",
      "toCoords": [
        74.95,
        34
      ],
      "summary": "Silent nocturnal resident patrolling Pampore agricultural fields and wetland embankments year-round for rodents."
    },
    "audio": "Recordings/Recordings/Raat mogul.m4a"
  },
  {
    "no": 68,
    "english": "Long-eared Owl",
    "scientific": "Asio otus",
    "kashmiri": "Raat Mogul",
    "kashmiriScript": "رات موگُل",
    "category": "Cuckoos & Owls",
    "localImage": "images/68.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Long-eared_Owl_-_Kisjuszallas_-_Hungary_S4E0920_%2815671750198%29.jpg/960px-Long-eared_Owl_-_Kisjuszallas_-_Hungary_S4E0920_%2815671750198%29.jpg",
    "description": "A slender woodland and marsh-edge owl with streaked buff-brown plumage, bright orange eyes, and prominent upright ear tufts, roosting quietly in willow thickets by day.",
    "wikipedia": "https://en.wikipedia.org/wiki/Long-eared_owl",
    "photographer": "Francesco Veronesi from Italy",
    "status": "Winter Visitor & Resident",
    "season": "Nov – Mar (Winter roosts)",
    "habitat": "Dense willow groves & conifers near fields",
    "diet": "Voles, mice & small roosting birds",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The long-eared owl, also known as the northern long-eared owl or informally as the lesser horned owl or cat owl, is a medium-sized typical owl with an extensive range. The genus name, Asio, is Latin for \"horned owl\", and the specific epithet, otus, is derived from Greek and refers to a small eared owl. It breeds in Europe and the Palearctic, as well as in North America.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Northern Eurasia",
      "fromCoords": [
        71,
        49
      ],
      "toLabel": "Returns North to Central Asia (Spring)",
      "toCoords": [
        78,
        50
      ],
      "summary": "Forms quiet daytime winter roosts in willow thickets around Kashmir wetlands, bolstered by arrivals from Central Asia."
    },
    "audio": "Recordings/Recordings/Raat mogul.m4a"
  },
  {
    "no": 69,
    "english": "European Bee-eater",
    "scientific": "Merops apiaster",
    "kashmiri": "Tuleri Kaw",
    "kashmiriScript": "تُلؠری کاو",
    "category": "Rollers, Bee-eaters & Hoopoes",
    "localImage": "images/69.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Bee-eater_%2819270331108%29.jpg/960px-Bee-eater_%2819270331108%29.jpg",
    "description": "A brilliantly colored summer visitor featuring a turquoise belly, golden-chestnut back, bright yellow throat, and black eye-stripe, hawking bees and dragonflies in graceful swoops.",
    "wikipedia": "https://en.wikipedia.org/wiki/European_bee-eater",
    "photographer": "Andy Morffew from Itchen Abbas, Hampshire, UK",
    "status": "Summer Breeding Visitor",
    "season": "May – Aug",
    "habitat": "Sandy karewa banks, open marsh edges & wires",
    "diet": "Bees, wasps, dragonflies & flying beetles",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The European bee-eater is a bird species in the bee-eater family, Meropidae. It has the largest range of any bee-eater species, breeding in southern and central Europe, northern and southern Africa, and western Asia. Except for the resident southern African population, the species is strongly migratory, wintering in tropical Africa. This species occurs as a spring overshoot north of its usual range, with occasional breeding in northern Europe.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "East & Southern Africa",
      "fromCoords": [
        34,
        -7
      ],
      "toLabel": "Returns to East & Southern Africa (Sep)",
      "toCoords": [
        39,
        -8.5
      ],
      "summary": "Colorful summer visitor flying across Iran and Arabia from Africa to nest in sandy karewa clay banks around Pampore."
    },
    "audio": "Recordings/Recordings/Tuleri kaw.m4a"
  },
  {
    "no": 70,
    "english": "European Roller",
    "scientific": "Coracias garrulus",
    "kashmiri": "Nila Krash",
    "kashmiriScript": "نیٖلہٕ کرؠش",
    "category": "Rollers, Bee-eaters & Hoopoes",
    "localImage": "images/70.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/European_Roller_%28Coracias_garrulus%29_%2816475688389%29.jpg/960px-European_Roller_%28Coracias_garrulus%29_%2816475688389%29.jpg",
    "description": "A vivid sky-blue bird with a warm chestnut mantle and deep ultramarine wing patches, often seen perched conspicuously on utility wires and dead willow branches.",
    "wikipedia": "https://en.wikipedia.org/wiki/European_roller",
    "photographer": "Wikimedia Commons",
    "status": "Summer Breeding Visitor",
    "season": "Apr – Aug",
    "habitat": "Open willow avenues, orchards & wires",
    "diet": "Large beetles, grasshoppers, crickets & lizards",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The European roller is the only member of the roller family Coraciidae breeding in Europe. Its range extends into the Maghreb, West Asia and Central Asia. It winters in southern Africa, primarily in dry wooded savanna and bushy plains. It occurs in a wide variety of habitats, but avoids treeless plains. It usually nests in tree holes.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Eastern & Southern Africa",
      "fromCoords": [
        37,
        -3
      ],
      "toLabel": "Returns to East Africa (Aug–Sep)",
      "toCoords": [
        42,
        -3.5
      ],
      "summary": "Migrates thousands of kilometers from East African savannas to breed in tree cavities across Kashmir Valley each summer."
    },
    "audio": "Recordings/Recordings/Nila krash.m4a"
  },
  {
    "no": 71,
    "english": "Eurasian Hoopoe",
    "scientific": "Upupa epops",
    "kashmiri": "Satut / Hud Hud",
    "kashmiriScript": "سَتُت / ہُد ہُد",
    "category": "Rollers, Bee-eaters & Hoopoes",
    "localImage": "images/71.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Israel._Eurasian_Hoopoe_%286497645007%29.jpg/960px-Israel._Eurasian_Hoopoe_%286497645007%29.jpg",
    "description": "An iconic cinnamon-pink bird with bold black-and-white barred wings, a long decurved probing bill, and an expressive fan-like crest celebrated in Kashmiri folklore.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_hoopoe",
    "photographer": "Wikimedia Commons",
    "status": "Summer Breeder & Local Migrant",
    "season": "Mar – Oct (Few winter in foothills)",
    "habitat": "Saffron fields, lawns, willow trunks & bunds",
    "diet": "Grubs, mole crickets & soil insect larvae",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common hoopoe or Eurasian hoopoe is the most widespread species of hoopoe. It is a distinctive cinnamon coloured bird with black and white wings, a tall erectile crest, a broad white band across a black tail, and a long narrow downcurved bill. Its call is a soft \"oop-oop-oop\".",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Peninsular & Central India",
      "fromCoords": [
        77,
        22
      ],
      "toLabel": "Returns South to Indian Plains (Oct)",
      "toCoords": [
        77.5,
        21
      ],
      "summary": "Widespread summer breeder probing Pampore saffron fields and wetland bunds; most retreat south to the Indian plains in autumn."
    },
    "audio": "Recordings/Recordings/Satut.m4a"
  },
  {
    "no": 72,
    "english": "Scaly-bellied Woodpecker",
    "scientific": "Picus squamatus",
    "kashmiri": "Koel Makots",
    "kashmiriScript": "کوئل مَکوژ",
    "category": "Woodpeckers",
    "localImage": "images/72.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Scaly-bellied_Woodpecker.jpg/960px-Scaly-bellied_Woodpecker.jpg",
    "description": "A large green woodpecker with pale scaly-patterned underparts, a bright crimson crown in males, and a yellow rump, foraging on mature willows and poplars.",
    "wikipedia": "https://en.wikipedia.org/wiki/Scaly-bellied_woodpecker",
    "photographer": "Mvshreeram",
    "status": "Resident & Altitudinal Migrant",
    "season": "Year-round (Valley in winter)",
    "habitat": "Mature willows, poplars & walnut groves",
    "diet": "Ants, wood-boring grubs & tree insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The scaly-bellied woodpecker is a species of bird in the family Picidae. It is found in the Indian subcontinent and adjoining regions, ranging across Afghanistan, Iran, India, Nepal, Pakistan, and Turkmenistan.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Himalayan Mid-Hills & Valley Woods",
      "fromCoords": [
        75.4,
        34.15
      ],
      "toLabel": "Valley Groves & Foothills (Winter)",
      "toCoords": [
        74.9,
        33.9
      ],
      "summary": "Resident Himalayan woodpecker that frequently moves down into valley poplar and willow groves during winter months."
    },
    "audio": "Recordings/Recordings/Koel makots.m4a"
  },
  {
    "no": 73,
    "english": "Oriental Skylark",
    "scientific": "Alauda gulgula",
    "kashmiri": "Dider",
    "kashmiriScript": "دِدَر",
    "category": "Larks, Swallows & Wagtails",
    "localImage": "images/73.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Oriental_Lark_%2849172375968%29.jpg/960px-Oriental_Lark_%2849172375968%29.jpg",
    "description": "A streaked sandy-brown grassland bird that rises vertically high above saffron fields and damp pastures while delivering a continuous, trilling aerial song.",
    "wikipedia": "https://en.wikipedia.org/wiki/Oriental_skylark",
    "photographer": "Hari K Patibanda",
    "status": "Resident & Local Migrant",
    "season": "Year-round",
    "habitat": "Open grasslands, wet meadows & saffron fields",
    "diet": "Seeds, tender shoots & grassland insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Oriental skylark is a species of skylark found in the Sino-Indian region and parts of central Asia. Like other skylarks, it is found in open grassland where it feeds on seeds and insects.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley Meadows",
      "fromCoords": [
        74.8,
        34.05
      ],
      "toLabel": "Lower Valley & Foothill Fields",
      "toCoords": [
        75.2,
        33.2
      ],
      "summary": "Common lark singing vertically above Pampore meadows and marshes; winter flocks move slightly south in heavy snow."
    },
    "audio": "Recordings/Recordings/Dider.m4a"
  },
  {
    "no": 74,
    "english": "Barn Swallow",
    "scientific": "Hirundo rustica",
    "kashmiri": "Katij",
    "kashmiriScript": "کٔتِج",
    "category": "Larks, Swallows & Wagtails",
    "localImage": "images/74.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Rauchschwalbe_Hirundo_rustica.jpg/960px-Rauchschwalbe_Hirundo_rustica.jpg",
    "description": "A sleek aerial insectivore with glossy steel-blue upperparts, rufous forehead and throat, and long forked tail streamers, skimming low over Chatlam water for insects.",
    "wikipedia": "https://en.wikipedia.org/wiki/Barn_swallow",
    "photographer": "Andreas Trepte",
    "status": "Summer Breeder & Passage Migrant",
    "season": "Mar – Oct",
    "habitat": "Skims low over Chatlam water & village eaves",
    "diet": "Midges, mosquitoes & flying insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The barn swallow is the most widespread species of swallow in the world, occurring on all continents, with vagrants reported even in Antarctica. It is a distinctive passerine bird with blue upperparts and a long, deeply forked tail. In Anglophone Europe, it is just called the swallow; in northern Europe, it is the only member of family Hirundinidae called a \"swallow\" rather than a \"martin\".",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Peninsular India & Southern Asia",
      "fromCoords": [
        78,
        14.5
      ],
      "toLabel": "Returns South to India & SE Asia (Oct)",
      "toCoords": [
        78.5,
        13
      ],
      "summary": "Arrives in Kashmir every March to nest under village eaves and forage over Chatlam's insect-rich waters before flying south."
    },
    "audio": "Recordings/Recordings/Katij.m4a"
  },
  {
    "no": 75,
    "english": "White Wagtail",
    "scientific": "Motacilla alba",
    "kashmiri": "Dobbai",
    "kashmiriScript": "دوبَے",
    "category": "Larks, Swallows & Wagtails",
    "localImage": "images/75.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/20180415_015_Winterswijk_Witte_kwikstaart_%2840785272624%29.jpg/960px-20180415_015_Winterswijk_Witte_kwikstaart_%2840785272624%29.jpg",
    "description": "A crisp black, white, and grey water-edge bird that trips briskly along mudflats and wetland banks while constantly bobbing its long tail up and down.",
    "wikipedia": "https://en.wikipedia.org/wiki/White_wagtail",
    "photographer": "Jac. Janssen from BAARLO LB, NL",
    "status": "Resident, Summer & Winter Migrant",
    "season": "Year-round (High numbers Mar–Oct)",
    "habitat": "Muddy banks, water edges & wet lawns",
    "diet": "Small flies, aquatic midges & beetles",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The white wagtail is a small passerine bird in the family Motacillidae, which also includes pipits and longclaws. The species breeds in the Palearctic zone in most of Europe and Asia and parts of North Africa; it also has a toehold in western Alaska as a scarce breeder. It is resident in the mildest parts of its range, but otherwise migrates to Africa. In total, there are between 9 and 11 subspecies of M. alba; in Ireland and Great Britain, the black-backed subspecies known as the pied wagtail predominates.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Kashmir & Central Asian Highlands",
      "fromCoords": [
        73,
        42
      ],
      "toLabel": "Indian Plains (Winter)",
      "toCoords": [
        77,
        26.5
      ],
      "summary": "Commonly seen tripping along Chatlam's muddy banks; northern populations migrate through Kashmir toward Indian plains for winter."
    },
    "audio": "Recordings/Recordings/Dobbai.m4a"
  },
  {
    "no": 76,
    "english": "Grey Wagtail",
    "scientific": "Motacilla cinerea",
    "kashmiri": "Khak Dubbai",
    "kashmiriScript": "خاک دوبَے",
    "category": "Larks, Swallows & Wagtails",
    "localImage": "images/76.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Gebirgsstelze_im_Geo-Naturpark_Bergstra%C3%9Fe-Odenwald.jpg/960px-Gebirgsstelze_im_Geo-Naturpark_Bergstra%C3%9Fe-Odenwald.jpg",
    "description": "A slender, very long-tailed wagtail with slate-grey upperparts, bright lemon-yellow undertail, and undulating flight along clear streams and wetland outflow channels.",
    "wikipedia": "https://en.wikipedia.org/wiki/Grey_wagtail",
    "photographer": "Wikimedia Commons",
    "status": "Summer Breeder & Altitudinal Migrant",
    "season": "Mar – Oct (Some winter along springs)",
    "habitat": "Spring outlets, streams & rocky marsh channels",
    "diet": "Aquatic insects & stream larvae",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The grey wagtail is a member of the wagtail family, Motacillidae, measuring around 18–19 cm overall length. The species looks somewhat similar to the yellow wagtail but has the yellow on its underside restricted to the throat and vent. Breeding males have a black throat. The species is widely distributed, with several populations breeding in Eurosiberia and migrating to tropical regions in Asia and Africa. The species is always associated with running water when breeding, although they may use man-made structures near streams for the nest. Outside the breeding season, they may also be seen around lakes, coasts and other watery habitats. Like other wagtails, they frequently wag their tail and fly low with undulations and they have a sharp call that is often given in flight.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Peninsular India & Foothills",
      "fromCoords": [
        77,
        21.5
      ],
      "toLabel": "Winters across Peninsular India",
      "toCoords": [
        77.5,
        19
      ],
      "summary": "Breeds along clear Kashmir hillside streams in summer and passes through Chatlam marshes on its way to Indian plains."
    },
    "audio": "Recordings/Recordings/Khak dubbai.m4a"
  },
  {
    "no": 77,
    "english": "Citrine Wagtail",
    "scientific": "Motacilla citreola",
    "kashmiri": "Ledor Dub-bai",
    "kashmiriScript": "لؠدَر دوبَے",
    "category": "Larks, Swallows & Wagtails",
    "localImage": "images/77.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Citrine_Wagtail_%28Motacilla_citreola%29_%2814343964296%29.jpg/960px-Citrine_Wagtail_%28Motacilla_citreola%29_%2814343964296%29.jpg",
    "description": "A striking marsh wagtail where breeding males display a vivid lemon-yellow head and underparts contrasted with a grey back and double white wingbars.",
    "wikipedia": "https://en.wikipedia.org/wiki/Citrine_wagtail",
    "photographer": "Ron Knight from Seaford, East Sussex, United Kingdom",
    "status": "Summer Breeder & Passage Migrant",
    "season": "Apr – Sep",
    "habitat": "Flooded sedges, wet pastures & marsh edges",
    "diet": "Marsh insects, midges & small larvae",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The citrine wagtail is a small songbird in the family Motacillidae.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Northern & Peninsular India",
      "fromCoords": [
        78,
        22
      ],
      "toLabel": "Returns South to Indian Wetlands (Sep–Oct)",
      "toCoords": [
        78.5,
        20
      ],
      "summary": "Arrives from Indian wetlands in spring to nest among damp marsh grasses across Kashmir and Ladakh, departing south in autumn."
    },
    "audio": "Recordings/Recordings/Ledor dubbai.m4a"
  },
  {
    "no": 78,
    "english": "White-cheeked Bulbul",
    "scientific": "Pycnonotus leucogenys",
    "kashmiri": "Bilbichur",
    "kashmiriScript": "بِلبِچُر",
    "category": "Bulbuls, Shrikes & Drongos",
    "localImage": "images/78.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Himalayan_bulbul_%28Pycnonotus_leucogenys%29_Cropped.jpg/960px-Himalayan_bulbul_%28Pycnonotus_leucogenys%29_Cropped.jpg",
    "description": "Kashmir's beloved familiar garden and wetland-edge songbird, easily recognized by its jaunty forward-curving brown crest, crisp white cheeks, and bright yellow vent.",
    "wikipedia": "https://en.wikipedia.org/wiki/Himalayan_bulbul",
    "photographer": "Creepanta",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Garden hedges, willow borders & orchards",
    "diet": "Berries, fruit blossoms, nectar & insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Himalayan bulbul, or white-cheeked bulbul, is a species of songbird in the bulbul family found in Central and South Asia.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley & Pampore",
      "fromCoords": [
        74.85,
        34.05
      ],
      "toLabel": "Local Gardens & Wetland Hedges",
      "toCoords": [
        74.95,
        34
      ],
      "summary": "Iconic cheerful year-round Kashmiri resident thriving in hedges, orchards, and shrub borders around Chatlam."
    },
    "audio": "Recordings/Recordings/Bilibichur.m4a"
  },
  {
    "no": 79,
    "english": "Red-vented Bulbul",
    "scientific": "Pycnonotus cafer",
    "kashmiri": "Bulbul",
    "kashmiriScript": "بُلبُل",
    "category": "Bulbuls, Shrikes & Drongos",
    "localImage": "images/79.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Red-vented_bulbul_-_Jamnagar_2023-11-13.jpg/960px-Red-vented_bulbul_-_Jamnagar_2023-11-13.jpg",
    "description": "A lively brown-and-black crested bulbul with a scaly back pattern, white rump, and bright crimson patch under the tail, active in hedgerows and shrubs.",
    "wikipedia": "https://en.wikipedia.org/wiki/Red-vented_bulbul",
    "photographer": "Mahmadanesh",
    "status": "Resident & Foothill Visitor",
    "season": "Year-round",
    "habitat": "Scrub, village orchards & hedgerows",
    "diet": "Berries, figs, flower buds & insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The red-vented bulbul is a member of the bulbul family of passerines. It is a resident breeder across South Asia extending east to Burma. It has been introduced in many other parts of the world and has established itself in Argentina, Tonga and Fiji, as well as parts of Samoa, USA and Cook Islands. It is included in the list of the world's 100 worst invasive alien species. In New Zealand they were the target of a successful extermination campaign in 1955, however they are still sporadically reported.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Lower Kashmir Valley & Foothills",
      "fromCoords": [
        75.1,
        33.6
      ],
      "toLabel": "Valley Scrub & Gardens",
      "toCoords": [
        74.93,
        34.02
      ],
      "summary": "Resident bulbul common across lower foothills and extending into valley hedgerows and farmland borders."
    },
    "audio": "Recordings/Recordings/Bulbul.m4a"
  },
  {
    "no": 80,
    "english": "Long-tailed Shrike",
    "scientific": "Lanius schach",
    "kashmiri": "Haarwatij",
    "kashmiriScript": "ہارؤتِج",
    "category": "Bulbuls, Shrikes & Drongos",
    "localImage": "images/80.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Long-tailed_Shrilke_0A2A3080.jpg/960px-Long-tailed_Shrilke_0A2A3080.jpg",
    "description": "A bold songbird predator with a black bandit mask, rufous back, and long graduated black tail, perching on reed tops and fence posts to ambush large insects.",
    "wikipedia": "https://en.wikipedia.org/wiki/Long-tailed_shrike",
    "photographer": "Wikimedia Commons",
    "status": "Summer Breeder & Resident",
    "season": "Mar – Oct (Some winter in valley)",
    "habitat": "Open bushes, reed perches & fence posts",
    "diet": "Large beetles, grasshoppers & small lizards",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The long-tailed shrike or rufous-backed shrike is a member of the bird family Laniidae, the shrikes. They are found widely distributed across Asia and there are variations in plumage across the range. The species ranges across much of Asia, both on the mainland and the eastern archipelagos. The eastern or Himalayan subspecies, L. s. tricolor, is sometimes called the black-headed shrike. Although there are considerable differences in plumage among the subspecies, they all have a long and narrow black tail, have a black mask and forehead, rufous rump and flanks and a small white patch on the shoulder. It is considered to form a superspecies with the grey-backed shrike which breeds on the Tibetan Plateau.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "North Indian Plains & Foothills",
      "fromCoords": [
        76.5,
        29.5
      ],
      "toLabel": "Foothills & Plains in Severe Winter",
      "toCoords": [
        76,
        31
      ],
      "summary": "Alert predator perching visibly on shrubs and reeds around Chatlam; some individuals shift to warmer plains in winter."
    },
    "audio": "Recordings/Recordings/Haar watij.m4a"
  },
  {
    "no": 81,
    "english": "Eurasian Golden Oriole",
    "scientific": "Oriolus oriolus",
    "kashmiri": "Posh Nool",
    "kashmiriScript": "پوش نوٗل",
    "category": "Bulbuls, Shrikes & Drongos",
    "localImage": "images/81.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Rigogolo-%28Oriolus_oriolus%29_Lazio%2C_isola_di_Ventotene_%28LT%29_19.4.2024_%28cropped%29.png/960px-Rigogolo-%28Oriolus_oriolus%29_Lazio%2C_isola_di_Ventotene_%28LT%29_19.4.2024_%28cropped%29.png",
    "description": "A luminous golden-yellow summer bird with jet-black wings and a pink bill, famous for its rich fluting whistle echoing from tall poplar and willow canopies.",
    "wikipedia": "https://en.wikipedia.org/wiki/Eurasian_golden_oriole",
    "photographer": "Apatura1955",
    "status": "Summer Breeding Visitor",
    "season": "May – Aug",
    "habitat": "Tall willows, walnut & poplar canopies",
    "diet": "Ripening mulberries, figs & caterpillars",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Eurasian golden oriole, also known as the common golden oriole, is a species of passerine bird, measuring approximately 24cm in length with a wingspan of 44-45cm, and the only Old World oriole breeding in Northern Hemisphere temperate regions. It is a summer migrant in Europe and the Palearctic and spends the winter season in central and southern Africa.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Peninsular India",
      "fromCoords": [
        77.5,
        18
      ],
      "toLabel": "Returns South to Peninsular India (Sep)",
      "toCoords": [
        77.5,
        16.5
      ],
      "summary": "Bright golden summer visitor flying north from Peninsular India to breed in leafy Kashmir tree canopies."
    },
    "audio": "Recordings/Recordings/Posh nool.m4a"
  },
  {
    "no": 82,
    "english": "Ashy Drongo",
    "scientific": "Dicrurus leucophaeus",
    "kashmiri": "Gankots / Telakots",
    "kashmiriScript": "گَنکوژ / تیٖلٕکوژ",
    "category": "Bulbuls, Shrikes & Drongos",
    "localImage": "images/82.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Ashy_drongo_in_Latpanchar_April_2024_by_Tisha_Mukherjee_01.jpg/960px-Ashy_drongo_in_Latpanchar_April_2024_by_Tisha_Mukherjee_01.jpg",
    "description": "A sleek slate-grey woodland and marsh-edge bird with ruby-red eyes and a deeply forked tail, sallying gracefully from high perches to catch flying insects.",
    "wikipedia": "https://en.wikipedia.org/wiki/Ashy_drongo",
    "photographer": "Tisha Mukherjee",
    "status": "Summer Breeding Visitor",
    "season": "Apr – Sep",
    "habitat": "Wooded valley groves & poplar lines",
    "diet": "Flying insects, bees & dragonflies",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The ashy drongo is a species of bird in the drongo family Dicruridae. It is found widely distributed across eastern and Southeast Asia, with several populations that vary in the shade of grey, migration patterns and in the size or presence of white patches around the eye.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Indian Plains & Himalayan Foothills",
      "fromCoords": [
        78,
        23
      ],
      "toLabel": "Returns South to Indian Plains (Oct)",
      "toCoords": [
        78,
        21
      ],
      "summary": "Arrives in Kashmir every April from Indian plains woodlands, perching gracefully on tall valley trees before autumn departure."
    },
    "audio": "Recordings/Recordings/Gankots.m4a"
  },
  {
    "no": 83,
    "english": "Black Drongo",
    "scientific": "Dicrurus macrocercus",
    "kashmiri": "Telakots",
    "kashmiriScript": "تیٖلٕکوژ",
    "category": "Bulbuls, Shrikes & Drongos",
    "localImage": "images/83.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Bdrongo-Sandeep1.jpg/960px-Bdrongo-Sandeep1.jpg",
    "description": "A fearless glossy-black bird with a long, deeply forked tail, often seen perched on reeds or wires and chasing away much larger crows and raptors.",
    "wikipedia": "https://en.wikipedia.org/wiki/Black_drongo",
    "photographer": "Swardeepak",
    "status": "Resident & Summer Visitor",
    "season": "Apr – Oct (More scarce mid-winter)",
    "habitat": "Open marsh perimeters, wires & field trees",
    "diet": "Locusts, grasshoppers, beetles & wasps",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The  black drongo is a small Asian passerine bird of the drongo family Dicruridae. It is a common resident breeder in much of tropical southern Asia from southwest Iran through Pakistan, India, Bangladesh and Sri Lanka east to southern China and Indonesia and accidental visitor of Japan. It is an all black bird with a distinctive forked tail and measures 28 cm (11 in) in length. It feeds on insects, and is common in open agricultural areas and light forest throughout its range, perching conspicuously on a bare perch or along power or telephone lines.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Plains of Punjab & North India",
      "fromCoords": [
        75.8,
        30.8
      ],
      "toLabel": "Returns to Plains in Winter Frost",
      "toCoords": [
        76.2,
        29
      ],
      "summary": "Fearless sentinel of open field borders around Chatlam; moves to warmer plains when valley insect life drops in winter."
    },
    "audio": "Recordings/Recordings/Telekots.m4a"
  },
  {
    "no": 84,
    "english": "Common Starling",
    "scientific": "Sturnus vulgaris",
    "kashmiri": "Tsini Hangur",
    "kashmiriScript": "ژِنہِ ہانگُر",
    "category": "Starlings, Mynas & Crows",
    "localImage": "images/84.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Common_starling_%28Sturnus_vulgaris%29_breeding_male_Marken.jpg/960px-Common_starling_%28Sturnus_vulgaris%29_breeding_male_Marken.jpg",
    "description": "An iridescent dark bird spangled with crisp white and buff spots in winter, gathering in lively whistling flocks across damp meadows and orchards.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_starling",
    "photographer": "Wikimedia Commons",
    "status": "Winter & Passage Migrant",
    "season": "Oct – Mar (Also breeds regionally)",
    "habitat": "Damp pastures, orchards & marsh margins",
    "diet": "Soil grubs, insects, berries & fruit",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common starling, also known simply as the starling in Great Britain and Ireland, and as the European starling in North America, is a medium-sized passerine bird in the starling family, Sturnidae. It is about 20 cm (8 in) long and has glossy black plumage with a metallic sheen, which is speckled with white at some times of the year. The legs are pink and the bill is black in winter and yellow in summer; young birds have browner plumage than the adults. Its gift for mimicry has been noted in literature including the Mabinogion and the works of Pliny the Elder and William Shakespeare.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Southern Russia",
      "fromCoords": [
        69,
        48
      ],
      "toLabel": "North Indian Pastures & Plains",
      "toCoords": [
        76.5,
        28.5
      ],
      "summary": "Gathers in large swirling winter flocks across Pampore fields and roosts in Chatlam reeds before flying back north."
    },
    "audio": "Recordings/Recordings/Tsini hangur.m4a"
  },
  {
    "no": 85,
    "english": "Common Myna",
    "scientific": "Acridotheres tristis",
    "kashmiri": "Her",
    "kashmiriScript": "ہؠر",
    "category": "Starlings, Mynas & Crows",
    "localImage": "images/85.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Acridotheres_tristis00.jpg/960px-Acridotheres_tristis00.jpg",
    "description": "A vocal, familiar brown bird with a dark hooded head, bright yellow eye-patch and bill, and broad white wing patches flashing cleanly in flight.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_myna",
    "photographer": "Gerrie van Vuuren",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Fields, orchards, villages & wetland paths",
    "diet": "Insects, grains, fruits & earthworms",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common myna or Indian myna, sometimes spelled mynah, is a bird in the family Sturnidae, native to Asia. An omnivorous open woodland bird with a strong territorial instinct, the common myna has adapted extremely well to urban environments.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley & Pampore",
      "fromCoords": [
        74.85,
        34.05
      ],
      "toLabel": "Local Farmlands & Settlements",
      "toCoords": [
        74.95,
        33.98
      ],
      "summary": "Adaptable, noisy resident thriving across all villages, orchards, and meadow borders surrounding Chatlam."
    },
    "audio": "Recordings/Recordings/Haer.m4a"
  },
  {
    "no": 86,
    "english": "House Crow",
    "scientific": "Corvus splendens",
    "kashmiri": "Kaw",
    "kashmiriScript": "کاو",
    "category": "Starlings, Mynas & Crows",
    "localImage": "images/86.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Corvus_splendens.jpg/960px-Corvus_splendens.jpg",
    "description": "A clever, adaptable grey-necked black crow common throughout Kashmiri towns, willow groves, and wetland borders.",
    "wikipedia": "https://en.wikipedia.org/wiki/House_crow",
    "photographer": "Pkspks",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Villages, willow trees & wetland edges",
    "diet": "Omnivorous: grains, insects, scraps & eggs",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The house crow, also known as the Indian, greynecked, Ceylon or Colombo crow, is a common bird of the crow family that is of Asian origin but now found in many parts of the world, where they arrived assisted by shipping. It is between the jackdaw and the carrion crow in size but is slimmer than either. The forehead, crown, throat and upper breast are a richly glossed black, whilst the neck and breast are a lighter grey-brown in colour. The wings, tail and legs are black. There are regional variations in the thickness of the bill and the depth of colour in areas of the plumage.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley",
      "fromCoords": [
        74.8,
        34.08
      ],
      "toLabel": "Local Settlements & Fields",
      "toCoords": [
        74.96,
        33.98
      ],
      "summary": "Abundant year-round resident closely associated with human settlements, willow roosts, and agricultural edges."
    },
    "audio": "Recordings/Recordings/Kav.m4a"
  },
  {
    "no": 87,
    "english": "Western Jackdaw",
    "scientific": "Coloeus monedula",
    "kashmiri": "Kavin",
    "kashmiriScript": "کاوِن",
    "category": "Starlings, Mynas & Crows",
    "localImage": "images/87.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Nordic_jackdaw_%2852563242448%29.jpg/960px-Nordic_jackdaw_%2852563242448%29.jpg",
    "description": "A smaller, compact crow with a silvery-grey nape, pale piercing eyes, and crisp 'kyaw' calls, frequently wheeling in social flocks over valley fields.",
    "wikipedia": "https://en.wikipedia.org/wiki/Western_jackdaw",
    "photographer": "hedera.baltica from Wrocław, Poland",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Open pastures, karewas & hollow old trees",
    "diet": "Insects, snails, weed seeds & waste grain",
    "iucn": "",
    "wikiExtract": "The western jackdaw, also known as the Eurasian jackdaw, the European jackdaw, or simply the jackdaw, is a passerine bird in the crow family. It is found across Europe, western Asia and western North Africa; it is mostly resident, although northern and eastern populations migrate south in the winter. Four subspecies are recognised, which differ mainly in the darker or paler greyscale of the plumage on the head and nape. Linnaeus first described it formally, giving it the name Corvus monedula. The common name derives from the word jack, denoting \"small\", and daw, a less common synonym for \"jackdaw\", and the native English name for the bird.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley & Karewas",
      "fromCoords": [
        74.75,
        34.12
      ],
      "toLabel": "Local Agricultural Plains",
      "toCoords": [
        75.1,
        33.85
      ],
      "summary": "Social Kashmiri corvid nesting in old tree hollows and cliffs, foraging in noisy flocks across Pampore fields."
    },
    "audio": "Recordings/Recordings/Kavin.m4a"
  },
  {
    "no": 88,
    "english": "Cinereous Tit",
    "scientific": "Parus cinereus",
    "kashmiri": "Ranga Tsar",
    "kashmiriScript": "رَنٛگہٕ ژَر",
    "category": "Tits, Warblers & Flycatchers",
    "localImage": "images/88.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Cinereous_tit_%28Parus_cinereus%29_Photograph_by_Shantanu_Kuveskar.jpg/960px-Cinereous_tit_%28Parus_cinereus%29_Photograph_by_Shantanu_Kuveskar.jpg",
    "description": "An energetic little songbird with a glossy black cap, white cheeks, grey back, and a bold black stripe running down the center of its pale belly.",
    "wikipedia": "https://en.wikipedia.org/wiki/Cinereous_tit",
    "photographer": "Shantanu Kuveskar",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Willow groves, orchards & garden trees",
    "diet": "Caterpillars, aphids, spiders & tree buds",
    "iucn": "",
    "wikiExtract": "The cinereous tit or Asian tit is a species of bird in the tit family Paridae. This species is made up of several populations that were earlier treated as subspecies of the great tit. These birds are grey backed with white undersides. The great tit in the new sense is distinguishable by the greenish-back and yellowish underside. The distribution of this species extends from parts of West Asia across South Asia and into Southeast Asia. The Japanese tit was formerly treated as a separate species but is now grouped together with the cinereous tit.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Valley Groves",
      "fromCoords": [
        74.85,
        34.06
      ],
      "toLabel": "Local Orchards & Hedgerows",
      "toCoords": [
        74.96,
        33.96
      ],
      "summary": "Active little canopy feeder staying year-round in willows, fruit orchards, and gardens bordering Chatlam."
    },
    "audio": "Recordings/Recordings/Ranga tsar.m4a"
  },
  {
    "no": 89,
    "english": "Streaked Laughingthrush",
    "scientific": "Trochalopteron lineatum",
    "kashmiri": "Sheena-pi-pin",
    "kashmiriScript": "شیٖنہٕ پِپِن",
    "category": "Tits, Warblers & Flycatchers",
    "localImage": "images/89.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Dancing_Streaked_Laughingthrush.jpg/960px-Dancing_Streaked_Laughingthrush.jpg",
    "description": "A lively rufous-brown shrubland bird with fine pale streaking and rusty ear patches, hopping energetically through thickets while calling in cheerful whistles.",
    "wikipedia": "https://en.wikipedia.org/wiki/Streaked_laughingthrush",
    "photographer": "Wikimedia Commons",
    "status": "Resident & Altitudinal Mover",
    "season": "Year-round (Common in valley winter)",
    "habitat": "Dense shrubby thickets, willow hedges & brambles",
    "diet": "Insects, berries & seeds from leaf litter",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The streaked laughingthrush is a species of bird in the family Leiothrichidae.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Zabarwan Foothills & Scrub",
      "fromCoords": [
        75.2,
        34.1
      ],
      "toLabel": "Valley Hedges & Village Scrub",
      "toCoords": [
        74.92,
        34
      ],
      "summary": "Commonly descends from snow-covered hill scrub into sheltered willow thickets and village hedges during winter."
    },
    "audio": "Recordings/Recordings/Sheena pipin.m4a"
  },
  {
    "no": 90,
    "english": "Clamorous Reed Warbler",
    "scientific": "Acrocephalus stentoreus",
    "kashmiri": "Kurkoch",
    "kashmiriScript": "کُرکوچ",
    "category": "Tits, Warblers & Flycatchers",
    "localImage": "images/90.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Clamorous_Reed_Warbler_in_Baruipur_December_2023_by_Tisha_Mukherjee_01.jpg/960px-Clamorous_Reed_Warbler_in_Baruipur_December_2023_by_Tisha_Mukherjee_01.jpg",
    "description": "A plain olive-brown warbler with a pale throat and strong pointed bill that weaves expertly through dense Chatlam reedbeds, singing loud rhythmic phrases.",
    "wikipedia": "https://en.wikipedia.org/wiki/Clamorous_reed_warbler",
    "photographer": "Tisha Mukherjee",
    "status": "Summer Breeder (Reedbeds)",
    "season": "Apr – Sep",
    "habitat": "Tall Phragmites & Typha reedbeds",
    "diet": "Marsh insects, spiders & reed larvae",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The clamorous reed warbler is an Old World warbler in the genus Acrocephalus. It breeds from Egypt eastwards through Pakistan, Afghanistan and northernmost India to south China and southeast Asia. A. s. meridionalis is an endemic race in Sri Lanka.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Peninsular & Central Indian Marshes",
      "fromCoords": [
        78,
        20.5
      ],
      "toLabel": "Returns South to Indian Wetlands (Sep)",
      "toCoords": [
        78,
        18.5
      ],
      "summary": "Classic reedbed specialist arriving in spring to nest among Chatlam's tallest reeds and migrating south for winter."
    },
    "audio": "Recordings/Recordings/Kurkoch.m4a"
  },
  {
    "no": 91,
    "english": "Common Chiffchaff",
    "scientific": "Phylloscopus collybita",
    "kashmiri": "Viri Tiriv",
    "kashmiriScript": "ویٖرِ تِرِو",
    "category": "Tits, Warblers & Flycatchers",
    "localImage": "images/91.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Common_Chiffchaff_2025_04_04_01.jpg/960px-Common_Chiffchaff_2025_04_04_01.jpg",
    "description": "A tiny olive-brown leaf warbler with dark legs and a faint pale eyebrow that flicks its wings while gleaning insects among wetland willows and reed edges.",
    "wikipedia": "https://en.wikipedia.org/wiki/Common_chiffchaff",
    "photographer": "Wikimedia Commons",
    "status": "Winter & Passage Migrant",
    "season": "Oct – Apr",
    "habitat": "Willow shrubs, reed margins & hedges",
    "diet": "Aphids, midges & tiny leaf insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The common chiffchaff, or simply the chiffchaff, is a common and widespread leaf warbler which breeds in open woodlands throughout northern and temperate Europe and the Palearctic.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberia & Central Asian Forests",
      "fromCoords": [
        79,
        57
      ],
      "toLabel": "North Indian Scrub & Plains",
      "toCoords": [
        77,
        26
      ],
      "summary": "Tiny hardy leaf warbler migrating from Eurasian taiga forests to forage along sunlit winter willow edges."
    },
    "audio": "Recordings/Recordings/Viri tiriv.m4a"
  },
  {
    "no": 92,
    "english": "Indian Paradise Flycatcher",
    "scientific": "Terpsiphone paradisi",
    "kashmiri": "Phambasir / Rang Bulbul",
    "kashmiriScript": "فَمبہٕ سِر / رَنٛگ بُلبُل",
    "category": "Tits, Warblers & Flycatchers",
    "localImage": "images/92.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Indian_paradise_flycatcher_%282018%29.jpg/960px-Indian_paradise_flycatcher_%282018%29.jpg",
    "description": "A graceful crested flycatcher where adult males sport either bright rufous or silky snow-white plumage with extraordinarily long trailing tail ribbons.",
    "wikipedia": "https://en.wikipedia.org/wiki/Indian_paradise_flycatcher",
    "photographer": "Drashokk",
    "status": "Summer Breeding Visitor",
    "season": "Apr – Sep",
    "habitat": "Shady willow groves, fruit orchards & woods",
    "diet": "Flying moths, flies & woodland insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Indian paradise flycatcher is a medium-sized passerine bird in the monarch flycatcher family, Monarchidae. As the global population is considered stable, it has been listed as Least Concern on the IUCN Red List since 2004. It is native to the Indian subcontinent, with resident and breeding populations in most of Bangladesh, India and Sri Lanka, as well as parts of Afghanistan, Bhutan, China, Myanmar, Nepal, Pakistan, Tajikistan and Turkmenistan.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Peninsular & Southern India",
      "fromCoords": [
        77.5,
        15.5
      ],
      "toLabel": "Returns South to Indian Forests (Sep)",
      "toCoords": [
        77.5,
        14
      ],
      "summary": "Graceful ribbon-tailed summer guest arriving from southern India to breed in shady Kashmir groves."
    },
    "audio": "Recordings/Recordings/Phambasir.m4a"
  },
  {
    "no": 93,
    "english": "Oriental Magpie-Robin",
    "scientific": "Copsychus saularis",
    "kashmiri": "Dhyal",
    "kashmiriScript": "دھیال",
    "category": "Chats, Redstarts & Thrushes",
    "localImage": "images/93.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Oriental_magpie-robin_%28Copsychus_saularis_ceylonensis%29_male.jpg/960px-Oriental_magpie-robin_%28Copsychus_saularis_ceylonensis%29_male.jpg",
    "description": "A smart black-and-white songbird that carries its tail cocked upright over its back while delivering clear, varied whistles from shady garden shrubs.",
    "wikipedia": "https://en.wikipedia.org/wiki/Oriental_magpie-robin",
    "photographer": "Charles J. Sharp",
    "status": "Resident & Local Migrant",
    "season": "Year-round",
    "habitat": "Gardens, willow edges & damp undergrowth",
    "diet": "Insects, ants, earthworms & berries",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Oriental magpie-robin is a small passerine bird that was formerly classed as a member of the thrush family Turdidae, but now considered an Old World flycatcher. The males are distinctive black and white birds with a long tail that is held upright as they forage on the ground or perch conspicuously. Occurring across most of the Indian subcontinent and parts of Southeast Asia, they are common birds in urban gardens as well as forests. They are particularly well known for their songs and are popular as cagebirds.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Foothills & Valley Gardens",
      "fromCoords": [
        75,
        33.8
      ],
      "toLabel": "Lower Valleys in Severe Winter",
      "toCoords": [
        75.1,
        33.1
      ],
      "summary": "Sweet-voiced garden and marsh-edge bird resident in the lower valley and foothills around Pampore."
    },
    "audio": "Recordings/Recordings/Dhyal.m4a"
  },
  {
    "no": 94,
    "english": "Siberian Stonechat",
    "scientific": "Saxicola maurus",
    "kashmiri": "Dofa Tiriv",
    "kashmiriScript": "دوفہٕ تِرِو",
    "category": "Chats, Redstarts & Thrushes",
    "localImage": "images/94.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Siberian_stonechat_at_Mukkumath%2C_Uttarakhand%2C_India.jpg/960px-Siberian_stonechat_at_Mukkumath%2C_Uttarakhand%2C_India.jpg",
    "description": "A small perch-and-pounce chat of open marsh grass and mustard fields. Breeding males have a black head, crisp white collar, and warm orange breast.",
    "wikipedia": "https://en.wikipedia.org/wiki/Siberian_stonechat",
    "photographer": "Koushik Ranjan Das",
    "status": "Summer Breeder & Passage Migrant",
    "season": "Mar – Oct",
    "habitat": "Open reed tops, mustard & saffron fields",
    "diet": "Beetles, caterpillars & flying insects",
    "iucn": "",
    "wikiExtract": "The Siberian stonechat or Asian stonechat is a recently validated species of the Old World flycatcher family (Muscicapidae). Like the other thrush-like flycatchers, it was often placed in the Turdidae in the past. It breeds in the East Palearctic including in easternmost Europe and winters in the Old World tropics.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Central Asia & Kashmir Uplands",
      "fromCoords": [
        72,
        44
      ],
      "toLabel": "Winters across Indian Plains",
      "toCoords": [
        78,
        22
      ],
      "summary": "Passes through Chatlam fields in large numbers during spring and autumn between upland breeding grounds and Indian plains."
    },
    "audio": "Recordings/Recordings/Dofa tiriv.m4a"
  },
  {
    "no": 95,
    "english": "White-capped Redstart",
    "scientific": "Phoenicurus leucocephalus",
    "kashmiri": "Chets Tal",
    "kashmiriScript": "چیژ تال",
    "category": "Chats, Redstarts & Thrushes",
    "localImage": "images/95.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Chaimarrornis_leucocephalus_-_Doi_Inthanon.jpg/960px-Chaimarrornis_leucocephalus_-_Doi_Inthanon.jpg",
    "description": "A striking black and chestnut stream bird crowned with a gleaming snow-white cap, bobbing and flashing its rufous tail on wet boulders and culverts.",
    "wikipedia": "https://en.wikipedia.org/wiki/White-capped_redstart",
    "photographer": "Wikimedia Commons",
    "status": "Resident & Altitudinal Migrant",
    "season": "Oct – Mar in Valley (Breeds mountain streams)",
    "habitat": "Mountain streams, culverts & marsh outlets",
    "diet": "Aquatic insects & flying river flies",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The white-capped redstart or white-capped water redstart is a species of passerine bird in the Old World flycatcher family Muscicapidae. An altitudinal migrant, they spend their summers breeding in the Himalayas, China and adjoining regions, and winter at lower altitudes in mostly the same range. They are coloured black, with red underparts and white crowns atop their heads.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "High Himalayan & Lidder Streams",
      "fromCoords": [
        75.5,
        34.25
      ],
      "toLabel": "Valley Channels & Foothill Rivers",
      "toCoords": [
        75,
        33.2
      ],
      "summary": "Summer breeder along cold alpine torrents that moves down to valley streams and foothill channels in winter."
    },
    "audio": "Recordings/Recordings/Chets tal.m4a"
  },
  {
    "no": 96,
    "english": "Plumbeous Water Redstart",
    "scientific": "Phoenicurus fuliginosus",
    "kashmiri": "Kola Tiriv",
    "kashmiriScript": "کولہٕ تِرِو",
    "category": "Chats, Redstarts & Thrushes",
    "localImage": "images/96.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Rhyacornis_fuliginosus_-_Doi_Inthanon.jpg/960px-Rhyacornis_fuliginosus_-_Doi_Inthanon.jpg",
    "description": "A slate-blue streamside chat where the male has a glowing rust-red tail constantly fanned and quivered while darting over flowing channels.",
    "wikipedia": "https://en.wikipedia.org/wiki/Plumbeous_water_redstart",
    "photographer": "JJ Harrison",
    "status": "Resident & Altitudinal Migrant",
    "season": "Oct – Mar in Valley (Breeds upland streams)",
    "habitat": "Flowing channels, weirs & stream boulders",
    "diet": "Caddisflies, midges & aquatic insects",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The plumbeous water redstart is a passerine bird in the Old World flycatcher family Muscicapidae. It is found in South Asia, Southeast Asia and China. Males are slate blue in colour, while females are grey. The bird's common name refers to its colour which resembles lead. They tend to live near fast-moving streams and rivers.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Upland Himalayan Streams",
      "fromCoords": [
        75.45,
        34.22
      ],
      "toLabel": "Valley Streams & Foothills",
      "toCoords": [
        75.05,
        33.25
      ],
      "summary": "Descends from mountain tributaries during winter freeze to forage beside valley springs and flowing channels."
    },
    "audio": "Recordings/Recordings/Kola tiriv.m4a"
  },
  {
    "no": 97,
    "english": "Bluethroat",
    "scientific": "Luscinia svecica",
    "kashmiri": "Nyul Hot",
    "kashmiriScript": "نیُٛل ہوٚت",
    "category": "Chats, Redstarts & Thrushes",
    "localImage": "images/97.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Bluethroat_%28Luscinia_svecica_svecica%29_male_Oppdal.jpg/960px-Bluethroat_%28Luscinia_svecica_svecica%29_male_Oppdal.jpg",
    "description": "A secretive reed-margin chat with a bold pale eyebrow and rusty tail bases; breeding males display a vivid cobalt-blue throat bib bordered in black and chestnut.",
    "wikipedia": "https://en.wikipedia.org/wiki/Bluethroat",
    "photographer": "Wikimedia Commons",
    "status": "Passage & Winter Migrant",
    "season": "Sep – Nov & Mar – Apr",
    "habitat": "Dense reed bases & marshy scrub",
    "diet": "Insects, larvae & small marsh seeds",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The bluethroat is a small passerine bird in the Old World flycatcher family. It is a migratory insectivorous species breeding in wet birch wood or bushy swamp in Europe and across the Palearctic with a foothold in western Alaska. It nests in tussocks or low in dense bushes. It winters in the Iberian Peninsula, the northern half of Africa, and in southern Asia. The bluethroat, and similar small European flycatchers, are often called chats.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberia, Central Asia & Ladakh",
      "fromCoords": [
        79,
        56
      ],
      "toLabel": "Winters across Plains of India",
      "toCoords": [
        77.5,
        23
      ],
      "summary": "Skulks quietly at the base of Chatlam's reeds during migration between Ladakh/Siberian breeding habitats and the Indian plains."
    },
    "audio": "Recordings/Recordings/Nyul hot.m4a"
  },
  {
    "no": 98,
    "english": "Blue Whistling Thrush",
    "scientific": "Myophonus caeruleus",
    "kashmiri": "Hazar Dastan / Kava Kunur",
    "kashmiriScript": "ہزار داستان / کاوٕ کُنُر",
    "category": "Chats, Redstarts & Thrushes",
    "localImage": "images/98.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Blue_Whistling_Thrush_Thailand.jpg/960px-Blue_Whistling_Thrush_Thailand.jpg",
    "description": "A large deep-violet thrush speckled with spangled blue spots and a yellow bill, renowned across Kashmir for its rich, human-like whistling song at dawn.",
    "wikipedia": "https://en.wikipedia.org/wiki/Chinese_whistling_thrush",
    "photographer": "Wikimedia Commons",
    "status": "Resident & Altitudinal Migrant",
    "season": "Year-round (Valleys in winter)",
    "habitat": "Shaded springs, wetland culverts & groves",
    "diet": "Snails, crabs, insects, earthworms & berries",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The Chinese whistling thrush is a bird in the Old World flycatchers family Muscicapidae that breeds in central and eastern China. It was formerly treated as being conspecific with the yellow-billed whistling thrush and together they were known as the blue whistling thrush. It is known for its loud human-like whistling song at dawn and dusk. Like others in the genus, they feed on the ground, often along streams and in damp places, foraging for snails, crabs, insects, and fruit.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Himalayan Mountain Gorges",
      "fromCoords": [
        75.5,
        34.2
      ],
      "toLabel": "Valley Gardens, Springs & Foothills",
      "toCoords": [
        74.93,
        33.9
      ],
      "summary": "Beloved Kashmiri songbird that nests in shaded mountain gorges and descends into valley gardens and springs in winter."
    },
    "audio": "Recordings/Recordings/Hazar dastaan.m4a"
  },
  {
    "no": 99,
    "english": "Tickell's Thrush",
    "scientific": "Turdus unicolor",
    "kashmiri": "Kostur",
    "kashmiriScript": "کۄستُر",
    "category": "Chats, Redstarts & Thrushes",
    "localImage": "images/99.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Tickell%27s_Thrush_male.jpg/960px-Tickell%27s_Thrush_male.jpg",
    "description": "A medium-sized slate-grey thrush with a warm orange wash on the flanks and a bright yellow bill, famed as one of the sweetest summer songsters in Kashmiri orchards.",
    "wikipedia": "https://en.wikipedia.org/wiki/Tickell's_thrush",
    "photographer": "Abledoc",
    "status": "Summer Breeding Visitor",
    "season": "Apr – Sep",
    "habitat": "Leafy orchards, willow groves & moist floors",
    "diet": "Earthworms, snails, insects & mulberries",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "Tickell's thrush is a passerine bird in the thrush family Turdidae. It is common in open forest in the Himalayas, and migrates seasonally into peninsular India, Nepal and rarely to Bangladesh.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Peninsular India & Eastern Foothills",
      "fromCoords": [
        80,
        22
      ],
      "toLabel": "Returns to Indian Foothills & Plains (Oct)",
      "toCoords": [
        79,
        24.5
      ],
      "summary": "Arrives in April from the plains and eastern foothills to fill Kashmir groves with liquid fluting songs all summer."
    },
    "audio": "Recordings/Recordings/Kostur.m4a"
  },
  {
    "no": 100,
    "english": "Black-throated Thrush",
    "scientific": "Turdus atrogularis",
    "kashmiri": "Wanda Kostur",
    "kashmiriScript": "وَنٛدٕ کۄستُر",
    "category": "Chats, Redstarts & Thrushes",
    "localImage": "images/100.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Svarthalsad_trast%2C_V%C3%A4xj%C3%B6%2C_Februari_2017_%2833349504344%29.jpg/960px-Svarthalsad_trast%2C_V%C3%A4xj%C3%B6%2C_Februari_2017_%2833349504344%29.jpg",
    "description": "A hardy winter migrant thrush with plain grey-brown upperparts and a bold black bib on males, foraging on fallen fruit and damp pasture edges in winter.",
    "wikipedia": "https://en.wikipedia.org/wiki/Black-throated_thrush",
    "photographer": "Hans Norelius from Älvsjö, Sweden",
    "status": "Winter Migrant",
    "season": "Nov – Mar",
    "habitat": "Damp orchards, willow groves & pastures",
    "diet": "Berries, fallen fruit & soil invertebrates",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The black-throated thrush is a passerine bird in the thrush family. It is sometimes regarded as one subspecies of a polytypic species, \"dark-throated thrush\", red-throated thrush then being the other subspecies. More recent treatments regard the two as separate species.",
    "migration": {
      "mapScope": "flyway",
      "fromLabel": "Siberian Taiga & Altai Mountains",
      "fromCoords": [
        85,
        56.5
      ],
      "toLabel": "Returns to Siberia in Spring",
      "toCoords": [
        89,
        55
      ],
      "summary": "Hardy northern migrant arriving from Siberian forests when winter snows blanket the northern plains."
    },
    "audio": "Recordings/Recordings/Wanda kostur.m4a"
  },
  {
    "no": 101,
    "english": "House Sparrow",
    "scientific": "Passer domesticus",
    "kashmiri": "Tser / Kantur",
    "kashmiriScript": "ژَر / کانٛٹُر",
    "category": "Sparrows, Finches & Buntings",
    "localImage": "images/101.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/House_sparrow_male_in_Prospect_Park_%2853532%29.jpg/960px-House_sparrow_male_in_Prospect_Park_%2853532%29.jpg",
    "description": "The ubiquitous familiar small bird of Kashmir villages and farmsteads, where males wear a grey crown, chestnut nape, and black throat bib.",
    "wikipedia": "https://en.wikipedia.org/wiki/House_sparrow",
    "photographer": "Wikimedia Commons",
    "status": "Year-round Resident",
    "season": "All year",
    "habitat": "Villages, farmsteads & reed-edge granaries",
    "diet": "Grains, weed seeds & insects fed to chicks",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The house sparrow is a bird of the sparrow family Passeridae, found in most parts of the world. It is a small bird that has a typical length of 16 cm (6.3 in) and a mass of 24–39.5 g (0.85–1.39 oz). Females and young birds are coloured pale brown and grey, and males have brighter black, white, and brown markings. One of 28 species in the genus Passer, the house sparrow is native to most of Europe, the Mediterranean Basin, and a large part of Asia. Its intentional or accidental introductions to many regions, including parts of Australasia, Africa, and the Americas, make it the most widely distributed wild bird.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Pampore & Kashmir Villages",
      "fromCoords": [
        74.9,
        34.03
      ],
      "toLabel": "Local Farmlands & Homesteads",
      "toCoords": [
        74.94,
        34
      ],
      "summary": "Familiar year-round resident nesting in village eaves and foraging along harvested fields surrounding Chatlam."
    },
    "audio": "Recordings/Recordings/Kantur.m4a"
  },
  {
    "no": 102,
    "english": "European Goldfinch",
    "scientific": "Carduelis carduelis",
    "kashmiri": "Sera / Sehara",
    "kashmiriScript": "سیرا / سؠہارٕ",
    "category": "Sparrows, Finches & Buntings",
    "localImage": "images/102.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/072_Wild_European_goldfinch_at_the_Parc_Jura_vaudois_Photo_by_Giles_Laurent.jpg/960px-072_Wild_European_goldfinch_at_the_Parc_Jura_vaudois_Photo_by_Giles_Laurent.jpg",
    "description": "An ornate little finch with a bright crimson face mask, grey-brown back, and brilliant golden-yellow wing bands flashing in undulating flight.",
    "wikipedia": "https://en.wikipedia.org/wiki/European_goldfinch",
    "photographer": "Giles Laurent",
    "status": "Resident & Winter Flock Visitor",
    "season": "Year-round (Winter flocks in valley)",
    "habitat": "Weedy field borders, thistles & orchards",
    "diet": "Thistle, dandelion & weed seeds",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The European goldfinch, or simply goldfinch, is a small passerine bird in the finch family that is native to the Palearctic zone in Europe, northern Africa, and western Asia. It has been introduced to other areas, including Australia, New Zealand, Uruguay and the United States.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Kashmir Uplands & Foothills",
      "fromCoords": [
        75.3,
        34.15
      ],
      "toLabel": "Valley Meadows & Saffron Margins",
      "toCoords": [
        74.93,
        34.02
      ],
      "summary": "Forms lively twittering flocks across weedy margins and fallow fields around Pampore during winter months."
    },
    "audio": "Recordings/Recordings/Sehara.m4a"
  },
  {
    "no": 103,
    "english": "Yellow-breasted Greenfinch",
    "scientific": "Chloris spinoides",
    "kashmiri": "Sabz Tser",
    "kashmiriScript": "سَبز ژَر",
    "category": "Sparrows, Finches & Buntings",
    "localImage": "images/103.jpg",
    "remoteImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Chloris_spinoides.jpg/960px-Chloris_spinoides.jpg",
    "description": "A cheerful Himalayan finch patterned in olive-green, charcoal, and bright saffron-yellow across its breast and wingbars, often feeding on thistle and weed seeds.",
    "wikipedia": "https://en.wikipedia.org/wiki/Yellow-breasted_greenfinch",
    "photographer": "Pkspks",
    "status": "Resident & Altitudinal Migrant",
    "season": "Oct – Apr in Valley (Breeds hills)",
    "habitat": "Scrub borders, willow edges & weed patches",
    "diet": "Weed seeds, mustard seeds & shoots",
    "iucn": "Least Concern (LC)",
    "wikiExtract": "The yellow-breasted greenfinch is a small passerine bird in the family Fringillidae that is native to the northern regions of the Indian subcontinent.",
    "migration": {
      "mapScope": "regional",
      "fromLabel": "Himalayan Mid-Hills",
      "fromCoords": [
        75.4,
        34.12
      ],
      "toLabel": "Valley Fields & Lower Foothills",
      "toCoords": [
        75.1,
        33.3
      ],
      "summary": "Breeds in Himalayan hill forests in summer and descends to valley farmland and marsh edges in winter."
    },
    "audio": "Recordings/Recordings/Sabzi tser.m4a"
  }
];

var CHATLAM_COORDS = [74.93, 34.02];

/* ---------- Interactive Flight Map State ---------- */
var leafletMap = null;
var mapRouteLayer = null;
var mapLayers = null;
var currentMapStyle = "satellite";
var currentRouteBounds = null;
var currentRouteMaxZoom = 6;
var flightRafId = 0;
var currentFlightCtx = null;
var birdMapCanvas = null;
var mapSatBtn = null;
var mapTopoBtn = null;
var mapReplayBtn = null;
var mapFitBtn = null;
var mapFlightStatus = null;

/* ---------- Application State ---------- */
var currentList = BIRDS.slice();
var currentIndex = 0;
var currentAudio = null;
var activeAudioBtn = null;

/* ---------- DOM Element Cache ---------- */
var gridView             = document.getElementById("grid-view");
var modalBackdrop        = document.getElementById("bird-modal");
var modalContent         = document.getElementById("modal-content");
var searchInput          = document.getElementById("search");
var searchClearBtn       = document.getElementById("search-clear");
var searchMeta           = document.getElementById("search-meta");
var closeBtn             = document.getElementById("close-btn");
var prevBtn              = document.getElementById("prev-btn");
var nextBtn              = document.getElementById("next-btn");
var modalCounter         = document.getElementById("modal-counter");
var jumpDetailsBtn       = document.getElementById("jump-details-btn");
var jumpMapBtn           = document.getElementById("jump-map-btn");

var detailPhoto          = document.getElementById("detail-photo");
var detailPhotoAuthor    = document.getElementById("detail-photo-author");
var detailCategory       = document.getElementById("detail-category");
var detailStatusBadge    = document.getElementById("detail-status-badge");
var detailKashmiri       = document.getElementById("detail-kashmiri");
var detailKashmiriScript = document.getElementById("detail-kashmiri-script");
var detailAudioBtn       = document.getElementById("detail-audio-btn");
var detailEnglish        = document.getElementById("detail-english");
var detailScientific     = document.getElementById("detail-scientific");
var detailDescription    = document.getElementById("detail-description");
var detailWikiExtract    = document.getElementById("detail-wiki-extract");
var detailWikiLink       = document.getElementById("detail-wiki-link");

var factStatus           = document.getElementById("fact-status");
var factSeason           = document.getElementById("fact-season");
var factHabitat          = document.getElementById("fact-habitat");
var factDiet             = document.getElementById("fact-diet");
var factIucnRow          = document.getElementById("fact-iucn-row");
var factIucn             = document.getElementById("fact-iucn");

var mapCardEl            = document.getElementById("bird-map-card");
var infoCardEl           = document.getElementById("bird-info-card");
var mapScopePill         = document.getElementById("map-scope-pill");
var birdMapWrap          = document.getElementById("bird-map-wrap");
var stepFromValue        = document.getElementById("step-from-value");
var stepChatlamValue     = document.getElementById("step-chatlam-value");
var stepToValue          = document.getElementById("step-to-value");
var migrationSummaryEl   = document.getElementById("migration-summary");

/* ---------- Speaker Icon & Kashmiri Audio Player ---------- */
function createSpeakerSvg(size) {
  var ns = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.1");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  var poly = document.createElementNS(ns, "polygon");
  poly.setAttribute("points", "11 5 6 9 2 9 2 15 6 15 11 19 11 5");
  svg.appendChild(poly);

  var w1 = document.createElementNS(ns, "path");
  w1.setAttribute("d", "M15.54 8.46a5 5 0 0 1 0 7.07");
  svg.appendChild(w1);

  var w2 = document.createElementNS(ns, "path");
  w2.setAttribute("d", "M19.07 4.93a10 10 0 0 1 0 14.14");
  svg.appendChild(w2);

  return svg;
}

function stopPronunciation() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  if (activeAudioBtn) {
    activeAudioBtn.classList.remove("is-playing");
    activeAudioBtn = null;
  }
}

function togglePronunciation(bird, btn) {
  if (!bird || !bird.audio) return;

  if (activeAudioBtn === btn && currentAudio && !currentAudio.paused) {
    stopPronunciation();
    return;
  }

  stopPronunciation();

  if (!currentAudio) {
    currentAudio = new Audio();
    currentAudio.addEventListener("ended", stopPronunciation);
    currentAudio.addEventListener("error", stopPronunciation);
  }

  activeAudioBtn = btn;
  btn.classList.add("is-playing");
  currentAudio.src = encodeURI(bird.audio);
  var p = currentAudio.play();
  if (p && typeof p.catch === "function") {
    p.catch(function() {
      stopPronunciation();
    });
  }
}

if (detailAudioBtn) {
  detailAudioBtn.appendChild(createSpeakerSvg(17));
  var lbl = document.createElement("span");
  lbl.textContent = "Listen";
  detailAudioBtn.appendChild(lbl);
  detailAudioBtn.addEventListener("click", function() {
    togglePronunciation(currentList[currentIndex], detailAudioBtn);
  });
}

/* ---------- Photo Aspect-Ratio Fit Helper ---------- */
function applyPhotoFit(img) {
  if (!img || !img.naturalWidth || !img.naturalHeight) return;
  if (img.naturalWidth / img.naturalHeight < 0.92) {
    img.classList.add("is-portrait");
  } else {
    img.classList.remove("is-portrait");
  }
}

/* ---------- Render Grid of Cards ---------- */
function renderGrid(list) {
  gridView.replaceChildren();

  if (searchMeta) {
    searchMeta.textContent = "Showing " + list.length + " of " + BIRDS.length + " birds";
  }

  if (list.length === 0) {
    var emptyBox = document.createElement("div");
    emptyBox.className = "no-results";
    var emptyText = document.createElement("p");
    emptyText.textContent = "No birds found matching your search. Try typing a Kashmiri, English, or scientific name.";
    emptyBox.appendChild(emptyText);
    gridView.appendChild(emptyBox);
    return;
  }

  list.forEach(function(bird, idx) {
    var card = document.createElement("article");
    card.className = "bird-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", bird.english + " — " + bird.kashmiri);

    var photoWrap = document.createElement("div");
    photoWrap.className = "card-photo-wrap";

    if (bird.localImage || bird.remoteImage) {
      var img = document.createElement("img");
      img.className = "card-photo";
      img.alt = bird.english + " (" + bird.kashmiri + ")";
      img.loading = "lazy";
      img.setAttribute("referrerpolicy", "no-referrer");
      img.addEventListener("load", function() {
        applyPhotoFit(img);
      });
      img.src = bird.localImage || bird.remoteImage;
      if (img.complete && img.naturalWidth > 0) {
        applyPhotoFit(img);
      }

      img.onerror = function() {
        if (!img.dataset.triedRemote && bird.remoteImage && img.src !== bird.remoteImage) {
          img.dataset.triedRemote = "1";
          img.src = bird.remoteImage;
        } else {
          var ph = document.createElement("div");
          ph.className = "card-placeholder";
          ph.textContent = bird.english;
          img.replaceWith(ph);
        }
      };
      photoWrap.appendChild(img);
    } else {
      var ph = document.createElement("div");
      ph.className = "card-placeholder";
      ph.textContent = bird.english;
      photoWrap.appendChild(ph);
    }

    var badge = document.createElement("span");
    badge.className = "card-badge";
    badge.textContent = "#" + bird.no;
    photoWrap.appendChild(badge);

    if (bird.status) {
      var st = document.createElement("span");
      st.className = "card-status-pill";
      st.textContent = bird.status.split("(")[0].trim();
      photoWrap.appendChild(st);
    }

    card.appendChild(photoWrap);

    var body = document.createElement("div");
    body.className = "card-body";

    var kasRow = document.createElement("div");
    kasRow.className = "card-kashmiri-row";

    var kas = document.createElement("h2");
    kas.className = "card-kashmiri";
    kas.textContent = bird.kashmiri;
    kasRow.appendChild(kas);

    var kasRight = document.createElement("div");
    kasRight.className = "card-kashmiri-right";

    if (bird.kashmiriScript) {
      var kasScript = document.createElement("span");
      kasScript.className = "card-kashmiri-script";
      kasScript.setAttribute("lang", "ks");
      kasScript.setAttribute("dir", "rtl");
      kasScript.textContent = bird.kashmiriScript;
      kasRight.appendChild(kasScript);
    }

    if (bird.audio) {
      var audioBtn = document.createElement("button");
      audioBtn.type = "button";
      audioBtn.className = "audio-btn";
      audioBtn.setAttribute("aria-label", "Play Kashmiri pronunciation for " + bird.english + " (" + bird.kashmiri + ")");
      audioBtn.setAttribute("title", "Play Kashmiri pronunciation: " + bird.kashmiri);
      audioBtn.appendChild(createSpeakerSvg(16));
      audioBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        togglePronunciation(bird, audioBtn);
      });
      audioBtn.addEventListener("keydown", function(e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          togglePronunciation(bird, audioBtn);
        }
      });
      kasRight.appendChild(audioBtn);
    }

    kasRow.appendChild(kasRight);

    body.appendChild(kasRow);

    var eng = document.createElement("h3");
    eng.className = "card-english";
    eng.textContent = bird.english;
    body.appendChild(eng);

    var sci = document.createElement("p");
    sci.className = "card-scientific";
    sci.textContent = bird.scientific;
    body.appendChild(sci);

    if (bird.category) {
      var cat = document.createElement("p");
      cat.className = "card-category-tag";
      cat.textContent = bird.category;
      body.appendChild(cat);
    }

    var hint = document.createElement("div");
    hint.className = "card-tap-hint";
    var hintLabel = document.createElement("span");
    hintLabel.textContent = "View details →";
    var mapTag = document.createElement("span");
    mapTag.className = "card-map-tag";
    mapTag.textContent = "Bird Map";
    hint.appendChild(hintLabel);
    hint.appendChild(mapTag);
    body.appendChild(hint);

    card.appendChild(body);

    card.addEventListener("click", function() {
      openModal(list, idx);
    });
    card.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(list, idx);
      }
    });

    gridView.appendChild(card);
  });
}

/* ---------- Interactive Real Satellite & Animated Flight Map Renderer ---------- */
function ensureMapDom() {
  birdMapCanvas = document.getElementById("bird-map-canvas");
  mapSatBtn = document.getElementById("map-layer-sat");
  mapTopoBtn = document.getElementById("map-layer-topo");
  mapReplayBtn = document.getElementById("map-replay-btn");
  mapFitBtn = document.getElementById("map-fit-btn");
  mapFlightStatus = document.getElementById("map-flight-status");

  if (!birdMapCanvas && birdMapWrap) {
    birdMapWrap.replaceChildren();
    birdMapCanvas = document.createElement("div");
    birdMapCanvas.id = "bird-map-canvas";
    birdMapCanvas.className = "bird-map-canvas";
    birdMapWrap.appendChild(birdMapCanvas);

    var ctrls = document.createElement("div");
    ctrls.className = "map-floating-controls";
    ctrls.setAttribute("role", "group");
    ctrls.setAttribute("aria-label", "Map style and animation controls");

    mapSatBtn = document.createElement("button");
    mapSatBtn.type = "button";
    mapSatBtn.id = "map-layer-sat";
    mapSatBtn.className = "map-ctrl-btn is-active";
    mapSatBtn.textContent = "Satellite";

    mapTopoBtn = document.createElement("button");
    mapTopoBtn.type = "button";
    mapTopoBtn.id = "map-layer-topo";
    mapTopoBtn.className = "map-ctrl-btn";
    mapTopoBtn.textContent = "Terrain";

    mapReplayBtn = document.createElement("button");
    mapReplayBtn.type = "button";
    mapReplayBtn.id = "map-replay-btn";
    mapReplayBtn.className = "map-ctrl-btn map-replay-btn";
    mapReplayBtn.textContent = "\u25B6 Replay";

    mapFitBtn = document.createElement("button");
    mapFitBtn.type = "button";
    mapFitBtn.id = "map-fit-btn";
    mapFitBtn.className = "map-ctrl-btn";
    mapFitBtn.textContent = "\u22A1 Fit";

    ctrls.appendChild(mapSatBtn);
    ctrls.appendChild(mapTopoBtn);
    ctrls.appendChild(mapReplayBtn);
    ctrls.appendChild(mapFitBtn);
    birdMapWrap.appendChild(ctrls);

    mapFlightStatus = document.createElement("div");
    mapFlightStatus.id = "map-flight-status";
    mapFlightStatus.className = "map-flight-status";
    mapFlightStatus.setAttribute("aria-live", "polite");
    mapFlightStatus.textContent = "Interactive Flyway Map";
    birdMapWrap.appendChild(mapFlightStatus);
  }

  if (mapSatBtn && !mapSatBtn.dataset.bound) {
    mapSatBtn.dataset.bound = "1";
    mapSatBtn.addEventListener("click", function() {
      setMapLayerStyle("satellite");
    });
  }
  if (mapTopoBtn && !mapTopoBtn.dataset.bound) {
    mapTopoBtn.dataset.bound = "1";
    mapTopoBtn.addEventListener("click", function() {
      setMapLayerStyle("terrain");
    });
  }
  if (mapReplayBtn && !mapReplayBtn.dataset.bound) {
    mapReplayBtn.dataset.bound = "1";
    mapReplayBtn.addEventListener("click", function() {
      if (currentFlightCtx) startBirdFlight(currentFlightCtx);
    });
  }
  if (mapFitBtn && !mapFitBtn.dataset.bound) {
    mapFitBtn.dataset.bound = "1";
    mapFitBtn.addEventListener("click", function() {
      fitRouteBounds(true);
    });
  }
}

function setMapLayerStyle(styleName) {
  currentMapStyle = styleName === "terrain" ? "terrain" : "satellite";
  if (mapSatBtn) mapSatBtn.classList.toggle("is-active", currentMapStyle === "satellite");
  if (mapTopoBtn) mapTopoBtn.classList.toggle("is-active", currentMapStyle === "terrain");
  if (!leafletMap || !mapLayers) return;

  if (currentMapStyle === "satellite") {
    if (leafletMap.hasLayer(mapLayers.topoBase)) leafletMap.removeLayer(mapLayers.topoBase);
    if (!leafletMap.hasLayer(mapLayers.satBase)) mapLayers.satBase.addTo(leafletMap);
    if (!leafletMap.hasLayer(mapLayers.satLabels)) mapLayers.satLabels.addTo(leafletMap);
  } else {
    if (leafletMap.hasLayer(mapLayers.satBase)) leafletMap.removeLayer(mapLayers.satBase);
    if (leafletMap.hasLayer(mapLayers.satLabels)) leafletMap.removeLayer(mapLayers.satLabels);
    if (!leafletMap.hasLayer(mapLayers.topoBase)) mapLayers.topoBase.addTo(leafletMap);
  }
}

function initLeafletMap() {
  ensureMapDom();
  if (!window.L || !birdMapCanvas) return null;
  if (leafletMap) return leafletMap;

  leafletMap = L.map(birdMapCanvas, {
    zoomControl: true,
    attributionControl: true,
    scrollWheelZoom: true,
    worldCopyJump: false
  }).setView([CHATLAM_COORDS[1], CHATLAM_COORDS[0]], 5);

  mapLayers = {
    satBase: L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Tiles \u00A9 Esri World Imagery", maxZoom: 17 }
    ),
    satLabels: L.tileLayer(
      "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Esri Labels", maxZoom: 17, pane: "overlayPane" }
    ),
    topoBase: L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Tiles \u00A9 Esri World Topo", maxZoom: 17 }
    )
  };

  setMapLayerStyle(currentMapStyle);
  mapRouteLayer = L.layerGroup().addTo(leafletMap);
  return leafletMap;
}

function stopBirdAnimation() {
  if (flightRafId) {
    cancelAnimationFrame(flightRafId);
    flightRafId = 0;
  }
}

function fitRouteBounds(animate) {
  if (!leafletMap || !currentRouteBounds) return;
  leafletMap.fitBounds(currentRouteBounds, {
    paddingTopLeft: [46, 52],
    paddingBottomRight: [46, 46],
    maxZoom: currentRouteMaxZoom,
    animate: !!animate,
    duration: 0.65
  });
}

function refreshMapAfterShow() {
  if (!leafletMap || modalBackdrop.hidden) return;
  leafletMap.invalidateSize(false);
  fitRouteBounds(false);
}

window.addEventListener("resize", function() {
  if (leafletMap && modalBackdrop && !modalBackdrop.hidden) {
    leafletMap.invalidateSize(false);
  }
});

function createPinElement(roleClass) {
  var wrap = document.createElement("div");
  wrap.className = "map-pin-node " + roleClass;
  var pulse = document.createElement("span");
  pulse.className = "map-pin-pulse";
  var core = document.createElement("span");
  core.className = "map-pin-core";
  wrap.appendChild(pulse);
  wrap.appendChild(core);
  return wrap;
}

function createBirdSvg() {
  var ns = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 34 34");
  svg.setAttribute("width", "32");
  svg.setAttribute("height", "32");
  svg.setAttribute("aria-hidden", "true");

  var g = document.createElementNS(ns, "g");
  g.setAttribute("class", "flying-bird-wings");

  // Bird silhouette facing East (0 deg) so screen heading angle maps cleanly
  var wings = document.createElementNS(ns, "path");
  wings.setAttribute("d", "M 18 16 L 11 4 Q 16 7 21 15 L 28 17 L 21 19 Q 16 27 11 30 Z");
  wings.setAttribute("fill", "#ffffff");
  wings.setAttribute("stroke", "#0f172a");
  wings.setAttribute("stroke-width", "1.6");
  wings.setAttribute("stroke-linejoin", "round");
  g.appendChild(wings);

  var body = document.createElementNS(ns, "path");
  body.setAttribute("d", "M 5 17 L 11 14.5 L 25 15.5 L 31 17 L 25 18.5 L 11 19.5 Z");
  body.setAttribute("fill", "#fde68a");
  body.setAttribute("stroke", "#0f172a");
  body.setAttribute("stroke-width", "1.4");
  body.setAttribute("stroke-linejoin", "round");
  g.appendChild(body);

  svg.appendChild(g);
  return svg;
}

function buildCurvedLatLngs(llA, llB, bendRatio, steps, avoidLL) {
  var crs = L.CRS.EPSG3857;
  var pA = crs.project(L.latLng(llA));
  var pB = crs.project(L.latLng(llB));
  var dx = pB.x - pA.x;
  var dy = pB.y - pA.y;
  var dist = Math.hypot(dx, dy) || 1;
  var mx = (pA.x + pB.x) / 2;
  var my = (pA.y + pB.y) / 2;
  var nx = -dy / dist;
  var ny = dx / dist;

  if (avoidLL) {
    var pAvoid = crs.project(L.latLng(avoidLL));
    var toAvoidX = pAvoid.x - mx;
    var toAvoidY = pAvoid.y - my;
    if (nx * toAvoidX + ny * toAvoidY > 0) {
      nx = -nx;
      ny = -ny;
    }
  } else if (ny < 0 && Math.abs(dx) > Math.abs(dy) * 0.5) {
    nx = -nx;
    ny = -ny;
  }

  var cx = mx + nx * dist * bendRatio;
  var cy = my + ny * dist * bendRatio;
  var pts = [];
  for (var i = 0; i <= steps; i++) {
    var t = i / steps;
    var omt = 1 - t;
    var x = omt * omt * pA.x + 2 * omt * t * cx + t * t * pB.x;
    var y = omt * omt * pA.y + 2 * omt * t * cy + t * t * pB.y;
    pts.push(crs.unproject(L.point(x, y)));
  }
  return pts;
}

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function interpolateArc(pts, frac) {
  var clamped = Math.max(0, Math.min(1, frac));
  var fIdx = clamped * (pts.length - 1);
  var i0 = Math.floor(fIdx);
  var i1 = Math.min(pts.length - 1, i0 + 1);
  var sub = fIdx - i0;
  var a = pts[i0];
  var b = pts[i1];
  return {
    latLng: L.latLng(a.lat + (b.lat - a.lat) * sub, a.lng + (b.lng - a.lng) * sub),
    nextLatLng: pts[Math.min(pts.length - 1, i0 + 2)] || b,
    prevLatLng: pts[Math.max(0, i0 - 1)] || a
  };
}

function startBirdFlight(ctx) {
  stopBirdAnimation();
  if (!ctx || !leafletMap) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    ctx.birdMarker.setLatLng(ctx.chatlamLL);
    if (mapFlightStatus) {
      mapFlightStatus.textContent = ctx.fromShort + " \u2192 Chatlam \u2192 " + ctx.toShort;
    }
    return;
  }

  var cycleMs = 6800;
  var startTime = performance.now();
  var lastAngle = 0;

  function step(now) {
    if (!leafletMap || (modalBackdrop && modalBackdrop.hidden) || currentFlightCtx !== ctx) {
      flightRafId = 0;
      return;
    }
    var u = ((now - startTime) % cycleMs) / cycleMs;
    var sample = null;
    var rotOpacity = "1";

    if (u < 0.42) {
      sample = interpolateArc(ctx.arcFrom, easeInOutSine(u / 0.42));
      ctx.birdMarker.setLatLng(sample.latLng);
      if (mapFlightStatus && ctx.lastStage !== 1) {
        ctx.lastStage = 1;
        mapFlightStatus.textContent = "Arriving from: " + ctx.fromShort;
      }
    } else if (u < 0.54) {
      ctx.birdMarker.setLatLng(ctx.chatlamLL);
      rotOpacity = "0.92";
      if (mapFlightStatus && ctx.lastStage !== 2) {
        ctx.lastStage = 2;
        mapFlightStatus.textContent = "At Chatlam Wetland (" + ctx.season + ")";
      }
    } else if (u < 0.96) {
      sample = interpolateArc(ctx.arcTo, easeInOutSine((u - 0.54) / 0.42));
      ctx.birdMarker.setLatLng(sample.latLng);
      if (mapFlightStatus && ctx.lastStage !== 3) {
        ctx.lastStage = 3;
        mapFlightStatus.textContent = "Goes to: " + ctx.toShort;
      }
    } else {
      ctx.birdMarker.setLatLng(ctx.toLL);
      rotOpacity = "0.2";
      if (mapFlightStatus && ctx.lastStage !== 4) {
        ctx.lastStage = 4;
        mapFlightStatus.textContent = "Goes to: " + ctx.toShort;
      }
    }

    if (sample && ctx.rotWrap) {
      var p1 = leafletMap.latLngToContainerPoint(sample.prevLatLng);
      var p2 = leafletMap.latLngToContainerPoint(sample.nextLatLng);
      var dx = p2.x - p1.x;
      var dy = p2.y - p1.y;
      if (Math.hypot(dx, dy) > 0.35) {
        lastAngle = Math.atan2(dy, dx) * (180 / Math.PI);
      }
      ctx.rotWrap.style.transform = "rotate(" + lastAngle.toFixed(1) + "deg)";
    }
    if (ctx.rotWrap) {
      ctx.rotWrap.style.opacity = rotOpacity;
    }

    flightRafId = requestAnimationFrame(step);
  }

  ctx.lastStage = 0;
  flightRafId = requestAnimationFrame(step);
}

function renderBirdMap(bird) {
  stopBirdAnimation();
  var mig = bird.migration || {};
  var isRegional = (mig.mapScope === "regional");

  var fCoords = mig.fromCoords || [74.5, 34.4];
  var tCoords = mig.toCoords || [75.2, 33.7];
  var fromLL = [fCoords[1], fCoords[0]];
  var chatlamLL = [CHATLAM_COORDS[1], CHATLAM_COORDS[0]];
  var toLL = [tCoords[1], tCoords[0]];

  var fromFull = mig.fromLabel || "Kashmir Valley";
  var toFull = mig.toLabel || "Local Wetlands";
  var fromShort = fromFull.length > 26 ? fromFull.slice(0, 24) + "\u2026" : fromFull;
  var toShort = toFull.length > 26 ? toFull.slice(0, 24) + "\u2026" : toFull;

  var map = initLeafletMap();
  if (map && mapRouteLayer) {
    mapRouteLayer.clearLayers();

    var arcFrom = buildCurvedLatLngs(fromLL, chatlamLL, 0.21, 48, toLL);
    var arcTo = buildCurvedLatLngs(chatlamLL, toLL, 0.21, 48, fromLL);

    // Ambient luminous glow trails beneath crisp animated dashed flight arcs
    L.polyline(arcFrom, {
      color: "#fbbf24",
      weight: 6,
      opacity: 0.32,
      interactive: false
    }).addTo(mapRouteLayer);

    L.polyline(arcFrom, {
      color: "#f59e0b",
      weight: 3,
      opacity: 0.96,
      dashArray: "8 10",
      className: "flight-arc-from",
      interactive: false
    }).addTo(mapRouteLayer);

    L.polyline(arcTo, {
      color: "#2dd4bf",
      weight: 6,
      opacity: 0.28,
      interactive: false
    }).addTo(mapRouteLayer);

    L.polyline(arcTo, {
      color: "#14b8a6",
      weight: 2.8,
      opacity: 0.96,
      dashArray: "8 10",
      className: "flight-arc-to",
      interactive: false
    }).addTo(mapRouteLayer);

    // Smart non-overlapping tooltip directions
    var bothNorth = (fromLL[0] >= chatlamLL[0] && toLL[0] >= chatlamLL[0]);
    var fromDir = bothNorth ? "left" : (fromLL[0] >= chatlamLL[0] ? "top" : "bottom");
    var toDir = bothNorth ? "right" : (toLL[0] <= chatlamLL[0] ? "bottom" : "top");
    var chatDir = bothNorth ? "bottom" : (fromLL[1] > chatlamLL[1] ? "left" : "right");

    function addBeacon(ll, roleClass, labelText, tipDir, extraTipClass) {
      var pinEl = createPinElement(roleClass);
      var m = L.marker(ll, {
        icon: L.divIcon({
          className: "map-pin-wrap " + roleClass,
          html: pinEl,
          iconSize: [18, 18],
          iconAnchor: [9, 9]
        }),
        keyboard: false
      }).addTo(mapRouteLayer);

      var tipEl = document.createElement("span");
      tipEl.textContent = labelText;
      m.bindTooltip(tipEl, {
        permanent: true,
        direction: tipDir,
        offset: [0, tipDir === "top" ? -8 : tipDir === "bottom" ? 8 : 0],
        className: "bird-map-tooltip" + (extraTipClass ? " " + extraTipClass : "")
      });
      return m;
    }

    addBeacon(fromLL, "map-pin-from", "From: " + fromShort, fromDir, "");
    addBeacon(toLL, "map-pin-to", "To: " + toShort, toDir, "");
    addBeacon(chatlamLL, "map-pin-chatlam", "Chatlam Wetland", chatDir, "bird-map-tooltip-chatlam");

    // Flying animated bird marker
    var rotWrap = document.createElement("div");
    rotWrap.className = "flying-bird-rotator";
    rotWrap.appendChild(createBirdSvg());
    var birdMarker = L.marker(fromLL, {
      icon: L.divIcon({
        className: "flying-bird-marker",
        html: rotWrap,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      }),
      zIndexOffset: 1000,
      interactive: false
    }).addTo(mapRouteLayer);

    currentRouteBounds = L.latLngBounds([fromLL, chatlamLL, toLL].concat(arcFrom).concat(arcTo));
    currentRouteMaxZoom = isRegional ? 11 : 6;
    fitRouteBounds(modalBackdrop && !modalBackdrop.hidden);

    currentFlightCtx = {
      arcFrom: arcFrom,
      arcTo: arcTo,
      chatlamLL: L.latLng(chatlamLL),
      toLL: L.latLng(toLL),
      birdMarker: birdMarker,
      rotWrap: rotWrap,
      fromShort: fromShort,
      toShort: toShort,
      season: bird.season || "Seasonal visitor",
      lastStage: 0
    };
    startBirdFlight(currentFlightCtx);
  }

  // Update labels & summary
  if (mapScopePill) {
    mapScopePill.textContent = isRegional ? "Kashmir & South Asia Map" : "Central Asian Flyway Map";
  }
  if (stepFromValue) stepFromValue.textContent = fromFull;
  if (stepChatlamValue) stepChatlamValue.textContent = bird.season || "Year-round";
  if (stepToValue) stepToValue.textContent = toFull;
  if (migrationSummaryEl) migrationSummaryEl.textContent = mig.summary || "";
}

/* ---------- Modal Functions ---------- */
function openModal(list, idx) {
  stopPronunciation();
  currentList = list;
  currentIndex = idx;
  showBirdInfo(currentList[currentIndex]);
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  if (modalContent) modalContent.scrollTop = 0;
  refreshMapAfterShow();
  setTimeout(refreshMapAfterShow, 140);
  closeBtn.focus();
}

detailPhoto.addEventListener("load", function() {
  applyPhotoFit(detailPhoto);
});

function showBirdInfo(bird) {
  detailPhoto.dataset.triedRemote = "";
  detailPhoto.classList.remove("is-portrait");
  detailPhoto.hidden = false;
  detailPhoto.src = bird.localImage || bird.remoteImage || "";
  if (detailPhoto.complete && detailPhoto.naturalWidth > 0) {
    applyPhotoFit(detailPhoto);
  }
  detailPhoto.alt = bird.english + " (" + bird.kashmiri + ")";
  detailPhoto.setAttribute("referrerpolicy", "no-referrer");
  detailPhoto.onerror = function() {
    if (!detailPhoto.dataset.triedRemote && bird.remoteImage && detailPhoto.src !== bird.remoteImage) {
      detailPhoto.dataset.triedRemote = "1";
      detailPhoto.src = bird.remoteImage;
    } else {
      detailPhoto.hidden = true;
    }
  };

  detailPhotoAuthor.textContent = bird.photographer ? ("Photo by " + bird.photographer) : "Wikimedia Commons";
  detailCategory.textContent = bird.category || "Wetland Species";
  detailStatusBadge.textContent = bird.status || "Recorded at Chatlam";
  detailKashmiri.textContent = bird.kashmiri;
  detailKashmiriScript.textContent = bird.kashmiriScript || "";
  if (detailAudioBtn) {
    detailAudioBtn.hidden = !bird.audio;
    detailAudioBtn.setAttribute("aria-label", "Play Kashmiri pronunciation for " + bird.english + " (" + bird.kashmiri + ")");
  }
  detailEnglish.textContent = bird.english;
  detailScientific.textContent = bird.scientific;

  // Details & Wikipedia Extract
  detailDescription.textContent = bird.description || ("Field notes for " + bird.english + " at Chatlam Wetland.");
  if (bird.wikiExtract && bird.wikiExtract !== bird.description) {
    detailWikiExtract.textContent = bird.wikiExtract;
    detailWikiExtract.hidden = false;
  } else {
    detailWikiExtract.textContent = "";
    detailWikiExtract.hidden = true;
  }

  // Left-col Quick Facts
  factStatus.textContent = bird.status || "Recorded at Chatlam";
  factSeason.textContent = bird.season || "Seasonal visitor";
  factHabitat.textContent = bird.habitat || "Chatlam Wetland habitats";
  factDiet.textContent = bird.diet || "Wetland food web";
  if (bird.iucn) {
    factIucn.textContent = bird.iucn;
    factIucnRow.hidden = false;
  } else {
    factIucnRow.hidden = true;
  }

  if (bird.wikipedia) {
    detailWikiLink.href = bird.wikipedia;
    detailWikiLink.hidden = false;
  } else {
    detailWikiLink.hidden = true;
  }

  // Render dedicated Bird Migration Map Card
  renderBirdMap(bird);

  prevBtn.disabled = (currentIndex === 0);
  nextBtn.disabled = (currentIndex === currentList.length - 1);
  modalCounter.textContent = "Bird " + (currentIndex + 1) + " of " + currentList.length;
}

function closeModal() {
  stopPronunciation();
  stopBirdAnimation();
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function goToPrev() {
  if (currentIndex > 0) {
    stopPronunciation();
    currentIndex--;
    showBirdInfo(currentList[currentIndex]);
    if (modalContent) modalContent.scrollTop = 0;
  }
}

function goToNext() {
  if (currentIndex < currentList.length - 1) {
    stopPronunciation();
    currentIndex++;
    showBirdInfo(currentList[currentIndex]);
    if (modalContent) modalContent.scrollTop = 0;
  }
}

/* ---------- Mobile Quick-Jump Controls ---------- */
if (jumpDetailsBtn && infoCardEl) {
  jumpDetailsBtn.addEventListener("click", function() {
    infoCardEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
if (jumpMapBtn && mapCardEl) {
  jumpMapBtn.addEventListener("click", function() {
    mapCardEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* ---------- Touch Swipe Support for Mobile Modal ---------- */
var touchStartX = 0;
var touchStartY = 0;

if (modalContent) {
  modalContent.addEventListener("touchstart", function(e) {
    if (e.target && e.target.closest && e.target.closest("#bird-map-wrap")) {
      touchStartX = null;
      return;
    }
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  modalContent.addEventListener("touchend", function(e) {
    if (touchStartX === null) return;
    var diffX = e.changedTouches[0].screenX - touchStartX;
    var diffY = e.changedTouches[0].screenY - touchStartY;
    if (Math.abs(diffX) > 70 && Math.abs(diffX) > Math.abs(diffY) * 1.6) {
      if (diffX < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  }, { passive: true });
}

/* ---------- Event Listeners ---------- */
closeBtn.addEventListener("click", closeModal);
prevBtn.addEventListener("click", goToPrev);
nextBtn.addEventListener("click", goToNext);

modalBackdrop.addEventListener("click", function(e) {
  if (e.target === modalBackdrop) {
    closeModal();
  }
});

document.addEventListener("keydown", function(e) {
  if (!modalBackdrop.hidden) {
    if (e.key === "Escape") {
      closeModal();
    } else if (e.key === "ArrowLeft") {
      goToPrev();
    } else if (e.key === "ArrowRight") {
      goToNext();
    }
  }
});

searchInput.addEventListener("input", function() {
  var q = searchInput.value.trim().toLowerCase();
  searchClearBtn.style.display = q.length > 0 ? "inline-flex" : "none";

  var filtered = BIRDS.filter(function(b) {
    return b.english.toLowerCase().includes(q)
      || b.scientific.toLowerCase().includes(q)
      || b.kashmiri.toLowerCase().includes(q)
      || (b.kashmiriScript && b.kashmiriScript.includes(q))
      || (b.category && b.category.toLowerCase().includes(q))
      || (b.status && b.status.toLowerCase().includes(q));
  });

  renderGrid(filtered);
});

searchClearBtn.addEventListener("click", function() {
  searchInput.value = "";
  searchClearBtn.style.display = "none";
  searchInput.focus();
  renderGrid(BIRDS);
});

/* ---------- Init ---------- */
renderGrid(BIRDS);
