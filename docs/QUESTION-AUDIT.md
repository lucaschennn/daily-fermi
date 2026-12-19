# Question bank audit

Each question is labelled by how a player can get to the answer:

- **Reason:** solvable from everyday knowledge with a short chain of estimates (people × rate × time). These are the real Fermi problems.
- **Anchor:** needs one widely known fact (Earth's circumference, the speed of light, the U.S. population), then reasoning gets close.
- **Recall:** you either know the specific fact or you guess. Reasoning doesn't narrow it much.

Audited 374 questions on 2026-12-19. The label is stored in each question's `kind` field. From 2027-02-17 every daily puzzle has two Reason/Anchor questions and one Recall question (see `src/lib/schedule.ts`).

## Totals

| Label | Questions | Share |
|---|---|---|
| Reason | 83 | 22% |
| Anchor | 96 | 26% |
| Recall | 195 | 52% |

## By category

| Category | Reason | Anchor | Recall |
|---|---|---|---|
| Earth | 5 | 10 | 31 |
| Society | 21 | 12 | 10 |
| Space | 1 | 13 | 26 |
| Engineering | 4 | 1 | 35 |
| Human Body | 7 | 14 | 6 |
| Animals | 2 | 4 | 19 |
| Technology | 5 | 7 | 13 |
| History | 2 | 0 | 22 |
| Everyday | 12 | 8 | 3 |
| Food | 11 | 5 | 7 |
| Math | 10 | 8 | 3 |
| Science | 1 | 8 | 10 |
| Sports | 2 | 6 | 10 |

## Reason (83)

| Category | ID | Question |
|---|---|---|
| Animals | `us-cattle` | How many cattle are there in the United States? |
| Animals | `world-cattle` | About how many cattle are there in the world? |
| Earth | `cloud-water` | How much water is in a typical puffy cumulus cloud about 1 km across? |
| Earth | `ocean-volume` | What is the total volume of water in Earth's oceans? |
| Earth | `sand-grains` | About how many grains of sand are on all of Earth's beaches and deserts? |
| Earth | `trees-on-earth` | About how many trees are there on Earth? |
| Earth | `walk-around-equator` | Walking nonstop at 5 km/h, how many days would it take to walk around Earth's equator? |
| Engineering | `esb-bricks` | About how many bricks went into the Empire State Building? |
| Engineering | `esb-windows` | How many windows does the Empire State Building have? |
| Engineering | `us-bridges` | How many bridges are on public roads in the United States? |
| Engineering | `us-wind-turbines` | How many wind turbines are there in the United States? |
| Everyday | `commute-hours-year` | About how many hours a year does the average U.S. worker spend commuting? |
| Everyday | `crayola-crayons-year` | How many crayons does Crayola make in a year? |
| Everyday | `credit-card-length` | How long is a standard credit card? |
| Everyday | `dollar-bill-length` | How long is a U.S. dollar bill? |
| Everyday | `miles-per-driver` | About how many miles does the average licensed U.S. driver drive in a year? |
| Everyday | `olympic-pool-volume` | How much water does an Olympic-size swimming pool hold (50 m × 25 m × 2 m deep)? |
| Everyday | `paper-stack-meter` | How many sheets of ordinary printer paper make a stack 1 meter tall? |
| Everyday | `shower-water` | About how much water does the average American shower use? |
| Everyday | `toilet-paper-lifetime` | About how many trees' worth of wood does one person's lifetime of toilet paper use? (Assume about 1 tree per 1,000 rolls and 100 rolls per year for 80 years.) |
| Everyday | `us-gasoline-per-day` | How many gallons of gasoline does the United States use per day? |
| Everyday | `us-household-electricity` | How much electricity does the average U.S. home use in a year? |
| Everyday | `us-mail-pieces` | About how many pieces of mail does the U.S. Postal Service handle in a year? |
| Food | `coca-cola-servings-day` | How many Coca-Cola Company drinks are served worldwide each day? |
| Food | `corn-kernels` | About how many kernels are on an average ear of corn? |
| Food | `egg-hen-year` | About how many eggs does a modern commercial laying hen produce per year? |
| Food | `hot-dogs-us` | About how many hot dogs do Americans eat per year? |
| Food | `lifetime-calories` | At 2,000 calories a day, about how many calories does a person eat in 80 years? |
| Food | `milk-per-cow` | About how much milk does an average U.S. dairy cow produce in a year? |
| Food | `pizza-slices-second` | About how many slices of pizza do Americans eat every second? |
| Food | `strawberry-seeds` | About how many seeds are on the outside of an average strawberry? |
| Food | `thanksgiving-turkeys` | About how many turkeys do Americans eat on Thanksgiving? |
| Food | `us-coffee-cups-day` | About how many cups of coffee does the average American coffee drinker have per day? |
| Food | `us-mcdonalds` | How many McDonald's restaurants are there in the United States? |
| History | `books-ever-published` | In 2010, Google estimated how many different books had ever been published? |
| History | `people-ever-lived` | About how many people have ever been born on Earth? |
| Human Body | `breaths-per-day` | About how many breaths does an adult take in a day? |
| Human Body | `heart-pumped-per-day` | About how much blood does a resting heart pump in a day? |
| Human Body | `heartbeats-per-day` | About how many times does your heart beat in one day? |
| Human Body | `human-biomass` | What is the combined weight of every adult human on Earth? |
| Human Body | `human-walking-speed` | What is a typical adult's comfortable walking speed? |
| Human Body | `lifetime-asleep` | If you sleep 8 hours a night, how many years of an 80-year life would you spend asleep? |
| Human Body | `words-spoken-day` | About how many words does a person speak in a day? |
| Math | `billion-seconds` | How many years is one billion seconds? |
| Math | `chessboard-rice` | One grain of rice on the first square of a chessboard, two on the next, four on the next, doubling for all 64 squares. How many grains in total? |
| Math | `count-to-million` | Counting one number per second without stopping, how many days would it take to count to one million? |
| Math | `googol-digits` | How many digits does a googol (10¹⁰⁰) have when written out? |
| Math | `handshakes-30` | If 30 people each shake hands once with everyone else, how many handshakes is that? |
| Math | `minutes-in-year` | How many minutes are in a (non-leap) year? |
| Math | `password-8-lowercase` | How many different 8-letter passwords can be made from lowercase letters only? |
| Math | `poker-hands` | How many different 5-card hands can be dealt from a standard 52-card deck? |
| Math | `seconds-in-year` | How many seconds are in a (non-leap) year? |
| Math | `ten-books-arrangements` | In how many different orders can you arrange 10 different books on a shelf? |
| Science | `air-in-room` | How much does the air in a 4 m × 5 m room with a 2.5 m ceiling weigh? |
| Society | `airline-passengers-year` | About how many airline passenger trips were taken worldwide in 2024? |
| Society | `atl-passengers` | How many passengers passed through Atlanta's Hartsfield-Jackson airport, the world's busiest, in 2024? |
| Society | `births-per-year` | About how many babies are born worldwide each year? |
| Society | `central-park-trees` | About how many trees are in New York's Central Park? |
| Society | `eiffel-visitors` | About how many people visit the Eiffel Tower each year? |
| Society | `mcdonalds-restaurants` | How many McDonald's restaurants are there worldwide? |
| Society | `netherlands-bikes` | About how many bicycles are there in the Netherlands? |
| Society | `nyc-fire-hydrants` | How many fire hydrants are there in New York City? |
| Society | `starbucks-stores` | How many Starbucks stores are there worldwide? |
| Society | `tv-hours-day` | On average, how many hours a day do Americans spend watching TV? |
| Society | `us-births-2023` | How many babies were born in the United States in 2023? |
| Society | `us-convenience-stores` | How many convenience stores are there in the United States? |
| Society | `us-deaths-2023` | How many people died in the United States in 2023? |
| Society | `us-dentists` | How many dentists work in the United States? |
| Society | `us-dogs` | About how many pet dogs live in U.S. households? |
| Society | `us-firefighters` | How many firefighters are there in the United States, counting volunteers? |
| Society | `us-hospitals` | About how many hospitals are there in the United States? |
| Society | `us-marriages-year` | About how many marriages take place in the United States each year? |
| Society | `us-post-offices` | How many post offices does the U.S. Postal Service run? |
| Society | `us-public-school-students` | How many students attend U.S. public elementary and secondary schools? |
| Society | `us-public-school-teachers` | How many full-time teachers work in U.S. public elementary and secondary schools? |
| Space | `drive-to-moon` | Driving nonstop at 100 km/h, how many days would it take to cover the distance to the Moon? |
| Sports | `nfl-field-area` | What is the total area of an American football field, including both end zones? |
| Sports | `wimbledon-balls` | About how many tennis balls are used during the two weeks of the Wimbledon Championships? |
| Technology | `google-searches-day` | About how many Google searches happen each day? |
| Technology | `smartphones-shipped` | How many smartphones were shipped worldwide in 2024? |
| Technology | `type-war-and-peace` | A typical person types about 40 words per minute. About how many hours would it take to type the roughly 580,000 words of 'War and Peace'? |
| Technology | `us-cell-sites` | How many cell sites (towers and other antenna sites) are there in the United States? |
| Technology | `us-flights-per-day` | How many flights does U.S. air traffic control handle on an average day? |

## Anchor (96)

| Category | ID | Question |
|---|---|---|
| Animals | `cheetah-speed` | What is the top sprinting speed of a cheetah? |
| Animals | `elephant-pregnancy` | How long is an African elephant's pregnancy? |
| Animals | `giraffe-height` | How tall can a giraffe grow? |
| Animals | `ostrich-speed` | How fast can an ostrich run? |
| Earth | `amazon-rainforest-area` | About how large is the Amazon rainforest? |
| Earth | `antarctica-area` | What is the area of Antarctica? |
| Earth | `atmosphere-mass` | What is the total mass of Earth's atmosphere? |
| Earth | `earth-circumference` | What is Earth's circumference at the equator? |
| Earth | `earth-rotation-speed` | How fast is a person standing on the equator moving because of Earth's rotation? |
| Earth | `earth-water-percent` | What percentage of Earth's surface is covered by water? |
| Earth | `lightning-per-second` | About how many lightning flashes happen on Earth every second? |
| Earth | `pacific-area` | What is the area of the Pacific Ocean? |
| Earth | `russia-area` | What is the total area of Russia, the largest country? |
| Earth | `sahara-area` | What is the area of the Sahara Desert? |
| Engineering | `interstate-miles` | What is the total length of the U.S. Interstate Highway System? |
| Everyday | `airliner-cruise-altitude` | At about what altitude do commercial jet airliners typically cruise? |
| Everyday | `dollar-bill-weight` | How much does a U.S. $1 bill weigh? |
| Everyday | `penny-weight` | How much does a modern U.S. penny weigh? |
| Everyday | `piano-keys` | How many keys are on a standard modern piano? |
| Everyday | `ream-paper` | How many sheets of paper are in a standard ream? |
| Everyday | `shipping-container-length` | How long is a standard large shipping container? |
| Everyday | `toilet-flush` | How many gallons may a new toilet sold in the U.S. use per flush, by federal standard? |
| Everyday | `us-outlet-voltage` | What is the standard voltage of a household outlet in the United States? |
| Food | `banana-calories` | How many calories are in a medium banana? |
| Food | `big-mac-calories` | How many calories are in a U.S. McDonald's Big Mac? |
| Food | `coffee-caffeine` | About how much caffeine is in an 8 oz (240 mL) cup of brewed coffee? |
| Food | `coke-sugar` | How many grams of sugar are in a 12 oz (355 mL) can of Coca-Cola? |
| Food | `fat-calories-per-gram` | How many calories does one gram of dietary fat provide? |
| Human Body | `adult-teeth` | How many permanent teeth does a typical adult have, including wisdom teeth? |
| Human Body | `blinks-per-minute` | About how many times per minute does a person blink? |
| Human Body | `blood-volume` | About how much blood is in an average adult's body? |
| Human Body | `body-atoms` | About how many atoms make up a 70 kg adult? |
| Human Body | `body-water-percent` | What percentage of an adult human body is water? |
| Human Body | `bones-adult` | How many bones are in the adult human body? |
| Human Body | `brain-energy-share` | The brain is about 2% of body weight. What percentage of the body's resting energy does it use? |
| Human Body | `fingernail-growth` | About how much do fingernails grow in a month? |
| Human Body | `hair-growth` | About how much does scalp hair grow in a month? |
| Human Body | `human-cells` | About how many human cells make up the body of an average adult? |
| Human Body | `kidney-filtration` | About how much blood plasma do your kidneys filter each day? |
| Human Body | `red-blood-cell-lifespan` | About how many days does a human red blood cell live? |
| Human Body | `scalp-hairs` | About how many hairs are on the average person's scalp? |
| Human Body | `skin-area` | What is the total surface area of an average adult's skin? |
| Math | `birthday-problem` | How many people do you need in a room for a better than 50% chance that two share a birthday? |
| Math | `card-shuffles` | How many different ways can a standard 52-card deck be shuffled? |
| Math | `chess-two-moves` | How many different chess games are possible after each player has made two moves? |
| Math | `hundred-factorial-digits` | How many digits does 100! (100 factorial) have? |
| Math | `paper-folds-moon` | How many times would you have to fold a 0.1 mm sheet of paper in half for it to reach the Moon? |
| Math | `primes-below-million` | How many prime numbers are there below one million? |
| Math | `rubiks-cube` | How many possible configurations does a standard 3×3×3 Rubik's Cube have? |
| Math | `tic-tac-toe-games` | How many different possible games of tic-tac-toe are there? |
| Science | `carbon-12-atoms` | How many atoms are in 12 grams of carbon-12? |
| Science | `everest-boiling-point` | At what temperature does water boil on the summit of Mount Everest? |
| Science | `light-around-earth` | How many times could light travel around Earth's equator in one second? |
| Science | `molecules-glass-water` | About how many water molecules are in a 250 mL glass of water? |
| Science | `periodic-table-elements` | How many elements are on the periodic table? |
| Science | `solar-energy-earth` | About how much solar power continuously strikes the top of Earth's atmosphere? |
| Science | `speed-of-light` | What is the speed of light in a vacuum? |
| Science | `speed-of-sound-air` | What is the speed of sound in dry air at 20 °C? |
| Society | `africa-countries` | How many countries are in Africa? |
| Society | `australia-population` | What is the population of Australia? |
| Society | `canada-population` | What is the population of Canada? |
| Society | `eu-members` | How many member countries does the European Union have? |
| Society | `un-members` | How many member states does the United Nations have? |
| Society | `us-currency-circulation` | What is the total value of U.S. paper currency in circulation? |
| Society | `us-gdp-2024` | What was the U.S. gross domestic product (GDP) in 2024? |
| Society | `us-house-seats` | How many voting members are in the U.S. House of Representatives? |
| Society | `us-population` | What was the population of the United States in 2024? |
| Society | `us-public-roads` | How many miles of public roads are there in the United States? |
| Society | `vehicles-produced` | About how many motor vehicles (cars, trucks and buses) are produced worldwide each year? |
| Society | `world-population` | What was the world's population in mid-2024? |
| Space | `earth-diameter` | What is Earth's diameter at the equator? |
| Space | `earth-orbital-speed` | How fast does Earth travel in its orbit around the Sun? |
| Space | `earth-sun-distance` | What is the average distance from Earth to the Sun? |
| Space | `earths-in-sun` | Roughly how many Earths could fit inside the Sun by volume? |
| Space | `hubble-orbits` | How many minutes does the Hubble Space Telescope take to complete one orbit of Earth? |
| Space | `iss-altitude` | About how high above Earth's surface does the International Space Station orbit? |
| Space | `iss-speed` | How fast does the International Space Station travel in orbit? |
| Space | `light-year` | How far does light travel in one year (one light-year)? |
| Space | `mars-year` | How many Earth days long is one year on Mars? |
| Space | `moon-diameter` | What is the diameter of the Moon? |
| Space | `moon-distance` | What is the average distance from Earth to the Moon? |
| Space | `moon-surface-gravity` | If you weigh 100 kg on Earth, how much would a scale show on the Moon? |
| Space | `sunlight-travel-time` | How long does sunlight take to travel from the Sun to Earth? |
| Sports | `cricket-pitch-length` | How long is a cricket pitch between the two sets of stumps? |
| Sports | `marathon-distance` | How long is an official marathon? |
| Sports | `mlb-season-games` | How many games does each MLB team play in a regular season? |
| Sports | `nba-court-length` | How long is an NBA basketball court? |
| Sports | `soccer-ball-panels` | How many panels make up a classic black-and-white soccer ball? |
| Sports | `tour-de-france-distance` | About how far do riders cover over the three weeks of the Tour de France? |
| Technology | `ascii-characters` | How many characters are in the original ASCII character set? |
| Technology | `bitcoin-block-time` | On average, how many minutes apart are new Bitcoin blocks created? |
| Technology | `gps-satellites` | How many satellites does the U.S. GPS constellation need to provide full worldwide coverage? |
| Technology | `ipv4-addresses` | How many unique IPv4 internet addresses are possible? |
| Technology | `ipv6-addresses` | How many unique IPv6 addresses are possible? |
| Technology | `pixels-4k` | How many pixels are on a 4K TV screen? |
| Technology | `sms-length` | How many characters fit in a single standard text message (SMS)? |

## Recall (195)

| Category | ID | Question |
|---|---|---|
| Animals | `african-elephant-weight` | How much can an adult male African savanna elephant weigh? |
| Animals | `ant-species` | About how many species of ants have been described? |
| Animals | `ants-on-earth` | About how many ants are alive on Earth at any given time? |
| Animals | `arctic-tern-migration` | About how far does an Arctic tern fly on its annual round-trip migration? |
| Animals | `bat-species` | About how many bat species are there? |
| Animals | `bird-species` | About how many bird species are recognized worldwide? |
| Animals | `blue-whale-heart` | How much does a blue whale's heart weigh? |
| Animals | `blue-whale-length` | How long can a blue whale, the largest animal ever known, grow? |
| Animals | `giant-panda-bamboo` | How many kilograms of bamboo can a giant panda eat in a single day? |
| Animals | `greenland-shark-age` | Radiocarbon dating suggested the oldest Greenland shark studied was about how old? |
| Animals | `honey-flowers` | About how many flowers must honey bees visit to make one pound of honey? |
| Animals | `honeybee-colony` | About how many honey bees live in a strong hive at the peak of summer? |
| Animals | `hummingbird-wingbeats` | About how many times per second does a ruby-throated hummingbird beat its wings? |
| Animals | `hyperion-height` | How tall is Hyperion, a coast redwood and the world's tallest known living tree? |
| Animals | `insect-species` | About how many insect species have been described by scientists? |
| Animals | `mammal-species` | About how many living mammal species are known? |
| Animals | `methuselah-age` | About how old is 'Methuselah', a Great Basin bristlecone pine in California and one of the oldest known living trees? |
| Animals | `ostrich-egg-weight` | About how much does an ostrich egg weigh? |
| Animals | `peregrine-dive` | How fast can a peregrine falcon dive? |
| Earth | `amazon-river-discharge` | About how much water does the Amazon River discharge into the Atlantic every second? |
| Earth | `angel-falls` | How tall is Angel Falls in Venezuela, the world's highest uninterrupted waterfall? |
| Earth | `antarctic-ice-sea-level` | If the entire Antarctic ice sheet melted, how much would global sea level rise? |
| Earth | `antarctica-ice-thickness` | What is the average thickness of the Antarctic ice sheet? |
| Earth | `baikal-depth` | What is the maximum depth of Lake Baikal, the world's deepest lake? |
| Earth | `caspian-area` | What is the area of the Caspian Sea, the world's largest lake? |
| Earth | `challenger-deep` | How deep is the Challenger Deep, the deepest known point in the ocean? |
| Earth | `danube-countries` | How many countries does the Danube River flow through? |
| Earth | `dead-sea-salinity` | About how many times saltier than the ocean is the Dead Sea? |
| Earth | `death-valley-record` | What is the highest air temperature ever officially recorded on Earth (Death Valley, 1913)? |
| Earth | `earthquakes-per-year` | About how many detectable earthquakes happen worldwide each year? |
| Earth | `everest-height` | How tall is Mount Everest above sea level? |
| Earth | `freshwater-percent` | What percentage of all water on Earth is fresh water? |
| Earth | `grand-canyon-depth` | About how deep is the Grand Canyon at its deepest? |
| Earth | `great-lakes-water-share` | What percentage of the world's surface fresh water is held in the Great Lakes? |
| Earth | `greenland-ice-area` | About what area does the Greenland ice sheet cover? |
| Earth | `greenland-population` | What is the population of Greenland? |
| Earth | `inner-core-temp` | About how hot is Earth's inner core? |
| Earth | `lake-superior-volume` | About how much water does Lake Superior hold? |
| Earth | `lightning-temperature` | How hot can a lightning bolt heat the surrounding air? |
| Earth | `lightning-voltage` | A typical lightning flash carries up to how many volts? |
| Earth | `mauna-kea-height` | How tall is Mauna Kea in Hawaii, measured from its base on the ocean floor? |
| Earth | `mississippi-length` | How long is the Mississippi River from its source at Lake Itasca to the Gulf? |
| Earth | `mount-kilimanjaro` | How tall is Mount Kilimanjaro, Africa's highest peak? |
| Earth | `nile-length` | How long is the Nile River? |
| Earth | `ocean-average-depth` | What is the average depth of the ocean? |
| Earth | `old-faithful-interval` | About how many minutes typically pass between eruptions of Old Faithful? |
| Earth | `russia-time-zones` | How many time zones does Russia span? |
| Earth | `sweden-islands` | How many islands does Sweden have? |
| Earth | `volcanoes-active` | About how many potentially active volcanoes are there on land worldwide? |
| Earth | `yellowstone-area` | How large is Yellowstone National Park? |
| Engineering | `a380-passengers` | What is the most passengers an Airbus A380 is certified to carry? |
| Engineering | `big-ben-weight` | How much does Big Ben, the great bell in London's Elizabeth Tower, weigh? |
| Engineering | `boeing-747-built` | How many Boeing 747s were built? |
| Engineering | `burj-khalifa` | How tall is the Burj Khalifa in Dubai, the world's tallest building? |
| Engineering | `channel-tunnel` | How long is the Channel Tunnel between England and France? |
| Engineering | `concorde-speed` | What was the Concorde's typical cruising speed? |
| Engineering | `danyang-bridge` | How long is the Danyang–Kunshan Grand Bridge in China, the world's longest bridge? |
| Engineering | `eiffel-height` | How tall is the Eiffel Tower, including its antennas? |
| Engineering | `eiffel-mass` | What is the total weight of the Eiffel Tower? |
| Engineering | `eiffel-paint` | About how much paint is used each time the Eiffel Tower is repainted? |
| Engineering | `eiffel-rivets` | About how many rivets hold the Eiffel Tower together? |
| Engineering | `empire-state-build-days` | How many days did it take to build the Empire State Building? |
| Engineering | `empire-state-height` | How tall is the Empire State Building to the tip of its antenna? |
| Engineering | `ford-carrier-length` | How long is the USS Gerald R. Ford, the largest aircraft carrier ever built? |
| Engineering | `golden-gate-cable-wire` | What is the total length of wire in the Golden Gate Bridge's two main cables? |
| Engineering | `golden-gate-span` | How long is the main span of the Golden Gate Bridge, between its two towers? |
| Engineering | `golden-gate-tower-height` | How tall are the Golden Gate Bridge's towers above the water? |
| Engineering | `gotthard-tunnel` | How long is the Gotthard Base Tunnel in Switzerland, the world's longest railway tunnel? |
| Engineering | `great-pyramid-blocks` | About how many stone blocks were used to build the Great Pyramid of Giza? |
| Engineering | `great-pyramid-height` | What was the original height of the Great Pyramid of Giza? |
| Engineering | `great-wall-length` | How long is the Great Wall of China, counting all of its branches? |
| Engineering | `hoover-dam-concrete` | About how much concrete went into building the Hoover Dam? |
| Engineering | `hoover-dam-height` | How tall is the Hoover Dam? |
| Engineering | `london-eye-height` | How tall is the London Eye? |
| Engineering | `panama-canal-length` | How long is the Panama Canal from ocean to ocean? |
| Engineering | `rail-gauge` | How far apart are the rails on standard-gauge railway track? |
| Engineering | `rushmore-faces` | How tall is each face on Mount Rushmore? |
| Engineering | `saturn-v-height` | How tall was the Saturn V rocket that launched the Apollo missions? |
| Engineering | `statue-liberty` | How tall is the Statue of Liberty from the ground to the tip of its torch? |
| Engineering | `statue-liberty-copper` | How thick is the copper skin of the Statue of Liberty? |
| Engineering | `suez-canal-length` | How long is the Suez Canal? |
| Engineering | `three-gorges-capacity` | What is the generating capacity of China's Three Gorges Dam, the world's largest power station? |
| Engineering | `tokyo-skytree` | How tall is Tokyo Skytree, the world's tallest tower? |
| Engineering | `trans-siberian` | How long is the Trans-Siberian Railway from Moscow to Vladivostok? |
| Engineering | `us-dams` | About how many dams are listed in the U.S. National Inventory of Dams? |
| Everyday | `dollar-bill-lifespan` | How long does a U.S. $1 bill last in circulation, on average? |
| Everyday | `quarter-reeds` | How many ridges are on the edge of a U.S. quarter? |
| Everyday | `tshirt-water` | About how much water does it take to make one cotton T-shirt? |
| Food | `apple-varieties` | About how many apple varieties are grown around the world? |
| Food | `beef-water-footprint` | About how much water does it take, on average, to produce 1 kg of beef? |
| Food | `carolina-reaper` | What is the average heat of a Carolina Reaper pepper on the Scoville scale? |
| Food | `chocolate-cacao-beans` | About how many cacao beans are in a single cacao pod? |
| Food | `maple-sap-ratio` | About how many gallons of maple sap does it take to make one gallon of maple syrup? |
| Food | `potato-chips-us` | How many pounds of potatoes does it take to make one pound of potato chips? |
| Food | `saffron-flowers` | About how many crocus flowers does it take to make one gram of dried saffron? |
| History | `berlin-wall-length` | How long was the Berlin Wall's full border around West Berlin? |
| History | `colosseum-capacity` | About how many spectators could the Roman Colosseum hold? |
| History | `declaration-signers` | How many people signed the U.S. Declaration of Independence? |
| History | `gettysburg-words` | How many words long is Lincoln's Gettysburg Address? |
| History | `great-fire-houses` | About how many houses did the Great Fire of London destroy in 1666? |
| History | `gutenberg-bible-copies` | About how many copies of the Gutenberg Bible were originally printed (c. 1455)? |
| History | `hadrians-wall` | How long was Hadrian's Wall across northern England? |
| History | `hiroshima-yield` | What was the explosive yield of the atomic bomb dropped on Hiroshima in 1945? |
| History | `hundred-years-war` | How many years did the Hundred Years' War between England and France actually last? |
| History | `lindbergh-flight-hours` | How many hours did Charles Lindbergh's 1927 nonstop flight from New York to Paris take? |
| History | `louis-xiv-reign` | How many years did Louis XIV reign as King of France? |
| History | `magellan-voyage` | Magellan's expedition left Spain with about 270 men in 1519. How many returned in 1522 on the one surviving ship? |
| History | `mayflower-passengers` | How many passengers sailed on the Mayflower in 1620? |
| History | `ottoman-empire-years` | For about how many years did the Ottoman Empire last? |
| History | `pony-express-days` | About how many days did the Pony Express take to carry mail from Missouri to California? |
| History | `shakespeare-plays` | About how many plays did Shakespeare write? |
| History | `terracotta-army` | About how many soldier figures make up China's Terracotta Army? |
| History | `titanic-aboard` | About how many people were aboard the Titanic on its maiden voyage? |
| History | `us-constitution-words` | About how many words are in the original U.S. Constitution, not counting amendments? |
| History | `woodstock-attendance` | About how many people attended the Woodstock music festival in 1969? |
| History | `wright-first-flight` | How far did the Wright brothers' first powered flight travel in 1903? |
| History | `ww2-liberty-ships` | About how many Liberty cargo ships did the United States build during World War II? |
| Human Body | `brain-neurons` | About how many neurons are in the human brain? |
| Human Body | `dna-length-per-cell` | If you stretched out all the DNA in a single human cell, how long would it be? |
| Human Body | `genome-base-pairs` | About how many DNA base pairs make up the human genome? |
| Human Body | `protein-coding-genes` | About how many protein-coding genes do humans have? |
| Human Body | `skeletal-muscles` | About how many skeletal muscles are in the human body? |
| Human Body | `taste-buds` | About how many taste buds does an adult have? |
| Math | `powerball-odds` | How many possible Powerball number combinations are there? (One ticket's odds of winning the jackpot.) |
| Math | `shannon-number` | Claude Shannon estimated the number of possible chess games. What was his famous lower-bound estimate? |
| Math | `sudoku-grids` | How many valid completed 9×9 Sudoku grids are there? |
| Science | `carbon-14-half-life` | What is the half-life of carbon-14, used in radiocarbon dating? |
| Science | `earth-magnetic-field` | How strong is Earth's magnetic field at the surface? |
| Science | `gold-density` | How many grams does one cubic centimeter of gold weigh? |
| Science | `lhc-circumference` | How long is the ring of the Large Hadron Collider? |
| Science | `proton-electron-mass` | How many times heavier is a proton than an electron? |
| Science | `solar-constant` | How much solar power falls on one square meter at the top of Earth's atmosphere, facing the Sun? |
| Science | `speed-of-sound-water` | About how fast does sound travel through seawater? |
| Science | `trench-pressure` | At the bottom of the Mariana Trench, the water pressure is how many times normal sea-level atmospheric pressure? |
| Science | `tungsten-melting-point` | What is the melting point of tungsten, the metal with the highest melting point? |
| Science | `uranium-238-half-life` | What is the half-life of uranium-238? |
| Society | `apollo11-viewers` | About how many people watched the Apollo 11 Moon landing on TV in 1969? |
| Society | `iceland-population` | What is the population of Iceland? |
| Society | `languages-spoken` | About how many living languages are spoken in the world today? |
| Society | `library-of-congress-items` | About how many items are in the Library of Congress collections? |
| Society | `london-underground-stations` | How many stations does the London Underground serve? |
| Society | `louvre-artworks` | About how many works of art are on display at the Louvre? |
| Society | `nyc-subway-stations` | How many stations does the New York City Subway have? |
| Society | `nyc-taxi-medallions` | How many yellow taxi medallions does New York City issue? |
| Society | `tokyo-population` | What is the population of Tokyo Metropolis (the prefecture, not the wider metro area)? |
| Society | `us-national-parks` | How many national parks are in the U.S. National Park System? |
| Space | `apollo11-transit` | How long did Apollo 11 take to travel from launch to entering lunar orbit? |
| Space | `earth-age` | How old is the Earth? |
| Space | `earth-mass` | What is the mass of the Earth? |
| Space | `escape-velocity` | What is Earth's escape velocity, the speed needed to leave Earth's gravity without further thrust? |
| Space | `iss-mass` | What is the mass of the International Space Station? |
| Space | `jupiter-day` | How many hours long is a day on Jupiter (one rotation)? |
| Space | `jupiter-diameter` | What is Jupiter's diameter at its equator? |
| Space | `jwst-mirror` | How wide is the James Webb Space Telescope's primary mirror? |
| Space | `mars-diameter` | What is the diameter of Mars at its equator? |
| Space | `mars-sun-distance` | What is the average distance from Mars to the Sun? |
| Space | `mercury-year` | How many Earth days long is one year on Mercury? |
| Space | `milky-way-stars` | About how many stars are in the Milky Way? |
| Space | `moon-recession` | How many centimeters does the Moon drift away from Earth each year? |
| Space | `moonwalkers` | How many people have walked on the Moon? |
| Space | `neptune-year` | How many Earth years does Neptune take to orbit the Sun once? |
| Space | `olympus-mons-width` | About how wide is Olympus Mons, the largest volcano in the solar system, on Mars? |
| Space | `pluto-distance` | What is Pluto's average distance from the Sun? |
| Space | `proxima-distance` | How far away is Proxima Centauri, the nearest star to the Sun? |
| Space | `space-shuttle-launches` | How many missions did NASA's Space Shuttle program fly from 1981 to 2011? |
| Space | `sun-core-temp` | What is the temperature at the center of the Sun? |
| Space | `sun-diameter` | What is the diameter of the Sun? |
| Space | `sun-luminosity` | What is the Sun's total power output (luminosity)? |
| Space | `sun-surface-temp` | What is the temperature of the Sun's visible surface (photosphere)? |
| Space | `universe-age` | How old is the universe? |
| Space | `venus-rotation` | How many Earth days does Venus take to spin once on its axis? |
| Space | `venus-surface-temp` | What is the average surface temperature on Venus? |
| Sports | `baseball-stitches` | How many double stitches are on an official MLB baseball? |
| Sports | `bolt-top-speed` | What top speed did Usain Bolt reach during his 9.58 s 100 m world record in 2009? |
| Sports | `fastest-tennis-serve` | How fast was the fastest tennis serve ever recorded? |
| Sports | `golf-ball-dimples` | About how many dimples are on a typical golf ball? |
| Sports | `long-jump-record` | What is the men's long jump world record? |
| Sports | `marathon-record` | How long is the men's marathon world record (Kelvin Kiptum, 2023)? |
| Sports | `michigan-stadium` | What is the official seating capacity of Michigan Stadium ('The Big House'), the largest stadium in the U.S.? |
| Sports | `paris-2024-events` | How many medal events were held at the Paris 2024 Summer Olympics? |
| Sports | `paris-2024-gold-medal-weight` | How much did a Paris 2024 Olympic gold medal weigh? |
| Sports | `wembley-capacity` | What is the seating capacity of Wembley Stadium in London? |
| Technology | `agc-rom` | About how many kilobytes of read-only memory did the Apollo Guidance Computer have? |
| Technology | `apple-m1-transistors` | How many transistors are on Apple's M1 chip (2020)? |
| Technology | `bitcoin-supply-cap` | What is the maximum number of bitcoins that can ever exist? |
| Technology | `eniac-tubes` | About how many vacuum tubes did ENIAC contain? |
| Technology | `eniac-weight` | How much did ENIAC, one of the first general-purpose electronic computers (1945), weigh? |
| Technology | `first-hard-drive` | IBM's first hard drive, the 350 Disk Storage Unit (1956), stored how many megabytes? |
| Technology | `gps-altitude` | At what altitude do GPS satellites orbit? |
| Technology | `intel-4004-transistors` | How many transistors were on the Intel 4004 (1971), the first commercial microprocessor? |
| Technology | `microwave-frequency` | At what frequency do most microwave ovens operate? |
| Technology | `qr-numeric-capacity` | What is the most digits a single QR code can hold? |
| Technology | `undersea-cables` | What is the total length of all active submarine internet cables? |
| Technology | `unicode-code-points` | How many code points does Unicode have room for? |
| Technology | `youtube-upload-rate` | About how many hours of video are uploaded to YouTube every minute? |
