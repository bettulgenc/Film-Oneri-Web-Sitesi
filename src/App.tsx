import { useState, useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategorySection } from './components/CategorySection';
import { TopRatedSection } from './components/TopRatedSection';
import { MovieWheel } from './components/MovieWheel';
import { ZodiacSection } from './components/ZodiacSection';
import { Footer } from './components/Footer';
import { MovieModal } from './components/MovieModal';
import { SearchBar } from './components/SearchBar';

// Örnek film verileri
const sampleMovies: any[] = [
  // Aksiyon (category_id: '1')
  {
    id: '1',
    title: 'Başlangıç',
    description: 'Rüya paylaşımı teknolojisi ile kurumsal sırları çalan bir hırsız, bir CEO\'nun zihnine fikir yerleştirme göreviyle karşı karşıya kalır.',
    imdb_rating: 8.8,
    release_year: 2010,
    youtube_trailer_id: 'YoHD9XEInc0',
    poster_url: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Leonardo DiCaprio, Marion Cotillard, Tom Hardy'
  },
  {
    id: '2',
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
    id: '3',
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
    id: '4',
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
    id: '5',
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
    id: '6',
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
  {
    id: '7',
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
    id: '8',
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
    id: '9',
    title: 'Terminator 2: Judgment Day',
    description: 'Bir robot, gelecekten gönderilen bir koruyucu tarafından korunmak üzere bir çocuğa yardım eder.',
    imdb_rating: 8.6,
    release_year: 1991,
    youtube_trailer_id: '2CvEHH2nF5A',
    poster_url: 'https://image.tmdb.org/t/p/w500/kPcHuPYqzkSo4bmPHtH82GaeEgX.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Arnold Schwarzenegger, Linda Hamilton, Edward Furlong'
  },
  {
    id: '10',
    title: 'Die Hard',
    description: 'Bir polis memuru, eşinin çalıştığı binada gerçekleşen bir terör saldırısında eylemciyle savaşır.',
    imdb_rating: 8.2,
    release_year: 1988,
    youtube_trailer_id: 'jaJuwKCmJbY',
    poster_url: 'https://image.tmdb.org/t/p/w500/yFihWxQcmqcaBR31QM6Y8oN5RGJ.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Bruce Willis, Alan Rickman, Bonnie Bedelia'
  },
  {
    id: '11',
    title: 'Süperbad',
    description: 'İki polis memuru, bir partideki delikanlıları yakalamak için gizli ajanlık yapar.',
    imdb_rating: 7.6,
    release_year: 2007,
    youtube_trailer_id: 'B9QtVXEmR4A',
    poster_url: 'https://image.tmdb.org/t/p/w500/wFST5qVUuMSbG8u3a2xJhlfXH0J.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Seth Rogen, Evan Goldberg, James Franco'
  },
  {
    id: '12',
    title: 'The Nice Guys',
    description: '1970\'lerde Los Angeles\'ta çalışan iki özel dedektif, bir cinayeti çözmeye çalışır.',
    imdb_rating: 7.4,
    release_year: 2016,
    youtube_trailer_id: 'G3LrfDnHFv4',
    poster_url: 'https://image.tmdb.org/t/p/w500/sX98uBsvI7K13qAEJ0e2tU8I07I.jpg',
    category_id: '1',
    created_at: new Date().toISOString(),
    cast: 'Russell Crowe, Ryan Gosling, Matt Bomer'
  },

  // Drama (category_id: '2')
  {
    id: '13',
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
    id: '14',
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
    id: '15',
    title: 'Schindler\'ın Listesi',
    description: 'İkinci Dünya Savaşı sırasında Alman iş adamı Oskar Schindler, Yahudi işçileri kurtarmak için canla başla çalışır.',
    imdb_rating: 9.0,
    release_year: 1993,
    youtube_trailer_id: 'gG22XNhtnoY',
    poster_url: 'https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Liam Neeson, Ben Kingsley, Ralph Fiennes'
  },
  {
    id: '16',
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
    id: '17',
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
    id: '18',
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
    id: '19',
    title: 'The Shawshank Redemption',
    description: 'Bir hapishane gardiyanı ile mahkum arasında gelişen beklenmedik bir dostluk hikayesidir.',
    imdb_rating: 9.3,
    release_year: 1994,
    youtube_trailer_id: '6hB3S9bIaco',
    poster_url: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Tim Robbins, Morgan Freeman, Bob Gunton'
  },
  {
    id: '20',
    title: 'The Godfather',
    description: 'Bir mafya ailesinin başına geçerek hem ailesini hem de işini korumaya çalışan bir adamın hikayesi.',
    imdb_rating: 9.2,
    release_year: 1972,
    youtube_trailer_id: 'sY1S34973zA',
    poster_url: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Marlon Brando, Al Pacino, James Caan'
  },
  {
    id: '21',
    title: '12 Years a Slave',
    description: 'Bir özgür siyahi adam, kaçırılıp köle yapıldıktan sonra 12 yıl süren zorlukları anlatır.',
    imdb_rating: 8.1,
    release_year: 2013,
    youtube_trailer_id: 'z02Ie8wKKRg',
    poster_url: 'https://image.tmdb.org/t/p/w500/xdANQijyZM8413v9auD3bMP8ZIE.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Chiwetel Ejiofor, Michael Kenneth Williams, Michael Fassbender'
  },
  {
    id: '22',
    title: 'A Beautiful Mind',
    description: 'Bir matematik dehası olan John Nash\'in hayat hikayesi ve şizofreniyle mücadelesi.',
    imdb_rating: 8.2,
    release_year: 2001,
    youtube_trailer_id: 'WFJgUm7iOKw',
    poster_url: 'https://image.tmdb.org/t/p/w500/zwq9SQolF54kJXLNdOWfO4JcChF.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Russell Crowe, Ed Harris, Jennifer Connelly'
  },
  {
    id: '23',
    title: 'The Pursuit of Happyness',
    description: 'Bir baba, oğluyla birlikte zorluklarla mücadele ederken mutluluğu arar.',
    imdb_rating: 8.0,
    release_year: 2006,
    youtube_trailer_id: '89Kq8SDyvfg',
    poster_url: 'https://image.tmdb.org/t/p/w500/bABCBKYBK7AONFza6WEoIXw3PJO.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Will Smith, Jaden Smith, Thandie Newton'
  },
  {
    id: '24',
    title: 'Good Will Hunting',
    description: 'Bir matematik dehası, bir psikologun yardımıyla geçmişini aşmaya çalışır.',
    imdb_rating: 8.3,
    release_year: 1997,
    youtube_trailer_id: 'PaZVjZEFkRs',
    poster_url: 'https://image.tmdb.org/t/p/w500/bABCBKYBK7AONFza6WEoIXw3PJO.jpg',
    category_id: '2',
    created_at: new Date().toISOString(),
    cast: 'Matt Damon, Robin Williams, Ben Affleck'
  },

  // Suç (category_id: '3')
  {
    id: '25',
    title: 'Pulp Fiction',
    description: 'İki mob ajanı, bir boksör, bir gangster ve eşi ile bir çiftçinin hikayeleri dört farklı anlatıda kesişir.',
    imdb_rating: 8.9,
    release_year: 1994,
    youtube_trailer_id: 's7EdQ4FqbhY',
    poster_url: 'https://image.tmdb.org/t/p/w500/fIE3lAGcZDV1G6XM5KMuWnNsPp1.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'John Travolta, Uma Thurman, Samuel L. Jackson'
  },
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
    title: 'The Departed',
    description: 'Bir polis memuru ve bir mafya üyesi, birbirlerinin kimliğini çalmaya çalışır.',
    imdb_rating: 8.5,
    release_year: 2006,
    youtube_trailer_id: 'iQpb1LoeVUc',
    poster_url: 'https://image.tmdb.org/t/p/w500/tGLO9zwATaGMHEc2jL57j4jTJFY.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Leonardo DiCaprio, Matt Damon, Jack Nicholson'
  },
  {
    id: '28',
    title: 'Goodfellas',
    description: 'Bir adam, mafya ailesine girmenin ve yükselmek için verdiği mücadeleyi anlatır.',
    imdb_rating: 8.7,
    release_year: 1990,
    youtube_trailer_id: 'qo5jJpHtI1Y',
    poster_url: 'https://image.tmdb.org/t/p/w500/hAPeXBdGDGmXRPj4OZZ0poH65Iu.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Robert De Niro, Ray Liotta, Joe Pesci'
  },
  {
    id: '29',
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
  {
    id: '30',
    title: 'Heat',
    description: 'Bir dedektif ve bir soyguncu, Los Angeles sokaklarında birbirlerini avlamaya çalışır.',
    imdb_rating: 8.3,
    release_year: 1995,
    youtube_trailer_id: '2GfZl4D2z5I',
    poster_url: 'https://image.tmdb.org/t/p/w500/rrN1X1UoG41JtOy3rRja4xPqrjO.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Al Pacino, Robert De Niro, Val Kilmer'
  },
  {
    id: '31',
    title: 'Scarface',
    description: 'Bir kaçakçı, Miami\'de bir uyuşturucu imparatoru olmaya çalışır.',
    imdb_rating: 8.3,
    release_year: 1983,
    youtube_trailer_id: '7pQFTtcqU1Y',
    poster_url: 'https://image.tmdb.org/t/p/w500/iQ5ztdjxTEI65eO4O9HC1NCeQ0J.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Al Pacino, Steven Bauer, Michelle Pfeiffer'
  },
  {
    id: '32',
    title: 'Casino',
    description: 'Bir kumarhane patronu, Las Vegas\'taki işlerini yönetirken karşılaştığı zorlukları anlatır.',
    imdb_rating: 8.2,
    release_year: 1995,
    youtube_trailer_id: 'WthAUPdYIHI',
    poster_url: 'https://image.tmdb.org/t/p/w500/4TS5O1IP42bY2BvgMxL1qFLy13g.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Robert De Niro, Sharon Stone, Joe Pesci'
  },
  {
    id: '33',
    title: 'The Godfather: Part II',
    description: 'Bir mafya ailesinin başına geçerek hem ailesini hem de işini korumaya çalışan bir adamın hikayesi.',
    imdb_rating: 9.0,
    release_year: 1974,
    youtube_trailer_id: '9O1Iy9od7-A',
    poster_url: 'https://image.tmdb.org/t/p/w500/bVq65huQ8vHDd1a4Z37QtuyEvpA.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Al Pacino, Robert De Niro, Robert Duvall'
  },
  {
    id: '34',
    title: 'No Country for Old Men',
    description: 'Bir adam, bir para kasasını bulur ve bu yüzden bir seri katilin peşine düşer.',
    imdb_rating: 8.2,
    release_year: 2007,
    youtube_trailer_id: '38A__WT3-o0',
    poster_url: 'https://image.tmdb.org/t/p/w500/bp10ZX4FbziY1sTAi2KyJF0H1Si.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Tommy Lee Jones, Javier Bardem, Josh Brolin'
  },
  {
    id: '35',
    title: 'Zodiac',
    description: 'Bir gazeteci ve bir dedektif, San Francisco\'daki Zodiac katilini yakalamaya çalışır.',
    imdb_rating: 7.7,
    release_year: 2007,
    youtube_trailer_id: 'yUy4MwX2d8E',
    poster_url: 'https://image.tmdb.org/t/p/w500/ylG4giWgcBhJ4v9UvSByN2BHJqo.jpg',
    category_id: '3',
    created_at: new Date().toISOString(),
    cast: 'Jake Gyllenhaal, Robert Downey Jr., Mark Ruffalo'
  },
  {
    id: '36',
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

  // Bilim Kurgu (category_id: '4')
  {
    id: '37',
    title: 'Interstellar',
    description: 'Bir grup kaşif, insan ırkının hayatta kalması için bir solucan deliğinden geçerek uzayda yolculuk eder.',
    imdb_rating: 8.6,
    release_year: 2014,
    youtube_trailer_id: 'zSWdZVtXT7E',
    poster_url: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain'
  },
  {
    id: '38',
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
    id: '39',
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
    id: '40',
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
    id: '41',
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
    id: '42',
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
    id: '43',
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
  {
    id: '44',
    title: 'The Matrix',
    description: 'Bir bilgisayar korsanı, gerçekliğinin doğasını ve onu kontrol eden savaşçılarla olan rolünü öğrenir.',
    imdb_rating: 8.7,
    release_year: 1999,
    youtube_trailer_id: 'vKQi3bBA1y8',
    poster_url: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9Gkd1QdzERksE.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss'
  },
  {
    id: '45',
    title: 'Back to the Future',
    description: 'Bir genç, bir zaman makinesiyle 1955 yılına gider ve annesinin babasına aşık olmasını sağlayarak geleceğini kurtarmaya çalışır.',
    imdb_rating: 8.5,
    release_year: 1985,
    youtube_trailer_id: 'qvsgGtivCgs',
    poster_url: 'https://image.tmdb.org/t/p/w500/fq3wyOs1RHyz2yfzsb4sck7aWRG.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Michael J. Fox, Christopher Lloyd, Lea Thompson'
  },
  {
    id: '46',
    title: 'Star Wars: A New Hope',
    description: 'Bir prenses, bir süvari ve bir kaçakçı, bir imparatorlukla savaşmak için birlik olur.',
    imdb_rating: 8.6,
    release_year: 1977,
    youtube_trailer_id: 'vZ734NWnAHA',
    poster_url: 'https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLH7Q.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Mark Hamill, Harrison Ford, Carrie Fisher'
  },
  {
    id: '47',
    title: 'Inception',
    description: 'Rüya paylaşımı teknolojisi ile kurumsal sırları çalan bir hırsız, bir CEO\'nun zihnine fikir yerleştirme göreviyle karşı karşıya kalır.',
    imdb_rating: 8.8,
    release_year: 2010,
    youtube_trailer_id: 'YoHD9XEInc0',
    poster_url: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Leonardo DiCaprio, Marion Cotillard, Tom Hardy'
  },
  {
    id: '48',
    title: 'District 9',
    description: 'Uzaylılar, Johannesburg\'a iner ve bir apartheid benzeri durumla karşı karşıya kalır.',
    imdb_rating: 7.9,
    release_year: 2009,
    youtube_trailer_id: 'DyLUwYw-NRM',
    poster_url: 'https://image.tmdb.org/t/p/w500/54OdBhYIgCfQXHhFWOyjJ547A79.jpg',
    category_id: '4',
    created_at: new Date().toISOString(),
    cast: 'Sharlto Copley, David James, Jason Cope'
  },

  // Macera (category_id: '5')
  {
    id: '49',
    title: 'Indiana Jones ve Son Haçlı Müdafaası',
    description: 'Indiana Jones, babasını kurtarmak için bir haç peşinde koşar.',
    imdb_rating: 8.2,
    release_year: 1989,
    youtube_trailer_id: 'a6JB2suJYHM',
    poster_url: 'https://image.tmdb.org/t/p/w500/4p1N2TYQz8kMdlFRIZOkhwZT5cD.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Harrison Ford, Sean Connery, Alison Doody'
  },
  {
    id: '50',
    title: 'Pirates of the Caribbean: Kara İnci\'nin Laneti',
    description: 'Kaptan Jack Sparrow, lanetli bir gemiyle savaşır.',
    imdb_rating: 8.1,
    release_year: 2003,
    youtube_trailer_id: 'naQr0uTrH_s',
    poster_url: 'https://image.tmdb.org/t/p/w500/z8onk7LV9Mmw6zKz4hT6pzzvmvl.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Johnny Depp, Geoffrey Rush, Orlando Bloom'
  },
  {
    id: '51',
    title: 'Jurassic Park',
    description: 'Bir tema parkında yaşayan dinazorlar kontrol dışı kalır.',
    imdb_rating: 8.2,
    release_year: 1993,
    youtube_trailer_id: 'lc0UehYemQA',
    poster_url: 'https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbUoAUBHRzX3SAp.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Sam Neill, Laura Dern, Jeff Goldblum'
  },
  {
    id: '52',
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    description: 'Bir halkın kurtuluşu için bir yüzük sahiplerinin bir araya gelmesiyle başlar.',
    imdb_rating: 8.8,
    release_year: 2001,
    youtube_trailer_id: 'V75dMMIW2B4',
    poster_url: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvFKUN5qYcK.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Elijah Wood, Ian McKellen, Orlando Bloom'
  },
  {
    id: '53',
    title: 'Avatar',
    description: 'Bir engelli asker, uzaydaki Pandora gezegeninde yerel halkla bağlantı kurmak için avatar bedenine girer.',
    imdb_rating: 7.9,
    release_year: 2009,
    youtube_trailer_id: '5PSNL1qE6VY',
    poster_url: 'https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Sam Worthington, Zoe Saldana, Sigourney Weaver'
  },
  {
    id: '54',
    title: 'The Mummy',
    description: 'Bir antik mezar, bir firavunun lanetiyle birlikte açılır.',
    imdb_rating: 7.1,
    release_year: 1999,
    youtube_trailer_id: 'j69tvRNx4TI',
    poster_url: 'https://image.tmdb.org/t/p/w500/3qthpSSyBY6Efeu1sqkO8L1Eyyb.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Brendan Fraser, Rachel Weisz, John Hannah'
  },
  {
    id: '55',
    title: 'National Treasure',
    description: 'Bir tarih profesörü, Amerikan bağımsızlık bildirgesinin ardındaki sırrı çözmeye çalışır.',
    imdb_rating: 6.9,
    release_year: 2004,
    youtube_trailer_id: 'pW9qpPiTDCk',
    poster_url: 'https://image.tmdb.org/t/p/w500/lxM6kq9IhvPfGqMj0oU4rm0kzDv.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Nicolas Cage, Diane Kruger, Justin Bartha'
  },
  {
    id: '56',
    title: 'The Chronicles of Narnia: The Lion, the Witch and the Wardrobe',
    description: 'Dört kardeş, bir dolabın içinden başka bir dünyaya geçer.',
    imdb_rating: 7.0,
    release_year: 2005,
    youtube_trailer_id: 'pYc8Ri24k7o',
    poster_url: 'https://image.tmdb.org/t/p/w500/iREd0rNCjYdf5As0BnTjVFFwlQy.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Georgie Henley, Skandar Keynes, William Moseley'
  },
  {
    id: '57',
    title: 'King Kong',
    description: 'Bir film yapımcısı, dev bir maymunu yakalamak için bir adaya gider.',
    imdb_rating: 7.3,
    release_year: 2005,
    youtube_trailer_id: 'AYaF9oQk1R0',
    poster_url: 'https://image.tmdb.org/t/p/w500/vdcT17qFq58DCvE5HDOcL8W4gDs.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Naomi Watts, Jack Black, Adrien Brody'
  },
  {
    id: '58',
    title: 'The Goonies',
    description: 'Bir grup çocuk, bir hazineyi bulmak için maceraya atılır.',
    imdb_rating: 7.7,
    release_year: 1985,
    youtube_trailer_id: 'hJ2j4o71D7s',
    poster_url: 'https://image.tmdb.org/t/p/w500/4gDQ0sXN5v4Xq5qY3KqX5w5b1q3.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Sean Astin, Josh Brolin, Jeff Cohen'
  },
  {
    id: '59',
    title: 'Jumanji: Welcome Jungle',
    description: 'Dört genç, bir video oyununa girer ve gerçek bir maceraya dönüşür.',
    imdb_rating: 6.9,
    release_year: 2017,
    youtube_trailer_id: '2QKg5SZ_35I',
    poster_url: 'https://image.tmdb.org/t/p/w500/pMmiHVtPVmYppbiP8PQ4iDm37ya.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Dwayne Johnson, Jack Black, Kevin Hart'
  },
  {
    id: '60',
    title: 'The Secret Life of Pets',
    description: 'Evcil hayvanlar, sahipleri evde yokken maceralara atılır.',
    imdb_rating: 6.5,
    release_year: 2016,
    youtube_trailer_id: 'iUb-c-ZzNkY',
    poster_url: 'https://image.tmdb.org/t/p/w500/lubzBMQLLmG88CLQ4F3TxZr2Qkm.jpg',
    category_id: '5',
    created_at: new Date().toISOString(),
    cast: 'Louis C.K., Eric Stonestreet, Kevin Hart'
  },

  // Fantastik (category_id: '6')
  {
    id: '61',
    title: 'Harry Potter and the Sorcerer\'s Stone',
    description: 'Bir çocuk, bir büyücülük okuluna kabul edilir ve karanlık bir büyücüyle savaşır.',
    imdb_rating: 7.6,
    release_year: 2001,
    youtube_trailer_id: 'VyHV0BRtdxo',
    poster_url: 'https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Daniel Radcliffe, Rupert Grint, Emma Watson'
  },
  {
    id: '62',
    title: 'The Chronicles of Narnia: The Lion, the Witch and the Wardrobe',
    description: 'Dört kardeş, bir dolabın içinden başka bir dünyaya geçer.',
    imdb_rating: 7.0,
    release_year: 2005,
    youtube_trailer_id: 'pYc8Ri24k7o',
    poster_url: 'https://image.tmdb.org/t/p/w500/iREd0rNCjYdf5As0BnTjVFFwlQy.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Georgie Henley, Skandar Keynes, William Moseley'
  },
  {
    id: '63',
    title: 'Pan\'s Labyrinth',
    description: 'Bir kız, savaştan kaçarak fantastik bir dünyaya girer.',
    imdb_rating: 8.2,
    release_year: 2006,
    youtube_trailer_id: 'EqYiSlkvRuw',
    poster_url: 'https://image.tmdb.org/t/p/w500/2kL6jVKiGc9dX8o40H4Gk7l6MWG.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Ivana Baquero, Sergi López, Maribel Verdú'
  },
  {
    id: '64',
    title: 'The Shape of Water',
    description: 'Bir kadın, bir su yaratığıyla duygusal bir bağ kurar.',
    imdb_rating: 7.3,
    release_year: 2017,
    youtube_trailer_id: 'XFw9oDofgR0',
    poster_url: 'https://image.tmdb.org/t/p/w500/9zfwPwhHs5qlGUVFtIk6b1cEUjX.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Sally Hawkins, Michael Shannon, Richard Jenkins'
  },
  {
    id: '65',
    title: 'Big Fish',
    description: 'Bir oğul, babasının hikayelerini anlamaya çalışır.',
    imdb_rating: 8.0,
    release_year: 2003,
    youtube_trailer_id: 'd9EJ159y2g0',
    poster_url: 'https://image.tmdb.org/t/p/w500/6DRFdlNZpAaEt7eejsbAlJGgaM7.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Ewan McGregor, Albert Finney, Billy Crudup'
  },
  {
    id: '66',
    title: 'Life of Pi',
    description: 'Bir genç, bir kaplanla birlikte okyanusta sürüklenir.',
    imdb_rating: 7.9,
    release_year: 2012,
    youtube_trailer_id: '3mMN693F0Jk',
    poster_url: 'https://image.tmdb.org/t/p/w500/g5IoYeudx9XBEfwNL0fHvR5Dgz0.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Suraj Sharma, Irrfan Khan, Adil Hussain'
  },
  {
    id: '67',
    title: 'The Curious Case of Benjamin Button',
    description: 'Bir adam, yaşlandıkça gençleşir.',
    imdb_rating: 7.8,
    release_year: 2008,
    youtube_trailer_id: 'uMJMz2R124c',
    poster_url: 'https://image.tmdb.org/t/p/w500/4O4INOPtWTfHq3dd5vYTKxDkrp0.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Brad Pitt, Cate Blanchett, Tilda Swinton'
  },
  {
    id: '68',
    title: 'Edward Scissorhands',
    description: 'Bir mucit, makaslı elleri olan bir adam yaratır.',
    imdb_rating: 7.9,
    release_year: 1990,
    youtube_trailer_id: 'S7ELN2i2k1o',
    poster_url: 'https://image.tmdb.org/t/p/w500/vsEvq4AzVhErT920X2P0D0urN5V.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Johnny Depp, Winona Ryder, Dianne Wiest'
  },
  {
    id: '69',
    title: 'Alice in Wonderland',
    description: 'Bir genç kız, bir tavşanın peşinden bir çay partisine gider.',
    imdb_rating: 6.4,
    release_year: 2010,
    youtube_trailer_id: '9POCgSRVvf0',
    poster_url: 'https://image.tmdb.org/t/p/w500/pk3Rv4HxZur9FBAqNjKB2A277RM.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Mia Wasikowska, Johnny Depp, Helena Bonham Carter'
  },
  {
    id: '70',
    title: 'Stardust',
    description: 'Bir genç, bir yıldızın peşinden bir maceraya atılır.',
    imdb_rating: 7.6,
    release_year: 2007,
    youtube_trailer_id: 'Vf0gSGP6Q2Y',
    poster_url: 'https://image.tmdb.org/t/p/w500/64dN3oWgRCc5gVWf8YkDjQX9CG1.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Charlie Cox, Claire Danes, Sienna Miller'
  },
  {
    id: '71',
    title: 'The Princess Bride',
    description: 'Bir dede, torununa bir masal anlatır.',
    imdb_rating: 8.1,
    release_year: 1987,
    youtube_trailer_id: 'O3CIXQQmiJs',
    poster_url: 'https://image.tmdb.org/t/p/w500/5fYUY7VAWX8tqZ3K5fLN0IFWfJh.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Cary Elwes, Mandy Patinkin, Chris Sarandon'
  },
  {
    id: '72',
    title: 'Willy Wonka & the Chocolate Factory',
    description: 'Bir çocuk, bir çikolata fabrikasını gezer.',
    imdb_rating: 7.8,
    release_year: 1971,
    youtube_trailer_id: '2cXDgHqEgCA',
    poster_url: 'https://image.tmdb.org/t/p/w500/vDsh3FmF3kp4199yQvFcwqrHZDv.jpg',
    category_id: '6',
    created_at: new Date().toISOString(),
    cast: 'Gene Wilder, Jack Albertson, Peter Ostrum'
  },

  // Komedi (category_id: '7')
  {
    id: '73',
    title: 'Süperbad',
    description: 'İki polis memuru, bir partideki delikanlıları yakalamak için gizli ajanlık yapar.',
    imdb_rating: 7.6,
    release_year: 2007,
    youtube_trailer_id: 'B9QtVXEmR4A',
    poster_url: 'https://image.tmdb.org/t/p/w500/wFST5qVUuMSbG8u3a2xJhlfXH0J.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Seth Rogen, Evan Goldberg, James Franco'
  },
  {
    id: '74',
    title: 'The Nice Guys',
    description: '1970\'lerde Los Angeles\'ta çalışan iki özel dedektif, bir cinayeti çözmeye çalışır.',
    imdb_rating: 7.4,
    release_year: 2016,
    youtube_trailer_id: 'G3LrfDnHFv4',
    poster_url: 'https://image.tmdb.org/t/p/w500/sX98uBsvI7K13qAEJ0e2tU8I07I.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Russell Crowe, Ryan Gosling, Matt Bomer'
  },
  {
    id: '75',
    title: 'Zoolander',
    description: 'Bir model, entrikalarla dolu moda dünyasında kendini bulmaya çalışır.',
    imdb_rating: 6.6,
    release_year: 2001,
    youtube_trailer_id: 'OtDQmqi4CGA',
    poster_url: 'https://image.tmdb.org/t/p/w500/rye2tTdkgUwNyV5OTQVNNiSsUV2.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Ben Stiller, Owen Wilson, Christine Taylor'
  },
  {
    id: '76',
    title: 'Anchorman: The Legend of Ron Burgundy',
    description: '1970\'lerde San Diego\'da çalışan bir haber spikerinin maceraları.',
    imdb_rating: 7.2,
    release_year: 2004,
    youtube_trailer_id: 'Ip6x5RhRgVg',
    poster_url: 'https://image.tmdb.org/t/p/w500/c0XxhI0xkCDJx8JtGP4v5XJwZfS.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Will Ferrell, Christina Applegate, Paul Rudd'
  },
  {
    id: '77',
    title: 'Borat: Cultural Learnings of America for Make Benefit Glorious Nation of Kazakhstan',
    description: 'Kazakistan\'dan gelen bir muhabir, Amerikan kültürünü öğrenmek için yolculuk eder.',
    imdb_rating: 7.3,
    release_year: 2006,
    youtube_trailer_id: 'vlnUaE5U59I',
    poster_url: 'https://image.tmdb.org/t/p/w500/1rhFRErZ7hp5f2Wl6nN0A0fGKeR.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Sacha Baron Cohen, Ken Davitian, Luenell'
  },
  {
    id: '78',
    title: 'The Grand Budapest Hotel',
    description: 'Bir otel müdürü ve onun protezesi, bir cinayetin ardından maceralara atılır.',
    imdb_rating: 8.1,
    release_year: 2014,
    youtube_trailer_id: '1Fg5iWmQjwk',
    poster_url: 'https://image.tmdb.org/t/p/w500/nX63a34kL32bqrY9I7X6X9oZpDr.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Ralph Fiennes, F. Murray Abraham, Mathieu Amalric'
  },
  {
    id: '79',
    title: 'Knives Out',
    description: 'Bir aile, zengin dedelerinin ölümünü araştıran bir dedektife yardımcı olur.',
    imdb_rating: 7.9,
    release_year: 2019,
    youtube_trailer_id: 'x_i2gga-s58',
    poster_url: 'https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Daniel Craig, Chris Evans, Ana de Armas'
  },
  {
    id: '80',
    title: 'Hitch',
    description: 'Bir profesyonel flört konsültanı, bir adamın sevdiği kadına yaklaşma konusunda yardımcı olur.',
    imdb_rating: 6.6,
    release_year: 2005,
    youtube_trailer_id: '9g8fT4c888o',
    poster_url: 'https://image.tmdb.org/t/p/w500/3bgtU2XH4J0dPZM3J7m5q5i25sk.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Will Smith, Eva Mendes, Kevin James'
  },
  {
    id: '81',
    title: '50 First Dates',
    description: 'Bir adam, her gün hafızasını kaybeden bir kadına aşık olur.',
    imdb_rating: 6.8,
    release_year: 2004,
    youtube_trailer_id: 'YWxJrHlI5y0',
    poster_url: 'https://image.tmdb.org/t/p/w500/4HynpB7wOJ7qOagF8V12W0kRxKm.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Adam Sandler, Drew Barrymore, Rob Schneider'
  },
  {
    id: '82',
    title: 'Dumb and Dumber',
    description: 'İki aptal arkadaş, yanlışlıkla bir çantanın sahibini bulmaya çalışır.',
    imdb_rating: 7.3,
    release_year: 1994,
    youtube_trailer_id: 'l13u2cpMg5A',
    poster_url: 'https://image.tmdb.org/t/p/w500/sft6aB74gcSJsN291BkG52tN8u4.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Jim Carrey, Jeff Daniels, Lauren Holly'
  },
  {
    id: '83',
    title: 'Superbad',
    description: 'İki lise öğrencisi, mezuniyet partisi için son maceralarını yaşar.',
    imdb_rating: 7.6,
    release_year: 2007,
    youtube_trailer_id: 'B9QtVXEmR4A',
    poster_url: 'https://image.tmdb.org/t/p/w500/wFST5qVUuMSbG8u3a2xJhlfXH0J.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Michael Cera, Jonah Hill, Christopher Mintz-Plasse'
  },
  {
    id: '84',
    title: 'The Hangover',
    description: 'Bir grup arkadaş, Las Vegas\'ta geçirdikleri geceyi hatırlamaya çalışır.',
    imdb_rating: 7.7,
    release_year: 2009,
    youtube_trailer_id: 'tcdUhdOlz9M',
    poster_url: 'https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWD2av.jpg',
    category_id: '7',
    created_at: new Date().toISOString(),
    cast: 'Zach Galifianakis, Bradley Cooper, Justin Bartha'
  },

  // Korku (category_id: '8')
  {
    id: '85',
    title: 'The Shining',
    description: 'Bir adam, kışın bir otelde kalmaya karar verir ve karanlık güçlerle karşılaşır.',
    imdb_rating: 8.4,
    release_year: 1980,
    youtube_trailer_id: '5Cb62WxeTgk',
    poster_url: 'https://image.tmdb.org/t/p/w500/b6ko0IKC8MdYBBPkkA1aP7VJX5q.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Jack Nicholson, Shelley Duvall, Danny Lloyd'
  },
  {
    id: '86',
    title: 'Psycho',
    description: 'Bir kadın, bir moteldeki psikopatla karşılaşır.',
    imdb_rating: 8.5,
    release_year: 1960,
    youtube_trailer_id: 'NG3WygJmiGY',
    poster_url: 'https://image.tmdb.org/t/p/w500/y3AeW2it9pCWsIgG5jJjpjgiyCY.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Anthony Perkins, Janet Leigh, Vera Miles'
  },
  {
    id: '87',
    title: 'Get Out',
    description: 'Bir genç, kız arkadaşının ailesiyle tanışmak için kırsal bir eve gider.',
    imdb_rating: 7.7,
    release_year: 2017,
    youtube_trailer_id: 'DzfpyUB60YY',
    poster_url: 'https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Daniel Kaluuya, Allison Williams, Bradley Whitford'
  },
  {
    id: '88',
    title: 'Black Swan',
    description: 'Bir bale dansçısı, perfeksiyonculuk uğruna karanlık bir yolculuğa çıkar.',
    imdb_rating: 8.0,
    release_year: 2010,
    youtube_trailer_id: '5jaUS8owZSE',
    poster_url: 'https://image.tmdb.org/t/p/w500/tYkMt8h8DTN9OWl9a04Fuf8Rm3k.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Natalie Portman, Mila Kunis, Vincent Cassel'
  },
  {
    id: '89',
    title: 'Memento',
    description: 'Bir adam, hafızasını kaybettiği için cinayeti çözmeye çalışır.',
    imdb_rating: 8.4,
    release_year: 2000,
    youtube_trailer_id: '0vS0E9bBSL0',
    poster_url: 'https://image.tmdb.org/t/p/w500/yuNs09hvpHVU1cBTCAk9zxsL2oW.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Guy Pearce, Carrie-Anne Moss, Joe Pantoliano'
  },
  {
    id: '90',
    title: 'The Conjuring',
    description: 'Bir paranormal araştırmacı çift, lanetli bir eve yardım etmek için çağrılır.',
    imdb_rating: 7.5,
    release_year: 2013,
    youtube_trailer_id: 'k10ETZ41q5o',
    poster_url: 'https://image.tmdb.org/t/p/w500/wVYREutTvI23s8hZ5799G6FM4oY.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Patrick Wilson, Vera Farmiga, Ron Livingston'
  },
  {
    id: '91',
    title: 'Hereditary',
    description: 'Bir aile, anneannesinin ölümünden sonra karanlık sırlarla yüzleşir.',
    imdb_rating: 7.3,
    release_year: 2018,
    youtube_trailer_id: 'V9R3HjaP82c',
    poster_url: 'https://image.tmdb.org/t/p/w500/lHV8HHlhwNup2VbpiA5tQb8Ts9F.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Toni Collette, Alex Wolff, Milly Shapiro'
  },
  {
    id: '92',
    title: 'A Quiet Place',
    description: 'Bir aile, ses çıkarmak tehlikeli olan yaratıklardan saklanmaya çalışır.',
    imdb_rating: 7.5,
    release_year: 2018,
    youtube_trailer_id: 'WRuIlwPv3jg',
    poster_url: 'https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklCcGsYrUWGfD.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Emily Blunt, John Krasinski, Millicent Simmonds'
  },
  {
    id: '93',
    title: 'The Exorcist',
    description: 'Bir rahibe, bir kız çocuğunu cininden kurtarmaya çalışır.',
    imdb_rating: 8.1,
    release_year: 1973,
    youtube_trailer_id: 'YDGDLlw7EII',
    poster_url: 'https://image.tmdb.org/t/p/w500/5x0CeVHJI4b4Ue0J6gPpSCw2RBh.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Ellen Burstyn, Max von Sydow, Linda Blair'
  },
  {
    id: '94',
    title: 'Sinister',
    description: 'Bir yazar, bir cinayetin sırlarını çözmek için eski filmleri izler.',
    imdb_rating: 6.8,
    release_year: 2012,
    youtube_trailer_id: 'TclvQxj4V3Y',
    poster_url: 'https://image.tmdb.org/t/p/w500/7P6KQW5JrDp9sL6NnM7k0gYbO0b.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Ethan Hawke, Juliet Rylance, Fred Thompson'
  },
  {
    id: '95',
    title: 'It',
    description: 'Bir grup çocuk, korkutucu bir palyaçoya karşı savaşıyor.',
    imdb_rating: 7.3,
    release_year: 2017,
    youtube_trailer_id: 'FnCdOQsX5kc',
    poster_url: 'https://image.tmdb.org/t/p/w500/tBHI0B7HGQZrF7i51sLQX9wKU1.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Bill Skarsgård, Jaeden Martell, Finn Wolfhard'
  },
  {
    id: '96',
    title: 'The Ring',
    description: 'Bir kadın, lanetli bir video kaseti izledikten sonra ölüme mahkum olur.',
    imdb_rating: 7.1,
    release_year: 2002,
    youtube_trailer_id: 'xC5JlXsm1Bk',
    poster_url: 'https://image.tmdb.org/t/p/w500/3qxFQgMowcvdY1fz8Wi6aPdQygS.jpg',
    category_id: '8',
    created_at: new Date().toISOString(),
    cast: 'Naomi Watts, Martin Henderson, David Dorfman'
  },

  // Romantik (category_id: '9')
  {
    id: '97',
    title: 'Aşk Actually',
    description: 'Farklı yaşlardan insanların aşk ve ilişkilerle ilgili hikayeleri kesişir.',
    imdb_rating: 7.6,
    release_year: 2003,
    youtube_trailer_id: 'fOS-HIMVRxw',
    poster_url: 'https://image.tmdb.org/t/p/w500/7QPeVn7B4S5WhsPYG7ls3dHNF7v.jpg',
    category_id: '9',
    created_at: new Date().toISOString(),
    cast: 'Hugh Grant, Martine McCutcheon, Liam Neeson'
  },
  {
    id: '98',
    title: 'Notting Hill',
    description: 'Bir kitapçı, dünyaca ünlü bir aktrise aşık olur ve ilişkilerinin zorluklarıyla uğraşır.',
    imdb_rating: 7.1,
    release_year: 1999,
    youtube_trailer_id: 'Ljio84yG7O4',
    poster_url: 'https://image.tmdb.org/t/p/w500/8M8tjDPe3eSG1CT87sKoZn3JzJ1.jpg',
    category_id: '9',
    created_at: new Date().toISOString(),
    cast: 'Julia Roberts, Hugh Grant, Richard McCabe'
  },
  {
    id: '99',
    title: 'Gurur ve Önyargı',
    description: 'İngiliz aristokratı Elizabeth Bennet ve gizemli zengin Darcy arasındaki aşk hikayesi.',
    imdb_rating: 7.8,
    release_year: 2005,
    youtube_trailer_id: '1dYQ3yqUuII',
    poster_url: 'https://image.tmdb.org/t/p/w500/b4zVbsxUYb6mQFtKc3Gwu9Qdyd9.jpg',
    category_id: '9',
    created_at: new Date().toISOString(),
    cast: 'Keira Knightley, Matthew Macfadyen, Brenda Blethyn'
  },
  {
    id: '100',
    title: 'Eternal Sunshine of the Spotless Mind',
    description: 'Bir çift, birbirlerini unutmak için radikal bir prosedür uygular.',
    imdb_rating: 8.3,
    release_year: 2004,
    youtube_trailer_id: 'rb9a0KbF6xg',
    poster_url: 'https://image.tmdb.org/t/p/w500/5MwkWH9tYAW39yZpPYE7bey0gWs.jpg',
    category_id: '9',
    created_at: new Date().toISOString(),
    cast: 'Jim Carrey, Kate Winslet, Gerry Robert Byrne'
  }
];

function App() {
  const [movies, setMovies] = useState<any[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<any | null>(null);

  useEffect(() => {
    setMovies(sampleMovies);
  }, []);

  const handleMovieClick = (movie: any) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  const handleSearch = (query: string) => {
    // Arama işlevi burada uygulanabilir
    console.log('Arama:', query);
  }

  const handleClearSearch = () => {
    // Arama temizleme işlevi burada uygulanabilir
    console.log('Arama temizlendi');
  }

  return (
    <ThemeProvider>
      <div className="App">
        <Header />
        <HeroSection />
        <SearchBar onSearch={handleSearch} onClear={handleClearSearch} />
        <CategorySection onMovieClick={handleMovieClick} />
        <TopRatedSection onMovieClick={handleMovieClick} />
        <MovieWheel movies={movies} onMovieSelect={handleMovieClick} />
        <ZodiacSection onMovieClick={handleMovieClick} />
        <Footer />
        {selectedMovie && <MovieModal movie={selectedMovie} onClose={handleCloseModal} />}
      </div>
    </ThemeProvider>
  );
}

export default App;
