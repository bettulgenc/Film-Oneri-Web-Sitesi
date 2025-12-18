import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { MovieCard } from './MovieCard';

// Tüm burç verileri
const sampleZodiacSigns: any[] = [
  { id: '1', name: 'Koç', slug: 'koc', date_range: '21 Mart - 19 Nisan', created_at: new Date().toISOString() },
  { id: '2', name: 'Boğa', slug: 'boga', date_range: '20 Nisan - 20 Mayıs', created_at: new Date().toISOString() },
  { id: '3', name: 'İkizler', slug: 'ikizler', date_range: '21 Mayıs - 20 Haziran', created_at: new Date().toISOString() },
  { id: '4', name: 'Yengeç', slug: 'yengec', date_range: '21 Haziran - 22 Temmuz', created_at: new Date().toISOString() },
  { id: '5', name: 'Aslan', slug: 'aslan', date_range: '23 Temmuz - 22 Ağustos', created_at: new Date().toISOString() },
  { id: '6', name: 'Başak', slug: 'basak', date_range: '23 Ağustos - 22 Eylül', created_at: new Date().toISOString() },
  { id: '7', name: 'Terazi', slug: 'terazi', date_range: '23 Eylül - 22 Ekim', created_at: new Date().toISOString() },
  { id: '8', name: 'Akrep', slug: 'akrep', date_range: '23 Ekim - 21 Kasım', created_at: new Date().toISOString() },
  { id: '9', name: 'Yay', slug: 'yay', date_range: '22 Kasım - 21 Aralık', created_at: new Date().toISOString() },
  { id: '10', name: 'Oğlak', slug: 'oglak', date_range: '22 Aralık - 19 Ocak', created_at: new Date().toISOString() },
  { id: '11', name: 'Kova', slug: 'kova', date_range: '20 Ocak - 18 Şubat', created_at: new Date().toISOString() },
  { id: '12', name: 'Balık', slug: 'balik', date_range: '19 Şubat - 20 Mart', created_at: new Date().toISOString() }
];

// Örnek film verileri - Her burç için en az 5 film
const sampleMovies: any[] = [
  // Koç (Aksiyon/Macera)
  {
    id: '1',
    title: 'Gladyatör',
    description: 'General Maximus, imparatorun oğlu tarafından ihanete uğrayıp köle yapıldıktan sonra gladyatör olur ve intikam peşine düşer.',
    imdb_rating: 8.5,
    release_year: 2000,
    youtube_trailer_id: '0BLZdsT0iNc',
    poster_url: 'https://image.tmdb.org/t/p/w500/6WBIH5NNOOgaqUZVP29elD9pe1b.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Russell Crowe, Joaquin Phoenix, Connie Nielsen'
  },
  {
    id: '2',
    title: 'Matrix',
    description: 'Bir bilgisayar korsanı, gerçekliğinin doğasını ve onu kontrol eden savaşçılarla olan rolünü öğrenir.',
    imdb_rating: 8.7,
    release_year: 1999,
    youtube_trailer_id: 'vKQi3bBA1y8',
    poster_url: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9Gkd1QdzERksE.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss'
  },
  {
    id: '3',
    title: 'Kara Şövalye',
    description: 'Joker şehirde kaos yaratınca, Batman adaleti sağlamak için en zorlu sınavlarından birine girer.',
    imdb_rating: 9.0,
    release_year: 2008,
    youtube_trailer_id: 'EXeTwQWrcwY',
    poster_url: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Christian Bale, Heath Ledger, Aaron Eckhart'
  },
  {
    id: '4',
    title: 'Yıldızlararası',
    description: 'İnsanlığın hayatta kalması için bir solucan deliğinden geçerek uzayda yolculuk eden bir grup kaşif.',
    imdb_rating: 8.6,
    release_year: 2014,
    youtube_trailer_id: 'zSWdZVtXT7E',
    poster_url: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain'
  },
  {
    id: '5',
    title: 'Mad Max: Yıkıcı Yol',
    description: 'Gelecekteki çöl dünyasında, Max bir tiranın elindeki kadını kurtarmaya çalışır.',
    imdb_rating: 8.1,
    release_year: 2015,
    youtube_trailer_id: 'hEJnMQG9ev8',
    poster_url: 'https://image.tmdb.org/t/p/w500/kqjL17yufvn9OVLyXYpvtyrFfak.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Tom Hardy, Charlize Theron, Nicholas Hoult'
  },
  
  // Boğa (Drama/Romantik)
  {
    id: '6',
    title: 'Titanic',
    description: 'On yedi yaşında bir aristokrat, lüks ama kaderi kötü olan Titanic gemisinde yoksul bir sanatçıya aşık olur.',
    imdb_rating: 7.9,
    release_year: 1997,
    youtube_trailer_id: '2e-eXJ6HgkQ',
    poster_url: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Leonardo DiCaprio, Kate Winslet, Billy Zane'
  },
  {
    id: '7',
    title: 'La La Land',
    description: 'Bir caz müzisyeni ile oyuncu olmaya çalışan bir kadın arasındaki aşk hikayesi.',
    imdb_rating: 8.0,
    release_year: 2016,
    youtube_trailer_id: '0pdqf4P9MB8',
    poster_url: 'https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJtYZRQ.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Ryan Gosling, Emma Stone, John Legend'
  },
  {
    id: '8',
    title: 'Aşk Actually',
    description: 'Farklı yaşlardan insanların aşk ve ilişkilerle ilgili hikayeleri kesişir.',
    imdb_rating: 7.6,
    release_year: 2003,
    youtube_trailer_id: 'fOS-HIMVRxw',
    poster_url: 'https://image.tmdb.org/t/p/w500/7QPeVn7B4S5WhsPYG7ls3dHNF7v.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Hugh Grant, Martine McCutcheon, Liam Neeson'
  },
  {
    id: '9',
    title: 'Notting Hill',
    description: 'Bir kitapçı, dünyaca ünlü bir aktrise aşık olur ve ilişkilerinin zorluklarıyla uğraşır.',
    imdb_rating: 7.1,
    release_year: 1999,
    youtube_trailer_id: 'Ljio84yG7O4',
    poster_url: 'https://image.tmdb.org/t/p/w500/8M8tjDPe3eSG1CT87sKoZn3JzJ1.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Julia Roberts, Hugh Grant, Richard McCabe'
  },
  {
    id: '10',
    title: 'Gurur ve Önyargı',
    description: 'İngiliz aristokratı Elizabeth Bennet ve gizemli zengin Darcy arasındaki aşk hikayesi.',
    imdb_rating: 7.8,
    release_year: 2005,
    youtube_trailer_id: '1dYQ3yqUuII',
    poster_url: 'https://image.tmdb.org/t/p/w500/b4zVbsxUYb6mQFtKc3Gwu9Qdyd9.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Keira Knightley, Matthew Macfadyen, Brenda Blethyn'
  },
  
  // İkizler (Komedi/Gerilim)
  {
    id: '11',
    title: 'Süperbad',
    description: 'İki polis memuru, bir partideki delikanlıları yakalamak için gizli ajanlık yapar.',
    imdb_rating: 7.6,
    release_year: 2007,
    youtube_trailer_id: 'B9QtVXEmR4A',
    poster_url: 'https://image.tmdb.org/t/p/w500/wFST5qVUuMSbG8u3a2xJhlfXH0J.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Seth Rogen, Evan Goldberg, James Franco'
  },
  {
    id: '12',
    title: 'Scream',
    description: 'Bir kasabada öğrencileri hedef alan bir seri katilin peşine düşen gençler.',
    imdb_rating: 6.4,
    release_year: 1996,
    youtube_trailer_id: 'e9EY28XNm2k',
    poster_url: 'https://image.tmdb.org/t/p/w500/5EtXRchlIZ3YHr7i3SZZfDwJB2o.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Neve Campbell, Courteney Cox, David Arquette'
  },
  {
    id: '13',
    title: 'The Nice Guys',
    description: '1970\'lerde Los Angeles\'ta çalışan iki özel dedektif, bir cinayeti çözmeye çalışır.',
    imdb_rating: 7.4,
    release_year: 2016,
    youtube_trailer_id: 'G3LrfDnHFv4',
    poster_url: 'https://image.tmdb.org/t/p/w500/sX98uBsvI7K13qAEJ0e2tU8I07I.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Russell Crowe, Ryan Gosling, Matt Bomer'
  },
  {
    id: '14',
    title: 'Zoolander',
    description: 'Bir model, entrikalarla dolu moda dünyasında kendini bulmaya çalışır.',
    imdb_rating: 6.6,
    release_year: 2001,
    youtube_trailer_id: 'OtDQmqi4CGA',
    poster_url: 'https://image.tmdb.org/t/p/w500/rye2tTdkgUwNyV5OTQVNNiSsUV2.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Ben Stiller, Owen Wilson, Christine Taylor'
  },
  {
    id: '15',
    title: 'Tucker ve Dale ile Korku Filmi',
    description: 'İki samimi dağ adamı, bir grup üniversite öğrencisini yanlış anlarlar.',
    imdb_rating: 7.6,
    release_year: 2010,
    youtube_trailer_id: 'k_1B2FwPd0I',
    poster_url: 'https://image.tmdb.org/t/p/w500/vmhslAfc5PZ5WX737QH9ZOdKBPv.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Tyler Labine, Alan Tudyk, Katrina Bowden'
  },
  
  // Yengeç (Drama/Aile)
  {
    id: '16',
    title: 'Forrest Gump',
    description: '75 IQ\'ya sahip bir Alabama erkeği, Kennedy ve Johnson başkanlıkları, Vietnam Savaşı ve Watergate olayları üzerinden Amerikan tarihini yaşar.',
    imdb_rating: 8.8,
    release_year: 1994,
    youtube_trailer_id: 'bLvqoHBptjg',
    poster_url: 'https://image.tmdb.org/t/p/w500/clolk7rB5lAjs41SD0Vt6IXYLMm.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Tom Hanks, Robin Wright, Gary Sinise'
  },
  {
    id: '17',
    title: 'Babam ve Oğlum',
    description: 'Bir babanın, kızı ve torunuyla geçirdiği dokunaklı bir hafta sonu hikayesi.',
    imdb_rating: 8.3,
    release_year: 2005,
    youtube_trailer_id: 'RqM0DPN8Tgk',
    poster_url: 'https://image.tmdb.org/t/p/w500/yLpLwYQ70sDGMwkJJg05NoxCBj5.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Çetin Tekindor, Fikret Kuskan, Hümeyra'
  },
  {
    id: '18',
    title: 'Yeşil Yol',
    description: 'Bir hapishane gardiyanı ile mahkum arasında gelişen beklenmedik bir dostluk hikayesidir.',
    imdb_rating: 8.6,
    release_year: 1999,
    youtube_trailer_id: 'Bg7epsq0OIQ',
    poster_url: 'https://image.tmdb.org/t/p/w500/sOHqdY1Rr4eFXWqE7ZC18FQK06y.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Tom Hanks, Michael Clarke Duncan, David Morse'
  },
  {
    id: '19',
    title: 'Aile Arasında',
    description: 'Bir kadın, annesinin evine döner ve aile sırlarını keşfeder.',
    imdb_rating: 7.5,
    release_year: 2018,
    youtube_trailer_id: 'Z3vJUkxI1p0',
    poster_url: 'https://image.tmdb.org/t/p/w500/3pMo8iCA7x68POHYkXg90OetJO8.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Catherine Keener, Chloë Grace Moretz, Max Thieriot'
  },
  {
    id: '20',
    title: 'Kara Şimşek',
    description: 'Bir ailenin, babanın ölümünden sonra yaşadıkları zorluklar ve dayanışma hikayesi.',
    imdb_rating: 8.0,
    release_year: 1989,
    youtube_trailer_id: '8RJH4Fp3520',
    poster_url: 'https://image.tmdb.org/t/p/w500/2lECpi35Hnbpa4y4043SEg534bR.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Yılmaz Erdoğan, Altan Erkekli, Hümeyra'
  },
  
  // Aslan (Aksiyon/Drama)
  {
    id: '21',
    title: 'Aslan Kral',
    description: 'Genç bir aslan prensi, acımasız amcası tarafından sürgün edildikten sonra krallığını geri almak için maceraya atılır.',
    imdb_rating: 8.5,
    release_year: 1994,
    youtube_trailer_id: '4CbLXeGSDxg',
    poster_url: 'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Matthew Broderick, Jeremy Irons, James Earl Jones'
  },
  {
    id: '22',
    title: 'The King\'s Speech',
    description: 'İngiltere Kralı George VI, afonya rağmen milletine hitap etmeyi öğrenir.',
    imdb_rating: 8.0,
    release_year: 2010,
    youtube_trailer_id: 'EcxBrTvzTpA',
    poster_url: 'https://image.tmdb.org/t/p/w500/he3QXx6GiR1uWzIys0ZxgAeylIw.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Colin Firth, Geoffrey Rush, Helena Bonham Carter'
  },
  {
    id: '23',
    title: 'Braveheart',
    description: 'İskoçyalı kahraman William Wallace, İngilizlere karşı bağımsızlık mücadelesi verir.',
    imdb_rating: 8.4,
    release_year: 1995,
    youtube_trailer_id: '1NJO0jxBtMo',
    poster_url: 'https://image.tmdb.org/t/p/w500/5u2pK07B3nvo3RTfW0ywf5p1N1.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Mel Gibson, Sophie Marceau, Patrick McGoohan'
  },
  {
    id: '24',
    title: 'The Greatest Showman',
    description: 'P.T. Barnum\'un eğlence dünyasındaki yükselişi ve ünlü gösteri dünyasını yaratması hikayesi.',
    imdb_rating: 7.6,
    release_year: 2017,
    youtube_trailer_id: 'AXCTMGYUg9A',
    poster_url: 'https://image.tmdb.org/t/p/w500/b9QJr2oblOu1grgOMUZF1xkUJdh.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Hugh Jackman, Zac Efron, Michelle Williams'
  },
  {
    id: '25',
    title: 'Amadeus',
    description: 'Müzik dehası Mozart\'ın hayatı ve eserleriyle ilgili dramatik biyografi.',
    imdb_rating: 8.4,
    release_year: 1984,
    youtube_trailer_id: 'r7kWQj9FCGY',
    poster_url: 'https://image.tmdb.org/t/p/w500/AdKA2F1SzL5Z8MXsZKq9CTIj6bI.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'F. Murray Abraham, Tom Hulce, Elizabeth Berridge'
  },
  
  // Başak (Drama/Gerilim)
  {
    id: '26',
    title: 'Sessizliğin Lambaları',
    description: 'Bir FBI ajanı, seri katil yakalamak için mahkum bir kanıba danışır.',
    imdb_rating: 8.6,
    release_year: 1991,
    youtube_trailer_id: 'W6Mm8Sbe__o',
    poster_url: 'https://image.tmdb.org/t/p/w500/rplLJnDcNK1JNggHH4mecmjz0l2.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Jodie Foster, Anthony Hopkins, Scott Glenn'
  },
  {
    id: '27',
    title: 'Gizli Pencereler',
    description: 'Bir yazar, eserlerindeki karakterlerin gerçek hayatta ortaya çıkmasıyla karşılaşır.',
    imdb_rating: 7.2,
    release_year: 2002,
    youtube_trailer_id: '8nI_T-Ri8MY',
    poster_url: 'https://image.tmdb.org/t/p/w500/1uxc6Z7Mj8LTin4FEkYBT7tD2KM.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Johnny Depp, Alan Rickman, Samantha Morton'
  },
  {
    id: '28',
    title: 'The Girl with the Dragon Tattoo',
    description: 'Bir gazeteci ve hacker ikilisi, bir kayıp kadının sırrını çözmeye çalışır.',
    imdb_rating: 7.8,
    release_year: 2011,
    youtube_trailer_id: 'DqQwek9k34I',
    poster_url: 'https://image.tmdb.org/t/p/w500/swoLBHvRN74nOhn7rFXqQ8K2I7O.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Daniel Craig, Rooney Mara, Christopher Plummer'
  },
  {
    id: '29',
    title: 'Shutter Island',
    description: 'Bir federal marshall, bir hastanede kaybolan bir kadını bulmaya çalışır.',
    imdb_rating: 8.2,
    release_year: 2010,
    youtube_trailer_id: '5iaYLCiq5RM',
    poster_url: 'https://image.tmdb.org/t/p/w500/4GDy0PHYX3VRXUtwK5ysFbg3kEx.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Leonardo DiCaprio, Emily Mortimer, Mark Ruffalo'
  },
  {
    id: '30',
    title: 'The Prestige',
    description: 'Bir kaza sonrası iki sahne ustası, nihai illüzyonu yaratmak için birbirleriyle savaşır ve her şeyi feda ederler.',
    imdb_rating: 8.5,
    release_year: 2006,
    youtube_trailer_id: '6uXe_nBk4gU',
    poster_url: 'https://image.tmdb.org/t/p/w500/5MXyQfz8xUP3dIFPTubhTsbFY6N.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Christian Bale, Hugh Jackman, Scarlett Johansson'
  },
  
  // Terazi (Romantik/Drama)
  {
    id: '31',
    title: 'Eternal Sunshine of the Spotless Mind',
    description: 'Bir çift, birbirlerini unutmak için radikal bir prosedür uygular.',
    imdb_rating: 8.3,
    release_year: 2004,
    youtube_trailer_id: 'rb9a0KbF6xg',
    poster_url: 'https://image.tmdb.org/t/p/w500/5MwkWH9tYAW39yZpPYE7bey0gWs.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Jim Carrey, Kate Winslet, Gerry Robert Byrne'
  },
  {
    id: '32',
    title: 'Before Sunrise',
    description: 'Bir Amerikalı ve Fransız kadın, Viyana\'da geçirdikleri geceyi anlatır.',
    imdb_rating: 8.1,
    release_year: 1995,
    youtube_trailer_id: '25vKo7UqBuI',
    poster_url: 'https://image.tmdb.org/t/p/w500/9NBjDa3ZJjF33j1FgMQwUWFEhXX.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Ethan Hawke, Julie Delpy, Andrea Eckert'
  },
  {
    id: '33',
    title: 'Her',
    description: 'Bir yazının konusu olan bir adam, bir işletim sistemiyle duygusal bir ilişkiye başlar.',
    imdb_rating: 8.0,
    release_year: 2013,
    youtube_trailer_id: '6QRvTv_vYwo',
    poster_url: 'https://image.tmdb.org/t/p/w500/rVklSvlgx60XN7jdPjX77fjvaBS.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Joaquin Phoenix, Amy Adams, Scarlett Johansson'
  },
  {
    id: '34',
    title: 'Casablanca',
    description: 'İkinci Dünya Savaşı sırasında bir kaçakçı, eski aşkıyla karşılaşır.',
    imdb_rating: 8.5,
    release_year: 1942,
    youtube_trailer_id: 'EJvlN8MlDoY',
    poster_url: 'https://image.tmdb.org/t/p/w500/5K7cOHoay2mZusSLezBOY0Qxh8a.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Humphrey Bogart, Ingrid Bergman, Paul Henreid'
  },
  {
    id: '35',
    title: 'Roman Holiday',
    description: 'Bir prenses, gizlice Roma sokaklarında bir gazeteciyle macera yaşar.',
    imdb_rating: 8.0,
    release_year: 1953,
    youtube_trailer_id: 'oLF552uEWoI',
    poster_url: 'https://image.tmdb.org/t/p/w500/9bVq4sAY0x4kFYkNavhl076b1eN.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Audrey Hepburn, Gregory Peck, Eddie Albert'
  },
  
  // Akrep (Gerilim/Korku)
  {
    id: '36',
    title: 'Psycho',
    description: 'Bir kadın, bir moteldeki psikopatla karşılaşır.',
    imdb_rating: 8.5,
    release_year: 1960,
    youtube_trailer_id: 'NG3WygJmiGY',
    poster_url: 'https://image.tmdb.org/t/p/w500/y3AeW2it9pCWsIgG5jJjpjgiyCY.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Anthony Perkins, Janet Leigh, Vera Miles'
  },
  {
    id: '37',
    title: 'The Shining',
    description: 'Bir adam, kışın bir otelde kalmaya karar verir ve karanlık güçlerle karşılaşır.',
    imdb_rating: 8.4,
    release_year: 1980,
    youtube_trailer_id: '5Cb62WxeTgk',
    poster_url: 'https://image.tmdb.org/t/p/w500/b6ko0IKC8MdYBBPkkA1aP7VJX5q.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Jack Nicholson, Shelley Duvall, Danny Lloyd'
  },
  {
    id: '38',
    title: 'Get Out',
    description: 'Bir genç, kız arkadaşının ailesiyle tanışmak için kırsal bir eve gider.',
    imdb_rating: 7.7,
    release_year: 2017,
    youtube_trailer_id: 'DzfpyUB60YY',
    poster_url: 'https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Daniel Kaluuya, Allison Williams, Bradley Whitford'
  },
  {
    id: '39',
    title: 'Black Swan',
    description: 'Bir bale dansçısı, perfeksiyonculuk uğruna karanlık bir yolculuğa çıkar.',
    imdb_rating: 8.0,
    release_year: 2010,
    youtube_trailer_id: '5jaUS8owZSE',
    poster_url: 'https://image.tmdb.org/t/p/w500/tYkMt8h8DTN9OWl9a04Fuf8Rm3k.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Natalie Portman, Mila Kunis, Vincent Cassel'
  },
  {
    id: '40',
    title: 'Memento',
    description: 'Bir adam, hafızasını kaybettiği için cinayeti çözmeye çalışır.',
    imdb_rating: 8.4,
    release_year: 2000,
    youtube_trailer_id: '0vS0E9bBSL0',
    poster_url: 'https://image.tmdb.org/t/p/w500/yuNs09hvpHVU1cBTCAk9zxsL2oW.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Guy Pearce, Carrie-Anne Moss, Joe Pantoliano'
  },
  
  // Yay (Macera/Fantastik)
  {
    id: '41',
    title: 'Yüzüklerin Efendisi: Kralın Dönüşü',
    description: 'Gondor orduları Minas Tirith\'te Sauron\'un ordularıyla savaşıyor. Aynı zamanda Frodo ve Sam, Gollum\'un yardımıyla Mordor\'a doğru ilerliyor.',
    imdb_rating: 9.0,
    release_year: 2003,
    youtube_trailer_id: 'y2rYRWi1dUA',
    poster_url: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Elijah Wood, Viggo Mortensen, Ian McKellen'
  },
  {
    id: '42',
    title: 'Indiana Jones ve Son Haçlı Müdafaası',
    description: 'Indiana Jones, babasını kurtarmak için bir haç peşinde koşar.',
    imdb_rating: 8.2,
    release_year: 1989,
    youtube_trailer_id: 'a6JB2suJYHM',
    poster_url: 'https://image.tmdb.org/t/p/w500/4p1N2TYQz8kMdlFRIZOkhwZT5cD.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Harrison Ford, Sean Connery, Alison Doody'
  },
  {
    id: '43',
    title: 'Pirates of the Caribbean: Kara İnci\'nin Laneti',
    description: 'Kaptan Jack Sparrow, lanetli bir gemiyle savaşır.',
    imdb_rating: 8.1,
    release_year: 2003,
    youtube_trailer_id: 'naQr0uTrH_s',
    poster_url: 'https://image.tmdb.org/t/p/w500/z8onk7LV9Mmw6zKz4hT6pzzvmvl.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Johnny Depp, Geoffrey Rush, Orlando Bloom'
  },
  {
    id: '44',
    title: 'Jurassic Park',
    description: 'Bir tema parkında yaşayan dinazorlar kontrol dışı kalır.',
    imdb_rating: 8.2,
    release_year: 1993,
    youtube_trailer_id: 'lc0UehYemQA',
    poster_url: 'https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbUoAUBHRzX3SAp.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Sam Neill, Laura Dern, Jeff Goldblum'
  },
  {
    id: '45',
    title: 'Avatar',
    description: 'Bir engelli asker, uzaydaki Pandora gezegeninde yerel halkla bağlantı kurmak için avatar bedenine girer.',
    imdb_rating: 7.9,
    release_year: 2009,
    youtube_trailer_id: '5PSNL1qE6VY',
    poster_url: 'https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Sam Worthington, Zoe Saldana, Sigourney Weaver'
  },
  
  // Oğlak (Drama/Biyografi)
  {
    id: '46',
    title: 'The Pursuit of Happyness',
    description: 'Bir baba, oğluyla birlikte zorluklarla mücadele eder.',
    imdb_rating: 8.0,
    release_year: 2006,
    youtube_trailer_id: '89Kq8SDyvfg',
    poster_url: 'https://image.tmdb.org/t/p/w500/bJI5bS0FCMznGsMi0NgjTz5sL4k.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Will Smith, Jaden Smith, Thandiwe Newton'
  },
  {
    id: '47',
    title: 'Dallas Buyers Club',
    description: 'Bir adam, AIDS tedavisi için kaçak ilaçlar bulur.',
    imdb_rating: 8.0,
    release_year: 2013,
    youtube_trailer_id: 'jcwLoZFYk1c',
    poster_url: 'https://image.tmdb.org/t/p/w500/f24UVKq3UiQWLqGWdqjwkzgB8j8.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Matthew McConaughey, Jennifer Garner, Jared Leto'
  },
  {
    id: '48',
    title: '127 Hours',
    description: 'Bir dağcı, kaya arasında sıkışıp kalmıştır.',
    imdb_rating: 7.6,
    release_year: 2010,
    youtube_trailer_id: 'OlhLOWTnVoQ',
    poster_url: 'https://image.tmdb.org/t/p/w500/8CsJt7zf2KhL5jIAdT33di25Zkv.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'James Franco, Amber Tamblyn, Kate Mara'
  },
  {
    id: '49',
    title: 'The Social Network',
    description: 'Facebook\'un kuruluş hikayesi.',
    imdb_rating: 7.7,
    release_year: 2010,
    youtube_trailer_id: 'lB95KLmpLR4',
    poster_url: 'https://image.tmdb.org/t/p/w500/n0lBwHlZ0urQ9Z4cNvwP4VvNcTF.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Jesse Eisenberg, Andrew Garfield, Justin Timberlake'
  },
  {
    id: '50',
    title: 'Steve Jobs',
    description: 'Apple kurucusu Steve Jobs\'un hayatı.',
    imdb_rating: 7.2,
    release_year: 2015,
    youtube_trailer_id: 'aEr6K1bwIVs',
    poster_url: 'https://image.tmdb.org/t/p/w500/fsvSJexSKKlIP0dH9lzkHr0oLaL.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Michael Fassbender, Kate Winslet, Seth Rogen'
  },
  
  // Kova (Bilim Kurgu/Drama)
  {
    id: '51',
    title: 'Ex Machina',
    description: 'Bir programcı, bir yapay zeka ile tanışır.',
    imdb_rating: 7.7,
    release_year: 2014,
    youtube_trailer_id: 'EoQuVnKhxaM',
    poster_url: 'https://image.tmdb.org/t/p/w500/5h5v9OGDcQEauzPz1N7WdKqyJ2Y.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Domhnall Gleeson, Oscar Isaac, Alicia Vikander'
  },
  {
    id: '52',
    title: 'Her',
    description: 'Bir yazının konusu olan bir adam, bir işletim sistemiyle duygusal bir ilişkiye başlar.',
    imdb_rating: 8.0,
    release_year: 2013,
    youtube_trailer_id: '6QRvTv_vYwo',
    poster_url: 'https://image.tmdb.org/t/p/w500/rVklSvlgx60XN7jdPjX77fjvaBS.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Joaquin Phoenix, Amy Adams, Scarlett Johansson'
  },
  {
    id: '53',
    title: 'Arrival',
    description: 'Bir dilbilimci, uzaylılarla iletişim kurmaya çalışır.',
    imdb_rating: 7.9,
    release_year: 2016,
    youtube_trailer_id: 'tFMo3UJ4B4g',
    poster_url: 'https://image.tmdb.org/t/p/w500/hLudzXBGq1R2N2Vq5lpvqWTm6wN.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Amy Adams, Jeremy Renner, Forest Whitaker'
  },
  {
    id: '54',
    title: 'Blade Runner 2049',
    description: 'Bir blade runner, geçmişteki sırları çözmeye çalışır.',
    imdb_rating: 8.0,
    release_year: 2017,
    youtube_trailer_id: 'gCcx85zbxz4',
    poster_url: 'https://image.tmdb.org/t/p/w500/gajva2xr3eC5V0n0kZ9x8nS6X4a.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Ryan Gosling, Harrison Ford, Ana de Armas'
  },
  {
    id: '55',
    title: 'Donnie Darko',
    description: 'Bir genç, bir tavşanın uyarıları üzerine zamanda yolculuk eder.',
    imdb_rating: 8.1,
    release_year: 2001,
    youtube_trailer_id: 'ZZGJF28ON40',
    poster_url: 'https://image.tmdb.org/t/p/w500/fhQoQfejY1hUcwyuLgpCdeI3xGf.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Jake Gyllenhaal, Jena Malone, Mary McDonnell'
  },
  
  // Balık (Drama/Fantastik)
  {
    id: '56',
    title: 'Big Fish',
    description: 'Bir oğul, babasının hikayelerini anlamaya çalışır.',
    imdb_rating: 8.0,
    release_year: 2003,
    youtube_trailer_id: 'd9EJ159y2g0',
    poster_url: 'https://image.tmdb.org/t/p/w500/6DRFdlNZpAaEt7eejsbAlJGgaM7.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Ewan McGregor, Albert Finney, Billy Crudup'
  },
  {
    id: '57',
    title: 'Pan\'s Labyrinth',
    description: 'Bir kız, savaştan kaçarak fantastik bir dünyaya girer.',
    imdb_rating: 8.2,
    release_year: 2006,
    youtube_trailer_id: 'EqYiSlkvRuw',
    poster_url: 'https://image.tmdb.org/t/p/w500/2kL6jVKiGc9dX8o40H4Gk7l6MWG.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Ivana Baquero, Sergi López, Maribel Verdú'
  },
  {
    id: '58',
    title: 'The Shape of Water',
    description: 'Bir kadın, bir su yaratığıyla duygusal bir bağ kurar.',
    imdb_rating: 7.3,
    release_year: 2017,
    youtube_trailer_id: 'XFw9oDofgR0',
    poster_url: 'https://image.tmdb.org/t/p/w500/9zfwPwhHs5qlGUVFtIk6b1cEUjX.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Sally Hawkins, Michael Shannon, Richard Jenkins'
  },
  {
    id: '59',
    title: 'Life of Pi',
    description: 'Bir genç, bir kaplanla birlikte okyanusta sürüklenir.',
    imdb_rating: 7.9,
    release_year: 2012,
    youtube_trailer_id: '3mMN693F0Jk',
    poster_url: 'https://image.tmdb.org/t/p/w500/g5IoYeudx9XBEfwNL0fHvR5Dgz0.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Suraj Sharma, Irrfan Khan, Adil Hussain'
  },
  {
    id: '60',
    title: 'The Curious Case of Benjamin Button',
    description: 'Bir adam, yaşlandıkça gençleşir.',
    imdb_rating: 7.8,
    release_year: 2008,
    youtube_trailer_id: 'uMJMz2R124c',
    poster_url: 'https://image.tmdb.org/t/p/w500/4O4INOPtWTfHq3dd5vYTKxDkrp0.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Brad Pitt, Cate Blanchett, Tilda Swinton'
  }
];

interface ZodiacSectionProps {
  onMovieClick: (movie: any) => void;
}

export function ZodiacSection({ onMovieClick }: ZodiacSectionProps) {
  const [zodiacSigns, setZodiacSigns] = useState<any[]>([]);
  const [selectedZodiac, setSelectedZodiac] = useState<string | null>(null);
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    // Supabase bağlantısı yerine örnek verileri kullan
    setZodiacSigns(sampleZodiacSigns);
    if (sampleZodiacSigns.length > 0) {
      setSelectedZodiac(sampleZodiacSigns[0].id);
    }
  }, []);

  useEffect(() => {
    if (selectedZodiac) {
      // Burca göre filtreleme
      const filteredMovies = sampleMovies.filter(movie => {
        // Burç ID'sine göre kategori ataması
        const zodiacCategoryMap: Record<string, string> = {
          '1': '1',  // Koç - Aksiyon
          '2': '2',  // Boğa - Drama
          '3': '3',  // İkizler - Komedi
          '4': '2',  // Yengeç - Drama
          '5': '1',  // Aslan - Aksiyon
          '6': '3',  // Başak - Gerilim
          '7': '2',  // Terazi - Drama
          '8': '3',  // Akrep - Gerilim
          '9': '4',  // Yay - Fantastik
          '10': '2', // Oğlak - Drama
          '11': '4', // Kova - Bilim Kurgu
          '12': '2'  // Balık - Drama
        };
        
        return movie.category_id === zodiacCategoryMap[selectedZodiac];
      });
      setMovies(filteredMovies);
    }
  }, [selectedZodiac]);

  const selectedZodiacData = zodiacSigns.find(z => z.id === selectedZodiac);

  return (
    <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-purple-500" />
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
              Burç Önerileri
            </h2>
            <Sparkles className="w-10 h-10 text-purple-500" />
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Burcunuza özel film önerileri keşfedin
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-12">
          {zodiacSigns.map((zodiac) => (
            <button
              key={zodiac.id}
              onClick={() => setSelectedZodiac(zodiac.id)}
              className={`p-4 rounded-2xl font-medium transition-all duration-300 hover:scale-105 active:scale-95 ${
                selectedZodiac === zodiac.id
                  ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <div className="text-lg font-bold mb-1">{zodiac.name}</div>
              <div className="text-xs opacity-80">{zodiac.date_range}</div>
            </button>
          ))}
        </div>

        {selectedZodiacData && (
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {selectedZodiacData.name} Burcu İçin Öneriler
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {selectedZodiacData.date_range}
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onClick={() => onMovieClick(movie)} />
          ))}
        </div>
      </div>
    </section>
  );
}