/* CLAUDESTER SONG LISTS
   One song per line: year | artist | title
   Add, edit or remove lines, keeping them between the backticks (`). Don't use | or ` inside a name.
   Years are when the SONG first came out, as a single or on an album.

   TOP, ITALIAN, CATALOGUE, WORLD and CHRISTMAS are the packs you can switch on in the game.
   Most card data comes from songseeker-hitster-playlists, used under the MIT licence:
   Copyright (c) 2024 Andreas Gruber
   
   Permission is hereby granted, free of charge, to any person obtaining a copy
   of this software and associated documentation files (the "Software"), to deal
   in the Software without restriction, including without limitation the rights
   to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
   copies of the Software, and to permit persons to whom the Software is
   furnished to do so, subject to the following conditions:
   
   The above copyright notice and this permission notice shall be included in all
   copies or substantial portions of the Software.
   
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
   OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
   SOFTWARE. */

/* TOP HITS: the best-known international songs */
const RAW_TOP = `
1954|Bill Haley & His Comets|Rock Around the Clock
1955|Little Richard|Tutti Frutti
1955|Fats Domino|Ain't That a Shame
1956|Harry Belafonte|Day-O (The Banana Boat Song)
1956|Elvis Presley|Heartbreak Hotel
1957|Elvis Presley|Jailhouse Rock
1957|Jerry Lee Lewis|Great Balls of Fire
1958|Chuck Berry|Johnny B. Goode
1958|Ritchie Valens|La Bamba
1960|Chubby Checker|The Twist
1961|Ben E. King|Stand by Me
1961|Ray Charles|Hit the Road Jack
1962|Little Eva|The Loco-Motion
1963|The Beach Boys|Surfin' U.S.A.
1963|The Beatles|She Loves You
1963|Johnny Cash|Ring of Fire
1964|Roy Orbison|Oh, Pretty Woman
1964|The Animals|The House of the Rising Sun
1965|The Rolling Stones|(I Can't Get No) Satisfaction
1965|James Brown|I Got You (I Feel Good)
1965|Bob Dylan|Like a Rolling Stone
1965|Nancy Sinatra|These Boots Are Made for Walkin'
1965|The Mamas & The Papas|California Dreamin'
1966|The Beach Boys|Good Vibrations
1966|The Monkees|I'm a Believer
1966|Percy Sledge|When a Man Loves a Woman
1966|The Rolling Stones|Paint It, Black
1967|Aretha Franklin|Respect
1967|The Doors|Light My Fire
1967|The Turtles|Happy Together
1967|Louis Armstrong|What a Wonderful World
1968|The Beatles|Hey Jude
1968|Steppenwolf|Born to Be Wild
1969|Neil Diamond|Sweet Caroline
1969|David Bowie|Space Oddity
1969|Frank Sinatra|My Way
1970|The Beatles|Let It Be
1970|Elton John|Your Song
1970|Mungo Jerry|In the Summertime
1970|Creedence Clearwater Revival|Have You Ever Seen the Rain
1971|John Lennon|Imagine
1971|Led Zeppelin|Stairway to Heaven
1971|Don McLean|American Pie
1971|John Denver|Take Me Home, Country Roads
1972|Stevie Wonder|Superstition
1972|Deep Purple|Smoke on the Water
1972|Carly Simon|You're So Vain
1973|Dolly Parton|Jolene
1973|Billy Joel|Piano Man
1973|Bob Dylan|Knockin' on Heaven's Door
1974|ABBA|Waterloo
1974|Lynyrd Skynyrd|Sweet Home Alabama
1974|Carl Douglas|Kung Fu Fighting
1974|Barry White|You're the First, the Last, My Everything
1975|Queen|Bohemian Rhapsody
1975|Pink Floyd|Wish You Were Here
1975|ABBA|Mamma Mia
1976|Eagles|Hotel California
1976|ABBA|Dancing Queen
1976|The Trammps|Disco Inferno
1976|Boney M.|Daddy Cool
1977|Bee Gees|Stayin' Alive
1977|Queen|We Will Rock You
1977|Donna Summer|I Feel Love
1977|Fleetwood Mac|Dreams
1977|David Bowie|Heroes
1978|Gloria Gaynor|I Will Survive
1978|Village People|Y.M.C.A.
1978|Chic|Le Freak
1978|Blondie|Heart of Glass
1978|The Police|Roxanne
1979|Pink Floyd|Another Brick in the Wall, Pt. 2
1979|Sister Sledge|We Are Family
1979|The Knack|My Sharona
1979|KISS|I Was Made for Lovin' You
1979|The Buggles|Video Killed the Radio Star
1979|Michael Jackson|Don't Stop 'Til You Get Enough
1980|AC/DC|Back in Black
1980|Kool & The Gang|Celebration
1980|Diana Ross|Upside Down
1980|Queen|Another One Bites the Dust
1980|Dolly Parton|9 to 5
1981|Soft Cell|Tainted Love
1981|Journey|Don't Stop Believin'
1981|The Rolling Stones|Start Me Up
1981|Queen & David Bowie|Under Pressure
1981|Phil Collins|In the Air Tonight
1982|Survivor|Eye of the Tiger
1982|Toto|Africa
1982|Michael Jackson|Billie Jean
1982|Dexys Midnight Runners|Come On Eileen
1982|Culture Club|Do You Really Want to Hurt Me
1982|The Weather Girls|It's Raining Men
1983|The Police|Every Breath You Take
1983|Eurythmics|Sweet Dreams (Are Made of This)
1983|Cyndi Lauper|Girls Just Want to Have Fun
1983|Culture Club|Karma Chameleon
1983|Irene Cara|Flashdance... What a Feeling
1983|Nena|99 Luftballons
1984|Prince|Purple Rain
1984|Wham!|Wake Me Up Before You Go-Go
1984|Bruce Springsteen|Dancing in the Dark
1984|Alphaville|Forever Young
1984|Madonna|Like a Virgin
1985|Tears for Fears|Everybody Wants to Rule the World
1985|Dire Straits|Money for Nothing
1985|Simple Minds|Don't You (Forget About Me)
1985|Kate Bush|Running Up That Hill
1986|Europe|The Final Countdown
1986|Bon Jovi|Livin' on a Prayer
1986|The Bangles|Walk Like an Egyptian
1986|Cyndi Lauper|True Colors
1987|Rick Astley|Never Gonna Give You Up
1987|Whitney Houston|I Wanna Dance with Somebody (Who Loves Me)
1987|Guns N' Roses|Sweet Child O' Mine
1987|U2|With or Without You
1987|Bill Medley & Jennifer Warnes|(I've Had) The Time of My Life
1988|Tracy Chapman|Fast Car
1988|Bobby McFerrin|Don't Worry Be Happy
1988|Enya|Orinoco Flow
1989|Madonna|Like a Prayer
1989|Kaoma|Lambada
1989|Technotronic|Pump Up the Jam
1989|Tina Turner|The Best
1990|Sinéad O'Connor|Nothing Compares 2 U
1990|Vanilla Ice|Ice Ice Baby
1990|MC Hammer|U Can't Touch This
1990|Depeche Mode|Enjoy the Silence
1990|Scorpions|Wind of Change
1990|AC/DC|Thunderstruck
1990|Madonna|Vogue
1991|Nirvana|Smells Like Teen Spirit
1991|R.E.M.|Losing My Religion
1991|Red Hot Chili Peppers|Under the Bridge
1991|Guns N' Roses|November Rain
1991|Metallica|Nothing Else Matters
1991|U2|One
1992|Whitney Houston|I Will Always Love You
1992|Radiohead|Creep
1992|Snow|Informer
1992|Ace of Base|All That She Wants
1992|R.E.M.|Everybody Hurts
1992|SNAP!|Rhythm Is a Dancer
1992|Rage Against the Machine|Killing in the Name
1993|Haddaway|What Is Love
1993|Corona|The Rhythm of the Night
1993|Culture Beat|Mr. Vain
1993|Aerosmith|Cryin'
1993|Ace of Base|The Sign
1994|The Cranberries|Zombie
1994|Mariah Carey|All I Want for Christmas Is You
1994|Rednex|Cotton Eye Joe
1994|Green Day|Basket Case
1994|Wet Wet Wet|Love Is All Around
1994|Bon Jovi|Always
1995|Oasis|Wonderwall
1995|Coolio|Gangsta's Paradise
1995|Alanis Morissette|Ironic
1995|No Doubt|Don't Speak
1995|Robert Miles|Children
1995|Scatman John|Scatman (Ski-Ba-Bop-Ba-Dop-Bop)
1995|Take That|Back for Good
1996|Spice Girls|Wannabe
1996|Toni Braxton|Un-Break My Heart
1996|The Cardigans|Lovefool
1997|The Verve|Bitter Sweet Symphony
1997|Aqua|Barbie Girl
1997|Céline Dion|My Heart Will Go On
1997|Natalie Imbruglia|Torn
1997|Backstreet Boys|Everybody (Backstreet's Back)
1997|Robbie Williams|Angels
1997|Eagle-Eye Cherry|Save Tonight
1998|Cher|Believe
1998|Britney Spears|...Baby One More Time
1998|Eiffel 65|Blue (Da Ba Dee)
1998|Lenny Kravitz|Fly Away
1998|Fatboy Slim|Praise You
1998|Vengaboys|Boom, Boom, Boom, Boom!!
1998|The Goo Goo Dolls|Iris
1999|Backstreet Boys|I Want It That Way
1999|Red Hot Chili Peppers|Californication
1999|Moby|Porcelain
1999|Lou Bega|Mambo No. 5 (A Little Bit of...)
1999|Ricky Martin|Livin' la Vida Loca
1999|blink-182|All the Small Things
1999|Santana|Smooth
2000|Eminem|The Real Slim Shady
2000|Coldplay|Yellow
2000|Linkin Park|In the End
2000|Britney Spears|Oops!... I Did It Again
2000|Daft Punk|One More Time
2000|Bon Jovi|It's My Life
2000|Modjo|Lady (Hear Me Tonight)
2000|U2|Beautiful Day
2001|Kylie Minogue|Can't Get You Out of My Head
2001|Alicia Keys|Fallin'
2001|Nickelback|How You Remind Me
2001|Sophie Ellis-Bextor|Murder on the Dancefloor
2001|Shakira|Whenever, Wherever
2001|Gorillaz|Clint Eastwood
2002|Eminem|Lose Yourself
2002|Avril Lavigne|Complicated
2002|Las Ketchup|The Ketchup Song (Aserejé)
2002|Vanessa Carlton|A Thousand Miles
2002|Robbie Williams|Feel
2002|Nelly|Dilemma
2003|The White Stripes|Seven Nation Army
2003|OutKast|Hey Ya!
2003|Beyoncé|Crazy in Love
2003|O-Zone|Dragostea Din Tei
2003|Linkin Park|Numb
2003|Black Eyed Peas|Where Is the Love?
2003|50 Cent|In da Club
2003|Evanescence|Bring Me to Life
2003|The Killers|Mr. Brightside
2003|Britney Spears|Toxic
2004|USHER|Yeah!
2004|Green Day|Boulevard of Broken Dreams
2004|Eric Prydz|Call on Me
2004|Daddy Yankee|Gasolina
2004|Akon|Lonely
2005|Gorillaz|Feel Good Inc.
2005|The Pussycat Dolls|Don't Cha
2005|Rihanna|Pon de Replay
2005|Madonna|Hung Up
2006|Amy Winehouse|Rehab
2006|Shakira|Hips Don't Lie
2006|Gnarls Barkley|Crazy
2006|Snow Patrol|Chasing Cars
2006|Justin Timberlake|SexyBack
2006|Nelly Furtado|Maneater
2007|Rihanna|Umbrella
2007|MIKA|Grace Kelly
2007|Alicia Keys|No One
2007|Leona Lewis|Bleeding Love
2007|Amy Macdonald|This Is the Life
2008|Coldplay|Viva la Vida
2008|Lady Gaga|Poker Face
2008|Katy Perry|I Kissed a Girl
2008|Kings of Leon|Sex on Fire
2008|Beyoncé|Single Ladies (Put a Ring on It)
2008|Duffy|Mercy
2008|Jason Mraz|I'm Yours
2009|The Black Eyed Peas|I Gotta Feeling
2009|Lady Gaga|Bad Romance
2009|Owl City|Fireflies
2009|Train|Hey, Soul Sister
2009|David Guetta|When Love Takes Over
2009|Ke$ha|TiK ToK
2009|Stromae|Alors on danse
2010|Adele|Rolling in the Deep
2010|Shakira|Waka Waka (This Time for Africa)
2010|Bruno Mars|Just the Way You Are
2010|Katy Perry|Firework
2010|Duck Sauce|Barbra Streisand
2011|LMFAO|Party Rock Anthem
2011|Gotye|Somebody That I Used to Know
2011|Carly Rae Jepsen|Call Me Maybe
2011|Adele|Someone Like You
2011|Avicii|Levels
2011|Rihanna|We Found Love
2011|Maroon 5|Moves Like Jagger
2011|Coldplay|Paradise
2012|PSY|Gangnam Style
2012|Lorde|Royals
2012|Icona Pop|I Love It
2012|Lana Del Rey|Summertime Sadness
2012|Bruno Mars|Locked Out of Heaven
2012|The Lumineers|Ho Hey
2012|Passenger|Let Her Go
2013|Daft Punk|Get Lucky
2013|Avicii|Wake Me Up
2013|Pharrell Williams|Happy
2013|John Legend|All of Me
2013|Miley Cyrus|Wrecking Ball
2013|OneRepublic|Counting Stars
2013|Hozier|Take Me to Church
2013|Arctic Monkeys|Do I Wanna Know?
2014|Mark Ronson|Uptown Funk
2014|Taylor Swift|Shake It Off
2014|Sia|Chandelier
2014|Ed Sheeran|Thinking Out Loud
2014|Meghan Trainor|All About That Bass
2014|Clean Bandit|Rather Be
2014|Sam Smith|Stay with Me
2015|Adele|Hello
2015|Justin Bieber|Sorry
2015|Major Lazer|Lean On
2015|Lukas Graham|7 Years
2015|Twenty One Pilots|Stressed Out
2015|Wiz Khalifa|See You Again
2015|Sia|Cheap Thrills
2016|Justin Timberlake|CAN'T STOP THE FEELING!
2016|Drake|One Dance
2016|The Chainsmokers|Closer
2016|Clean Bandit|Rockabye
2017|Ed Sheeran|Shape of You
2017|Luis Fonsi|Despacito
2017|Imagine Dragons|Believer
2017|Dua Lipa|New Rules
2017|J Balvin|Mi Gente
2017|Portugal. The Man|Feel It Still
2017|Camila Cabello|Havana
2018|Lady Gaga|Shallow
2018|Panic! At The Disco|High Hopes
2018|Lewis Capaldi|Someone You Loved
2018|Ariana Grande|thank u, next
2019|The Weeknd|Blinding Lights
2019|Billie Eilish|bad guy
2019|Tones and I|Dance Monkey
2019|Shawn Mendes|Señorita
2019|Harry Styles|Watermelon Sugar
2019|Maroon 5|Memories
2019|Dua Lipa|Don't Start Now
2020|Dua Lipa|Levitating
2020|Glass Animals|Heat Waves
2020|BTS|Dynamite
2020|The Weeknd|Save Your Tears
2021|Ed Sheeran|Bad Habits
2021|Olivia Rodrigo|drivers license
2021|Adele|Easy on Me
2021|The Kid LAROI|STAY
2021|Måneskin|I WANNA BE YOUR SLAVE
2021|Elton John|Cold Heart (PNAU Remix)
2022|Harry Styles|As It Was
2022|Taylor Swift|Anti-Hero
2022|Lizzo|About Damn Time
2022|David Guetta|I'm Good (Blue)
2022|Rema|Calm Down
2022|Sam Smith|Unholy
2023|Miley Cyrus|Flowers
2023|Dua Lipa|Houdini
2023|Teddy Swims|Lose Control
2023|Olivia Rodrigo|vampire
2024|Sabrina Carpenter|Espresso
2024|Billie Eilish|BIRDS OF A FEATHER
2024|Benson Boone|Beautiful Things
2024|ROSÉ|APT.
2024|Lady Gaga|Die With A Smile
2024|Hozier|Too Sweet
2025|Alex Warren|Ordinary
2025|Bad Bunny|DtMF
2025|Lady Gaga|Abracadabra
2025|HUNTR/X|Golden
`;

/* ITALIAN */
const RAW_IT = `
1908|Enrico Caruso|La Donna È Mobile (Rigoletto)
1916|Enrico Caruso|O Sole Mio
1932|Vittorio De Sica|Parlami d'amore Mariù
1938|Trio Lescano|Ma le gambe
1939|Gilberto Mazzi|Mille lire al mese
1943|Natalino Otto|Ho un sassolino nella scarpa
1951|Silvana Pampanini|Ma dove vai bellezza in bicicletta
1956|Renato Carosone|Tu vuò fà l'americano
1957|Tony Dallara|Come prima
1958|Domenico Modugno|Nel blu, dipinto di blu
1958|Fred Buscaglione|Buonasera signorina
1959|Adriano Celentano|Il tuo bacio è come un rock
1959|Mina|Tintarella di luna
1959|Wilma De Angelis|Nessuno
1960|Mina|Il cielo in una stanza
1960|Mina|Una zebra a pois
1961|Adriano Celentano|24.000 baci
1962|Gianni Morandi|Andavo a cento all'ora
1962|Luigi Tenco|Mi sono innamorato di te
1963|Edoardo Vianello|I Watussi
1963|Gino Paoli|Sapore di sale
1964|Bobby Solo|Una lacrima sul viso
1964|Gigliola Cinquetti|Non ho l'età
1966|Adriano Celentano|Il ragazzo della via Gluck
1966|Caterina Caselli|Nessuno mi può giudicare
1966|Equipe 84|Io ho in mente te
1967|Enzo Jannacci|Vengo anch'io. No, tu no
1967|Equipe 84|29 settembre
1967|Fausto Leali|A chi
1967|Luigi Tenco|Ciao amore, ciao
1968|Adriano Celentano|Azzurro
1968|Enzo Jannacci|Ho visto un re
1968|Patty Pravo|La bambola
1968|Piccolo Coro dell'Antoniano|Quarantaquattro gatti
1969|Iva Zanicchi|Zingara
1969|Lucio Battisti|Acqua azzurra, acqua chiara
1970|Gianni Morandi|Occhi di ragazza
1970|Ornella Vanoni|L'appuntamento
1971|Lucio Battisti|La canzone del sole
1971|Lucio Dalla|4/3/1943
1972|Lucio Battisti|Il mio canto libero
1972|Mina|Parole parole
1972|Nomadi|Io vagabondo
1973|Cugini di Campagna|Anima mia
1974|Cochi e Renato|E la vita, la vita
1974|Riccardo Cocciante|Bella senz'anima
1975|Francesco De Gregori|Rimmel
1975|Rino Gaetano|Ma il cielo è sempre più blu
1976|Angelo Branduardi|Alla fiera dell'est
1976|Riccardo Cocciante|Margherita
1977|Alan Sorrenti|Figli delle stelle
1977|Franco Califano|Tutto il resto è noia
1977|Pino Daniele|Napule è
1977|Renato Zero|Mi vendo
1977|Umberto Tozzi|Ti amo
1978|Antonello Venditti|Sotto il segno dei pesci
1978|Raffaella Carrà|Tanti auguri
1978|Rino Gaetano|Gianna
1979|Loredana Bertè|E la luna bussò
1979|Lucio Dalla|Anna e Marco
1979|Lucio Dalla|L'anno che verrà
1979|Pino Daniele|Je so' pazzo
1979|Pupo|Gelato al cioccolato
1979|Umberto Balsamo|Balla
1979|Umberto Tozzi|Gloria
1979|Vasco Rossi|Albachiara
1980|Edoardo Bennato|Sono solo canzonette
1980|Gianni Togni|Luna
1980|Pino D'Angiò|Ma quale idea
1980|Umberto Tozzi|Stella stai
1981|Claudio Baglioni|Strada facendo
1981|Franco Battiato|Centro di gravità permanente
1981|Loretta Goggi|Maledetta primavera
1981|Paolo Conte|Via con me
1981|Ricchi e Poveri|Sarà perché ti amo
1982|Al Bano & Romina Power|Felicità
1982|Franco Battiato|Voglio vederti danzare
1982|Loredana Bertè|Non sono una signora
1982|Ricchi E Poveri|Mamma Maria
1982|Vasco Rossi|Vado al massimo
1983|Francesco De Gregori|La donna cannone
1983|Gruppo Italiano|Tropicana
1983|Matia Bazar|Vacanze romane
1983|Righeira|Vamos a la playa
1983|Sergio Caputo|Un sabato italiano
1983|Toto Cutugno|L'italiano
1983|Vasco Rossi|Vita spericolata
1984|Antonello Venditti|Notte prima degli esami
1984|Eros Ramazzotti|Terra promessa
1984|Fiordaliso|Non voglio mica la luna
1984|Mango|Oro
1985|Luis Miguel|Noi ragazzi di oggi
1985|Matia Bazar|Ti sento
1985|Righeira|L'estate sta finendo
1985|Zucchero|Donne
1986|Gianna Nannini|Bello e impossibile
1986|Lucio Dalla|Caruso
1987|Eros Ramazzotti|Ma che bello questo amore
1988|Antonello Venditti|In questo mondo di ladri
1988|Lorella Cuccarini|La notte vola
1988|Massimo Ranieri|Perdere l'amore
1988|Tullio De Piscopo|Andamento lento
1989|Gianna Nannini & Edoardo Bennato|Un'Estate Italiana
1989|Mia Martini|Almeno tu nell'universo
1989|Zucchero|Diavolo in me
1990|Eros Ramazzotti|Se bastasse una canzone
1990|Ligabue|Piccola stella senza cielo
1990|Litfiba|El diablo
1990|Lucio Dalla|Attenti al lupo
1990|Pooh|Uomini soli
1991|Ligabue|Urlando contro il cielo
1991|Zucchero & Paul Young|Senza Una Donna
1992|883|Hanno ucciso l'uomo ragno
1992|Fiorella Mannoia|Il cielo d'Irlanda
1992|Luca Carboni|Mare mare
1993|883|Come mai
1993|Eros Ramazzotti|Cose Della Vita
1993|Laura Pausini|La solitudine
1993|Laura Pausini|Non c'è
1994|Ambra Angiolini|T'appartengo
1994|Jovanotti|Piove
1994|Michele Zarrillo|Cinque giorni
1994|Negrita|Cambio
1995|883|Gli anni
1995|Andrea Bocelli|Con te partirò
1995|Gianluca Grignani|Destinazione paradiso
1995|Jovanotti|L'ombelico del mondo
1995|Ligabue|Certe notti
1995|Marco Masini|Bella stronza
1995|Raf|Sei la più bella del mondo
1996|Articolo 31|Tranqi Funky
1996|Eros Ramazzotti|Più bella cosa
1996|Franco Battiato|La cura
1996|Ron|Vorrei incontrarti fra cent'anni
1996|Vasco Rossi|Sally
1997|Nek|Laura non c'è
1997|Niccolò Fabi|Capelli
1997|Paola & Chiara|Amici come prima
1997|Pino Daniele|Che male c'è
1997|Silvia Salemi|A casa di Luca
1998|Luca Carboni|Le ragazze
1998|Mina & Adriano Celentano|Acqua e sale
1999|Adriano Celentano|L'emozione non ha voce
1999|Alex Britti|Oggi sono io
1999|Anna Oxa|Senza pietà
1999|Lùnapop|50 Special
1999|Lùnapop|Qualcosa di grande
1999|Max Gazzè|Una musica può fare
2000|Carlotta|Frena
2000|Carmen Consoli|In bianco e nero
2000|Carmen Consoli|Parole di burro
2000|Gigi D'Alessio|Non dirgli mai
2000|Paola & Chiara|Vamos a bailar (Esta vida nueva)
2000|Subsonica|Tutti i miei sbagli
2000|Tiromancino|La descrizione di un attimo
2001|Delta V|Un'estate fa
2001|Elisa|Luce (Tramonti a nord est)
2001|Flaminio Maphia|Ragazze acidelle
2001|Raf|Infinito
2001|Tiziano Ferro|Perdona
2001|Tiziano Ferro|Rosso relativo
2001|Tiziano Ferro|Xdono
2001|Zucchero|Baila (Sexy Thing)
2002|Carmen Consoli|Fiori d'arancio
2002|Daniele Silvestri|Salirò
2002|Gianluca Grignani|L'aiuola
2002|Subsonica|Nuvole rapide
2003|Caparezza|Fuori dal tunnel
2003|Caparezza|Vengo dalla Luna
2003|Eiffel 65|Una notte e forse mai più
2003|Le Vibrazioni|Dedicato a te
2003|Meganoidi|Zeta reticoli
2003|Piccolo Coro dell'Antoniano|Le tagliatelle di nonna Pina
2003|Tiziano Ferro|Sere nere
2004|Biagio Antonacci|Convivendo
2005|Afterhours|Ballata per la mia piccola iena
2005|Ligabue|L'amore conta
2005|Negramaro|Mentre tutto scorre
2005|Povia|I bambini fanno "ooh..."
2006|Elisa|Eppure sentire (Un senso di te)
2006|Finley|Diventerai una star
2006|Gianna Nannini|Sei nell'anima
2006|Zero Assoluto|Svegliarsi la mattina
2007|Daniele Silvestri|La paranza
2007|Negramaro|Via le mani dagli occhi
2008|Caparezza|Vieni a ballare in Puglia
2008|Giusy Ferreri|Non ti scordar mai di me
2008|Jovanotti|A te
2009|Arisa|Sincerità
2009|Zero Assoluto|Per dimenticare
2010|Fabri Fibra|Tranne te
2010|Power Francers|Pompo nelle casse
2010|Valerio Scanu|Per tutte le volte che
2011|Modà|Tappeto di fragole
2011|Roberto Vecchioni|Chiamami ancora amore
2011|Subsonica|Istrice
2011|Tiziano Ferro|La differenza tra me e te
2012|Emma|Non è l'inferno
2012|Nina Zilli|Per sempre
2013|Marco Mengoni|L'essenziale
2014|Cesare Cremonini|Logico #1
2014|Marco Mengoni|Guerriero
2014|Subsonica|Lazzaro
2015|Baby K|Roma-Bangkok
2015|Il Volo|Grande amore
2015|Jovanotti|L'estate addosso
2015|Marco Mengoni|Ti ho voluto bene veramente
2015|Max Gazzè|Ti sembra normale
2015|Max Pezzali|È venerdì
2016|Alessandra Amoroso|Vivere a colori
2016|Calcutta|Oroscopo
2016|Cosmo|L'ultima festa
2016|Fabio Rovazzi|Andiamo a comandare
2016|J-AX|Vorrei ma non posto
2016|Selton|Voglia di infinito
2016|Thegiornalisti|Completamente
2017|Andrea Laszlo De Simone|Fiore mio
2017|Coez|La musica non c'è
2017|Francesca Michielin|Io non abito al mare
2017|Francesco Gabbani|Occidentali's Karma
2017|Thegiornalisti|Riccione
2017|Ultimo|Pianeti
2018|Cosmo|Turbo
2018|Gazzelle|Tutto qui
2018|Ghali|Cara Italia
2018|Lo Stato Sociale|Una vita in vacanza
2018|Måneskin|Torna a casa
2018|Salmo|90MIN
2018|Thegiornalisti|Felicità puttana
2019|Boomdabash|Mambo salentino
2019|Coez|È sempre bello
2019|Mahmood|Soldi
2019|Margherita Vicario|Mandela
2019|Myss Keta|PAZZESKA
2019|thasup|s!r!
2020|Carl Brave|Spigoli
2020|Diodato|Fai rumore
2020|Ernia|Superclassico
2020|Pinguini Tattici Nucleari|La storia infinita
2020|Pinguini Tattici Nucleari|Ringo Starr
2021|Colapesce|Musica leggerissima
2021|Madame|VOCE
2021|Måneskin|ZITTI E BUONI
2021|Noemi|MAKUMBA
2021|Pinguini Tattici Nucleari|Pastello bianco
2022|Dargen D'Amico|Dove si balla
2022|Elodie|Bagno a mezzanotte
2022|La Rappresentante di Lista|Ciao ciao
2022|Mahmood|Brividi
2023|Baustelle|Contro il mondo
2023|Lazza|CENERE
2023|Marco Mengoni|Due vite
2023|Tananai|TANGO
2024|Angelina Mango|La noia
2024|Annalisa|Sinceramente
2024|Mahmood|TUTA GOLD
2024|Tony Effe|SESSO E SAMBA
2025|Achille Lauro|Amore disperato
2025|Giorgia|La cura per me
2025|Giorgio Poi|les jeux sont faits
2025|Lucio Corsi|Volevo essere un duro
2025|Olly|Balorda nostalgia
`;

/* FULL CATALOGUE: every other international song */
const RAW_MORE = `
1920|Gene Austin|My Blue Heaven
1923|Paramount Jubilee Singers|When All the Saints Come Marching In
1929|Joseíto Fernández|Guajira Guantanamera
1937|Benny Goodman|Sing, Sing, Sing
1939|Glenn Miller|In The Mood
1939|Judy Garland|Over The Rainbow
1951|Kay Starr|Wheel Of Fortune
1951|Nat King Cole|Unforgettable
1952|Doris Day|A Guy Is a Guy
1953|Dean Martin|That's Amore
1953|Les Paul & Mary Ford|Vaya Con Dios
1953|Ray Charles|Mess Around
1954|Perry Como|Papa Loves Mambo
1954|Ray Charles|I've Got A Woman
1955|Chuck Berry|Maybellene
1955|Frank Sinatra|Love And Marriage
1955|The Platters|The Great Pretender
1955|The Platters|Only You (And You Alone)
1956|Bill Haley & His Comets|See You Later, Alligator
1956|Elvis Presley|Don't Be Cruel
1956|Elvis Presley|Hound Dog
1956|Fats Domino|Blueberry Hill
1956|Gene Vincent|Be-Bop-A-Lula
1956|Harry Belafonte|Banana Boat (Day-O)
1956|Louis Prima|Buona sera
1956|The Five Satins|In The Still Of The Night
1957|Danny & The Juniors|At The Hop
1957|Fats Domino|I'm Walkin'
1957|Harry Belafonte|Island In The Sun
1957|Jerry Lee Lewis|Whole Lotta Shakin' Going On
1957|Pat Boone|Love Letters In The Sand
1957|The Everly Brothers|Bye Bye Love
1957|The Everly Brothers|Wake up Little Susie
1958|Eddie Cochran|C'Mon Everybody
1958|Eddie Cochrane|Summertime Blues
1958|Little Richard|Good Golly Miss Molly
1958|Nina Simone|My Baby Just Cares for Me
1958|Peggy Lee|Fever
1958|Pérez Prado|Patricia
1958|The Champs|Tequila
1958|The Chordettes|Lollipop
1958|The Coasters|Yakety Yak
1958|The Danleers|One Summer Night
1958|The Everly Brothers|All I Have to Do Is Dream
1958|The Jamies|Summertime, Summertime
1958|The Platters|Smoke Gets In Your Eyes
1959|Bob Azzam|Mustapha
1959|Bobby Darin|Dream Lover
1959|Brenda Lee|Sweet Nothin's
1959|Cliff Richard|Living Doll
1959|Dinah Washington|What a Difference a Day Makes
1959|Jim Reeves|He'll Have to Go
1959|Paul Anka|Put Your Head On My Shoulder
1959|The Everly Brothers|('Til) I Kissed You
1960|Brenda Lee|I'm Sorry
1960|Brian Hyland|Itsy Bitsy Teenie Weenie Yellow Polka Dot Bikini
1960|Elvis Presley|It's Now or Never
1960|Etta James|At Last
1960|Maurice Williams|Stay
1960|Ray Charles|Georgia on My Mind
1960|Sam Cooke|(What A) Wonderful World
1960|The Drifters|Save the Last Dance for Me
1960|Édith Piaf|Non, je ne regrette rien
1961|Bobby Lewis|Tossin' And Turnin'
1961|Bobby Vee|Take Good Care Of My Baby
1961|Bruce Channel|Hey! Baby
1961|Chubby Checker|Let's Twist Again
1961|Del Shannon|Runaway
1961|Dion|The Wanderer
1961|Elvis Presley|Can't Help Falling in Love
1961|Harry Belafonte|Jump In The Line
1961|Helen Shapiro|Walkin' Back to Happiness
1961|Patsy Cline|Crazy
1961|Ricky Nelson|Hello Mary Lou (Goodbye Heart)
1961|The Drifters|Sweet For My Sweet
1961|The Isley Brother|Twist And Shout
1961|The Tokens|The Lion Sleeps Tonight
1962|Bob Dylan|Blowin' in the Wind
1962|Booker T. & the M.G.'s|Green Onions
1962|Chris Montez|Let's Dance
1962|Etta James|Something's Got A Hold On Me
1962|Frankie Valli & The Four Seasons|Sherry
1962|Françoise Hardy|Tous les garçons et les filles
1962|Neil Sedaka|Breaking Up Is Hard to Do
1962|Sam Cooke|Twistin' the Night Away
1962|The Contours|Do You Love Me
1963|Bobby Vinton|Blue Velvet
1963|Cliff Richard & The Shadows|Summer Holiday
1963|Jan & Dean|Surf City
1963|Lesley Gore|It's My Party
1963|Martha Reeves & The Vandellas|Heatwave
1963|Roy Orbison|Blue Bayou
1963|Stan Getz|The Girl From Ipanema
1963|The Beatles|I Want To Hold Your Hand
1963|The Chiffons|He's So Fine
1963|The Crystals|Da Doo Ron Ron
1963|The Ronettes|Be My Baby
1963|The Surfaris|Wipe Out
1964|Betty Everett|It's In His Kiss (The Shoop Shoop Song)
1964|Betty Everett|It's In The Kiss (The Shoop Shoop Song)
1964|Chuck Berry|You Never Can Tell
1964|Frank Sinatra|Fly Me To The Moon
1964|Georgie Fame & The Blue Flames|Yeh, Yeh
1964|Mandred Mann|Do Wah Diddy Diddy
1964|Mary Wells|My Guy
1964|Petula Clark|Downtown
1964|The Animals|House of the Rising Sun
1964|The Beach Boys|I Get Around
1964|The Beatles|Can't Buy Me Love
1964|The Beatles|I Feel Fine
1964|The Drifters|Under the Boardwalk
1964|The Kinks|You Really Got Me
1964|The Kinks|All Day and All of the Night
1964|The Shangri-Las|Leader Of The Pack
1964|The Supremes|Where Did Our Love Go
1964|The Supremes|Baby Love
1964|The Temptations|My Girl
1964|Them|Gloria
1965|Four Tops|I Can't Help Myself (Sugar Pie, Honey Bunch)
1965|France Gall|Poupée de cire, poupée de son
1965|Martha Reeves & The Vandellas|Dancing In The Street
1965|Nina Simone|Feeling Good
1965|Roger Miller|King Of The Road
1965|Sam The Sham & The Pharaohs|Wooly Bully
1965|Simon & Garfunkel|The Sound of Silence
1965|Sonny & Cher|I Got You Babe
1965|The Beach Boys|Barbara Ann
1965|The Beach Boys|California Girls
1965|The Beatles|Yesterday
1965|The Byrds|Mr. Tambourine Man
1965|The McCoys|Hang on Sloopy
1965|The Righteous Brothers|Unchained Melody
1965|The Spencer Davis Group|Keep On Running
1965|The Supremes|Stop! In The Name Of Love
1965|The Who|My Generation
1965|The Zombies|Summertime
1965|Tom Jones|It's Not Unusual
1965|Wilson Pickett|In the Midnight Hour
1966|Bobby Hebb|Sunny
1966|Buffalo Springfield|For What It's Worth
1966|Frank Sinatra|Strangers In The Night
1966|Herman's Hermits|No Milk Today
1966|Ike & Tina Turner|River Deep - Mountain High
1966|Jimi Hendrix|Hey Joe
1966|Marvin Gaye|It Takes Two
1966|Nancy Sinatra|Bang Bang (My Baby Shot Me Down)
1966|Nancy Sinatra & Lee Hazlewood|Summer Wine
1966|Sergio Mendes & Brasil '66|Mais Que Nada
1966|The Easybeats|Friday On My Mind
1966|The Kinks|Sunny Afternoon
1966|The Lovin' Spoonful|Summer In The City
1966|The Mamas & the Papas|Monday, Monday
1966|The Spencer Davis Group|Gimme Some Lovin'
1966|The Supremes|You Can't Hurry Love
1966|The Troggs|Wild Thing
1966|Tom Jones|Green Green Grass Of Home
1967|Aretha Franklin|Think
1967|Arthur Conley|Sweet Soul Music
1967|Cream|Sunshine Of Your Love
1967|Cuby & The Blizzards|Window Of My Eyes
1967|Erma Franklin|Piece Of My Heart
1967|Frankie Valli|Can't Take My Eyes off You
1967|Jackie Wilson|(Your Love Keeps Lifting Me) Higher & Higher
1967|Jefferson Airplane|White Rabbit
1967|Leonard Cohen|Suzanne
1967|Marlena Shaw|California Soul
1967|Marvin Gaye|Ain't No Mountain High Enough
1967|Neil Diamond|Girl, You'll Be A Woman Soon
1967|Sam & Dave|Soul Man
1967|Scott McKenzie|San Francisco (Be Sure to Wear Flowers in Your Hair)
1967|Small Faces|Itchycoo Park
1967|Smokey Robinson & The Miracles|The Tears Of A Clown
1967|Sonny & Cher|The Beat Goes On
1967|The Association|Windy
1967|The Box Tops|The Letter
1967|The Cats|Sure He's A Cat
1967|The Doors|Break on Through (To the Other Side)
1967|The Dubliners|Whiskey in the Jar
1967|The Monkees|Daydream Believer
1967|The Moody Blues|Nights In White Satin
1967|Van Morrison|Brown Eyed Girl
1968|Cliff Richard|Congratulations
1968|Cream|White Room
1968|Desmond Dekker|Israelites
1968|Dionne Warwick|Do You Know the Way to San Jose
1968|Donovan|Atlantis
1968|Dusty Springfield|Son Of A Preacher Man
1968|Elvis Presley|A Little Less Conversation
1968|Harry Nilsson|Everybody's Talkin'
1968|Jimi Hendrix|All Along the Watchtower
1968|Joe Cocker|With A Little Help From My Friends
1968|Linda Lyndell|What A Man
1968|Marvin Gaye|I Heard It through The Grapevine
1968|Nina Simone|Ain't Got No / I Got Life
1968|Otis Redding|(Sittin' On) the Dock of the Bay
1968|Simon & Garfunkel|Mrs. Robinson
1968|Sly & The Family Stone|Everyday People
1968|Small Faces|Lazy Sunday
1968|Tammy Wynette|Stand By Your Man
1968|The Edwin Hawkins Singers|Oh Happy Day
1968|The Rolling Stones|Jumpin' Jack Flash
1968|The Rolling Stones|Sympathy For The Devil
1968|The Temptations|I Could Never Love Another (After Loving You)
1968|Tom Jones|Delilah
1968|Tommy James And The Shondells|Mony Mony
1968|Zen|Hair
1968|Zombies|Time of the Season
1969|Creedence Clearwater Revival|Fortunate Son
1969|Elvis Presley|In the Ghetto
1969|Johnny Cash|A Boy Named Sue
1969|Led Zeppelin|Whole Lotta Love
1969|Norman Greenbaum|Spirit In The Sky
1969|Simon & Garfunkel|The Boxer
1969|Steam|Na Na Hey Hey Kiss Him Goodbye
1969|The 5th Dimension|Aquarius/Let The Sunshine In
1969|The Archies|Sugar, Sugar
1969|The Beatles|Get Back
1969|The Beatles|Don't Let Me Down
1969|The Beatles|Here Comes The Sun
1969|The Beatles|Come Together
1969|The Hollies|He Ain't Heavy He's My Brother
1969|The Jackson 5|I Want You Back
1969|The Rolling Stones|Honky Tonk Women
1969|The Rolling Stones|Gimme Shelter
1970|Black Sabbath|Paranoid
1970|Black Sabbath|Iron Man
1970|Charles Wright & The Watts 103rd Street Rhythm Band|Express Yourself
1970|Christie|Yellow River
1970|Creedence Clearwater Revival|Run Through The Jungle
1970|Dana|All Kinds of Everything
1970|Deep Purple|Child in Time
1970|Derek & The Dominos|Layla
1970|Desmond Dekker|You Can Get It If You Really Want
1970|Free|All Right Now
1970|George Harrison|My Sweet Lord
1970|Gordon Lightfoot|If You Could Read My Mind
1970|Ike & Tina Turner|Proud Mary
1970|James Brown|Get Up (I Feel Like Being a) Sex Machine
1970|Jimmy Cliff|You Can Get It If You Really Want It
1970|Led Zeppelin|Immigrant Song
1970|Little Richard|Freedom Blues
1970|Lynn Anderson|Rose Garden
1970|Miguel Ríos|Song of Joy - Himno a la alegría
1970|Santana|Oye Como Va
1970|Simon & Garfunkel|Bridge Over Troubled Water
1970|Stevie Wonder|Signed, Sealed, Delivered (I'm Yours)
1970|The Guess Who|American Woman
1970|The Jackson 5|ABC
1970|The Kinks|Lola
1970|Yusuf / Cat Stevens|Father And Son
1971|Al Green|Let's Stay Together
1971|America|A Horse With No Name
1971|Bill Withers|Ain't No Sunshine
1971|Black Sabbath|Children of the Grave
1971|Danyel Gerard|Butterfly
1971|David Bowie|Life On Mars?
1971|Harry Nilsson|Without You
1971|Janis Joplin|Mercedes Benz
1971|Joan Baez|The Night They Drove Old Dixie Down
1971|José Feliciano|Che Sarà
1971|Les Poppys|Non, non, rien n'a changé
1971|Middle Of The Road|Chirpy Chirpy Cheep Cheep
1971|Middle Of The Road|Sacramento
1971|Middle Of The Road|Samson And Delilah
1971|Neil Young|Heart Of Gold
1971|Rod Stewart|Maggie May
1971|Sweet|Co-Co
1971|Sweet|Funny Funny
1971|T. Rex|Bang A Gong (Get It On)
1971|T. Rex|Get It On
1971|The Doors|L.A. Woman
1971|The New Seekers|Never Ending Song Of Love
1971|The Rolling Stones|Brown Sugar
1971|The Who|Baba O'Riley
1971|Three Dog Night|Joy To The World
1971|Tom Jones|She's A Lady
1971|Tony Christie|(Is This The Way To) Amarillo
1971|Uriah Heep|Lady In Black
1972|Albert Hammond|It Never Rains in Southern California
1972|Alice Cooper|School's Out
1972|Bill Withers|Lean on Me
1972|Carpenters|Top Of The World
1972|Daniel Boone|Beautiful Sunday
1972|David Bowie|Starman
1972|Deep Purple|Highway Star
1972|Dr. Hook|Sylvia's Mother
1972|Elton John|Rocket Man (I Think It's Going To Be A Long, Long Time)
1972|John Kincade|Dreams Are Ten A Penny
1972|Johnny Nash|I Can See Clearly Now
1972|Les Humphries Singers|Mexico
1972|Lobo|I'd Love You to Want Me
1972|Lou Reed|Walk On the Wild Side
1972|Lynsey De Paul|Sugar Me
1972|Michael Jackson|Ben
1972|Neil Diamond|Song Sung Blue
1972|New World|Living Next Door to Alice
1972|Seals & Crofts|Summer Breeze
1972|Stevie Wonder|You Are The Sunshine Of My Life
1972|The Doobie Brothers|Listen to the Music
1972|The O'Jays|Love Train
1972|The Osmonds|Crazy Horses
1972|The Staple Singers|I'll Take You There
1972|The Temptations|Papa Was A Rollin' Stone
1973|Aerosmith|Dream On
1973|Albert Hammond|The Free Electric Band
1973|Bob Marley & The Wailers|Get Up, Stand Up
1973|Cliff Richard|Power to All Our Friends
1973|Demis Roussos|Schönes Madchen aus Arcadia
1973|Demis Roussos|My Friend The Wind
1973|Gilbert O'Sullivan|Get Down
1973|Golden Earring|Radar Love
1973|Hues Corporation|Rock the Boat
1973|Ike & Tina Turner|Nutbush City Limits
1973|Jim Croce|Bad, Bad Leroy Brown
1973|Led Zeppelin|D'yers Mak'er
1973|Les Humphries Singers|Mama Loo
1973|Lynyrd Skynyrd|Free Bird
1973|Nazareth|This Flight Tonight
1973|Oliver Onions|Flying Through the Air
1973|Paul McCartney & Wings|Band On The Run
1973|Paul McCartney & Wings|Live and Let Die
1973|Pink Floyd|Money
1973|Stealers Wheel|Stuck In The Middle With You
1973|Steve Miller Band|The Joker
1973|Sweet|Ballroom Blitz
1973|Terry Jacks|Seasons in the Sun
1973|The Doobie Brothers|Long Train Runnin'
1973|The Isley Brothers|Summer Breeze
1973|The New Seekers|You Won't Find Another Fool Like Me
1973|The Osmonds|Goin' Home
1973|The Rolling Stones|Angie
1973|ZZ Top|La Grange
1974|Bachman-Turner Overdrive|You Ain't Seen Nothing Yet
1974|Barry Manilow|Mandy
1974|Barry White|Can't Get Enough Of Your Love Baby
1974|Bay City Rollers|Summerlove Sensation
1974|Billy Swan|I Can Help
1974|Blue Swede|Hooked On A Feeling
1974|Bob Marley & The Wailers|No Woman No Cry
1974|Carpenters|Please Mr. Postman
1974|Eric Clapton|I Shot The Sheriff
1974|First Class|Beach Baby
1974|George McCrae|Rock Your Baby
1974|Harry Chapin|Cat's in the Cradle
1974|Kraftwerk|Autobahn
1974|Mud|Tiger Feet
1974|Nazareth|Love Hurts
1974|Paper Lace|The Night Chicago Died
1974|Shirley & Company|Shame, Shame, Shame
1974|Slade|Far Far Away
1974|Status Quo|Down Down
1974|Steely Dan|Rikki Don't Lose That Number
1974|Supertramp|School
1974|Sweet|Fox On The Run
1974|The Rubettes|Sugar Baby Love
1975|10cc|I'm Not In Love
1975|5000 Volts|I'm On Fire
1975|ABBA|SOS
1975|Aerosmith|Sweet Emotion
1975|Aerosmith|Walk This Way
1975|Barry White|Let The Music Play
1975|Bay City Rollers|Saturday Night
1975|Bob Dylan|Hurricane
1975|Bruce Springsteen|Born to Run
1975|Eric Carmen|All By Myself
1975|Frankie Valli & The Four Seasons|December, 1963 (Oh What A Night)
1975|George Baker|Una Paloma Blanca
1975|Glen Campbell|Rhinestone Cowboy
1975|Harpo|Moviestar
1975|Hot Chocolate|You Sexy Thing
1975|John Lennon|Stand by Me
1975|KC & The Sunshine Band|That's the Way (I Like It)
1975|KISS|Rock And Roll All Nite
1975|Peter Frampton|Show Me The Way
1975|Pussycat|Mississippi
1975|Rod Stewart|Sailing
1975|Silver Convention|Fly Robin Fly
1975|Steve Harley|Make Me Smile (Come up and See Me)
1975|Stretch|Why Did You Do It?
1975|The Arrows|I Love Rock 'N Roll
1975|Van McCoy & The Soul City Symphony|The Hustle
1976|ABBA|Money, Money, Money
1976|Al Stewart|Year of the Cat
1976|Bay City Rollers|I Only Wanna Be with You
1976|Bee Gees|You Should Be Dancing
1976|Blue Öyster Cult|(Don't Fear) The Reaper
1976|Boston|More Than A Feeling
1976|Brotherhood of Man|Save Your Kisses for Me
1976|Bryan Ferry|Let's Stick Together
1976|Chicago|If You Leave Me Now
1976|David Dundas|Jeans On
1976|Elton John & Kiki Dee|Don't Go Breaking My Heart
1976|Fleetwood Mac|Go Your Own Way
1976|Frank Farian|Rocky
1976|Heatwave|Boogie Nights
1976|John Miles|Music
1976|Johnny Wakelin|In Zaire
1976|Julie Covington|Don't Cry For Me Argentina
1976|Kansas|Carry on Wayward Son
1976|KC & The Sunshine Band|Shake Your Booty
1976|KISS|Detroit Rock City
1976|Ramones|Blitzkrieg Bop
1976|Smokie|Living Next Door to Alice
1976|Stevie Wonder|Sir Duke
1976|Tavares|Heaven Must Be Missing An Angel
1976|The Runaways|Cherry Bomb
1976|Thelma Houston|Don't Leave Me This Way
1976|Thin Lizzy|The Boys Are Back In Town
1976|Tina Charles|I Love to Love
1976|Vicki Sue Robinson|Turn the Beat Around
1976|Wild Cherry|Play That Funky Music
1976|Wings|Silly Love Songs
1977|ABBA|Thank You For The Music
1977|Baccara|Yes Sir, I Can Boogie
1977|Bee Gees|How Deep Is Your Love
1977|Bill Withers|Lovely Day
1977|Boney M.|Ma Baker
1977|Bonnie Tyler|It's a Heartache
1977|Cheap Trick|I Want You to Want Me
1977|Commodores|Easy
1977|Commodores|Brick House
1977|Electric Light Orchestra|Mr. Blue Sky
1977|Fleetwood Mac|Don't Stop
1977|Foreigner|Cold as Ice
1977|Grace Jones|La vie en rose
1977|Hall & Oates|Rich Girl
1977|Heart|Barracuda
1977|Iggy Pop|The Passenger
1977|John Paul Young|Love Is In The Air
1977|Leo Sayer|When I Need You
1977|Linda Ronstadt|Blue Bayou
1977|Plastic Bertrand|Ca plane pour moi
1977|Ram Jam|Black Betty
1977|Santa Esmeralda|Don't Let Me Be Misunderstood
1977|Santana|She's Not There
1977|Smokie|Lay Back in the Arms of Someone
1977|Supertramp|Give A Little Bit
1977|The Emotions|Best of My Love
1977|Wings|Mull Of Kintyre
1978|10cc|Dreadlock Holiday
1978|Barry Manilow|Copacabana
1978|Bee Gees|Night Fever
1978|Blondie|One Way Or Another
1978|Boney M.|Rivers of Babylon
1978|Boney M.|Rasputin
1978|CHIC|I Want Your Love
1978|Chris Norman|Stumblin' In
1978|Diana Ross|A Brand New Day
1978|Dire Straits|Sultans Of Swing
1978|Donna Summer|MacArthur Park
1978|Earth, Wind & Fire|September
1978|Exile|Kiss You All Over
1978|Gerry Rafferty|Baker Street
1978|Ian Dury|Hit Me with Your Rhythm Stick
1978|John Travolta|You're The One That I Want
1978|John Travolta & Olivia Newton-John|Summer Nights
1978|Kate Bush|Wuthering Heights
1978|Kenny Rogers|The Gambler
1978|Luv'|You're The Greatest Lover
1978|Meat Loaf|Paradise By the Dashboard Light
1978|Patrick Hernandez|Born To Be Alive
1978|Patti Smith|Because the Night
1978|Queen|Don't Stop Me Now
1978|Racey|Lay Your Love on Me
1978|Ramones|I Wanna Be Sedated
1978|Rod Stewart|Do Ya Think I'm Sexy?
1978|Styx|Renegade
1978|Suzi Quatro|If You Can't Give Me Love
1978|Sylvester|You Make Me Feel (Mighty Real)
1978|The Cars|Just What I Needed
1978|The Doobie Brothers|What a Fool Believes
1978|The Jacksons|Blame It on the Boogie
1978|The Pointer Sisters|Fire
1978|TOTO|Hold the Line
1978|Van Halen|Ain't Talkin' 'Bout Love
1978|Village People|In the Navy
1979|ABBA|Voulez-Vous
1979|ABBA|Gimme! Gimme! Gimme! (A Man After Midnight)
1979|AC/DC|Highway to Hell
1979|Amii Stewart|Knock On Wood
1979|Boney M.|Hooray! Hooray! It's a Holi-Holiday
1979|Captain & Tennille|Do That To Me One More Time
1979|Cliff Richard|We Don't Talk Anymore
1979|Donna Summer|Hot Stuff
1979|Earth & Fire|Weekend
1979|Earth, Wind & Fire|Boogie Wonderland
1979|Electric Light Orchestra|Don't Bring Me Down
1979|Gibson Brothers|Que Sera Mi Vida
1979|Goombay Dance Band|Sun of Jamaica
1979|KC & The Sunshine Band|Please Don't Go
1979|Nick Straker|Walk In The Park
1979|Ottawan|D.I.S.C.O.
1979|Peter Kent|It's a Real Good Feeling
1979|Rupert Holmes|Escape (The Piña Colada Song)
1979|The Alan Parsons Project|Lucifer
1979|The Clash|London Calling
1979|The Nolans|I'm in the Mood for Dancing
1979|The Police|Message In A Bottle
1979|The Sugarhill Gang|Rapper's Delight
1979|Village People|Go West
1980|ABBA|The Winner Takes It All
1980|AC/DC|You Shook Me All Night Long
1980|AC/DC|Hells Bells
1980|Barbra Streisand|Woman In Love
1980|Billy Idol|Dancing With Myself
1980|Billy Joel|It's Still Rock And Roll To Me
1980|Blondie|Call Me
1980|Blondie|The Tide Is High
1980|Bob Marley & The Wailers|Could You Be Loved
1980|Bruce Springsteen|Hungry Heart
1980|David Bowie|Ashes To Ashes
1980|Diana Ross|I'm Coming Out
1980|Diana Ross|My Old Piano
1980|Frank Duval|Angel Of Mine
1980|Frank Sinatra|Theme From New York, New York
1980|Hot Chocolate|No Doubt About It
1980|Judas Priest|Breaking the Law
1980|Lipps Inc.|Funkytown
1980|Motörhead|Ace of Spades
1980|Oliver Onions|Santamaria
1980|Olivia Newton-John & Electric Light Orchestra|Xanadu
1980|Ozzy Osbourne|Crazy Train
1980|Pat Benatar|Hit Me With Your Best Shot
1980|Pink Floyd|Run Like Hell
1980|Randy Crawford|One Day I'll Fly Away
1980|REO Speedwagon|Keep on Loving You
1980|Shakin' Stevens|You Drive Me Crazy
1980|Status Quo|What You're Proposing
1980|Stevie Wonder|Master Blaster (Jammin')
1980|T.S. Monk|Bon bon vie - Gimme the Good Life
1980|The Blues Brothers|Everybody Needs Somebody to Love
1980|The Police|De Do Do Do, De Da Da Da
1980|The Teens|Give Me More
1980|Tom Browne|Funkin' for Jamaica
1980|Ultravox|Vienna
1980|Visage|Fade To Grey
1980|Yarbrough & Peoples|Don't Stop The Music
1981|Anita Meyer|Why Tell Me Why
1981|Buck Fizz|Making Your Mind Up
1981|Central Line|Walking Into Sunshine
1981|Champaign|How 'Bout Us
1981|De Electronica's|Dance Little Birdie
1981|Depeche Mode|Just Can't Get Enough
1981|Foreigner|Juke Box Hero
1981|Grace Jones|I've Seen That Face Before (Libertango)
1981|Joan Jett & the Blackhearts|I Love Rock 'N Roll
1981|Kim Carnes|Bette Davis Eyes
1981|Kim Wilde|Kids In America
1981|Kim Wilde|Chequered Love
1981|Kraftwerk|Taschenrechner
1981|Madness|It Must Be Love
1981|Men At Work|Down Under
1981|Men at Work|Who Can It Be Now?
1981|Olivia Newton-John|Physical
1981|OMD|Maid of Orleans
1981|Ottawan|Hands Up
1981|Ph.D.|I Won't Let You Down
1981|Rick James|Super Freak
1981|Rush|Tom Sawyer
1981|Shakin' Stevens|This Ole House
1981|Sheena Easton|For Your Eyes Only
1981|Stars On 45|Stars On 45
1981|The Human League|Don't You Want Me
1981|The J. Geils Band|Centerfold
1981|The J. Geils Band|Freeze-Frame
1982|America|The Last Unicorn
1982|Asia|Heat Of The Moment
1982|Billy Idol|White Wedding
1982|Billy Joel|Goodnight Saigon
1982|Chris de Burgh|Don't Pay The Ferryman
1982|Dary Hall & John Oates|Maneater
1982|Dionne Warwick|Heartbreaker
1982|F.R. David|Words
1982|Falco|Der Kommissar
1982|George Thorogood & The Destroyers|Bad To The Bone
1982|Huey Lewis & The News|Do You Believe In Love
1982|Indeep|Last Night a D.J. Saved My Life
1982|Joe Cocker|Up Where We Belong
1982|John Mellencamp|Hurts So Good
1982|KC & The Sunshine Band|Give It Up
1982|Kool & The Gang|Let's Go Dancin' (Ooh La, La, La)
1982|Madness|Our House
1982|Men Without Hats|The Safety Dance
1982|Michael Jackson|Beat It
1982|Musical Youth|Pass The Dutchie
1982|Nena|Nur geträumt
1982|Peter Schilling|Major Tom (Völlig lösgelöst)
1982|Roxy Music|More Than This
1982|Roxy Music|Avalon
1982|Scorpions|No One Like You
1982|Steve Miller Band|Abracadabra
1982|Supertramp|It's Raining Again
1982|The Alan Parsons Project|Eye In The Sky
1982|The Clash|Should I Stay or Should I Go
1982|The Pointer Sisters|I'm So Excited
1982|TOTO|Rosanna
1982|Whitesnake|Here I Go Again
1982|Yazoo|Don't Go
1983|Accept|Balls to the Wall
1983|Bandolero|Paris Latino
1983|Billy Idol|Rebel Yell
1983|Billy Joel|Uptown Girl
1983|Bonnie Tyler|Total Eclipse of the Heart
1983|Corey Hart|Sunglasses At Night
1983|Cyndi Lauper|Time After Time
1983|David Bowie|Let's Dance
1983|Dio|Holy Diver
1983|Dire Straits|Twisting By The Pool
1983|Donna Summer|She Works Hard For The Money
1983|Duran Duran|The Reflex
1983|Elton John|I'm Still Standing
1983|Gazebo|I Like Chopin
1983|Iron Maiden|The Trooper
1983|Jimmy Cliff|Reggae Night
1983|Journey|Separate Ways
1983|Katrina & The Waves|Walking On Sunshine
1983|Laid Back|Sunshine Reggae
1983|Lionel Richie|All Night Long (All Night)
1983|Lionel Richie|Hello
1983|Madonna|Holiday
1983|Michael Sembello|Maniac
1983|Mike Oldfield|Moonlight Shadow
1983|Ozzy Osbourne|Bark at the Moon
1983|Paul Young|Come Back and Stay
1983|Robert Plant|Big Log
1983|Rod Stewart|Baby Jane
1983|Rufus, Chaka Khan|Ain't Nobody
1983|Ryan Paris|Dolce Vita
1983|Spandau Ballet|True
1983|Spandau Ballet|Gold
1983|Talking Heads|This Must Be the Place (Naive Melody)
1983|UB40|Red Red Wine
1983|Wham!|Club Tropicana
1983|Yes|Owner of a Lonely Heart
1983|ZZ Top|Sharp Dressed Man
1983|ZZ Top|Gimme All Your Lovin'
1984|a-ha|Take on Me
1984|Alphaville|Big in Japan
1984|Billy Ocean|Caribbean Queen (No More Love On the Run)
1984|Bonnie Bianco|Stay
1984|Bonnie Tyler|Holding Out for a Hero
1984|Bronski Beat|Smalltown Boy
1984|Bronski Beat|Why ?
1984|Bruce Springsteen|Born in the U.S.A.
1984|Bruce Springsteen|I'm On Fire
1984|Bryan Adams|Heaven
1984|Bryan Adams|Summer Of '69
1984|Bryan Adams|Run To You
1984|Daryl Hall & John Oates|Out of Touch
1984|Dead or Alive|You Spin Me Round (Like A Record)
1984|Depeche Mode|People Are People
1984|Don Henley|The Boys Of Summer
1984|Foreigner|I Want to Know What Love Is
1984|Frankie Goes To Hollywood|Two Tribes
1984|George Michael|Careless Whisper
1984|Glenn Frey|The Heat Is On
1984|Hanoi Rocks|Up Around The Bend
1984|Harold Faltermeyer|Axel F
1984|Jennifer Rush|The Power of Love
1984|Jermaine Jackson & Pia Zadora|When the Rain Begins to Fall
1984|John Waite|Missing You
1984|Julio Iglesias & Willie Nelson|To All the Girls I've Loved Before
1984|Kenny Loggins|Footloose
1984|Kool & The Gang|Fresh
1984|Laura Branignan|Self Control
1984|Limahl|Never Ending Story
1984|Madonna|Material Girl
1984|Miami sound Machine|Dr. Beat
1984|Nena|Irgendwie, irgendwo, irgendwann
1984|Nik Kershaw|The Riddle
1984|Opus|Live Is Life
1984|Philip Bailey & Phil Collins|Easy Lover
1984|Prince|When Doves Cry
1984|Prince|Let's Go Crazy
1984|Queen|I Want To Break Free
1984|Ratt|Round and Round
1984|Ray Parker Jr.|Ghostbusters
1984|Rockwell|Somebody's Watching Me
1984|Sade|Smooth Operator
1984|Scorpions|Rock You Like a Hurricane
1984|Scorpions|Still Loving You
1984|Stevie Wonder|I Just Called To Say I Love You
1984|Tears For Fears|Shout
1984|Tina Turner|What's Love Got to Do with It
1984|Tina Turner|Private Dancer
1984|Twisted Sister|We're Not Gonna Take It
1984|Twisted Sister|I Wanna Rock
1984|Van Halen|Jump
1984|Van Halen|Panama
1984|Wham!|Freedom
1985|Baltimora|Tarzan Boy
1985|Beagle Music|Like Ice in the Sunshine
1985|Billy Ocean|When the Going Gets Tough, The Tough Get Going
1985|Bruce Springsteen|Glory Days
1985|Cock Robin|The Promise You Made
1985|Commodores|Nightshift
1985|Corey Hart|Never Surrender
1985|David Bowie & Pat Metheny Group|This Is Not America
1985|DeBarge|Rhythm Of The Night
1985|Dire Straits|Walk Of Life
1985|Duran Duran|A View to a Kill
1985|Elton John|Nikita
1985|Eurythmics|There Must Be an Angel
1985|Falco|Rock Me Amadeus
1985|Falco|Jeanny
1985|Feargal Sharkey|A Good Heart
1985|Huey Lewis & The News|The Power Of Love
1985|Jennifer Rush|Destiny
1985|Miami Sound Machine|Conga!
1985|Miami Sound Machine|Bad Boy
1985|Modern Talking|Cheri Cheri Lady
1985|Mr. Mister|Broken Wings
1985|Paul Young|Every Time You Go Away
1985|Phil Collins|Sussudio
1985|Robert Palmer|Addicted To Love
1985|Sandra|Maria Magdalena
1985|Simply Red|Holding Back the Years
1985|Starship|We Built This City
1985|Stevie Wonder|Part-Time Lover
1985|Survivor|Burning Heart
1985|The Cult|She Sells Sanctuary
1985|The Waterboys|The Whole Of The Moon
1985|U.S.A. For Africa|We Are The World
1986|Bananarama|Venus
1986|Beastie Boys|Fight For Your Right
1986|Bon Jovi|You Give Love A Bad Name
1986|Bruce Hornsby and the Range|The Way It Is
1986|Crowded House|Don't Dream It's Over
1986|Cutting Crew|(I Just) Died In Your Arms
1986|Desireless|Voyage voyage
1986|El DeBarge|Who's Johnny
1986|Falco|The Sound of Musik
1986|Genesis|Invisible Touch
1986|Glass Tiger|Don't Forget Me (When I'm Gone)
1986|Glenn Medeiros|Nothing's Gonna Change My Love For You
1986|Jaki Graham|Set Me Free
1986|Joe Cocker|You Can Leave Your Hat On
1986|John Farnham|You're the Voice
1986|Kenny Loggins|Danger Zone
1986|Level 42|Lessons In Love
1986|Lionel Richie|Dancing On The Ceiling
1986|Madonna|La Isla Bonita
1986|MC Miker & DJ Sven|Holiday Rap
1986|Mecano|Hijo de la Luna
1986|Mel & Kim|Showing Out (Get Fresh At the Weekend)
1986|Metallica|Master Of Puppets
1986|Michael McDonald|Sweet Freedom
1986|Modern Talking|Brother Louie
1986|Patti LaBelle|On My Own
1986|Paul Simon|You Can Call Me Al
1986|Pet Shop Boys|Suburbia
1986|Peter Cetera|Glory of Love
1986|Peter Gabriel|Sledgehammer
1986|Prince|Kiss
1986|Run–D.M.C.|Walk This Way
1986|Slayer|Raining Blood
1986|The Bangles|Manic Monday
1986|The Communards|Don't Leave Me This Way
1986|The Housemartins|Caravan Of Love
1986|The Other Ones|Holiday
1986|Wham!|The Edge of Heaven
1987|Belinda Carlisle|Heaven Is A Place On Earth
1987|Billy Idol|Sweet Sixteen
1987|Def Leppard|Pour Some Sugar On Me
1987|DNA|Tom's Diner
1987|Dominoe|Here I Am
1987|Eric Carmen|Hungry Eyes
1987|Fleetwood Mac|Everywhere
1987|George Harrison|Got My Mind Set On You
1987|George Michael|Faith
1987|George Michael, Aretha Franklin|I Knew You Were Waiting (For Me)
1987|Gipsy Kings|Bamboléo
1987|Gipsy Kings|Djobi, Djoba
1987|Gloria Estefan|Can't Stay Away from You
1987|Guns N' Roses|Welcome To The Jungle
1987|Guns N' Roses|Paradise City
1987|INXS|Need You Tonight
1987|Kylie Minogue|I Should Be so Lucky
1987|Level 42|Running In The Family
1987|Los Lobos|La Bamba
1987|M/A/R/R/S|Pump up the Volume
1987|Michael Jackson|Bad
1987|Michael Jackson|Dirty Diana
1987|Midnight Oil|Beds Are Burning
1987|Mory Kanté|Yéké Yéké
1987|Mötley Crüe|Girls, Girls, Girls
1987|Patrick Swayze|She's Like the Wind
1987|Pet Shop Boys|Always on My Mind
1987|Rainbirds|Blueprint
1987|Sabrina|Boys - Summertime Love
1987|Sananda Maitreya|Dance Little Sister
1987|Sting|Englishman In New York
1987|T'Pau|China In Your Hand
1987|Taylor Dayne|Tell It to My Heart
1987|The Cure|Just Like Heaven
1987|The Proclaimers|I'm Gonna Be (500 Miles)
1987|U2|I Still Haven't Found What I'm Looking For
1988|Billy Ocean|Get Outta My Dreams, Get Into My Car
1988|Bobby Brown|My Prerogative
1988|Bon Jovi|Bad Medicine
1988|Boy Meets Girl|Waiting for a Star to Fall
1988|C.C. Catch|Backseat of Your Cadillac
1988|Danzig|Mother
1988|Eddy Grant|Gimme Hope Jo'Anna
1988|Erasure|Ship of Fools
1988|Fairground Attraction|Perfect
1988|Fancy|Flames Of Love
1988|Fine Young Cannibals|She Drives Me Crazy
1988|Four Tops|Loco in Acapulco
1988|Inner City|Big Fun
1988|Jevetta Steele|Calling You (Bagdad Cafe)
1988|Joan Jett & the Blackhearts|I Hate Myself for Loving You
1988|Kim Wilde|You Came
1988|Leonard Cohen|Everybody Knows
1988|Martika|Toy Soldiers
1988|Melissa Etheridge|Like The Way I Do
1988|Mike + The Mechanics|The Living Years
1988|Milli Vanilli|Girl I'm Gonna Miss You
1988|Neneh Cherry|Buffalo Stance
1988|New Kids On The Block|You Got It (The Right Stuff)
1988|Ofra Haza|Im Nin'alu
1988|Paula Abdul|Straight Up
1988|Pet Shop Boys|Domino Dancing
1988|Phil Collins|A Groovy Kind of Love
1988|Poison|Nothin' But A Good Time
1988|Robert Palmer|Simply Irresistible
1988|Robin Beck|First Time
1988|Rod Stewart|Crazy About Her
1988|Roxette|The Look
1988|Roxette|Dressed For Success
1988|Sade|Paradise
1988|Sam Brown|Stop
1988|Soulsister|The Way to Your Heart
1988|The Bangles|Eternal Flame
1988|Tracy Chapman|Talkin' Bout a Revolution
1988|Yazz|The Only Way Is Up
1988|Ziggy Marley & The Melody Makers|Tomorrow People
1989|Alannah Myles|Black Velvet
1989|Alice Cooper|Poison
1989|Belinda Carlisle|Leave A Light On
1989|Black Box|Ride on Time
1989|Camouflage|Love Is A Shield
1989|Cher|If I Could Turn Back Time
1989|Chris Isaak|Wicked Game
1989|Dave Stewart|Lily Was Here
1989|David Hasselhoff|Looking for Freedom
1989|De La Soul|Me, Myself And I
1989|Depeche Mode|Personal Jesus
1989|Faith No More|Epic
1989|Gipsy Kings|Volare (Nel Blu di Pinto di Blu)
1989|Gladys Knight|Licence To Kill
1989|Gloria Estefan|Oye Mi Canto
1989|Helloween|Dr. Stein
1989|Jive Bunny and the Mastermixers|Swing The Mood
1989|Lil' Louis|French Kiss
1989|Lisa Stansfield|All Around the World
1989|Madonna|Express Yourself
1989|Milli Vanilli|Girl You Know It's True
1989|Mötley Crüe|Kickstart My Heart
1989|Neneh Cherry|Manchild
1989|Phil Collins|Another Day in Paradise
1989|Phil Collins|I Wish It Would Rain Down
1989|Richard Marx|Right Here Waiting
1989|Sandra|We'll Be Together
1989|Simple Minds|Belfast Child
1989|Skid Row|18 and Life
1989|Texas|I Don't Want A Lover
1989|The Adventures Of Stevie V|Dirty Cash (Money Talks)
1989|The B-52's|Love Shack
1989|The Cure|Lullaby
1989|The Tragically Hip|New Orleans Is Sinking
1989|Tom Petty|Free Fallin'
1989|UB40|Kingston Town
1990|A Tribe Called Quest|Can I Kick It?
1990|Alice In Chains|Man in the Box
1990|Bette Midler|From a Distance
1990|C & C Music Factory|Gonna Make You Sweat (Everybody Dance Now)
1990|Cher|The Shoop Shoop Song (It's In His Kiss)
1990|Depeche Mode|Policy Of Truth
1990|EMF|Unbelievable
1990|Enigma|Sadeness
1990|Extreme|More Than Words
1990|Gary Moore|Still Got The Blues
1990|George Michael|Freedom! '90
1990|Heart|All I Wanna Do Is Make Love To You
1990|Heroes Del Silencio|Entre dos tierras
1990|Jon Bon Jovi|Blaze Of Glory
1990|Judas Priest|Painkiller
1990|Londonbeat|I've Been Thinking About You
1990|Maxi Priest|Close To You
1990|New Kids On The Block|Step By Step
1990|New Kids On The Block|Tonight
1990|New Order|World In Motion
1990|Nick Kamen|I Promised Myself
1990|Queensrÿche|Silent Lucidity
1990|Roxette|It Must Have Been Love
1990|Salt-N-Pepa|Let's Talk About Sex
1990|SNAP!|The Power
1990|Stevie B|Because I Love You
1990|The Black Crowes|Hard To Handle
1990|Vaya Con Dios|Nah Neh Nah
1990|Warrant|Cherry Pie
1990|Whitney Houston|Higher Love
1991|Amy Grant|Baby, Baby
1991|Army Of Lovers|Crucified
1991|Bee Gees|Secret Love
1991|Chesney Hawkes|The One and Only
1991|Crystal Waters|Gypsy Woman (She's Homeless)
1991|DJ Jazzy Jeff & The Fresh Prince|Summertime
1991|Genesis|No Son Of Mine
1991|Genesis|Jesus He Knows Me
1991|Gipsy Kings|Baila Me
1991|Incognito|Always There
1991|Lenny Kravitz|It Ain't Over 'Til It's Over
1991|Metallica|Enter Sandman
1991|Mike + The Mechanics|Word Of Mouth
1991|Mr. Big|To Be With You
1991|Nirvana|Come As You Are
1991|Pearl Jam|Alive
1991|Pearl Jam|Even Flow
1991|Queen|The Show Must Go On
1991|R.E.M.|Shiny Happy People
1991|Red Hot Chili Peppers|Give It Away
1991|Right Said Fred|I'm Too Sexy
1991|Right Said Fred|Don't Talk Just Kiss
1991|Roxette|Joyride
1991|Roxette|Fading Like A Flower (Every Time You Leave)
1991|Rozalla|Everybody's Free (To Feel Good)
1991|Sailor|La Cumbia
1991|Shanice|I Love Your Smile
1991|Spin Doctors|Two Princes
1991|Wet Wet Wet|Goodnight Girl
1992|4 Non Blondes|What's Up?
1992|Annie Lennox|Why
1992|Arrested Development|People Everyday
1992|Billy Ray Cyrus|Achy Breaky Heart
1992|Bobby Brown|Two Can Play That Game
1992|Boyz II Men|End Of The Road
1992|Charles & Eddie|Would I Lie To You?
1992|Crowded House|Weather With You
1992|Cyndi Lauper|The World Is Stone
1992|Double You|Please Don't Go
1992|Dr. Alban|It's My Life
1992|Eric Clapton|Tears In Heaven
1992|George Michael|Too Funky
1992|House Of Pain|Jump Around
1992|Inner Circle|Sweat (A La La La La Long)
1992|Iron Maiden|Fear of the Dark
1992|Jon Secada|Just Another Day
1992|Kris Kross|Jump
1992|Megadeth|Symphony Of Destruction
1992|Robin S.|Show Me Love
1992|Roxette|How Do You Do!
1992|Sandra|Don't Be Aggressive
1992|Shakespears Sister|Hello
1992|Silk|Freak Me
1992|Sir Mix-A-Lot|Baby Got Back
1992|Stone Temple Pilots|Plush
1992|Tasmin Archer|Sleeping Satellite
1992|The Cure|Friday I'm In Love
1992|U96|Das Boot
1992|Van Halen|Right Now
1992|Vanessa Paradis|Be My Baby
1992|Whitney Houston|I Have Nothing
1993|2 Unlimited|No Limit
1993|Apache Indian|Boom Shack-a-lack
1993|Bryan Adams|All For Love
1993|Counting Crows|Mr. Jones
1993|Culture Beat|Got to Get It
1993|Cypress Hill|Insane in the Brain
1993|DJ BoBo|Everybody
1993|Dr. Alban|Sing Hallelujah!
1993|Duran Duran|Ordinary World
1993|Duran Duran|Come Undone
1993|East 17|It's Alright
1993|H-Blockx|Risin' High
1993|Haddaway|Life
1993|James|Laid
1993|Joshua Kadison|Jessie
1993|Lenny Kravitz|Are You Gonna Go My Way
1993|Los Del Rio|Macarena
1993|M People|Moving on Up
1993|Mariah Carey|Hero
1993|Mariah Carey|Without You
1993|Mariah Carey|Dreamlover
1993|Meat Loaf|I'd Do Anything For Love (But I Won't Do That)
1993|Mr. Big|Wild World
1993|Nirvana|Heart-Shaped Box
1993|Oleta Adams|Window Of Hope
1993|Pet Shop Boys|Go West
1993|Reel 2 Real|I Like To Move It
1993|Shaggy|Oh Carolina
1993|Soul Asylum|Runaway Train
1993|Take That|Babe
1993|The Beloved|Sweet Harmony
1993|The Cranberries|Dreams
1994|Aerosmith|Crazy
1994|All-4-One|I Swear
1994|Aswad|Shine
1994|Beck|Loser
1994|Blur|Girls & Boys
1994|Blur|Parklife
1994|Bush|Machinehead
1994|Captain Hollywood Project|Flying High
1994|Dodgy|Staying Out For The Summer
1994|East 17|Stay Another Day
1994|Elton John|Circle of Life
1994|Elton John|Can You Feel the Love Tonight
1994|Erasure|Always
1994|Freak Power|Turn On, Tune In, Cop Out
1994|Green Day|When I Come Around
1994|iNi Kamoze|Here Comes the Hotstepper
1994|Joe Cocker|Summer In the City
1994|Kristine W|Feel What You Want
1994|La Bouche|Sweet Dreams
1994|Nice Little Penguins|Flying
1994|Playahitty|The Summer Is Magic
1994|Pretenders|I'll Stand by You
1994|Prince|The Most Beautiful Girl In the World
1994|Prince Ital Joe|United
1994|Roxette|Sleeping In My Car
1994|Seal|Kiss from a Rose
1994|Sheryl Crow|All I Wanna Do
1994|Soundgarden|Black Hole Sun
1994|Stone Temple Pilots|Interstate Love Song
1994|The Kelly Family|An Angel
1994|The Offspring|Self Esteem
1994|The Rembrandts|I'll Be There for You
1994|Weezer|Buddy Holly
1994|Whigfield|Saturday Night
1994|Youssou N'Dour|7 Seconds
1995|2Pac|California Love
1995|3T|Anything
1995|Ace of Base|Beautiful Life
1995|Alanis Morissette|You Oughta Know
1995|Annie Lennox|No More "I Love You's"
1995|BND|Here I Go Again
1995|Bryan Adams|Have You Ever Really Loved A Woman?
1995|Captain Jack|Captain Jack
1995|Collective Soul|December
1995|Deep Blue Something|Breakfast At Tiffany's
1995|Diana King|Shy Guy
1995|Dr. Dre|Keep Their Heads Ringin'
1995|Edwyn Collins|A Girl Like You
1995|Faithless|Insomnia
1995|Fools Garden|Lemon Tree
1995|Janet Jackson & Michael Jackson|Scream
1995|Joan Osborne|One Of Us
1995|Karl Jenkins|Adiemus
1995|La Bouche|Be My Lover
1995|LL COOL J|Doin' It
1995|Mike + The Mechanics|Over My Shoulder
1995|Montell Jordan|This is How We Do It
1995|No Doubt|Just A Girl
1995|Oasis|Don't Look Back In Anger
1995|Oasis|Champagne Supernova
1995|Paul Elstak|Rainbow In The Sky
1995|Peter Andre|Mysterious Girl
1995|Pulp|Common People
1995|Ricky Martin|María
1995|Scatman John|Scatman's World
1995|Shaggy|Boombastic
1995|Sin With Sebastian|Shut Up
1995|Sound of R.E.L.S.|Raising My Family
1995|Supergrass|Alright
1995|Technohead|I Wanna be a Hippy
1995|The Bucketheads|The Bomb! (These Sounds Fall Into My Mind)
1995|The Outhere Brothers|Boom Boom Boom
1995|The Smashing Pumpkins|1979
1995|TLC|Waterfalls
1995|Tokyo Ghetto Pussy|I Kiss Your Lips
1995|Vanessa Williams|Colors Of The Wind
1996|Babyface|How Come, How Long
1996|Backstreet Boys|Quit Playing Games
1996|Blackstreet|No Diggity
1996|Bloodhound Gang|Fire Water Burn
1996|Captain Jack|Drill Instructor
1996|Celine Dion|Because You Loved Me
1996|DJ BoBo|It's My Life
1996|DJ BoBo|Pray
1996|Donna Lewis|I Love You Always Forever
1996|En Vogue|Don't Let Go (Love)
1996|Fugees|Killing Me Softly With His Song
1996|Gala|Freed from Desire
1996|Gin Blossoms|Follow You Down
1996|Gina G|Ooh Aah...Just a Little Bit
1996|Ginuwine|Pony
1996|Jamiroquai|Cosmic Girl
1996|Jamiroquai|Virtual Insanity
1996|Mark Morrisson|Return Of The Mack
1996|Matchbox Twenty|Push
1996|Matchbox Twenty|3AM
1996|Mr. President|Coco Jamboo
1996|Neneh Cherry|Woman
1996|No Mercy|Where Do You Go
1996|Rage Against The Machine|Bulls On Parade
1996|Savage Garden|I Want You
1996|Savage Garden|To the Moon & Back
1996|Skunk Anansie|Hedonism (Just Because You Feel Good)
1996|Spice Girls|Who Do You Think You Are
1996|Sublime|What I Got
1996|The Kelly Family|I Can't Help Myself (I Love You I Want You)
1996|Toni Braxton|You're Makin' Me High
1996|TOOL|Stinkfist
1996|U96|Heaven
1996|X-Perience|A Neverending Dream
1997|All Saints|Never Ever
1997|Aqua|Doctor Jones
1997|Backstreet Boys|As Long as You Love Me
1997|Bell Book & Candle|Rescue Me
1997|Bellini|Samba de Janeiro
1997|Blur|Song 2
1997|Chumbawamba|Tubthumping (I Get Knocked Down)
1997|Cornershop|Brimful of Asha
1997|Daft Punk|Around the World
1997|Dario G|Sunchyme
1997|Deftones|My Own Summer (Shove It)
1997|Diddy|I'll Be Missing You
1997|Eternal|I Wanna Be the Only One
1997|Foo Fighters|Everlong
1997|Guano Apes|Open Your Eyes
1997|Hanson|MMMBop
1997|Janet Jackson|Together Again
1997|K-Ci & JoJo|All My Life
1997|LeAnn Rimes|How Do I Live
1997|Lighthouse Family|High
1997|Members Of Mayday|Sonic Empire
1997|Meredith Brooks|Bitch
1997|Mr. President|Jojo Action
1997|Nana Darkman|Lonely
1997|Robbie Williams|Let Me Entertain You
1997|Shania Twain|Man! I Feel Like A Woman!
1997|Smash Mouth|Walkin' On The Sun
1997|Spice Girls|Spice Up Your Life
1997|Steps|5, 6, 7, 8
1997|Stratovarius|Black Diamond
1997|The Corrs|What Can I Do?
1997|The Notorious B.I.G.|Hypnotize
1997|Third Eye Blind|Semi-Charmed Life
1997|Wamdue Project|King of My Castle
1997|White Town|Your Woman
1997|Will Smith|Men In Black
1997|Will Smith|Miami
1998|Barenaked Ladies|One Week
1998|Blind Guardian|Mirror Mirror
1998|Brandy & Monica|The Boy Is Mine
1998|Cartoons|Witch Doctor
1998|Cher|Strong Enough
1998|Dario G|Carnaval de Paris
1998|Dido|Thank You
1998|Elvis Crespo|Suavemente
1998|Emilia|Big Big World
1998|Faithless|God Is A DJ
1998|Falco|Out Of The Dark
1998|Fatboy Slim|The Rockafeller Skank
1998|Fatboy Slim|Right Here, Right Now
1998|Five|Everybody Get Up
1998|Hole|Celebrity Skin
1998|Jennifer Paige|Crush
1998|Jessica Folcker|How Will I Know (Who You Are)
1998|Korn|Freak On a Leash
1998|Liquido|Narcotic
1998|Loona|Bailando
1998|Madonna|Frozen
1998|Manic Street Preachers|If You Tolerate This Your Children Will Be Next
1998|New Radicals|You Get What You Give
1998|Placebo|Every You Every Me
1998|Pras|Ghetto Supastar (That is What You Are)
1998|Ricky Martin|The Cup of Life (La Copa De La Vida)
1998|Rob Zombie|Dragula
1998|Robbie Williams|Millennium
1998|Run–D.M.C.|It's Like That
1998|Sasha|If You Believe
1998|Scooter|How Much Is The Fish?
1998|Shania Twain|That Don't Impress Me Much
1998|Spice Girls|Stop
1998|Spice Girls|Goodbye
1998|Stardust|Music Sounds Better With You
1998|The Cardigans|My Favourite Game
1998|The Mavericks|Dance The Night Away
1998|The Offspring|Pretty Fly (For A White Guy)
1998|The Offspring|The Kids Aren't Alright
1998|The Soca Boys|Follow The Leader
1998|Vengaboys|We Like To Party!
1998|Will Smith|Gettin' Jiggy Wit It
1999|Alice Deejay|Better Off Alone
1999|Andru Donalds|All Out Of Love
1999|blink-182|What's My Age Again?
1999|Blondie|Maria
1999|Bloodhound Gang|The Bad Touch
1999|Bomfunk MC's|Freestyler
1999|Christina Aguilera|Genie In A Bottle
1999|Christina Aguilera|Come on over Baby (All I Want Is You)
1999|Crazy Town|Butterfly
1999|Creed|Higher
1999|Daddy DJ|Daddy DJ
1999|Darude|Sandstorm
1999|Destiny's Child|Say My Name
1999|Enrique Iglesias|Bailamos
1999|Five|Keep On Movin'
1999|Foo Fighters|Learn to Fly
1999|Funkstar De Luxe|Sun Is Shining
1999|Gigi D'Agostino|L'amour toujours
1999|HIM|Join Me In Death
1999|Incubus|Drive
1999|Jennifer Lopez|If You Had My Love
1999|Jennifer Lopez|Let's Get Loud
1999|Lit|My Own Worst Enemy
1999|Moloko|Sing It Back
1999|Paul Johnson|Get Get Down
1999|Rage Against The Machine|Guerrilla Radio
1999|Red Hot Chili Peppers|Scar Tissue
1999|S Club|Bring It All Back
1999|Santana|Maria Maria
1999|Santana|Corazon Espinado
1999|Sisqo|Thong Song
1999|Smash Mouth|All Star
1999|Texas|Summer Son
1999|The Corrs|Radio
1999|TLC|Unpretty
1999|TLC|No Scrubs
1999|Tom Jones|Sexbomb
1999|Travis|Why Does It Always Rain On Me?
1999|Vanessa Amorosi|Absolutely Everybody
1999|Vengaboys|We're Going To Ibiza!
1999|Vengaboys|Kiss (When The Sun Don't Shine)
1999|Westlife|If I Let You Go
2000|*NSYNC|Bye Bye Bye
2000|*NSYNC|It's Gonna Be Me
2000|3 Doors Down|Kryptonite
2000|A Touch Of Class|Around the World (La La La La La)
2000|Afroman|Because I Got High
2000|Alcatraz|Crying At the Discoteque
2000|Alizée|Moi... Lolita
2000|All Saints|Pure Shores
2000|Anastacia|I'm Outta Love
2000|Baha Men|Who Let The Dogs Out
2000|Craig David|7 Days
2000|D'Angelo|Untitled (How Does It Feel)
2000|Destiny's Child|Jumpin', Jumpin'
2000|Destiny's Child|Independent Women, Pt. 1
2000|Disturbed|Down with the Sickness
2000|DJ Ötzi|Hey Baby
2000|Eminem & Dido|Stan
2000|Enrique Iglesias, Whitney Houston|Could I Have This Kiss Forever
2000|Enya|Only Time
2000|French Affair|My Heart Goes Boom
2000|King Africa|La Bomba
2000|Kylie Minogue|Spinning Around
2000|Limp Bizkit|Rollin' (Air Raid Vehicle)
2000|Mary Mary|Shackles (Praise You)
2000|Morcheeba|Rome Wasn't Built in a Day
2000|Nelly|Ride Wit Me
2000|Nelly Furtado|I'm Like A Bird
2000|Orange Blue|She's Got That Light
2000|Papa Roach|Last Resort
2000|Reamonn|Supergirl
2000|Rednex|The Spirit of the Hawk
2000|Ricky Martin|She Bangs
2000|Robbie Williams|Rock DJ
2000|Safri Duo|Played-A-Live (The Bongo Song)
2000|Shaggy|It Wasn't Me
2000|Shaggy|Angel
2000|Sonique|It Feels So Good
2000|The Corrs|Breathless
2000|The Dandy Warhols|Bohemian Like You
2000|The Hives|Hate To Say I Told You So
2000|Toni Braxton|He Wasn't Man Enough
2000|Toploader|Dancing in the Moonlight
2000|Wheatus|Teenage Dirtbag
2001|Atomic Kitten|Whole Again
2001|blink-182|First Date
2001|Blu Cantrell|Hit 'Em Up Style (Oops!)
2001|Britney Spears|I'm a Slave 4 U
2001|Christina Aguilera|Lady Marmalade
2001|Daft Punk|Harder, Better, Faster, Stronger
2001|Dante Thomas|Miss California
2001|Destiny's Child|Survivor
2001|Destiny's Child|Bootylicious
2001|Drowning Pool|Bodies
2001|Faith Hill|There You'll Be
2001|Hermes House Band|Country Roads
2001|Ja Rule|Always On Time
2001|Janet Jackson|All For You
2001|Jimmy Eat World|The Middle
2001|Live|Overcome
2001|Manu Chao|Me Gustas Tu
2001|Mary J. Blige|Family Affair
2001|Michelle Branch|Everywhere
2001|Missy Elliott|Get Ur Freak On
2001|No Angels|Daylight in Your Eyes
2001|No Doubt|Hey Baby
2001|Ozzy Osbourne|Dreamer
2001|P!nk|Get the Party Started
2001|S Club|Don't Stop Movin'
2001|Sarah Connor|Let's Get Back To Bed - Boy!
2001|Schiller|Dream Of You
2001|Shakira|Underneath Your Clothes
2001|Stereophonics|Have A Nice Day
2001|Sum 41|Fat Lip
2001|Sylver|Forever in Love
2001|System Of A Down|Chop Suey!
2001|The Calling|Wherever You Will Go
2001|The Crash|Lauren Caught My Eye
2001|Train|Drops of Jupiter (Tell Me)
2001|USHER|U Remind Me
2001|Weezer|Island In The Sun
2002|Audioslave|Like a Stone
2002|Aventura|Obsesion
2002|Avril Lavigne|Sk8er Boi
2002|B 3|I.O.I.O.
2002|Benny Benassi|Satisfaction
2002|Busted|Year 3000
2002|Christina Aguilera|Beautiful
2002|Craig David|Rise & Fall
2002|Céline Dion|A New Day Has Come
2002|Céline Dion|I'm Alive
2002|Daniel Bedingfield|If You're Not The One
2002|Eminem|Without Me
2002|Girls Aloud|Sound Of The Underground
2002|Godsmack|I Stand Alone
2002|Good Charlotte|The Anthem
2002|Jennifer Lopez|Jenny from the Block
2002|Juanes|A Dios Le Pido
2002|Junior Senior|Move Your Feet
2002|Justin Timberlake|Cry Me a River
2002|Justin Timberlake|Rock Your Body
2002|Kate Ryan|Désenchantée
2002|Keith Urban|Somebody Like You
2002|Kelly Rowland|Dilemma Nelly
2002|Liberty X|Just A Little
2002|MadHouse|Like a Prayer
2002|Mark 'Oh|Let This Party Never End
2002|Maroon 5|This Love
2002|Nelly|Hot In Herre
2002|Outlandish|Aicha
2002|Queens of the Stone Age|No One Knows
2002|Robin Thicke|When I Get You Alone
2002|Sheryl Crow|Soak Up The Sun
2002|Sugababes|Round Round
2002|Sum 41|Still Waiting
2002|t.A.T.u.|All The Things She Said
2002|The Roots|The Seed (2.0)
2002|Westlife|World of Our Own
2002|Wonderwall|Just More
2003|50 Cent|P.I.M.P.
2003|Alexander|Free Like the Wind
2003|Alexander Klaws|Take Me Tonight
2003|Ashanti|Rock Wit U (Awww Baby)
2003|Baby Bash|Suga Suga
2003|Black Eyed Peas|Let's Get It Started
2003|Black Eyed Peas|Shut Up
2003|Britney Spears|Everytime
2003|Dido|White Flag
2003|Evanescence|My Immortal
2003|Evanescence|Going Under
2003|Fountains Of Wayne|Stacy's Mom
2003|Gavin DeGraw|I Don't Want to Be
2003|Hilary Duff|So Yesterday
2003|Jet|Are You Gonna Be My Girl
2003|Kelis|Milkshake
2003|Kevin Lyttle|Turn Me On
2003|Limp Bizkit|Behind Blue Eyes
2003|Lorna|Papi Chulo... Te Traigo El Mmmm
2003|Lumidee|Never Leave You (Uh Oooh, Uh Oooh)
2003|Nelly Furtado|Powerless (Say What You Want)
2003|Sarah Connor|Music Is The Key
2003|Scooter|Maria (I Like It Loud)
2003|Sean Paul|Get Busy
2003|Simply Red|Sunrise
2003|Stacie Orrico|Stuck
2003|The Darkness|I Believe in a Thing Called Love
2003|The Rasmus|In the Shadows
2003|The Strokes|Reptilia
2003|The Underdog Project|Summer Jam 2003
2003|Three Days Grace|I Hate Everything About You
2004|Anastacia|Left Outside Alone
2004|Anastacia|Sick and Tired
2004|Bowling For Soup|1985
2004|Ciara|1 2 Step
2004|Counting Crows|Accidentally In Love
2004|Daddy Yankee|Lo Que Pasó, Pasó
2004|Danzel|Pump It Up!
2004|Girls Aloud|Love Machine
2004|Green Day|American Idiot
2004|Green Day|Wake Me up When September Ends
2004|Gwen Stefani|Hollaback Girl
2004|Gwen Stefani|What You Waiting For?
2004|Infernal|From Paris to Berlin
2004|Jay-Z & Linkin Park|Numb/Encore
2004|John Mayer|Daughters
2004|JoJo|Leave (Get Out)
2004|Juanes|La Camisa Negra
2004|K.Maro|Femme Like U
2004|Kelly Clarkson|Breakaway
2004|Kelly Clarkson|Since U Been Gone
2004|KT Tunstall|Suddenly I See
2004|Michael Gray|The Weekend
2004|N.E.R.D|She Wants To Move
2004|Nightwish|Nemo
2004|Sarah Connor|Living To Love You
2004|Slipknot|Duality
2004|Snoop Dogg|Drop It Like It's Hot
2004|Soul Control|Chocolate (Choco Choco)
2004|Sum 41|Pieces
2004|Tiësto|Love Comes Again
2004|Yellowcard|Ocean Avenue
2005|50 Cent|Candy Shop
2005|Akcent|Kylie
2005|Backstreet Boys|Incomplete
2005|Black Eyed Peas|Pump It
2005|Bob Sinclar|Love Generation
2005|Cascada|Everytime We Touch
2005|Coldplay|Talk
2005|Daniel Powter|Bad Day
2005|Fall Out Boy|Dance, Dance
2005|Green Day|Holiday
2005|Gym Class Heroes|Cupid's Chokehold
2005|Jack Johnson|Better Together
2005|James Blunt|You're Beautiful
2005|Joana Zimmer|I Believe (give a little bit...)
2005|Kanye West, Jamie Foxx|Gold Digger
2005|Katie Melua|Nine Million Bicycles
2005|Kelly Clarkson|Because Of You
2005|Korn|Coming Undone
2005|Mariah Carey|We Belong Together
2005|Melanie C|First Day of My Life
2005|Missy Elliott|Lose Control
2005|Ne-Yo|So Sick
2005|Nickelback|Rockstar
2005|Nickelback|Photograph
2005|Plain White T's|Hey There Delilah
2005|Sean Paul|We Be Burnin'
2005|Sean Paul|Temperature
2005|Shakira|La Tortura
2005|Sugababes|Push The Button
2005|System Of A Down|B.Y.O.B.
2005|The All-American Rejects|Dirty Little Secret
2005|The Fray|How to Save a Life
2005|The Pussycat Dolls|Beep
2005|The Pussycat Dolls|Stickwitu
2005|Thirty Seconds To Mars|The Kill (Bury Me)
2005|US5|Maria
2005|Weezer|Beverly Hills
2005|Wolfmother|Joker And The Thief
2006|Alphabeat|Fascination
2006|Amy Winehouse|Back To Black
2006|Amy Winehouse|You Know I'm No Good
2006|Beyoncé|Irreplaceable
2006|Billy Talent|Red Flag
2006|Bob Sinclair|World Hold on (Children of the Sky)
2006|Bob Sinclar|Rock This Party (Everybody Dance Now)
2006|Bullet For My Valentine|Tears Don't Fall
2006|Christina Aguilera|Ain't No Other Man
2006|Christina Aguilera|Candyman
2006|Corinne Bailey Rae|Put Your Records On
2006|Fedde Le Grand|Put Your Hands Up For Detroit
2006|Fergie|Big Girls Don't Cry (Personal)
2006|Fergie|Glamorous
2006|Gwen Stefani|The Sweet Escape
2006|James Morrison|You Give Me Something
2006|Justin Timberlake|What Goes Around...Comes Around
2006|Killswitch Engage|My Curse
2006|Lordi|Hard Rock Hallelujah
2006|Muse|Supermassive Black Hole
2006|My Chemical Romance|Welcome to the Black Parade
2006|Nelly Furtado|Say It Right
2006|Nelly Furtado|All Good Things (Come To An End)
2006|Panic! At The Disco|I Write Sins Not Tragedies
2006|Paolo Nutini|New Shoes
2006|Red Hot Chili Peppers|Snow (Hey Oh)
2006|Rihanna|SOS
2006|Scissor Sisters|I Don't Feel Like Dancin'
2006|September|Cry for You
2006|Sunrise Avenue|Fairytale Gone Bad
2006|Take That|Patience
2006|Texas Lightning|No No Never
2006|The Fratellis|Chelsea Dagger
2006|The Red Jumpsuit Apparatus|Face Down
2007|A Fine Frenzy|Almost Lover
2007|Alex Gaudino|Destination Calabria
2007|Avril Lavigne|Girlfriend
2007|Beyoncé & Shakira|Beautiful Liar
2007|Colbie Caillat|Bubbly
2007|Enrique Iglesias|Do You Know? (The Ping Pong Song)
2007|Flo Rida|Low
2007|Foo Fighters|The Pretender
2007|James Blunt|1973
2007|Jordin Sparks|No Air
2007|Justice|D.A.N.C.E
2007|Kaiser Chiefs|Ruby
2007|Kanye West|Stronger
2007|Kid Rock|All Summer Long
2007|Leona Lewis|Better in Time
2007|Linkin Park|What I've Done
2007|M.I.A.|Paper Planes
2007|Madcon|Beggin
2007|Mark Medlock|You Can Get It
2007|Mark Ronson, Amy Winehouse|Valerie
2007|Marquess|Vayamos compañeros
2007|MGMT|Kids
2007|Mika|Relax, Take It Easy
2007|MIKA|Happy Ending
2007|MIKA|Big Girl (You Are Beautiful)
2007|Monrose|Hot Summer
2007|Natasha Bedingfield|Soulmate
2007|Paramore|Misery Business
2007|Rihanna|Don't Stop The Music
2007|Sara Bareilles|Love Song
2007|Sean Kingston|Beautiful Girls
2007|Seether|Fake It
2007|Soulja Boy|Crank That (Soulja Boy)
2007|Sugababes|About You Now
2007|Take That|Shine
2007|The Ting Tings|That's Not My Name
2007|The Veronicas|Untouched
2007|Timbaland|Apologize
2007|Timbaland|The Way I Are
2008|Agnes|Release Me
2008|Alesha Dixon|The Boy Does Nothing
2008|Beyoncé|Halo
2008|Britney Spears|Womanizer
2008|Cascada|Because the Night
2008|Emiliana Torrini|Jungle Drum
2008|Eric Prydz|Pjanoo
2008|Gabriella Cilmi|Sweet About Me
2008|Kate Ryan|Ella Elle l'A
2008|Katy Perry|Hot N Cold
2008|Lady Gaga|Paparazzi
2008|Lady Gaga|Just Dance
2008|Laurent Wolf|No Stress
2008|Leona Lewis|Run
2008|Lily Allen|Fuck You
2008|Madonna|4 Minutes
2008|Mark Medlock|Summer Love
2008|Milow|Ayo Technology
2008|Ne-Yo|Closer
2008|P!nk|So What
2008|Rise Against|Savior
2008|Slipknot|Psychosocial
2008|Soulja Boy|Kiss Me Thru The Phone
2008|The Killers|Human
2008|The Pussycat Dolls|When I Grow Up
2008|Thomas Godoj|Love Is You
2009|a-ha|Foot Of The Mountain
2009|Breaking Benjamin|I Will Not Bow
2009|Caro Emerald|A Night Like This
2009|Cascada|Evacuate the Dancefloor
2009|Cheryl|Fight For This Love
2009|Edward Maya & Vika Jigulina|Stereo Love
2009|Flo Rida|Right Round
2009|Gossip|Heavy Cross
2009|Iyaz|Replay
2009|Jason Derulo|Whatcha Say
2009|K'NAAN|Wavin' Flag
2009|Kelly Clarkson|My Life Would Suck Without You
2009|Keri Hilson|Knock You Down
2009|Lady A|Need You Now
2009|Lady Gaga|Telephone
2009|Lily Allen|Not Fair
2009|Michael Bublé|Haven't Met You Yet
2009|Miley Cyrus|The Climb
2009|Miley Cyrus|Party In The U.S.A.
2009|Muse|Uprising
2009|Pitbull|I Know You Want Me (Calle Ocho)
2009|Skillet|Monster
2009|Taio Cruz|Break Your Heart
2009|Three Days Grace|Break
2010|A Day To Remember|All I Want
2010|Alexandra Stan|Mr. Saxobeat
2010|Aloe Blacc|I Need A Dollar
2010|Avenged Sevenfold|Nightmare
2010|B.o.B|Airplanes
2010|Black Eyed Peas|The Time (Dirty Bit)
2010|Bruno Mars|The Lazy Song
2010|Bruno Mars|Grenade
2010|Bullet For My Valentine|Your Betrayal
2010|CeeLo Green|Fuck You
2010|Chris Brown|Yeah 3x
2010|Don Omar|Danza Kuduro
2010|Far east movement, The cataracs & Dev|Like a G6
2010|Foster The People|Pumped Up Kicks
2010|Hurts|Stay
2010|INNA|Amazing
2010|INNA|Sun Is Up
2010|Justin Bieber|Baby
2010|Katy Perry|California Gurls
2010|Kesha|We R Who We R
2010|Kings of Leon|Radioactive
2010|Lady Gaga|Alejandro
2010|Laura Jansen|Wicked World
2010|Lena|Satellite
2010|Loona|Vamos A La Playa
2010|Madcon|Glow
2010|Martin Solveig|Hello
2010|Mike Posner|Cooler Than Me
2010|My Chemical Romance|Na Na Na (Na Na Na Na Na Na Na Na Na)
2010|P!nk|Raise Your Glass
2010|Rihanna|Only Girl (In The World)
2010|Robyn|Hang with Me
2010|Taio Cruz|Dynamite
2010|Taio Cruz|Higher
2010|The Black Keys|Howlin' for You
2010|The Drums|Lets Go Surfing
2010|Usher|More
2010|Usher|DJ Got Us Fallin' In Love
2010|Yolanda Be Cool|We No Speak Americano
2010|Zaz|Je veux
2011|Adele|Set Fire To The Rain
2011|Beyoncé|Run the World (Girls)
2011|Black Stone Cherry|White Trash Millionaire
2011|Capital Cities|Safe And Sound
2011|David Guetta & Sia|Titanium
2011|DJ Antoine|Welcome to St. Tropez
2011|Ed Sheeran|The A Team
2011|Flo Rida|Good Feeling
2011|Florence + The Machine|Shake It Out
2011|fun.|We Are Young
2011|Gusttavo Lima|Balada
2011|Gym Class Heroes|Stereo Hearts
2011|Hot Chelle Rae|Tonight Tonight
2011|Jennifer Lopez|On The Floor
2011|Jessie J|Price Tag
2011|Jessie J|Domino
2011|Jessie J|Price Tag ft. B.o.B
2011|Kelly Clarkson|Stronger (What Doesn't Kill You)
2011|Lady Gaga|The Edge Of Glory
2011|Lady Gaga|Born This Way
2011|Lana Del Rey|Video Games
2011|LMFAO|Sexy And I Know It
2011|Macklemore & Ryan Lewis|Can't Hold Us
2011|Marlon Roudette|New Age
2011|Michel Teló|Nossa Nossa (Ai Se Eu Te Pego)
2011|Mika|Elle me dit
2011|Neon Trees|Everybody Talks
2011|Nickelback|When We Stand Together
2011|Of Monsters and Men|Little Talks
2011|One Direction|What Makes You Beautiful
2011|Pitbull|Give Me Everything
2011|Rise Against|Satellite
2011|Sick Puppies|You're Going Down
2011|Sunrise Avenue|Hollywood Hills
2011|Taio Cruz|Hangover
2011|Taio Cruz|World In Our Hands
2011|The Black Keys|Lonely Boy
2012|Alicia Keys|Girl on Fire
2012|Arctic Monkeys|R U Mine?
2012|Asaf Avidan|One Day / Reckoning Song
2012|Bastille|Pompeii
2012|Emeli Sandé|Next To Me
2012|Flo Rida|Whistle
2012|fun.|Some Nights
2012|Halestorm|I Miss the Misery
2012|Imagine Dragons|Demons
2012|Imagine Dragons|On Top Of The World
2012|Jason Mraz|I Won't Give Up
2012|Kesha|Die Young
2012|Loreen|Euphoria
2012|Macklemore & Ryan Lewis|Thrift Shop
2012|Maroon 5|Payphone
2012|Nicki Minaj|Starships
2012|Olly Murs|Troublemaker
2012|OMI|Cheerleader
2012|One Direction|Live While We're Young
2012|Owl City|Good Time
2012|P!nk|Just Give Me A Reason
2012|Rihanna|Diamonds
2012|Robbie Williams|Candy
2012|Stone Sour|Absolute Zero
2012|Swedish House Mafia|Don't You Worry Child
2012|Tacabro|Tacata
2012|The Script|Hall of Fame
2012|Tom Odell|Another Love
2012|Train|Drive By
2012|Triggerfinger|I Follow Rivers
2012|Will.i.am|Scream & Shout
2013|American Authors|Best Day Of My Life
2013|Ariana Grande|The Way
2013|Avenged Sevenfold|Hail to the King
2013|Avicii|Hey Brother
2013|Bring Me The Horizon|Sleepwalking
2013|DJ Snake and Lil Jon|Turn Down for What
2013|Dropkick Murphys|Rose Tattoo
2013|DVBBS & Borgeous|Tsunami
2013|Ellie Goulding|Burn
2013|George Ezra|Budapest
2013|Indila|Dernière danse
2013|Jason Derulo|Talk Dirty
2013|Justin Timberlake|Mirrors
2013|Katy Perry|Roar
2013|Klingande|Jubel
2013|MAGIC!|Rude
2013|Major Lazer|Watch out for This (Bumaye)
2013|Martin Garrix|Animals
2013|Milky Chance|Stolen Dance
2013|Mr. Probz|Waves
2013|Naughty Boy|La La La
2013|Nico & Vinz|Am I wrong
2013|Niels Geusebroek|Take Your Time Girl
2013|One Direction|Story of My Life
2013|OneRepublic|Love Runs Out
2013|OneRepublic|Run
2013|Paramore|Still into You
2013|Robin Thicke, T.I. & Pharrell|Blurred Lines
2013|Rudimental|Waiting All Night
2013|Stromae|Papaoutai
2013|Volbeat|Lola Montez
2014|Amaranthe|Drop Dead Cynical
2014|Ariana Grande|Problem
2014|AronChupa|I'm an Albatraoz
2014|Calvin Harris|Summer
2014|Charli xcx|Boom Clap
2014|David Guetta|Lovers on the Sun
2014|Ed Sheeran|Photograph
2014|Ed Sheeran|Sing
2014|Ella Henderson|Ghost
2014|Elle King|Ex's & Oh's
2014|Fall Out Boy|Centuries
2014|Iggy Azalea|Fancy
2014|James Bay|Hold Back The River
2014|Jessie J|Bang Bang
2014|Lost Frequencies|Are You With Me
2014|Mando Diao|Black Saturday
2014|Marlon Roudette|When The Beat Drops Out
2014|Maroon 5|Animals
2014|Meghan Trainor|Dear Future Husband
2014|Robin Schulz, Lilly Wood and The Prick|Prayer in C
2014|Royal Blood|Figure It Out
2014|Sabaton|To Hell and Back
2014|Sheppard|Geronimo
2014|Taylor Swift|Blank Space
2014|The Pretty Reckless|Heaven Knows
2014|The Script|Superheroes
2014|The Struts|Could Have Been Me
2014|WALK THE MOON|Shut Up and Dance
2015|Alan Walker|Faded
2015|Alvaro Soler|El Mismo Sol
2015|Avicii|Waiting For Love
2015|Axwell/Ingrosso|Sun Is Shining
2015|Breaking Benjamin|Angels Fall
2015|Calvin Harris|How Deep Is Your Love
2015|Charlie Puth|Marvin Gaye
2015|Charlie Puth|One Call Away
2015|David Guetta|Hey Mama
2015|Desiigner|Panda
2015|Disturbed|The Sound of Silence
2015|Disturbed|The Vengeful One
2015|DNCE|Cake By The Ocean
2015|Ellie Goulding|Love Me Like You Do
2015|Felix Jaehn|Ain't Nobody (Loves Me Better)
2015|Felix Jaehn|Book Of Love
2015|Fifth Harmony|Worth It
2015|Five Finger Death Punch|Jekyll and Hyde
2015|Jason Derulo|Want to Want Me
2015|Jess Glynne|Hold My Hand
2015|Justin Bieber|Love Yourself
2015|Justin Bieber|What Do You Mean?
2015|Kygo|Stole the Show
2015|Madcon|Don't Worry
2015|Nicky Jam & Enrique Iglesias|El Perdón
2015|Olly Alexander (Years & Years)|King
2015|Powerwolf|Army of the Night
2015|Robin Schulz|Sugar
2015|Shinedown|Cut the Cord
2015|Synapson|All In You
2015|The Weeknd|Can't Feel My Face
2015|Tieks|Sunshine
2015|X Ambassadors|Renegades
2015|Zara Larsson|Lush Life
2016|Alessia Cara|Scars To Your Beautiful
2016|Alice Merton|No Roots
2016|Alvaro Soler|Sofia
2016|Birdy|Keeping Your Head Up
2016|Calvin Harris|My Way
2016|Charlie Puth|We Don't Talk Anymore
2016|Dean Lewis|Waves
2016|Dennis Lloyd|Nevermind
2016|DJ Snake|Let Me Love You
2016|Douwe Bob|Slow Down
2016|Fifth Harmony|Work from Home
2016|Fitz and The Tantrums|HandClap
2016|Galantis|No Money
2016|Ghost|Square Hammer
2016|Imany, Filatov & Karas|Don't Be So Shy
2016|Jain|Makeba
2016|Jennifer Lopez|Ain't Your Mama
2016|Jonas Blue|Perfect Strangers
2016|Kungs|This Girl (Kungs Vs. Cookin' On 3 Burners)
2016|Maggie Lindemann|Pretty Girl
2016|Panic! At The Disco|Don't Threaten Me with a Good Time
2016|Rag'n'Bone Man|Human
2016|Rihanna|Work
2016|Royal Republic|Getting Along
2016|Shawn Mendes|Mercy
2016|Shawn Mendes|Treat You Better
2016|Shawn Mendes|There's Nothing Holdin' Me Back
2016|Sia|Unstoppable
2016|Sia|The Greatest
2016|Skillet|Feel Invincible
2016|Volbeat|The Devil's Bleeding Crown
2016|ZAYN|Pillowtalk
2017|ALMA|Chasing Highs
2017|Armin van Buuren|Sunny Days
2017|Asking Alexandria|Alone In A Room
2017|Avicii|Without You
2017|Axwell Ingrosso|More Than You Know
2017|Calvin Harris|Feels
2017|Charlie Puth|Attention
2017|Charlotte Cardin|Main Girl
2017|DJ Khaled|Wild Thoughts
2017|Greta Van Fleet|Highway Tune
2017|Harry Styles|Sign of the Times
2017|Imagine Dragons|Thunder
2017|Imagine Dragons|Whatever It Takes
2017|Jaymes Young|Infinity
2017|Julia Michaels|Issues
2017|Kendrick Lamar|HUMBLE.
2017|Kygo|It Ain't Me
2017|Luis Fonsi & Demo Lovato|Échame La Culpa
2017|Miley Cyrus|Malibu
2017|Niall Horan|Slow Hands
2017|P!nk|What About Us
2017|Papa Roach|Help
2017|Post Malone|rockstar
2017|Rita Ora|Your Song
2017|Shouse|Love Tonight
2017|Sia|Santa's Coming for Us
2017|Stone Sour|Song #3
2017|Taylor Swift|Look What You Made Me Do
2017|The Chainsmokers|Something Just Like This
2017|The Glorious Sons|S.O.S. (Sawed Off Shotgun)
2017|The Killers|Run For Cover
2018|5 Seconds of Summer|Youngblood
2018|Alvaro Soler|La Cintura
2018|Ariana Grande|no tears left to cry
2018|Ava Max|Sweet but Psycho
2018|Calvin Harris|One Kiss
2018|Calvin Harris|Promises
2018|Cardi B, Bad Bunny and J Balvin|I Like It
2018|Childish Gambino|This is America
2018|Clean Bandit|Solo
2018|Dean Lewis|Be Alright
2018|Dynoro|In My Mind
2018|Ghost|Dance Macabre
2018|Godsmack|Bulletproof
2018|Greta Van Fleet|You're The One
2018|Jain|Alright
2018|Jonas Blue|Rise
2018|Juice WRLD|Lucid Dreams
2018|Lauren Daigle|You Say
2018|Mark Ronson|Nothing Breaks Like a Heart
2018|Marshmello and Bastille|Happier
2018|Martin Garrix|High On Life
2018|Parkway Drive|Prey
2018|Rita Ora|Anywhere
2018|Rita Ora|Let You Love Me
2018|Rudimental|These Days
2018|Selena Gomez|Back To You
2018|The Weeknd|Pray For Me
2018|Zedd|The Middle
2019|Alan Walker|Alone, Pt. II
2019|Ariana Grande|7 Rings
2019|Ava Max|So Am I
2019|Avicii|SOS
2019|Black Eyed Peas and J Balvin|Ritmo
2019|Conkarah|Banana
2019|Daddy Yankee|Con Calma
2019|Dermot Kennedy|Power Over Me
2019|DJ Snake|Loco Contigo
2019|Doja Cat|Say So
2019|Duncan Laurence|Arcade
2019|Ed Sheeran & Justin Bieber|I Don't Care
2019|Harry Styles|Adore You
2019|Harry Styles|Golden
2019|I Prevail|Hurricane
2019|Jonas Brothers|Sucker
2019|Justin Wellington|Iko Iko (My Bestie)
2019|Lewis Capaldi|Before You Go
2019|Lil Nas X|Old Town Road
2019|Lizzo|Good as Hell
2019|Mabel|Don't Call Me Up
2019|Master KG|Jerusalema
2019|MEDUZA|Lose Control
2019|Motionless In White|Another Life
2019|Nea|Some Say
2019|Nicky Jam & J Balvin|X
2019|Post Malone|Circles
2019|Powfu|death bed (coffee for your head)
2019|Sam Feldt|Post Malone
2019|Sheppard|Die Young
2019|Spargo|You And Me
2019|Taylor Swift|Cruel Summer
2019|Topic|Breaking Me
2020|24kGoldn|Mood
2020|All Time Low|Monsters
2020|Architects|Animals
2020|Ava Max|Kings & Queens
2020|Billie Eilish|No Time To Die
2020|Clean Bandit|Tick Tock
2020|Corey Taylor|CMFT Must Be Stopped
2020|Drake|Toosie Slide
2020|Dua Lipa|Break My Heart
2020|From Ashes to New|Panic
2020|Jawsh 685|Savage Love
2020|Joel Corry|Head & Heart
2020|Jonas Brothers|What A Man Gotta Do
2020|Justin Bieber|Yummy
2020|Kali Uchis|Telepatía
2020|MGK|Bloody Valentine
2020|Michael Patrick Kelly|Beautiful Madness
2020|Miley Cyrus|Midnight Sky
2020|Purple Disco Machine|Hypnotized
2020|Robin Schulz|In Your Eyes
2020|Roddy Ricch|The Box
2020|Royal Blood|Trouble's Coming
2020|Tate McRae|You broke me first
2020|The Pretty Reckless|Death by Rock and Roll
2020|VIZE|Never Let Me Down
2020|Zoe Wees|Control
2021|AFROJACK|Hero
2021|Alvaro Soler|Magia
2021|ATB|Your Love (9PM)
2021|Avril Lavigne|Bite Me
2021|Blind Channel|Dark Side
2021|Calvin Harris|By Your Side
2021|Camila Cabello|Don't Go Yet
2021|Coldplay|Higher Power
2021|Coldplay|My Universe
2021|Ed Sheeran|Shivers
2021|Electric Callboy|We Got the Moves
2021|Farruko|Pepas
2021|Fireboy DML|Peru
2021|GAYLE|abcdefu
2021|Imagine Dragons|Enemy
2021|Justin Bieber|Anyone
2021|Justin Bieber|Ghost
2021|Kungs|Never Going Home
2021|Leony|Faded Love
2021|Lil Nas X|Thats What I Want
2021|Marshmello|Leave Before You Love Me
2021|Martin Garrix|We Are The People
2021|Morgan Wallen|Wasted On You
2021|Nathan Evans|Wellerman - Sea Shanty
2021|Ofenbach|Wasted Love
2021|Olivia Rodrigo|good 4 u
2021|P!nk|Cover Me In Sunshine
2021|Purple Disco Machine feat. Eyelar|Dopamine
2021|Riton|Friday
2021|Spiritbox|Circle With Me
2021|Tom Gregory|River
2021|Tom Grennan|Little Bit of Love
2021|Wage War|If Tomorrow Never Comes
2022|Alvaro Soler|Solo Para Ti
2022|Bad Omens|Just Pretend
2022|Benson Boone|In The Stars
2022|Camila Cabello|Bam Bam
2022|Dermot Kennedy|Kiss Me
2022|George Ezra|Green Green Grass
2022|Harry Styles|Late Night Talking
2022|Jack Harlow|First Class
2022|James Hype|Ferrari
2022|KAMRAD|I Believe
2022|KAROL G|PROVENZA
2022|Kygo|Dancing Feet
2022|Lewis Capaldi|Forget Me
2022|Lizzo|2 Be Loved (Am I Ready)
2022|Meghan Trainor|Made You Look
2022|Motionless In White|Masterpiece
2022|Muse|Won't Stand Down
2022|Nia Archives|Baianá
2022|Nickelback|San Quentin
2022|Noah Kahan|Stick Season
2022|OneRepublic|I Ain't Worried
2022|Purple Disco Machine|In The Dark
2022|Rosa Linn|SNAP
2022|Shakira|Te Felicito
2022|Shinedown|Planet Zero
2023|Beartooth|Riptide
2023|Becky G|Arranca
2023|Bring Me The Horizon|LosT
2023|Calvin Harris|Miracle
2023|CYRIL|Stumblin' In
2023|Dasha|Austin (Boots Stop Workin')
2023|Dave & Central Cee|Sprinter
2023|Doja Cat|Paint The Town Red
2023|Dua Lipa|Dance The Night
2023|Jelly Roll|Need A Favor
2023|Kylie Minogue|Padam Padam
2023|Leony|Holding On
2023|Michael Schulte & R3HAB|Waterfall
2023|Måneskin|GOSSIP
2023|Måneskin|BABY SAID
2023|P!nk|Trustfall
2023|Peggy Gou|(It Goes Like) Nanana
2023|Post Malone|Chemical
2023|Purple Disco Machine & Kung|Substitution
2023|R3HAB|Rock My Body
2023|Sia|Gimme Love
2023|Sigala, Mae Muller & Caity Baser|Feels This Good
2023|Sleep Token|The Summoning
2023|Tate McRae|greedy
2023|The Blessed Madonna|Mercy
2023|The Rolling Stones|Angry
2024|Alex Warren|Carry You Home
2024|Artemas|I like the way you kiss me
2024|Beyoncé|TEXAS HOLD 'EM
2024|Charli XCX|Von Dutch
2024|DJ Snake|Teka
2024|Linkin Park|The Emptiness Machine
2024|Mark Ambor|Belong Together
2024|Marshmello|Miles On It
2024|Myles Smith|Stargazing
2024|Pearl Jam|Dark Matter
2024|Sabrina Carpenter|Please Please Please
`;

/* OTHER LANGUAGES: songs known mostly in Germany, France, the Netherlands, Poland, Hungary and Finland */
const RAW_WORLD = `
1950|Henri Salvador|Une chanson douce - Le Loup, la biche et le chevalier
1951|Cornelia Froboess|Pack Die Badehose Ein
1952|Karel Van De Velden, Annie De Reuver, The Skymasters|Kijk Eens In De Poppetjes Van Mijn Ogen
1952|Yves Montand|Moi, je m'en fous
1954|Black & White|Daar Bij De Waterkant
1954|Caterina Valente|Ganz Paris Träumt Von Der Liebe
1956|Brita Koivunen|Suklaasydän - Mama's Pearls
1956|Freddy Quinn|Heimweh (Dort wo die Blumen blüh'n)
1956|Margot Eskens|... Denn es ist Weihnachtszeit
1957|Dorus|Twee Motten
1958|Laila Kinnunen|Kellä kulta sillä onni - Everybody Loves A Lover
1958|Peter Kraus|Sugar-Baby
1959|Freddy Quinn|Die Gitarre und das Meer
1959|Jacques Brel|Ne me quitte pas
1959|Teddy Scholten|Een Beetje
1960|Caterina Valente, Silvio Francesco|Itsy Bitsy Teenie Weenie Honolulu Strand Bikini
1960|Club Honolulu|Itsy Bitsy Teenie Weenie Honolulu Strand Bikini
1960|Peter Koelewijn en Zijn Rockets|Kom van dat dak af
1960|Trude Herr|Ich will keine Schokolade
1960|Willy Millowitsch|Schnaps, das war sein letztes Wort
1961|Anneke Gronloh|Brandend Zand
1961|Bill Ramsey|Zuckerpuppe (Aus der Bauchtanz-Truppe)
1961|Charles Aznavour|J'me voyais déjà
1961|Connie Francis|Schöner fremder Mann
1961|Conny Froboess|Zwei kleine Italiener
1961|Eddy Mitchell|Be Bop A Lula
1961|Gerhard Wendland|Tanze mit mir in den Morgen
1961|Gus Backus|Der Mann im Mond
1961|Jacques Brel|Marieke
1961|Lill-Babs|Wo finde ich den Mann?
1961|Trude Herr|Weil ich so sexy bin
1962|Billy Mo|Ich kauf' mir lieber einen Tirolerhut
1962|Claude François|Belles belles belles
1962|Freddy Quinn|Junge, komm bald wieder
1962|Freddy Quinn|Aloha-Ahe
1962|Marion Rung|Tipi-tii
1963|Cliff Richard|Rote Lippen Soll Man Küssen
1963|Die Tahiti Tamoures|Wini-Wini
1963|Gitte Hænning|Ich will 'nen Cowboy als Mann
1963|Manuela|Schuld war nur der Bossa Nova
1963|Paul Kuhn|Es gibt kein Bier auf Hawaii
1963|Rob De Nijs, The Lords|Ritme Van De Regen
1963|Salvatore Adamo|Tombe la neige
1963|Serge Gainsbourg|La javanaise
1964|Corry Brokken|La Mamma (Zij Kwamen Overal Vandaan)
1964|Katri Helena|Puhelinlangat laulaa
1964|Paul Anka|Zwei Mädchen aus Germany
1964|Sheila|Vous les copains
1964|Siw Malmkvist|Liebeskummer Lohnt Sich Nicht
1964|Suylvie Vartan|La plus belle pour aller danser
1965|Boudewijn de Groot|Een Meisje Van Zestien
1965|Drafi Deutscher|Heute male ich dein Bild, Cindy Lou (The Birds and the Bees)
1965|Drafi Deutscher|Marmor, Stein und Eisen bricht
1965|Peggy March|Mit 17 hat man noch Träume
1965|Rex Gildo|Silberglocken läuten
1965|Udo Jürgens|Siebzehn Jahr, blondes Haar
1966|Armand|Ben Ik Te Min
1966|Danny|Kesäkatu
1966|Pierre Perret|Les jolies colonies de vacances
1966|Wencke Myhre|Beiß nicht gleich in jeden Apfel
1967|Claude Nougaro|Toulouse
1967|Kirka|Hetki lyö
1967|Nicoletta|La musique
1968|Christian Anders|Geh nicht vorbei
1968|Die Minstrels|Grüezi Wohl, Frau Stirnimaa
1968|Dorthe|Sind Sie der Graf von Luxemburg?
1968|Heintje|O Tannenbaum
1968|Heintje|Mama
1968|Hugues Aufray|Adieu monsieur le professeur
1968|Jacques Dutronc|Il est cinq heures, Paris s'éveille
1969|Erik Silvester|Zucker im Kaffee
1969|Joe Dassin|Les Champs-Elysées
1969|Michael Holm|Mendocino
1969|Mireille Mathieu|Hinter den Kulissen von Paris
1970|Barbara|L'aigle Noir
1970|Chris Roberts|Ich bin verliebt in die Liebe
1970|Daliah Lavi|Oh, wann kommst du?
1970|Dalida|Darla dirladada
1970|Dieter Thomas Kuhn, Michael Holm|Barfuß im Regen
1970|Katja Ebstein|Wunder gibt es immer wieder
1970|Peter Maffay|Du
1970|Wencke Myhre|Er hat ein knallrotes Gummiboot
1970|Wolfram|Trödler Abraham
1970|Zalatnay Sarolta|Nem vagyok én apáca
1971|Daliah Lavi|Willst du mit mir geh'n
1971|Jean Ferrat|Aimer à perdre la raison
1971|Léo Ferré|Avec le temps
1971|Michel Delpech|Pour un flirt
1971|Mireille Mathieu|Akropolis Adieu
1971|Roy Black|Schön ist es auf der Welt zu sein
1971|Tony Marshall|Schöne Maid
1971|Tony Marshall|Komm gib mir deine Hand
1972|Bata Illic|Michaela
1972|Christian Anders|Es fährt ein Zug nach Nirgendwo
1972|Freddy Quinn|Sankt Niklas war ein Seemann
1972|Gerard Cox|1948 (Toen Was Geluk Heel Gewoon)
1972|Heino|Blau blüht der Enzian
1972|Juliane Werding|Am Tag als Conny Kramer starb
1972|Jürgen Marcus|Eine neue Liebe ist wie ein neues Leben
1972|Michel Fugain et Le Big Bazar|Attention mesdames et messieurs
1972|Michel Polnareff|On ira tous au paradis
1972|Rex Gildo|Fiesta Mexicana
1972|Roberto Blanco|Ein bisschen Spaß muss sein
1972|Vicky Leandros|Après toi
1972|Véronique Sanson|Besoin de personne
1972|Véronique Sanson|Amoureuse
1972|Wum's Gesang|Ich wünsch' mir 'ne kleine Miezekatze
1973|Alain Delon et Dalida|Paroles paroles
1973|Cindy & Bert|Immer wieder sonntags
1973|Freddy Breck|Bianca
1973|Freddy Breck|Rote Rosen
1973|Jürgen Marcus|Ein Festival der Liebe
1973|Koncz Zsuzsa|Ha én rózsa volnék
1973|Muska|Krokotiili rock
1973|Rauli Badding Somerjoki|Paratiisi
1973|Rex Gildo|Marie, der letzte Tanz ist nur für dich
1973|Serge Lama|Je suis malade
1974|Annie Cordy|La bonne du curé
1974|Chris Roberts|Du kannst nicht immer 17 sein
1974|Christophe|Les mots bleus
1974|Conny Vandenbos|Ik Ben Gelukkig Zonder Jou
1974|Dave|Vanina
1974|Dennie Christian|Rosamunde
1974|Gunter Gabriel|Hey Boss, ich brauch mehr Geld
1974|Hungária|Szerelemre hívlak
1974|Hurriganes|Get On
1974|Juice Leskinen|Marilyn
1974|Kaseva|Striptease tanssija
1974|Michael Holm|Nur ein Kuss, Maddalena
1974|Michael Holm|Tränen lügen nicht
1974|Nina Hagen|Du hast den Farbfilm vergessen
1974|Omega|Nem tudom a neved
1974|Pierre Groscolas|Lady Lay
1974|Reinhard Mey|Über den Wolken
1974|Udo Jürgens|Griechischer Wein
1974|Vicky Leandros|Theo, wirfahr'n nach Lodz
1974|Vincze Viktória|Hány éjjel vártam
1974|Wim Sonneveld|Het Dorp
1974|Zalatnay Sarolta|Hosszú, forró nyár
1975|Gérard Lenorman|La ballade des gens heureux
1975|Heino|Die Schwarze Barbara
1975|Juliane Werding|Wenn du denkst du denkst dann denkst du nur du denkst
1975|Karel Gott|Die Biene Maja
1975|Locomotive GT|Egy elfelejtett szó
1975|Marianne Rosenberg|Er gehört zu mir
1975|Marianne Rosenberg|Ich bin wie du
1975|Nino Ferrer|Le sud
1975|Rudi Carrell|Wann wird's mal wieder richtig Sommer
1975|Vicky Leandros|Ich liebe das Leben
1976|Costa Cordalis|Anita
1976|Jürgen Drews|Ein Bett Im Kornfeld
1976|Katona Klári|Savanyú a csokoládé
1976|Marianne Rosenberg|Marleen
1976|Peter Alexander|Die kleine Kneipe
1976|Peter Maffay|Und es war Sommer
1976|Szécsi Pál|Carolina
1977|Chantal Goya|Un lapin
1977|Color|Fényes kövek
1977|Costa Cordalis|Wenn's Weihnachten ist
1977|Eini|Yes sir, alkaa polttaa - Yes Sir, I Can Boogie
1977|Gitti Und Erica|Heidi
1977|Henry Valentino & Uschi|Im Wagen vor mir
1977|Howard Carpendale|Tür an Tür mit Alice
1977|Ihász Gábor|Elszáll a gondom
1977|Korda György|Lady N
1977|Marianne Rosenberg|Aba Heidschi Bumbeidschi
1977|Nana Mouskouri|Guten Morgen Sonnenschein
1977|Normaal|Oerend Hard
1977|Roland Kaiser|Sieben Fässer Wein
1977|Szűcs Judit|Táncolj még
1977|Tony Holiday|Tanze Samba mit mir
1977|Vader Abraham|Das Lied der Schlümpfe
1977|Vicky Leandros|O du fröhliche
1978|Apostol|Nehéz a boldogságtól búcsút venni
1978|Dieter Hallervorden, Helga Feddersen|Du, die Wanne ist voll
1978|Gebrüder Blattschuss|Kreuzberger Nächte
1978|Karat|Über sieben Brücken musst du gehn
1978|Koncz Zsuzsa|Keresem a szót
1978|Maarit|Jäätelökesä
1978|Peter Alexander|Schneemann
1978|Peter Maffay|Brief an den Weihnachtsmann
1978|Ramses Shaffy|Laat Me
1978|Rudi Carrell|Goethe war gut
1978|Tony Marshall|Auf der Straße nach Süden
1979|Dalida|Laissez-moi danser
1979|Dschinghis Khan|Dschinghis Khan
1979|Dschinghis Khan|Hadschi Halef Omar
1979|Dschinghis Khan|Moskau
1979|Francis Cabrel|Je l'aime à mourir
1979|Frank Farian|Sie war erst siebzehn (und neu in der Stadt)
1979|Gebrüder Blattschuss|Früh-Stück
1979|Howard Carpendale|Nachts, wenn alles schläft...
1979|Lio|Le Banana Split
1979|Manuel & Pony|Das Lied von Manuel
1979|Mika Sundqvist|Moottoripyörä on moottoripyörä
1979|Máté Péter|Egy darabot a szívemből
1979|Neoton Família|Santa Maria
1979|Peter Maffay|So bist du
1980|Bloem|Even Aan Mijn Moeder Vragen
1980|Costa Cordalis|Pan
1980|Daniel Balavoine|Je ne suis pas un héros
1980|Edda Művek|Álmodtam egy világot
1980|Extrabreit|Hurra, hurra, die Schule brennt
1980|France Gall|Il jouait du piano debout
1980|Gitte Haenning|Freu dich bloß nicht zu früh
1980|Hassisen Kone|Rappiolla
1980|Heino|Ja, ja, die Katja, die hat ja
1980|Hungária|Csókkirály
1980|Joachim Witt|Goldener Reiter
1980|Katja Ebstein|Theater
1980|Michel Berger|La groupie du pianiste
1980|Mike Krüger|Der Nippel
1980|Peter Cornelius|Du entschuldige i kenn di
1980|Peter Maffay|Über sieben Brücken musst du geh'n
1980|Truck Stop|Der Wilde, Wilde Westen
1981|BAP|Verdamp lang her
1981|Fred Sonnenschein & seine Freunde|Ententanz (Ja wenn wir alle Englein wären)
1981|Frederik|Titanic
1981|G.G. Anderson|Nein heißt ja
1981|Gottlieb Wendehals|Polonase Blankenese
1981|Grauzone|Eisbär
1981|Karthago|Requiem
1981|Katona Klári|Vigyél el
1981|Korda György|Reptér
1981|Michel Sardou|Les lacs du Connemara
1981|Neoton Família|Kétszázhúsz felett
1981|Roland Kaiser|Dich zu lieben
1981|Spider Murphy Gang|Schickeria
1981|Spider Murphy Gang|Skandal im Sperrbezirk
1981|Trio|Da Da Da ich lieb dich nicht du liebst mich nicht Aha Aha Aha
1982|Andy Borg|Arrivederci Claire
1982|Geier Sturzflug|Bruttosozialprodukt
1982|Hubert Kah|Sternenhimmel
1982|Hubert Kah|Rosemarie
1982|Indochine|L'aventurier
1982|Jean-Jacques Goldman|Quand la musique est bonne
1982|Julien Clerc|Femmes... Je vous aime
1982|Markus|Ich will Spass
1982|Máté Péter|Zene nélkül mit érek én?
1982|Nickerbocker & Biene|HALLO KLAUS (I wü zruck zu Dir) ZRUCK ZU DIR (Hallo Klaus)
1982|Nicole|Ein bisschen Frieden
1982|Paula Koivuniemi|Aikuinen nainen - Maledetta Primavera
1982|Soltész Rezső|Szóljon hangosan az ének
1982|Spliff|Carbonara
1982|Téléphone|Cendrillon
1982|Udo Jürgens|Ich war noch niemals in New York
1983|Doe Maar|1 Nacht Alleen
1983|Döf|Codo (...düse im Sauseschritt)
1983|Gitte Haenning|Ich will alles
1983|Haindling|Du Depp
1983|Hans De Booij|Annabel
1983|Jakie Quartz|Mise au point
1983|Jean-Jacques Goldman|AU bout de mes rêves
1983|Kari Tapio|Olen suomalainen
1983|Komár László|No Miss
1983|Mike Krüger|Bodo mit dem Bagger
1983|Nino de Angelo|Jenseits von Eden
1983|Peter Maffay|Nessaja
1983|Rainhard Fendrich|Weus'd a Herz hast wia a Bergwerk
1983|Trio|Herz ist Trumpf (Dann rufst du an...)
1983|Trio|Turaluraluralu - Ich mach Bubu was machst du
1983|Udo Lindenberg & Das Panik-Orchester|Sonderzug nach Pankow
1983|Wolfgang Petry|Wahnsinn
1984|Die Fidelen Mölltaler|Gold, Platin und Diamant
1984|Dingo|Autiotalo
1984|Geier Sturzflug|Die Pure Lust am Leben
1984|Herbert Grönemeyer|Flugzeuge im Bauch
1984|Herbert Grönemeyer|Männer
1984|Herman Brood, Henny Vrienten|Als Je Wint
1984|Howard Carpendale|Hello Again
1984|KFT|Afrika
1984|Kirka|Hengaillaan
1984|Klaus Lage|1000 und 1 Nacht
1984|La Compagnie Créole|La bal masqué
1984|Les Rita Mitsouko|Marcia Baïla
1984|Nicole|Weihnacht zuhause
1984|Pave Maijanen|Lähtisitkö
1984|Peter et Sloane|Besoin de tien, envie de toi
1984|Roland Kaiser|Joana
1984|S.T.S|Fürstenfeld
1984|Stefan Waggershausen, Alice|Zu nah am Feuer
1984|Tommy Steiner|Gedanken zur Weihnacht
1984|Tuula Amberla|Lulu
1985|Bikini|Mielőtt elmegyek
1985|Bläck Fööss|Frankreich Frankreich
1985|Bogart Co.|All the Best Girls
1985|EAV (Erste Allgemeine Verunsicherung)|Ba-Ba Banküberfall
1985|Edda Művek|A kör
1985|Eppu Normaali|Vuonna '85
1985|G.G. Anderson|Sommernacht in Rom
1985|Gilbert Montagné|Les sunlights des tropiques
1985|Ibo|Ibiza
1985|Jean-Pierre Mader|Macumba
1985|Jeanne Mas|Toute première fois
1985|Klaus & Klaus|An Der Nordseeküste
1985|Klaus Lage|Faust auf Faust (Schimanski)
1985|Marc Lavoine|Elle a les yeux revolver
1985|Münchner Freiheit|Ohne Dich (schlaf' ich heut Nacht nicht ein)
1985|Peter Reber|E Vogel ohni Flügel
1985|Popeda|Kuuma kesä
1985|Purple Schulz|Verliebte Jungs
1985|R-Go|Szeretlek is + nem is
1985|Rainhard Fendrich|Haben Sie Wien schon bei Nacht geseh'n
1985|Reinhard Mey|Es ist Weihnachtstag
1985|Renaud|Mistral Gagnant
1985|Wolfgang Fierek|Resi, i hol di mit mei'm Traktor ab
1986|Clowns & Helden|Ich liebe dich
1986|Die Flippers|Die rote Sonne von Barbados
1986|Francis Lalanne|On se retrouvera
1986|Heino|Einsam unter weißen Zweigen
1986|Herman van Veen|Anne
1986|Jeanne Mas|En rouge et noir
1986|Julie Pietri|Eve lève-toi
1986|Karel Gott, Darinka|Fang das Licht
1986|Leevi and the leavings|Pohjois-Karjala
1986|Lio|Les brunes comptent pas pour des prunes
1986|Münchener Freiheit|Tausendmal Du
1986|Niagara|Tchiki boum
1986|Nicki|Wenn i mit dir tanz
1986|Philippe Lavil|Il tape sur des bambous
1986|Rio Reiser|König von Deutschland
1986|Stephan Remmler|Alles hat ein Ende, nur die Wurst hat zwei (Krause und Ruth)
1986|Trio Rio|New York-Rio-Tokyo
1987|Andreas Martin|Du bist alles (Maria, Maria) (You Want Love)
1987|Atlantis|Lass mi bei Dir sein
1987|De Dijk|Mag Het Licht Uit
1987|Demjén Ferenc|Szerelem első vérig
1987|EAV (Erste Allgemeine Verunsicherung)|Küss' die Hand schöne Frau
1987|France Gall|Ella, elle l'a
1987|Jürgen von der Lippe|Guten Morgen, liebe Sorgen
1987|Karl Dall|Millionen Frauen lieben mich
1987|Kassav'|Syé bwa
1987|Münchener Freiheit|Solang' man Träume noch leben kann
1987|Napoleon Boulevard|Júlia nem akar a földön járni
1987|Rolf Zuckowski|In der Weihnachtsbäckerei
1987|Spider Murphy Gang|So a Nacht
1987|Vanessa Paradis|Joe Le Taxi
1987|Virve Rosti|Sata salamaa
1987|Wind|Lass die Sonne in dein Herz
1987|Zoltán Erika|Szerelemre születtem
1988|Beatrice|Azok a boldog, szép napok
1988|Die Ärzte|Westerland
1988|Début de soirée|Nuit de Folie
1988|EAV (Erste Allgemeine Verunsicherung)|An der Copacabana
1988|Exotic|Nézz rám, tizedes
1988|Gérard Blanc|Du soleil dans la nuit
1988|Hannes Kröger|Der blonde Hans
1988|Herbert Grönemeyer|Was soll das
1988|Irwin Goodman|Rentun ruusu
1988|Juliane Werding|Starke Gefühle
1988|Klaus & Klaus|Der Eiermann
1988|Patricia Kaas|Mon mec à moi
1988|Rainhard Fendrich|Macho Macho
1989|Bikini|Közeli helyeken
1989|Bonanza Banzai|Induljon a banzáj!
1989|Claudia Jung|Etwas für die Ewigkeit
1989|Frank Zander|Hier kommt Kurt
1989|Hanne Haller|Mein lieber Mann
1989|Ihász Gábor|Múlnak a gyermekévek
1989|Jürgen von der Lippe|Is was
1989|Kikka|Mä haluun viihdyttää
1989|Nana Mouskouri|Ich Steh An Deiner Krippe Hier
1989|Patrick Bruel|Casset la voix
1989|Rene Froger|Alles Kan Een Mens Gelukkig Maken
1989|Roch Voisine|Hélène
1989|Vincent Lagaf'|Bo le lavabo
1989|Xanadu|Einen Traum für diese Welt
1990|Andrea Jürgens|Wir tanzen Lambada
1990|Beatrice|8 óra munka
1990|Bernhard Brink|Blondes Wunder
1990|Bonanza Banzai|A jel
1990|Clouseau|Daar Gaat Ze
1990|Die Flippers|Sieben Tage
1990|Die Wildecker Herzbuben|Herzilein
1990|EAV (Erste Allgemeine Verunsicherung)|Ding Dong
1990|Kolmas Nainen|Tästä Asti Aikaa
1990|Matthias Reim|Verdammt lch lieb' dich
1990|Pa-Dö-Dő|Kiabálj
1990|Raptori|Oi Beibi
1990|Relax|I lass di nimmer aus
1990|Rudolf Rock & Die Schocker|Herzilein
1990|Stefan Waggershausen, Viktor Lazlo|Das erste Mal tat's noch weh (Les histoires d'amour)
1990|Szandi|Nyugi Doki
1990|Thierry Hazard|Le jerk
1990|Torfrock|Beinhart
1990|Westernhagen|Freiheit
1990|Zouk Machine|Maldon
1991|Achim Reichel|Aloha Heja He
1991|Alain Bashung|Osez Joséphine
1991|Andrea Jürgens|Santa Catarina
1991|Axel Bauer|Eteins la lumière
1991|Hape Kerkeling|Das ganze Leben ist ein Quiz
1991|Mylène Farmer|Désenchantée
1991|Pe Werner|Kribbeln im Bauch
1991|Pokolgép|Adj új erőt
1991|Samuli Edelmann|Peggy
1991|Stef Bos|Papa
1991|Szandi|Tinédzser l'amour
1991|Szinetár Dóra|Mindenhol
1991|Tom Astor|Ich bin kein Dichter, kein Poet
1991|Tátrai Band|A küszöbön túl
1991|Udo Lindenberg|Ein Herz kann man nicht reparieren
1991|Yannick Noah|Saga Africa (ambiance secousse)
1992|22-Pistepirkko|Birdy
1992|Bernd Clüver|Dich hat der Himmel geschickt
1992|Das Stoakogler Trio|Steirermen San Very Good
1992|Die Fantastischen Vier|Die Da!?!
1992|Diether Krebs|Ich bin der Martin 'ne
1992|Mario Jordan|Welch ein Tag
1992|Mathou|You Never Walk Alone
1992|Michelle|Und heut' Nacht will ich tanzen
1992|Neljä Ruusua|Juppihippipunkkari
1992|Neon 2|Kemiaa
1992|Nicki|Des geht vorbei
1992|Nicole|Mit dir vielleicht
1992|Nicole|Dann küss mich doch
1992|Pop Wow|Le chat
1992|Rapülők|Áj lav jú
1992|Regg'Lyss|Mets de l'huile !
1992|Valeries Garten|Nächstes Mal am Ende der Welt
1992|Wolfgang Petry|Verlieben, verloren, vergessen, verzeih'n
1993|Alain Souchon|Foule sentimentale
1993|Axelle Red|Sensualité
1993|Bernd Clüver|Lieben heißt Leben
1993|Brunner & Brunner|Schenk' mir diese eine Nacht
1993|Carlos|Rosalie
1993|Demjén Ferenc|Hogyan tudnék élni nélküled
1993|Die Prinzen|Alles nur geklaut
1993|Die Ärzte|Schrei nach Liebe
1993|Freddy Breck|Tanz mit mir durch die Nacht
1993|Helge Schneider|Katzeklo
1993|IAM|Je danse le Mia
1993|Pe Werner|Deine Stimme
1993|Pur|Hör gut zu
1993|Pur|Indianer
1993|Suurlähettiläät|Kun Tänään Lähden
1994|Andy Borg|Ich brauch ein bisschen Glück
1994|Brunner & Brunner|Für dich
1994|Catcat|Bye Bye Baby (Original)
1994|Claudia Jung, Richard Clayderman|Je T'aime Mon Amour
1994|Dirk Busch|Du mußt deinen Weg alleine gehen
1994|EAV (Erste Allgemeine Verunsicherung)|300 PS (... Auto)
1994|Gaby Baginsky|Wer hat dir das Küssen beigebracht
1994|Hevesi Tamás|Ezt egy életen át kell játszani
1994|Juliane Werding|Engel wie du
1994|Matthias Reim|Im Himmel geht es weiter
1994|Mike Krüger|Das Trampolin
1994|Movetron|Romeo & Julia
1994|Soho Party|Gyere, táncolj!
1994|Taikapeili|Jos sulla on toinen
1994|Van Dik Hout|Stil In Mij
1995|Aikakone|Odota
1995|Aki Sirkesalo|Naispaholainen
1995|Andrea Berg|Die Gefühle haben Schweigepflicht
1995|Carrière|Mein Ein und mein Alles
1995|Claudia Jung|Wer die Sehnsucht kennt
1995|Császár Előd|Megtalállak még
1995|Céline Dion et Jean-Jacques Goldman|J'irai où tu iras
1995|Die Doofen|MIEF! (Nimm mich jetzt, auch wenn ich stinke)
1995|Edward Reekers|So schmeckt der Sommer
1995|Gunter Gabriel, Linda Feller|Wenn ich nur ein Trucker wär
1995|Ismo Alanko|Taiteilijaelämää
1995|Linda Roos & Jessica|Ademnood
1995|Ophélie Winter|Dieu m'a donné la foi
1995|Pur|Abenteuerland
1995|Republic|Szállj el kismadár
1995|Truck Stop|Emmylou, Emmylou
1995|Wolfgang Petry|Bronze, Silber und Gold
1995|Ámokfutók|Szomorú szamuráj
1996|4F Club|Balatoni láz
1996|Bernhard Brink|Mit dir werden Wunder noch wahr
1996|Blümchen|Herz an Herz
1996|Bürger Lars Dietrich|Sexy Eis
1996|Császár Előd|Tiltott szerelem
1996|Dany Brillant|Quand je vois tes yeux
1996|Die Toten Hosen|Bonnie & Clyde
1996|Die Toten Hosen|Zehn kleine Jägermeister
1996|Fettes Brot|Jein
1996|Fluitsma & van Tijn|15 Miljoen Mensen
1996|Happy Gang|Fiatal szerelem
1996|Ines Adler|Nimm einmal noch meine Hand
1996|Michael Morgan|Es Schiesst Ein Blitz In Meinen Kopf
1996|Monika Martin|La Luna Blu
1996|Nylon Beat|Rakastuin mä looseriin
1996|Oliver Haidt|Lebenslänglich Du
1996|Tic Tac Toe|Verpiss dich
1996|Tom Astor|Irgendwie Wird's Schon Geh'n
1996|UFO|Szerelemdoktor
1996|Wencke Myhre|Ich Glou'an Den Weihnachtsmann
1996|XL5|Kaunis peto
1997|2 Be 3|Partir un jour
1997|Carpe Diem|Álomhajó
1997|De Kast|In Nije Dei
1997|Don Huonot|Hyvää yötä ja huomenta
1997|Emergency House|Dübörög a ház
1997|Hip Hop Boyz|Megbántottak
1997|Klostertaler, Kastelruther Spatzen, Nockis|Hal-Le-Lu-Ja
1997|Kristina Bach|...es kribbelt und es prickelt...
1997|Lara Fabian|Je t'aime
1997|Louise Attaque|J't'emmène au vent
1997|Nelja Baritonia|Pop-Musiikkia
1997|Olaf Henning|Ich bin nicht mehr dein Clown (... die Manege ist leer)
1997|Phenomenal Club|Il est vraiment phénoménal
1997|Pur|Wenn du da bist
1997|Rammstein|Engel
1997|Roy Black|Wünsche und Gedanken
1997|Sabrina Setlur|Du liebst mich nicht
1997|Tic Tac Toe|Ich wär so gern so blöd wie du
1997|Tic Tac Toe|Warum?
1997|TNT|Titkos üzenet
1997|Ultra Bra|Sinä Lähdit Pois
1997|Ákos|Ilyenek voltunk
1998|Aknestik|Suomirokkia
1998|BLØF|Wat Zou Je Doen?
1998|Die Firma|Die Eine
1998|Die Kolibris|Die Hände Zum Himmel
1998|Die Roten Rosen|Weihnachtsmann vom Dach
1998|Guildo Horn & Die Orthopadischen Strümpfe|Guildo hat euch lieb!
1998|Ibo|Ein Himmelbett im Internet
1998|Johnny Hallyday|Allumer le feu
1998|Klostertaler|Ciao D'Amore
1998|Larusso|Tu m'oublieras
1998|Manau|La Tribu de Dana
1998|Oli. P|Flugzeuge im Bauch
1998|Patrick Fiori, Garou et Daniel Lavoie|Belle
1998|Rosenstolz|Herzensschöner
1998|Soho Party|Az éjjel soha nem érhet véget
1998|Suprême NTM|Laisse pas traîner ton fils
1998|V-Tech|Éjfél után
1998|Wolfgang Petry|Weiß' der Geier
1998|Zen Cafe|Todella kaunis
1998|Ámokfutók|Van valami
1999|Achim Reichel|Sa-Lo-Me
1999|Baby Sisters|Szeresd a testem
1999|Bon-Bon|A sexepilem
1999|De Poema's|Mijn Houten Hart
1999|Def Rhymz|Doekoe
1999|Die Fantastischen Vier|Mit freundlichen Grüßen
1999|DJ Ötzi|Anton aus Tirol
1999|Echt|Du trägst keine Liebe in dir
1999|Hélènz Ségara|Il y a trop de gens qui t'aiment
1999|Jürgen Drews|Wieder Alles im Griff
1999|Kaija Koo|Tinakenkätyttö
1999|Maija Vilkkumaa|Satumaa-tango
1999|Max Raabe|Kein Schwein ruft mich an
1999|Mickie Krause|Zehn Nackte Friseusen
1999|Stefan Raab|Maschen-Draht-Zaun
1999|Tankcsapda|Mennyország tourist
1999|United|Hófehér jaguár
1999|Xavier Naidoo|Sie sieht mich nicht
1999|Zebba|Tomber la chemise
1999|Ö La Palöma Boys|Ö La Palöma
2000|Andy Borg|Wie kannst du mich bloss lieben
2000|Anouk|Michel
2000|Christian Möllmann|Es ist geil ein Arschloch zu sein
2000|Crystal|Két utazó
2000|Das Bo|Türlich, Türlich (Sicher, Dicker)
2000|Ibo|Ratzfatz nach Mallorca
2000|Kastelruther Spatzen|Ein Leben lang
2000|Kozmix|Angyal
2000|Münchner Zwietracht, Rudolph Moshammer|Moos Hamma
2000|Olaf Henning|Das Spiel ist aus (Game Over)
2000|Tehosekoitin|Kaikki Nuoret Tyypit
2000|Yannick Noah|Les lionnes
2000|Zlatko|Ich vermiss' Dich... (wie die Hölle)
2000|Zámbó Jimmy|Dalban mondom el
2001|Andrea Berg|Du hast mich tausendmal belogen
2001|Colör|Su Mädche wie mir - Zwei Kerle wie wir
2001|Die Prinzen|Deutschland
2001|Fiesta|Angelina
2001|GLASHAUS|Wenn das Liebe ist
2001|Groovehouse|Hajnal
2001|Howard Carpendale|Wo bitte gibt's denn hier noch 'nen Weihnachtsbaum
2001|Lorie|Je Serai (Ta Meilleure Amie)
2001|MC Solaar|Hasta la vista
2001|Michelle|Wer Liebe lebt
2001|Nino de Angelo|Engel
2001|Simone|Solang wir lieben
2001|TNT|Kicsi gesztenye
2001|Trenkwalder|Verliab di
2001|Zanzibar|Szólj Már
2002|Andre Hazes|Bloed, Zweet En Tranen
2002|Bon-Bon|Valami Amerika
2002|Bratisla Boys|Stach Stach
2002|Böhse Onkelz|Keine Amnestie für MTV
2002|Calogero|En apesanteur
2002|Gimmel|Etsit Muijaa Seuraavaa
2002|Herbert Grönemeyer|Mensch
2002|Isabel Varell|Du-nur-du-nur-du
2002|Jenifer|Au soleil
2002|Krisz Rudolf|Homokba rajzolt szerelem
2002|Lorie|Sur un air latino
2002|Massive Töne|Cruisen
2002|Michael Wendler|Verlier sie nie
2002|Sandy Wagner|Hier Spricht die Polizei
2002|Sportfreunde Stiller|Ein Kompliment
2002|United|Keserű méz
2002|Zanzibar|Szerelemről Szó Sem Volt
2003|-M- (Matthieu Chedid)|Qui de nous deux
2003|Anssi Kela|1972
2003|Baby Gabi & Lányi Lala|Őrült szerelem
2003|Bata Illic|Bella Isola
2003|Buddy|Ab in den Süden
2003|Cordalis|Königin der Nacht
2003|G.G. Anderson|Herz auf rot
2003|Guus Meeuwis|Brabant
2003|Hooligans|Királylány
2003|Höhner|Viva Colonia (Da simmer dabei, dat is prima!)
2003|Király Linda|Szerelem utolsó vérig
2003|Nox|Százszor ölelj még
2003|Patrick Lindner|Halleluja - Auf das Leben
2003|Patrick Lindner|Weihnachten bin ich daheim
2003|PMMP|Rusketusraidat
2003|Sido|Weihnachtssong
2003|Tiktak|Heilutaan
2003|Tragédie|Hey Oh
2003|Udo Jürgens|Ach Papi, geh' doch heuer nicht auf die Weihnachtsfeier
2003|Vikinger|Das Kann Nur Liebe Sein (En Vän Som Du)
2003|Wolfgang Ziegler|Ich küss dir die Angst von deiner Haut
2003|Wolfsheim|Kein Zurück
2003|Yvonne Catterfeld|Für Dich
2004|Amel Bent|Ma Philosophie
2004|Claude François|Bélinda
2004|De Randfichten|Lebt denn der alte Holzmichl noch?
2004|DJ Zipfelmann|Schlittenfahren in Tirol (Der Schnittensong)
2004|Juli|Perfekte Welle
2004|Lorie|La positive attitude
2004|Max Mutzke|Can't Wait Until Tonight
2004|Michael Wendler|Sie liebt den DJ
2004|OOMPH!|Augen auf!
2004|Schnappi, Joy|Schnappi, das kleine Krokodil
2004|Silbermond|Symphonie
2004|Sinsémilia|Tout le bonheur du monde
2004|Stefanie Hertel|Erst du, dann du
2004|Söhne Mannheims|Und wenn ein Lied
2004|V-Tech|Homokba írt szerelem
2005|Anne Mattila|Perutaan häät
2005|Apulanta|Pahempi toistaan
2005|Banaroo|Dubi Dam Dam
2005|BB Jürgen|Heute fahrt die 18 bis nach Istanbul
2005|Bénabar|Le dîner
2005|Fernando Express|Barfuß bis ans Ende der Welt
2005|Fettes Brot|An Tagen wie diesen
2005|Fettes Brot|Emanuela
2005|France Gall|Samba Mambo
2005|Grégory Lemarchal|Ecris l'histoire
2005|Höhner|Wenn nicht jetzt, wann dann?
2005|Ilona Mitrecey|C'est les vacances
2005|Ingrid Peters|Wenn den Kindern Flügel wachsen
2005|Olivia Ruiz|La femme chocolat
2005|Oláh Ibolya|Magyarország
2005|Peter Wackel|Oberammergau
2005|Rowwen Hèze|De Peel In Brand
2005|Sarah-Jane|Einmal hin, einmal her
2005|Simone|Viel zu oft
2005|Tokio Hotel|Durch den Monsun
2006|Alex Parker|Aber sonst geht's mir gut
2006|Anja Regitz|Sex & Seine Konsequenzen
2006|Crystal|Te vagy a jel
2006|Diam's|La boulette (Génération nan nan)
2006|DJ Ötzi & Nik P.|Ein Stern (der deinen Namen trägt)
2006|Heidi Klum|Wonderland
2006|Herbert Grönemeyer|Zeit, dass sich was dreht
2006|Jan Smit|Als De Morgen Is Gekomen
2006|Lola|Hallja meg a világ
2006|Magic System|C chô ça brûle
2006|Michael Wendler|Prinzessin
2006|Oliver Pocher|Schwarz und Weiss
2006|Patrick Sébastien|Les sardines
2006|Silbermond|Das Beste
2006|Sportfreunde Stiller|'54, '74, '90, 2006
2006|Sportfreunde Stiller|'54, '74, '90, 2010
2006|Superbus|Butterfly
2006|Valvomo|Mikä kesä?
2007|Christophe Maé|On s'attache
2007|Culcha Candela|Hamma!
2007|Die Ärzte|Junge
2007|Ich + Ich|So soll es bleiben
2007|Ich + Ich|Vom selben Stern
2007|Irina|Pokka
2007|Jenni Vartiainen|Ihmisten edessä
2007|Lauri Tähkä & Elonkerjuu|Pauhaava sydän
2007|Markus Becker|Das rote Pferd
2007|Matthias Reim|Ich Will dich immer noch
2007|Michelle|Willst du mich für immer
2007|NIC|Ich will dich für immer - Disco Fox
2007|Nico Gemba|Dein Zug ist abgefahr'n
2007|Nik P., DJ Ötzi|Ein Stern, der Deinen Namen trägt
2007|Plüsch|Heimweh
2007|PS Alex|Eine Frau die mich nach Hause trägt
2007|Renan Luce|La lettre
2007|Yelle|À cause des garçons
2007|Zazie|Je suis un homme
2008|Andreas Gabalier|Amoi seg' ma uns wieder
2008|Axel Fischer|Amsterdam
2008|DJ Ötzi|Noch in 100.000 Jahren
2008|Donikkl|So a schöner Tag
2008|Fernando Express|Der rote Mond von Agadir
2008|François Valéry|Une Chanson D'eté
2008|Grégoire|Toi + Moi
2008|Happoradio|Che Guevara
2008|Ilse DeLange|So Incredible
2008|Julien Doré|Les limites
2008|Nik P.|Gloria II
2008|Otto Waalkes|Wir haben Grund zum Feiern
2008|Peter Fox|Alles neu
2008|Peter Fox|Schüttel deinen Speck
2008|Peter Fox|Haus am See
2008|Revolverheld|Helden 2008
2008|Rosenstolz|Gib mir Sonne
2008|Stefanie Hertel|Ich hab den Weihnachtsmann gesehen
2008|Zaho|C'est chelou
2009|Anna-Maria Zimmermann|1000 Träume weit (Tornero)
2009|Cassandra Steen|Stadt
2009|Chisu|Baden-Baden
2009|Coeur de Pirate|Comme des enfants
2009|Die Atzen|Das geht ab
2009|Ella Endlich|Küss mich, Halt mich, Lieb mich (Drei Haselnüsse für Aschenbrödel)
2009|Helmut Fritz|Ça m'énerve
2009|Jan Delay|Oh Jonny
2009|Jürgen Drews|Ich bau dir ein Schloss
2009|Jürgen Peter|Mary Jane
2009|Magna Cum Laude|Pálinka dal
2009|Münchener Freiheit|Ein Augenblick in Rot
2009|Quimby|Ajjajjaj
2009|Unheilig|Still still still
2009|Wind|Radio Zuckerhut
2010|Bereczki Zoltán|Kerek egész
2010|Bernhard Brink|Sieben Tafeln Schokolade
2010|Camélia Jordana|Non non non (Ecouter Barbara)
2010|Caramel|Lélekdonor
2010|Christian Lais|Atemlos
2010|Die Amigos|Du bist wie Feuer im Vulkan
2010|Die Atzen|Disco Pogo
2010|Fintelligens|Mikä boogie
2010|Frank Lars|Ich kann nicht ohne Dich
2010|Jessy Matador|Allez Ola Olé
2010|Kaija Koo|Vapaa
2010|Mickie Krause|Schatzi schenk mir ein Foto
2010|Sigrid & Marina|Zwei Senoritas
2010|Unheilig|Geboren um zu leben
2011|Andreas Bourani|Nur in meinem Kopf
2011|Broilers|Tanzt du noch einmal mit mir?
2011|Colonel Reyel|Celui
2011|Ella Endlich|Männertango
2011|Fluor Tomi|Mizu
2011|Gers Pardoel|Ik Neem Je Mee
2011|Janicsák Veca|Labirintus
2011|Jukka Poika|Silkkii
2011|JVG|Häissä
2011|Maite Kelly|So wie man tanzt so liebt man
2011|Max Raabe|Küssen kann man nicht alleine
2011|Norman Langen|Hör meinen Herzschlag
2011|Olaf Henning|Ich mal für dich den Himmel blau
2011|Poju|Poika saunoo
2011|Punnany Massif|Élvezd
2011|Tim Bendzko|Nur noch kurz die Welt retten
2011|Varga Viktor|Lehet zöld az ég
2011|Wolf Kati|Szerelem, miért múlsz?
2012|Anna-Maria Zimmermann, Olaf Henning|Freundschaftsring
2012|Anti Fitness Club|Mennyország
2012|ByeAlex|Kedvesem
2012|Cheek|Sokka irti
2012|Christoff|Ich hab Alain Delon geseh'n
2012|Collectif Métissé|Destination Rio
2012|CRO|Einmal um die Welt
2012|Die Toten Hosen|Altes Fieber
2012|Die Toten Hosen|Tage Wie diese
2012|Dieter Thomas Kuhn & Band|Night Fever
2012|J. Karjalainen|Mennyt mies
2012|Kraftklub|Songs für Liam
2012|La Bande à Basile|La chenille
2012|Majka|Belehalok
2012|Manuela Fellner|7 Tage hat die Woche
2012|Marteria|Lila Wolken
2012|Mickie Krause|Nur Noch Schuhe An!
2012|Ole ohne Kohle|Ich bin kein Model und kein Superstar
2012|Robin Packalen|Frontside Ollie
2012|Santiano|Es gibt nur Wasser
2012|SDP|Die Nacht von Freitag auf Montag
2012|Sexion d'assaut|Ma direction
2012|Tal|Le sens de la vie
2012|Ute Freudenberg|Willkommen im Leben
2012|Youssoupha et Ayna|On se connaît
2013|Beatrice Egli|Mein Herz
2013|Christian Steiffen|Ich fühl' mich Disco
2013|Christina Stürmer|Millionen Lichter
2013|Christophe Maé|Tombé sous le charme
2013|CRO|Whatever
2013|Fantasy|Flaschenpost
2013|Gims|Bella
2013|Halott Pénz|Hello Lányok
2013|Helene Fischer|Atemlos durch die Nacht
2013|Jan Smit|Ich Bin Da
2013|Kelemen Kabátban|Nyári Dallam
2013|Musta Barbaari|Salil eka salil vika
2013|Peter Wackel|Scheiss drauf! (Mallorca ist nur einmal im Jahr)
2013|Sini Sabotage|Levikset repee
2013|voXXclub|Rock mi
2014|Andreas Bourani|Auf uns
2014|Black M|Sur ma route
2014|Brings|Kölsche Jung
2014|Christine and The Queens|Christine
2014|Haloo Helsinki!|Beibi
2014|Honeybeast|A legnagyobb hős
2014|Horváth Tamás|Beléd estem
2014|Kendji Girac|Andalouse
2014|Liane|Ich lass' nur noch Sonne in mein Herz
2014|Linda Hesse|Knutschen...ich kann nichts dafür
2014|Louane|Avenir
2014|Maite Kelly|Warum hast Du nicht nein gesagt Roland Kaiser
2014|Mark Forster|Au Revoir
2014|Nielson|Sexy Als Ik Dans
2014|Nockis|Du warst der geilste Fehler meines Lebens
2014|Ross Antony|Kettenkarussell
2014|Seiler und Speer|Ham kummst Single
2014|STIG|Roy Orbison
2014|Teflon Brothers|Maradona (kesä ´86)
2014|Unheilig|Zeit zu gehen
2014|Unheilig|Als wär's das erste Mal
2014|Wolkenfrei|Ich versprech dir nichts und geb dir alles
2015|Alexa Feser|Süßer die Glocken nie klingen
2015|Andreas Gabalier|Hulapalu
2015|André Hazes Jr.|Leef
2015|Antti Tuisku|Peto on irti
2015|EFF|Stimme
2015|Evelina|Honey
2015|Felső Tízezer|Süllyedő hajó
2015|Francine Jordi|Paradies
2015|Glasperlenspiel|Das muss wohl der Winter sein (Giraffenaffensong)
2015|JORIS|Herz über Kopf
2015|Kasalla|Stadt met K
2015|Kendji Girac|Conmigo
2015|Marquess|Und Frieden für die Welt
2015|Mitch Keller|7 Leben
2015|Namika|Lieblingsmensch
2015|Namika|Rudolf, das kleine Rentier
2015|Nekfeu|On verra
2015|Rácz Gergő|Csak Állj Mellém!
2015|Silbermond|Leichtes Gepäck
2015|Stereoact, Kerstin Ott|Die Immer Lacht
2015|Truck Stop|Erwin der dicke Schneemann (Rudolph The Rednosed Reindeer)
2015|Vanessa Mai|Mein Herz schlägt Schlager
2015|Vesala|Tequila
2015|Vianney|Pas là
2015|Welhello|Apuveddmeg
2015|Wincent Weiss|Der kleine Trommler
2015|Wolkenfrei|Wolke 7
2015|Yvonne Catterfeld|Winter Wunderland
2016|Amir|J'ai cherché
2016|Andrea Berg|Ich werde lächeln wenn Du gehst
2016|Ellinoora|Leijonakuningas
2016|Feuerherz|Ein Lied auf das Leben
2016|Franziska Wiese|Ich bin frei
2016|Halott Pénz|Darabokra törted a szívem
2016|Helene Fischer|Fröhliche Weihnacht überall
2016|Jul|Tchikita
2016|KLUBBB3|Du schaffst das schon
2016|Lorenz Büffel|Johnny Däpp (Ich Will Mallorca Zurück)
2016|Maite Kelly|Sieben Leben für dich
2016|Max Giesinger|80 Millionen
2016|Pete Parkkonen|Kohta sataa
2016|Prince Damien|Glücksmoment
2016|Ross Antony|Weihnachtswunderhaus
2016|Soprano|En feu
2016|Vanessa Mai|Ich sterb fur dich
2017|Aya Nakamura|Comportement
2017|Bausa|Was du Liebe nennst
2017|Ben Zucker|Na und?!
2017|Ben Zucker|Was für eine geile Zeit
2017|Bigflo et Oli|Dommage
2017|Booba|Petite Fille
2017|Damso|O. Macarena
2017|Eddy de Pretto|Fête de trop
2017|Helene Fischer|Herzbeben
2017|Ingo ohne Flamingo|Saufen morgens, mittags, abends
2017|Maite Kelly|Jetzt oder nie
2017|Orelsan|Basique
2017|Pápai Joci|Origo
2017|Thomas Anders|Sternenregen
2017|Vanessa Mai|Letzte Weihnacht
2017|Vincent Gross|Du Du Du
2018|Almklausi, Specktakel|Mama Laudaaa
2018|Andreas Gabalier|Hallihallo
2018|Angèle|Balance ton quoi
2018|Arttu Wiskari|Suomen muotoisen pilven alla
2018|Aya Nakamura|Djadja
2018|Aya Nakamura|Pookie
2018|Beatrice Egli|Verliebt, verlobt, verflixt nochmal
2018|Ben Zucker|Der Sonne entgegen
2018|Capital Bra|One Night Stand
2018|Davina Michelle, Beste Zangers|Duurt Te Lang
2018|Eloy de Jong|Egal was andere sagen
2018|Francine Jordi|Lovesong
2018|Josh.|Cordula Grün
2018|Kerstin Ott|Regenbogenfarben
2018|Lartiste Caroliina|Mafiosa
2018|Lomepal|Trop beau
2018|Namika|Je ne parle pas français
2018|Rúzsa Magdolna|Hazatalálsz
2018|Rúzsa Magdolna|Lesz, ahogy lesz
2018|Suzan & Freek|Als Het Avond Is
2018|Vegedream|Ramenez la coupe à la maison
2018|WellHello|Nem olyan lány
2019|Apache 207|Roller
2019|Bagossy Brothers|Olyan Ő
2019|Dadju|Compliqué
2019|DJ Herzbeat, Sarah Engels|Weekend
2019|Gölä, Trauffer|Büetzer Buebe
2019|Halott Pénz|Több türelem
2019|Johannes Oerding|An guten Tagen
2019|Johannes Oerding|Ich komm nach Haus (Wenn das Jahr zu Ende geht)
2019|Juju|Vermissen
2019|Markus Becker, Bierkapitän|Bierkapitän
2019|Maustetytöt|Tein kai lottorivini väärin
2019|Melissa Naschenweng|I steh auf Bergbauernbuam
2019|Mickie Krause|Eine Woche wach
2019|MusikApostel|Ich bin wer ich sein will
2019|Soulwave|Minden tévedésem
2019|Tobee|Helikopter 117 (Mach' den Hub Hub Hub)
2020|AK AUSSERKONTROLLE|In meinem Benz
2020|Anna-Carina Woitschack, Stefan Mross|Blaue Lagune
2020|Berkes Olivér|Évszakok
2020|ByeAlex és a Slepp|Így hagysz el
2020|Bürger Lars Dietrich|Weihnachtszeit
2020|Capital Bra|Frühstück in Paris
2020|Dzsúdló|Lej
2020|Erika Vikman|Cicciolina
2020|In Extremo|Herr Winter stammt vom Kaukasus
2020|Konyha|Földrevaló
2020|Marina Marx|Der geilste Fehler
2020|Mark Forster|Übermorgen
2020|Melissa Naschenweng|Lederhosenrock
2020|Monique|Sieben Tage, Sieben Nächte
2020|Ramon Roselly|Eine Nacht
2020|Rácz Gergő|Mostantól
2020|Snelle|Smoorverliefd
2020|Tayc|N'y pense plus
2020|Wejdene|Anissa
2021|Alisha|Deine braunen Augen
2021|DJ Herzbeat, Roger Whittaker|Albany
2021|Elefánt|Kár
2021|Follow The Flow|Tavasz
2021|Helene Fischer|Rausch
2021|Jasmin Wagner|Gold
2021|Linda Hesse|Weihnachten zu zweit
2021|Mark Forster, LEA|Drei Uhr Nachts
2021|Max Giesinger|Irgendwann ist jetzt (Karte falsch!)
2021|Mike Leon Grosch|Nicht mal eine Stunde
2021|Naps|La kiffance
2021|Pietro Lombardi|Ti Amo
2021|Portion Boys|Vauhti kiihtyy
2021|Ross Antony|Willkommen im Club
2021|Tayc|Le temps
2021|Therapie TAXI|Été 90
2021|Wincent Weiss, Johannes Oerding|Die guten Zeiten
2022|Azahriah|Mind1
2022|Ben Zucker|Unsere Lieder
2022|BESS|Ram pam pam
2022|Betonhofi|Bagira
2022|Julian Sommer|Dicht im Flieger
2022|Kendji Girac Vianney|Le feu
2022|Marie Reim|Bist du dafür bereit?
2022|Nina Chuba|Wildberry Lillet
2022|Patrick Sébastien|La fiesta 2010
2022|Peter Fox|Zukunft Pink
2022|Rammstein|Zeit
2022|Rebel Tell|Schlager ist nicht kriminell
2022|Ronisia|Atterrissage
2022|Thomas Anders, Florian Silbereisen|Alles wird gut
2022|voXXclub|Was geht hier ab
2023|AYLIVA|Sie weiß
2023|Azahriah|3korty
2023|ByeAlex és a Slepp|Csokko
2023|Follow The Flow|Szélcsend
2023|Horváth Tamás|Fehér Holló
2023|Keen' V|Dis-moi oui (Marina)
2023|Manuel|Toxic
2023|Mark Forster|Jingle Bells, Schlittenfahrt im Schnee
2023|Noah-Levi|Ach, bittrer Winter
2023|SIRA|9 bis 9
2023|Udo Lindenberg|Komet
2023|Valmar|Éget a nap
2023|Vincent Gross|Ouzo
2024|Pierre Garnier|Ceux qu'on était
`;

/* CHRISTMAS */
const RAW_XMAS = `
1942|Bing Crosby|White Christmas
1943|Bing Crosby|I'll Be Home For Christmas
1944|Judy Garland|Have Yourself A Merry Little Christmas
1945|Vaughn Monroe|Let It Snow! Let It Snow! Let It Snow!
1946|Nat King Cole Trio|The Christmas Song (Merry Christmas To You)
1947|Gene Autry|Here Comes Santa Claus (Right Down Santa Claus Lane)
1948|Frank Sinatra|Jingle Bells
1949|Gene Autry|Rudolph the Red-Nosed Reindeer
1949|Margaret Whiting|Baby, It's Cold Outside
1950|Gene Autry & The Cass County Boys|Frosty the Snowman
1951|Perry Como & The Fontane Sisters|It's Beginning to Look a Lot Like Christmas
1952|Jimmy Boyd|I Saw Mommy Kissing Santa Claus
1953|Eartha Kitt & Henri René and His Orchestra|Santa Baby
1957|Bobby Helms|Jingle Bell Rock
1957|Elvis Presley|Blue Christmas
1958|Brenda Lee|Rockin' Around the Christmas Tree
1958|Chuck Berry|Run Rudolph Run
1958|Harry Simeone Chorale|The Little Drummer Boy
1960|Charles Brown|Please Come Home For Christmas
1963|Andy Williams|It's the Most Wonderful Time of the Year
1963|Darlene Love|Christmas (Baby Please Come Home)
1963|The Ronettes|Sleigh Ride
1964|Burl Ives|A Holly Jolly Christmas
1965|Buck Owens|Santa Looked A Lot Like Daddy (Daddy Looked A Lot Like Him)
1966|Felice Taylor|It May Be Winter Outside (But in My Heart It's Spring)
1966|James Last|Petersburger Schlittenfahrt
1966|Stevie Wonder|Someday At Christmas
1966|The Beach Boys|God Only Knows
1967|Stevie Wonder|What Christmas Means To Me
1967|The Beatles|All You Need Is Love
1968|Tony Bennett|Winter Wonderland
1970|Donny Hathaway|This Christmas
1970|José Feliciano|Feliz Navidad
1970|The Jackson 5|Santa Claus Is Coming To Town
1971|John Lennon|Happy Xmas (War Is Over)
1971|The Partridge Family|My Christmas Card to You
1973|Elton John|Step Into Christmas
1973|Slade|Merry Xmas Everybody
1973|Wizzard|I Wish It Could Be Christmas Everyday
1974|Mud|Lonely This Christmas
1975|Chris de Burgh|A Spaceman Came Travelling
1975|Dana|It's Gonna Be a Cold, Cold Christmas
1978|Boney M.|Mary's Boy Child / Oh My Lord
1979|Paul McCartney|Wonderful Christmastime
1980|Jona Lewie|Stop the Cavalry
1981|The Waitresses|Christmas Wrapping
1982|David Essex|A Winter's Tale
1982|Dolly Parton|Hard Candy Christmas
1983|Pretenders|2000 Miles
1984|Band Aid|Do They Know It's Christmas?
1984|Queen|Thank God It's Christmas
1984|Wham!|Last Christmas
1985|Bryan Adams|Christmas Time
1985|Shakin' Stevens|Merry Christmas Everyone
1986|Johnny Mathis|We Need a Little Christmas
1987|Chris Rea|Driving Home for Christmas
1987|Run–D.M.C.|Christmas In Hollis
1987|The Pogues|Fairytale of New York
1988|Cliff Richard|Mistletoe and Wine
1989|Arthur Baker And The Backbeat Disciples|The Message Is Love
1989|New Kids On The Block|This One's for the Children
1991|Michael English|Mary, Did You Know?
1992|Amy Grant|Grown-Up Christmas List
1992|Bon Jovi|I Wish Everyday Could Be Like Christmas
1992|Darlene Love|All Alone on Christmas
1993|Alan Jackson|Honky Tonk Christmas
1993|Gloria Estefan|Christmas Through Your Eyes
1995|Queen|A Winter's Tale
1995|The Kelly Family|One More Happy Christmas
1996|Cyndi Lauper|Early Christmas Morning
1996|Los Del Rio|Macarena Christmas
1997|RuPaul|Christmas Nite
1998|*NSYNC|Merry Christmas, Happy Holidays
1998|Céline Dion|The Prayer
1998|Céline Dion|I Met an Angel (on Christmas Day)
1999|Shawn Phillips|A Christmas Song
2000|Britney Spears|My Only Wish (This Year)
2000|Destiny's Child|8 Days of Christmas
2000|Faith Hill|Where Are You Christmas
2001|Melanie Thornton|Wonderful Dream (Holidays Are Coming)
2001|Toni Braxton|Christmas In Jamaica
2002|Hilary Duff|Santa Claus Lane
2003|Kenny Chesney|All I Want for Christmas Is a Real Good Tan
2003|The Darkness|Christmas Time (Don't Let the Bells End)
2003|Whitney Houston|One Wish (For Christmas)
2006|Bianca Ryan|Why Couldn't It Be Christmas Everyday?
2007|Colbie Caillat|Mistletoe
2008|Barry Manilow|Christmas Is Just Around The Corner
2010|Coldplay|Christmas Lights
2010|Train|Shake Up Christmas
2011|Justin Bieber|Mistletoe
2012|CeeLo Green|All I Need Is Love
2013|Ariana Grande|Santa Tell Me
2013|Kelly Clarkson|Underneath the Tree
2013|Leona Lewis|One More Sleep
2014|Meghan Trainor|I'll Be Home
2014|Pentatonix|That's Christmas to Me
2015|Kylie Minogue|Every Day's Like Christmas
2015|Michael Bublé|The More You Give (The More You'll Have)
2017|Gwen Stefani|You Make It Feel Like Christmas
2017|Sia|Snowman
2018|Billie Eilish|come out and play
2018|Katy Perry|Cozy Little Christmas
2019|Jonas Brothers|Like It's Christmas
2019|Little Mix|One I've Been Missing
2019|Taylor Swift|Christmas Tree Farm
2020|Ava Max|Christmas Without You
2021|Ed Sheeran|Merry Christmas
2021|Kelly Clarkson & Ariana Grande|Santa, Can't You Hear Me
2022|Sabrina Carpenter|A Nonsense Christmas
2023|OneRepublic|Dear Santa
`;

/* MOVIES & TV
   year | artist | title | movies | t | other names
   - movies: one or more movies or series, separated by ;
   - t: put a t if it is a theme (naming the movie is enough), otherwise leave it out
   - other names (optional): what music services may call it, separated by ;
     A~B means: titled A, with B somewhere in the title or album
   Without a t but with other names, leave the t place empty: movies||other names */
const RAW_FILM = `
1935|Fred Astaire|Cheek to Cheek|Cappello a cilindro; Il miglio verde
1939|Judy Garland|Over the Rainbow|Il mago di Oz (The Wizard of Oz)
1939|Max Steiner|Gone with the Wind|Via col vento|t|Tara's Theme; Main Title~Gone with the Wind
1940|Cliff Edwards|When You Wish Upon a Star|Pinocchio
1942|Dooley Wilson|As Time Goes By|Casablanca
1952|Gene Kelly|Singin' in the Rain|Cantando sotto la pioggia (Singin' in the Rain); Arancia meccanica
1953|Marilyn Monroe|Diamonds Are a Girl's Best Friend|Gli uomini preferiscono le bionde
1956|Doris Day|Que Sera, Sera|L'uomo che sapeva troppo||Whatever Will Be, Will Be
1956|Renato Carosone|Tu vuò fà l'americano|La baia di Napoli; Il talento di Mr. Ripley
1957|Malcolm Arnold|Colonel Bogey March|Il ponte sul fiume Kwai|t|The River Kwai March; Colonel Bogey
1958|Chuck Berry|Johnny B. Goode|Ritorno al futuro
1959|Percy Faith|Theme from A Summer Place|Scandalo al sole (A Summer Place)|t|The Theme from A Summer Place
1959|Jay Livingston|Bonanza|Bonanza|t|Bonanza Theme; Main Title~Bonanza
1960|Bernard Herrmann|Psycho Prelude|Psycho|t|Prelude~Psycho; Main Title~Psycho
1961|Ben E. King|Stand by Me|Stand by Me – Ricordo di un'estate
1961|Henry Mancini|Moon River|Colazione da Tiffany
1961|Leonard Bernstein|America|West Side Story
1962|John Barry|James Bond Theme|Agente 007 – Licenza di uccidere; tutta la saga di 007|t|The James Bond Theme
1962|Dick Dale|Misirlou|Pulp Fiction
1962|The Contours|Do You Love Me|Dirty Dancing
1963|Henry Mancini|The Pink Panther Theme|La Pantera Rosa|t|The Pink Panther
1963|The Ronettes|Be My Baby|Dirty Dancing; Mean Streets
1963|Nino Rota|La passerella di addio|8½|t|La passerella d'addio; Otto e mezzo
1964|Ennio Morricone|Per un pugno di dollari|Per un pugno di dollari|t|Titoli~pugno di dollari; A Fistful of Dollars; Theme from A Fistful of Dollars
1964|Shirley Bassey|Goldfinger|Agente 007 – Missione Goldfinger|t
1964|Roy Orbison|Oh, Pretty Woman|Pretty Woman
1964|Julie Andrews|Supercalifragilisticexpialidocious|Mary Poppins
1965|The Beatles|Help!|Aiuto! (Help!)
1965|Nina Simone|Sinnerman|Gioco a due (The Thomas Crown Affair)
1965|Nina Simone|Feeling Good|Quasi amici; Perfect Days
1965|The Mamas & The Papas|California Dreamin'|Hong Kong Express; Forrest Gump
1965|Nancy Sinatra|These Boots Are Made for Walkin'|Full Metal Jacket
1965|The Righteous Brothers|Unchained Melody|Ghost
1965|Simon & Garfunkel|The Sound of Silence|Il laureato; Watchmen||The Sounds of Silence
1965|Tom Jones|What's New Pussycat?|Ciao Pussycat|t
1965|The Beatles|Yesterday|Yesterday
1966|Ennio Morricone|The Good, the Bad and the Ugly|Il buono, il brutto, il cattivo|t|Il buono, il brutto, il cattivo; Main Title~buono; Titoli~buono
1966|Lalo Schifrin|Mission: Impossible|Mission: Impossible (serie TV e film)|t|Mission: Impossible Theme; Theme from Mission: Impossible; Main Title~Mission Impossible
1966|Neal Hefti|Batman Theme|Batman (serie TV anni 60)|t
1966|Luis Bacalov|Django|Django; Django Unchained|t
1966|Nancy Sinatra|Bang Bang (My Baby Shot Me Down)|Kill Bill: Volume 1
1966|The Rolling Stones|Paint It, Black|Full Metal Jacket; L'avvocato del diavolo
1966|Percy Sledge|When a Man Loves a Woman|Platoon; Amarsi (When a Man Loves a Woman)
1966|The Beatles|Yellow Submarine|Yellow Submarine|t
1967|The Doors|The End|Apocalypse Now
1967|Louis Armstrong|What a Wonderful World|Good Morning, Vietnam; Madagascar
1967|Frankie Valli|Can't Take My Eyes Off You|Il cacciatore; Jersey Boys
1967|Van Morrison|Brown Eyed Girl|A letto con il nemico
1967|Phil Harris|The Bare Necessities|Il libro della giungla
1968|Simon & Garfunkel|Mrs. Robinson|Il laureato; Forrest Gump
1968|Harry Nilsson|Everybody's Talkin'|Un uomo da marciapiede; Forrest Gump
1968|Steppenwolf|Born to Be Wild|Easy Rider
1968|Aretha Franklin|I Say a Little Prayer|Il matrimonio del mio migliore amico
1968|Piero Umiliani|Mah Nà Mah Nà|Svezia, inferno e paradiso; I Muppet||Mah-Nà Mah-Nà; Mahna Mahna; Manah Manah
1968|Richard Strauss|Also sprach Zarathustra|2001: Odissea nello spazio|t|Also sprach Zarathustra, Op. 30; Also Sprach Zarathustra~2001
1969|Creedence Clearwater Revival|Bad Moon Rising|Un lupo mannaro americano a Londra
1969|Creedence Clearwater Revival|Fortunate Son|Forrest Gump; Die Hard – Vivere o morire
1969|B.J. Thomas|Raindrops Keep Fallin' on My Head|Butch Cassidy; Spider-Man 2; Forrest Gump
1969|David Bowie|Space Oddity|I sogni segreti di Walter Mitty
1969|Norman Greenbaum|Spirit in the Sky|Apollo 13
1969|Frank DeVol|The Brady Bunch|La famiglia Brady|t|The Brady Bunch Theme; Theme from The Brady Bunch
1970|Led Zeppelin|Immigrant Song|School of Rock; Thor: Ragnarok; Shrek terzo
1970|Derek & The Dominos|Layla|Quei bravi ragazzi
1970|Francis Lai|Theme from Love Story|Love Story|t|Love Story; Theme~Love Story
1970|Franco Micalizzi|Lo chiamavano Trinità|Lo chiamavano Trinità; Django Unchained|t|Trinity; Trinity Titoli; Titoli~Trinit; They Call Me Trinity
1970|Nicola Di Bari|La prima cosa bella|La prima cosa bella
1970|Ornella Vanoni|L'appuntamento|Ocean's Twelve
1971|Isaac Hayes|Theme from Shaft|Shaft|t
1971|John Denver|Take Me Home, Country Roads|Kingsman – Il cerchio d'oro; La truffa dei Logan (Logan Lucky)
1971|Elton John|Tiny Dancer|Quasi famosi
1972|Nino Rota|The Godfather Waltz|Il padrino|t|Main Title~Godfather; Love Theme~Godfather; Il padrino
1972|Stealers Wheel|Stuck in the Middle with You|Le iene (Reservoir Dogs)
1972|Liza Minnelli|Cabaret|Cabaret
1972|Lou Reed|Perfect Day|Trainspotting; Perfect Days
1972|Gato Barbieri|Last Tango in Paris|Ultimo tango a Parigi|t|Last Tango In Paris Tango
1973|Paul McCartney & Wings|Live and Let Die|Agente 007 – Vivi e lascia morire; Shrek terzo
1973|Bob Dylan|Knockin' on Heaven's Door|Pat Garrett e Billy Kid
1973|Barbra Streisand|The Way We Were|Come eravamo
1973|Mike Oldfield|Tubular Bells|L'esorcista|t|Tubular Bells, Pt. 1; Tubular Bells Pt. I
1973|Lynyrd Skynyrd|Free Bird|Forrest Gump; Kingsman – Secret Service
1973|Nino Rota|Amarcord|Amarcord|t|Titoli~Amarcord
1974|Oliver Onions|Dune Buggy|...altrimenti ci arrabbiamo!
1974|Blue Swede|Hooked on a Feeling|Le iene (Reservoir Dogs); Guardiani della Galassia
1974|Lynyrd Skynyrd|Sweet Home Alabama|Tutta colpa dell'amore (Sweet Home Alabama); Forrest Gump
1974|Carl Douglas|Kung Fu Fighting|Kung Fu Panda
1974|David Rose|Little House on the Prairie|La casa nella prateria|t|Little House on the Prairie Theme; Theme from Little House on the Prairie; The Little House
1975|John Williams|Theme from Jaws|Lo squalo (Jaws)|t|Main Title~Jaws; Jaws Main Theme; Jaws Theme; Jaws; Main Title and First Victim
1975|Queen|Bohemian Rhapsody|Bohemian Rhapsody; Fusi di testa (Wayne's World)
1975|Goblin|Profondo rosso|Profondo rosso|t|Deep Red
1975|Eric Carmen|All by Myself|Il diario di Bridget Jones
1975|Tom Scott|Gotcha|Starsky & Hutch|t|Gotcha (Theme from Starsky & Hutch)
1976|Bill Conti|Gonna Fly Now|Rocky|t
1976|ABBA|Dancing Queen|Mamma Mia!; Le nozze di Muriel
1976|Oliver Onions|Sandokan|Sandokan (serie TV)|t
1976|Jack Elliott|Charlie's Angels|Charlie's Angels (serie TV)|t|Theme from Charlie's Angels; Charlie's Angels Theme
1977|John Williams|Star Wars Main Title|Guerre stellari (Star Wars)|t|Star Wars; Main Title~Star Wars; Star Wars Main Theme; Star Wars Theme
1977|Bee Gees|Stayin' Alive|La febbre del sabato sera; L'aereo più pazzo del mondo; Madagascar
1977|Queen|We Will Rock You|Il destino di un cavaliere
1977|David Bowie|Heroes|Noi siamo infinito; Christiane F.; Jojo Rabbit
1977|Iggy Pop|Lust for Life|Trainspotting
1977|Fleetwood Mac|The Chain|Guardiani della Galassia Vol. 2; Tonya
1977|Electric Light Orchestra|Mr. Blue Sky|Guardiani della Galassia Vol. 2
1977|Umberto Tozzi|Ti amo|La casa di carta
1977|Goblin|Suspiria|Suspiria|t
1977|Bee Gees|Night Fever|La febbre del sabato sera
1978|John Travolta|You're the One That I Want|Grease
1978|John Travolta|Summer Nights|Grease
1978|John Williams|Theme from Superman|Superman|t|Superman March; Main Title~Superman; Superman; Main Title March~Superman; Superman Theme
1978|John Carpenter|Halloween Theme|Halloween|t|Halloween; Main Title~Halloween
1978|Queen|Don't Stop Me Now|L'alba dei morti dementi; Hardcore!
1978|Warren Zevon|Werewolves of London|Il colore dei soldi
1978|Actarus|Ufo Robot|Atlas Ufo Robot – Goldrake|t
1978|Elisabetta Viviani|Heidi|Heidi|t
1978|Jerrold Immel|Dallas|Dallas|t|Dallas Theme; Theme from Dallas; Main Title~Dallas
1979|La Banda dei Bucanieri|Capitan Harlock|Capitan Harlock|t
1979|The Clash|London Calling|Billy Elliot; 007 – La morte può attendere
1979|Donna Summer|Hot Stuff|Full Monty; Sopravvissuto – The Martian
1979|Monty Python|Always Look on the Bright Side of Life|Brian di Nazareth; Qualcosa è cambiato
1979|Jerry Goldsmith|Star Trek: The Motion Picture|Star Trek|t|Main Title~Star Trek; Theme from Star Trek; Main Title/Klingon Battle~Star Trek
1980|Dolly Parton|9 to 5|Dalle 9 alle 5... orario continuato (9 to 5); Deadpool 2
1980|Irene Cara|Fame|Saranno famosi (Fame)|t
1980|Blondie|Call Me|American Gigolò
1980|Richard Sanderson|Reality|Il tempo delle mele
1980|The Blues Brothers|Everybody Needs Somebody to Love|The Blues Brothers
1980|John Williams|The Imperial March|L'Impero colpisce ancora|t
1980|Joan Jett|Bad Reputation|Freaks and Geeks; Shrek; 10 cose che odio di te
1980|Wendy Carlos|The Shining|Shining|t|Main Title~Shining
1981|Vangelis|Chariots of Fire|Momenti di gloria (Chariots of Fire)|t|Titles; Titles~Chariots
1981|John Williams|Raiders March|I predatori dell'arca perduta (Indiana Jones)|t|The Raiders March; Main Title~Raiders; Indiana Jones Theme
1981|Christopher Cross|Arthur's Theme (Best That You Can Do)|Arturo (Arthur)|t
1981|Journey|Don't Stop Believin'|I Soprano; Glee; Rock of Ages
1981|Phil Collins|In the Air Tonight|Risky Business; Miami Vice; Una notte da leoni
1981|Paolo Conte|Via con me|French Kiss; Ricette d'amore
1981|Queen & David Bowie|Under Pressure|Aftersun
1981|The Cramps|Goo Goo Muck|Mercoledì (Wednesday)
1981|Bill Conti|Falcon Crest|Falcon Crest|t|Falcon Crest Theme; Theme from Falcon Crest
1982|Survivor|Eye of the Tiger|Rocky III
1982|Joe Cocker & Jennifer Warnes|Up Where We Belong|Ufficiale e gentiluomo
1982|The Clash|Should I Stay or Should I Go|Stranger Things
1982|Stu Phillips|Knight Rider Theme|Supercar (Knight Rider)|t|Knight Rider; Main Title~Knight Rider; Theme from Knight Rider
1982|John Williams|Flying Theme|E.T. l'extra-terrestre|t|Flying; Theme from E.T.; E.T. Flying Theme
1982|Stadio|Grande figlio di puttana|Borotalco
1982|Gary Portnoy|Where Everybody Knows Your Name|Cin cin (Cheers)|t|Theme from Cheers; Cheers Theme
1982|Vangelis|One More Kiss, Dear|Blade Runner
1982|The Clash|Rock the Casbah|Persepolis
1983|Irene Cara|Flashdance... What a Feeling|Flashdance
1983|Michael Sembello|Maniac|Flashdance
1983|Mike Post|The A-Team|A-Team|t|Theme from The A-Team; A-Team Theme; The A-Team Theme
1983|Paul Engemann|Push It to the Limit|Scarface||Scarface (Push It to the Limit)
1983|The Pointer Sisters|Jump (For My Love)|Love Actually
1984|Ray Parker Jr.|Ghostbusters|Ghostbusters – Acchiappafantasmi|t
1984|Kenny Loggins|Footloose|Footloose|t
1984|Harold Faltermeyer|Axel F|Beverly Hills Cop|t
1984|Limahl|Never Ending Story|La storia infinita; Stranger Things|t|The NeverEnding Story; NeverEnding Story
1984|Stevie Wonder|I Just Called to Say I Love You|La signora in rosso
1984|Phil Collins|Against All Odds (Take a Look at Me Now)|Due vite in gioco (Against All Odds)
1984|Prince|Purple Rain|Purple Rain
1984|Joe Esposito|You're the Best|Per vincere domani – The Karate Kid
1984|Robert Folk|Police Academy|Scuola di polizia|t|Main Title~Police Academy; Police Academy March; Main Theme~Police Academy
1984|John Addison|Murder, She Wrote|La signora in giallo|t|Murder, She Wrote Theme; Theme from Murder, She Wrote; Main Title~Murder
1985|Huey Lewis & The News|The Power of Love|Ritorno al futuro
1985|Alan Silvestri|Back to the Future|Ritorno al futuro|t|Main Title~Back to the Future; Back to the Future Overture; Back to the Future Theme; Overture~Back to the Future
1985|Simple Minds|Don't You (Forget About Me)|Breakfast Club; Voices (Pitch Perfect)
1985|Tina Turner|We Don't Need Another Hero (Thunderdome)|Mad Max – Oltre la sfera del tuono
1985|Duran Duran|A View to a Kill|007 – Bersaglio mobile
1985|Kate Bush|Running Up That Hill|Stranger Things
1985|Cyndi Lauper|The Goonies 'R' Good Enough|I Goonies
1985|Lionel Richie|Say You, Say Me|Il sole a mezzanotte
1985|Cristina D'Avena|Kiss Me Licia|Kiss Me Licia|t
1985|Cristina D'Avena|Occhi di gatto|Occhi di gatto|t
1985|John Barry|Out of Africa|La mia Africa|t|Main Title~Out of Africa; I Had a Farm in Africa; Main Title (I Had a Farm in Africa)
1986|Berlin|Take My Breath Away|Top Gun
1986|Kenny Loggins|Danger Zone|Top Gun; Top Gun: Maverick
1986|Peter Cetera|Glory of Love|Karate Kid II – La storia continua...
1986|Queen|Princes of the Universe|Highlander – L'ultimo immortale
1986|Ennio Morricone|Gabriel's Oboe|Mission (The Mission)|t
1986|Georges Delerue|Platoon|Platoon|t|Platoon Theme; Theme from Platoon
1987|Bill Medley & Jennifer Warnes|(I've Had) The Time of My Life|Dirty Dancing; Crazy, Stupid, Love
1987|Eric Carmen|Hungry Eyes|Dirty Dancing
1987|Starship|Nothing's Gonna Stop Us Now|Mannequin
1987|Los Lobos|La Bamba|La Bamba|t
1987|Madonna|Who's That Girl|Who's That Girl|t
1987|Belinda Carlisle|Heaven Is a Place on Earth|Black Mirror (San Junipero)
1987|Depeche Mode|Never Let Me Down Again|The Last of Us
1987|U2|I Still Haven't Found What I'm Looking For|Blown Away – Follia esplosiva
1988|Pixies|Where Is My Mind?|Fight Club
1988|The Beach Boys|Kokomo|Cocktail
1988|Bobby McFerrin|Don't Worry Be Happy|Cocktail
1988|Ennio Morricone|Nuovo Cinema Paradiso|Nuovo Cinema Paradiso|t|Cinema Paradiso; Tema d'amore~Paradiso; Love Theme~Paradiso
1988|Carly Simon|Let the River Run|Una donna in carriera (Working Girl)
1988|James Horner|Willow's Theme|Willow|t
1989|Danny Elfman|The Simpsons Theme|I Simpson|t|The Simpsons Main Title Theme; The Simpsons; Main Title~Simpsons
1989|Danny Elfman|The Batman Theme|Batman (Tim Burton)|t|Batman Theme; Main Title~Batman
1989|Samuel E. Wright|Under the Sea|La sirenetta
1989|Jimi Jamison|I'm Always Here|Baywatch|t
1989|Jonathan Wolff|Seinfeld Theme|Seinfeld|t|Seinfeld
1990|Roxette|It Must Have Been Love|Pretty Woman
1990|Cher|The Shoop Shoop Song (It's in His Kiss)|Sirene (Mermaids)
1990|Angelo Badalamenti|Twin Peaks Theme|I segreti di Twin Peaks|t|Twin Peaks; Theme from Twin Peaks
1990|DJ Jazzy Jeff|The Fresh Prince of Bel-Air|Willy, il principe di Bel-Air|t|Yo Home to Bel-Air; Yo Home to Bel Air
1990|John Davis|Beverly Hills 90210|Beverly Hills 90210|t|Beverly Hills, 90210 Theme; Theme from Beverly Hills, 90210
1990|John Williams|Somewhere in My Memory|Mamma, ho perso l'aereo (Home Alone)
1991|Bryan Adams|(Everything I Do) I Do It for You|Robin Hood – Principe dei ladri
1991|Angela Lansbury|Beauty and the Beast|La bella e la bestia|t
1991|The Commitments|Mustang Sally|The Commitments
1991|Pino Daniele|Quando|Pensavo fosse amore... invece era un calesse
1991|Brad Fiedel|Terminator 2 Main Title|Terminator 2 – Il giorno del giudizio|t|Main Title~Terminator 2; Main Title Terminator 2 Theme; Terminator 2 Theme
1992|Whitney Houston|I Will Always Love You|Guardia del corpo (The Bodyguard)
1992|Urge Overkill|Girl, You'll Be a Woman Soon|Pulp Fiction
1992|Annie Lennox|Love Song for a Vampire|Dracula di Bram Stoker
1992|Brad Kane|A Whole New World|Aladdin||A Whole New World (Aladdin's Theme)
1992|Eric Clapton|Tears in Heaven|Effetto allucinante (Rush)
1993|Bruce Springsteen|Streets of Philadelphia|Philadelphia
1993|John Williams|Theme from Jurassic Park|Jurassic Park|t|Jurassic Park Theme; Welcome to Jurassic Park
1993|John Williams|Theme from Schindler's List|Schindler's List|t|Schindler's List Theme; Schindler's List
1993|Mark Snow|The X-Files Theme|X-Files|t|The X-Files; X-Files Theme; Materia Primoris; Theme from The X-Files
1993|Michael Nyman|The Heart Asks Pleasure First|Lezioni di piano (The Piano)
1993|Inner Circle|Bad Boys|Bad Boys; Cops
1993|Ann Hampton Callaway|The Nanny Named Fran|La tata (The Nanny)|t
1994|Elton John|Can You Feel the Love Tonight|Il re leone
1994|Carmen Twillie|Circle of Life|Il re leone
1994|Nathan Lane|Hakuna Matata|Il re leone
1994|Wet Wet Wet|Love Is All Around|Quattro matrimoni e un funerale
1994|Alan Silvestri|Forrest Gump Suite|Forrest Gump|t|Main Title~Forrest Gump; I'm Forrest... Forrest Gump; Forrest Gump Theme
1994|Seal|Kiss from a Rose|Batman Forever
1995|Coolio|Gangsta's Paradise|Pensieri pericolosi; Sonic – Il film
1995|Randy Newman|You've Got a Friend in Me|Toy Story
1995|The Rembrandts|I'll Be There for You|Friends
1995|James Horner|For the Love of a Princess|Braveheart|t
1995|Tina Turner|GoldenEye|007 – GoldenEye|t
1995|Rob Dougan|Clubbed to Death|Matrix
1996|The Cardigans|Lovefool|Romeo + Giulietta di William Shakespeare
1996|The Wonders|That Thing You Do!|Music Graffiti (That Thing You Do!)
1996|Paula Cole|I Don't Want to Wait|Dawson's Creek
1996|Eric Clapton|Change the World|Phenomenon
1996|Love Spit Love|How Soon Is Now?|Streghe (Charmed); Giovani streghe (The Craft)
1997|Céline Dion|My Heart Will Go On|Titanic
1997|Nicola Piovani|La vita è bella|La vita è bella|t|Life Is Beautiful
1997|Will Smith|Men in Black|Men in Black|t
1997|Sixpence None the Richer|Kiss Me|Kiss Me (She's All That); Dawson's Creek
1997|Alabama 3|Woke Up This Morning|I Soprano
1997|Eric Serra|The Diva Dance|Il quinto elemento
1997|Nerf Herder|Buffy the Vampire Slayer Theme|Buffy l'ammazzavampiri|t|Buffy the Vampire Slayer; Theme from Buffy the Vampire Slayer
1998|Aerosmith|I Don't Want to Miss a Thing|Armageddon
1998|The Goo Goo Dolls|Iris|City of Angels; Deadpool & Wolverine
1998|Christina Aguilera|Reflection|Mulan
1998|Ligabue|Ho perso le parole|Radiofreccia
1998|Carmen Consoli|L'ultimo bacio|L'ultimo bacio
1998|Jamiroquai|Deeper Underground|Godzilla
1998|Douglas J. Cuomo|Sex and the City|Sex and the City|t|Sex and the City Theme; Sex and the City Main Theme
1999|Ronan Keating|When You Say Nothing at All|Notting Hill
1999|Elvis Costello|She|Notting Hill
1999|Smash Mouth|All Star|Shrek; Mystery Men
1999|Phil Collins|You'll Be in My Heart|Tarzan
1999|Thomas Newman|Dead Already|American Beauty|t|Any Other Name; American Beauty
2000|Hans Zimmer|Now We Are Free|Il gladiatore|t
2000|LeAnn Rimes|Can't Fight the Moonlight|Le ragazze del Coyote Ugly
2000|Destiny's Child|Independent Women|Charlie's Angels||Independent Women, Pt. 1; Independent Women Pt. I
2000|Clint Mansell|Lux Aeterna|Requiem for a Dream|t
2001|Yann Tiersen|Comptine d'un autre été, l'après-midi|Il favoloso mondo di Amélie|t|Comptine d'un autre été; Comptine d'un autre été: L'après-midi
2001|Howard Shore|Concerning Hobbits|Il Signore degli Anelli – La Compagnia dell'Anello|t
2001|John Williams|Hedwig's Theme|Harry Potter e la pietra filosofale|t
2001|Christina Aguilera|Lady Marmalade|Moulin Rouge!
2001|Rufus Wainwright|Hallelujah|Shrek
2001|Gabrielle|Out of Reach|Il diario di Bridget Jones
2001|Sophie Ellis-Bextor|Murder on the Dancefloor|Saltburn
2001|José Feliciano|El Tango de Roxanne|Moulin Rouge!
2001|Randy Newman|Monsters, Inc.|Monsters & Co.|t
2001|Yann Tiersen|La valse d'Amélie|Il favoloso mondo di Amélie|t
2002|Eminem|Lose Yourself|8 Mile
2002|Vanessa Carlton|A Thousand Miles|White Chicks
2002|Chad Kroeger|Hero|Spider-Man
2002|Phantom Planet|California|The O.C.
2002|Bryan Adams|Here I Am|Spirit – Cavallo selvaggio
2002|Moby|Extreme Ways|The Bourne Identity
2002|Catherine Zeta-Jones|Cell Block Tango|Chicago
2003|Klaus Badelt|He's a Pirate|La maledizione della prima luna (Pirati dei Caraibi)|t
2003|Evanescence|Bring Me to Life|Daredevil
2003|Tiziano Ferro|Sere nere|Tre metri sopra il cielo
2003|The Handsome Family|Far from Any Road|True Detective
2003|Bill Nighy|Christmas Is All Around|Love Actually||Christmas Is All Around~Love Actually
2003|Chuck Lorre|Two and a Half Men|Due uomini e mezzo|t|Two and a Half Men Theme; Manly Men
2004|Counting Crows|Accidentally in Love|Shrek 2
2004|Vasco Rossi|Un senso|Non ti muovere
2004|Gerard Butler|The Phantom of the Opera|Il fantasma dell'Opera|t
2005|The Solids|Hey Beautiful|How I Met Your Mother|t
2005|Jay Ferguson|The Office|The Office|t|The Office Theme; The Office Main Theme
2006|Chris Cornell|You Know My Name|Casino Royale
2006|High School Musical Cast|We're All in This Together|High School Musical
2006|Beyoncé|Listen|Dreamgirls
2006|Muse|Supermassive Black Hole|Twilight
2006|Rolfe Kent|Dexter Main Title|Dexter|t|Dexter Main Titles; Dexter Theme; Dexter
2007|Linkin Park|What I've Done|Transformers
2007|Barenaked Ladies|Big Bang Theory Theme|The Big Bang Theory|t|The Big Bang Theory Theme; The Big Bang Theory
2007|M.I.A.|Paper Planes|The Millionaire (Slumdog Millionaire)
2007|Glen Hansard|Falling Slowly|Once
2008|A.R. Rahman|Jai Ho|The Millionaire (Slumdog Millionaire)
2008|Carter Burwell|Bella's Lullaby|Twilight|t
2008|Negramaro|Meraviglioso|Italians
2009|Leona Lewis|I See You|Avatar||I See You (Theme from Avatar)
2009|Gabriel Mann|Modern Family|Modern Family|t|Modern Family Theme; Modern Family Main Theme
2009|Checco Zalone|Angela|Cado dalle nubi
2010|Hans Zimmer|Time|Inception|t
2010|Kavinsky|Nightcall|Drive
2010|Bear McCreary|The Walking Dead|The Walking Dead|t|Theme from The Walking Dead; The Walking Dead Main Title; Main Title~Walking Dead
2011|Christina Perri|A Thousand Years|The Twilight Saga: Breaking Dawn – Parte 1
2011|Ramin Djawadi|Game of Thrones|Il Trono di Spade (Game of Thrones)|t|Main Title~Game of Thrones; Game of Thrones Theme; Game of Thrones Main Title
2011|Bob Sinclar|Far l'amore|La grande bellezza
2012|Adele|Skyfall|Skyfall|t
2012|Alan Silvestri|The Avengers|The Avengers|t
2012|Anne Hathaway|I Dreamed a Dream|Les Misérables
2012|Anna Kendrick|Cups|Voices (Pitch Perfect)
2013|Idina Menzel|Let It Go|Frozen – Il regno di ghiaccio
2013|Lana Del Rey|Young and Beautiful|Il grande Gatsby
2013|Pharrell Williams|Happy|Cattivissimo me 2
2013|Regina Spektor|You've Got Time|Orange Is the New Black
2013|Fergie|A Little Party Never Killed Nobody (All We Got)|Il grande Gatsby
2013|José González|Stay Alive|I sogni segreti di Walter Mitty
2013|Karen O|The Moon Song|Lei (Her)
2013|Jeff Beal|House of Cards Main Title Theme|House of Cards|t|House of Cards
2014|Hans Zimmer|Cornfield Chase|Interstellar|t
2014|Tegan and Sara|Everything Is AWESOME!!!|The Lego Movie
2014|Scarda|Smetto quando voglio|Smetto quando voglio|t
2014|Common & John Legend|Glory|Selma – La strada per la libertà
2015|Wiz Khalifa|See You Again|Fast & Furious 7
2015|Ellie Goulding|Love Me Like You Do|Cinquanta sfumature di grigio
2015|Sam Smith|Writing's on the Wall|Spectre
2015|Rodrigo Amarante|Tuyo|Narcos|t
2015|Jovanotti|L'estate addosso|L'estate addosso
2016|Twenty One Pilots|Heathens|Suicide Squad
2016|Justin Timberlake|CAN'T STOP THE FEELING!|Trolls
2016|Ryan Gosling & Emma Stone|City of Stars|La La Land
2016|Kyle Dixon & Michael Stein|Stranger Things|Stranger Things|t|Stranger Things Theme
2016|Auli'i Cravalho|How Far I'll Go|Oceania (Moana)
2016|Shakira|Try Everything|Zootropolis
2016|Michael Kiwanuka|Cold Little Heart|Big Little Lies
2016|Hans Zimmer|The Crown Main Title|The Crown|t|The Crown
2017|Cecilia Krull|My Life Is Going On|La casa di carta
2017|Keala Settle|This Is Me|The Greatest Showman
2017|Anthony Gonzalez|Un Poco Loco|Coco
2017|Sufjan Stevens|Mystery of Love|Chiamami col tuo nome
2018|Kendrick Lamar|All the Stars|Black Panther
2018|Lady Gaga|Shallow|A Star Is Born
2018|Post Malone|Sunflower|Spider-Man: Un nuovo universo
2018|Nicholas Britell|Succession|Succession|t|Main Title Theme~Succession; Succession Main Title Theme
2018|Lady Gaga|Always Remember Us This Way|A Star Is Born
2019|Ludwig Göransson|The Mandalorian|The Mandalorian|t
2019|Idina Menzel|Into the Unknown|Frozen II – Il segreto di Arendelle
2020|Billie Eilish|No Time To Die|No Time to Die|t
2020|Checco Zalone|Immigrato|Tolo Tolo
2020|Ashley Park|Mon Soleil|Emily in Paris
2021|Carolina Gaitán|We Don't Talk About Bruno|Encanto
2021|Jung Jae Il|Way Back then|Squid Game|t
2022|Lady Gaga|Hold My Hand|Top Gun: Maverick
2022|OneRepublic|I Ain't Worried|Top Gun: Maverick
2022|Danny Elfman|Wednesday Main Titles|Mercoledì (Wednesday)|t|Main Titles~Wednesday; Wednesday Main Title
2022|Rihanna|Lift Me Up|Black Panther: Wakanda Forever
2023|Ryan Gosling|I'm Just Ken|Barbie
2023|Billie Eilish|What Was I Made For?|Barbie
2023|Dua Lipa|Dance The Night|Barbie
2023|Gustavo Santaolalla|The Last of Us|The Last of Us|t
2024|Cynthia Erivo|Defying Gravity|Wicked
2025|HUNTR/X|Golden|KPop Demon Hunters
`;
