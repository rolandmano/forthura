'use strict';

// Earlier character workbook. These branches are presented as their own source version.
const familyRecords = (() => {
  const person = (name, detail, id = null) => familyBranch([[id, detail, name]]);
  const people = (...names) => names.map(name => person(name));
  const parents = (first, second, children) => familyBranch([first, second], {children});
  const record = (rows, branches, note) => ({rows, branches, note});

  const variants = {
    lurthea: record('A5:C11', [
      familyBranch([['mimi', 'A táblázatban Carmill a keresztneve', 'Carmill „Mimi” Lurthea']]),
      familyBranch([['mangus', 'Magnus néven is szerepel'], namedRelative('Lilith Lurthea', 'A táblázat többféle születési névvel említi')], {
        relation: 'Párként szerepelnek',
        children: [person('Heralda Lurthea', 'A táblázat szerinti lányuk', 'heralda'), person('Olivia Lurthea', 'A táblázat szerinti lányuk', 'olivia'), person('Carmill „Mimi” Lurthea', 'A táblázat szerinti lányuk', 'mimi')]
      })
    ], 'Az Excel Lilithnek nevezi a lányok anyját, akit a kézirat Lillyként szerepeltet. Volis fiainak anyjára az Excel két eltérő nevet ad meg (Iren és Irma), a világtörténet Margaretet nevezi meg.'),
    volumber: record('A6:C6, A12:C17', [
      parents(namedRelative('Herold Volumber'), namedRelative('Rhihera Volumber'), [
        person('Ginerva Volumber', 'A táblázat szerint Herold és Rhihera lánya', 'ginerva'),
        familyBranch([['paulina'], namedRelative('Titus Iceberg')], {relation: 'A táblázat szerinti pár', children: people('Olivia Iceberg', 'Nara Iceberg')}),
        familyBranch([['sirsi', 'Havaseső, illetve Lightower névalakkal'], namedRelative('Sergey Snowtower')], {
          relation: 'A táblázat szerinti pár', children: people('Hilda Snowtower', 'Thomas Snowtower')
        }),
        familyBranch([['rhineris']]), familyBranch([['radaous']]), familyBranch([['rikard']]), familyBranch([['dregon']])
      ])
    ], 'Az apa a képregényben Lucius Volumber. Sirsi ott Radaous gyermekét várja. Az Excel Paulina férjét és lányait is megnevezi, a kézirat Paulina házasságát név nélkül említi.'),
    heart: record('A51:C53', [
      parents(['julia'], namedRelative('Goliat Thorus'), [
        familyBranch([['lorena', 'Julia lánya', 'Lorena Heart'], ['redflower', 'A táblázat Rahael Florentóként nevezi meg', 'Rahael Vörösvirág']], {relation: 'Házastársak'}),
        person('Karty Heart', 'Karti névalakkal a táblázatban', 'karty'),
        ...people('Womünly Heart', 'Sofforya Heart', 'Polina Heart')
      ])
    ], 'Goliat neve, a három további testvér és Vörösvirág Florento-származása a táblázatból ismert.'),
    thodor: record('A58:C58, A87:C87', [
      parents(namedRelative('Daros Thodor'), namedRelative('Dielma Thodor'), [
        familyBranch([['ivan'], namedRelative('Floran Sagar')], {relation: 'A táblázat szerinti házastársak', children: people('Doris Thodor', 'Donna Thodor')}),
        familyBranch([['rod'], ['rodwife']], {relation: 'Rod adatlapján szereplő pár', children: [familyBranch([['holden']]), familyBranch([['julianna']])]})
      ])
    ], 'A 58. sor Olgát Rod párjaként említi. A 87. sor Paulinát nevezi Holden anyjának, és eltérő testvéreket sorol fel. A kézirat és a képregény Olga ágát támasztja alá.'),
    fosterlick: record('A72:C72, A116:C117', [
      parents(namedRelative('Laslie Fristelick'), namedRelative('Gizella Frostelick'), [
        familyBranch([['rohan'], ['selena', 'A táblázatban Selena Nasfiquarona', 'Selena Nasfiquarona']], {relation: 'Házastársak'})
      ]),
      familyBranch([namedRelative('Roland Fosterlick')], {children: [person('Jason Fosterlick', 'A táblázat Noel testvérének nevezi')]})
    ], 'A Jasonhoz írt Noel-kapcsolatot a táblázat nem fejti ki. A kéziratban Noel Rohan fia.'),
    florento: record('A53:C53, A73:C73', [
      parents(namedRelative('Kevin Florento'), namedRelative('Hiris Florento'), [
        familyBranch([['prixy']]),
        familyBranch([['redflower', 'A táblázatban Prixy fivére', 'Rahael Florento'], ['lorena', 'Rahael felesége', 'Lorena Heart']], {relation: 'Házastársak'})
      ])
    ], 'Ahel a kéziratban és a képregényben Prixy bátyja. A vonatkozó táblázatsorok Rahaelt nevezik meg testvérként.'),
    dandarion: record('A93:C93, A118:C118', [
      familyBranch([['den']], {children: [familyBranch([['ashlord']]), person('Lord Dante', 'A táblázatban Lord Dandarion testvére')]})
    ], 'A kézirat Dén idősebb fiát Eredként nevezi meg. Lord Dante azonossága Ereddel nincs tisztázva.'),
    szarvko: record('A24:C26, A30:C30', [
      parents(namedRelative('Sandor Serman'), namedRelative('Liana Serman'), [
        familyBranch([['otis'], namedRelative('Hilda Serman')], {
          relation: 'A táblázat szerinti pár',
          children: [
            familyBranch([['colt'], namedRelative('Ametis Jojokin'), namedRelative('Holoskin Magrava')], {relation: 'Colt és a táblázatban felsorolt párjai'}),
            person('Levi Serman'), person('Lilith Lurthea', 'Serman névvel is szerepel')
          ]
        }),
        person('Gierna Serman', 'A táblázat Otis testvérének nevezi')
      ])
    ], 'A táblázat Levi (másik sorban Levy) nevét adja meg Colt testvéreként. A kéziratban Sebastian Colt fivére, Lilly pedig gazdálkodók lánya.'),
    iceberg: record('A17:C23', [
      parents(namedRelative('Bibo Iceberg'), namedRelative('Leila Iceberg'), [
        familyBranch([namedRelative('Iris Iceberg'), ['richard']], {
          relation: 'A táblázat szerinti pár',
          children: [
            familyBranch([namedRelative('Titus Iceberg'), ['paulina']], {relation: 'A táblázat szerinti pár', children: people('Olivia Iceberg', 'Nara Iceberg')}),
            familyBranch([namedRelative('Milisandre Iceberg')], {children: people('Alisandre Iceberg')})
          ]
        }),
        ...people('Dantos Iceberg', 'Wielis Iceberg', 'Rhora Iceberg')
      ])
    ], 'A világtörténet Richard lányaként Lívia Iceberget nevezi meg. A táblázat Titus és Milisandre ágát részletezi.'),
    fjord: record('A79:C79', [
      parents(namedRelative('Walter Fjord'), namedRelative('Bianca Fjord'), people('Shrok Fjord', 'Penty Fjord', 'Ciarka Fjord'))
    ], 'A világtörténetben név nélkül szereplő lányok és az Excelben felsorolt gyermekek közötti egyezés nem ismert.'),
    arkanoria: record('A31:C34, A97:C97', [
      parents(namedRelative('Lord Titan'), namedRelative('Lady Irris'), [
        familyBranch([namedRelative('Lord Zork'), namedRelative('Lady Tianna')], {
          relation: 'A táblázat szerinti pár', children: [familyBranch([['zakura']]), familyBranch([['zikka']])]
        }),
        familyBranch([namedRelative('Lord Tibald'), namedRelative('Lady Tatianna')], {
          children: [familyBranch([namedRelative('Lord Omega')], {children: people('Lady Zafrina')})]
        })
      ])
    ], 'A Zafrina-sor Zikkát és Zakurát az unokatestvéreinek nevezi. A szülői sorok alapján Lord Omega az unokatestvérük.')
  };

  const families = [
    {id: 'jojokin', name: 'Jojokin család', place: 'Kristály Ország', rows: 'A24:C24, A30:C30', branches: [
      parents(namedRelative('Lotus Jojokin'), namedRelative('Levendula Jojokin'), [
        familyBranch([namedRelative('Ametis Jojokin'), ['colt']], {relation: 'A táblázat szerinti pár'}),
        person('Rubin Jojokin')
      ])
    ], related: ['szarvko']},
    {id: 'ling', name: 'Ling család', place: 'Arkanória', rows: 'A39:C40', branches: [
      parents(namedRelative('Gianto Ling'), namedRelative('Gia Ling'), people('Chun Ling', 'Muhn Ling'))
    ]},
    {id: 'deadport', name: 'Deadport család', place: 'Vas Ország, Volisia', rows: 'A49:C49', branches: [
      parents(namedRelative('Olivander Deadport'), namedRelative('Ariel Deadport'), [
        familyBranch([namedRelative('Fiona Deadport')], {children: people('Florenzo Deadport')}),
        ...people('Sindi Deadport', 'Udona Deadport', 'Rihena Deadport', 'Ursuwa DeadPort')
      ])
    ]},
    {id: 'olis', name: 'Olis család', place: 'Lavos', rows: 'A55:C55', branches: [
      parents(namedRelative('Omonder Olis'), namedRelative('Amelia Olis'), [person('Marco', 'Marko Olis néven az Excelben', 'marco'), person('Mirinda Olis')])
    ]},
    {id: 'xiasondos', name: 'Xiasondos család', place: 'Lavos', rows: 'A54:C54', branches: [
      familyBranch([namedRelative('Tiadar Xiasondos')], {children: [person('Jaffar', 'Jaffar Xiasondos néven az Excelben', 'jaffar')]})
    ]},
    {id: 'xiadosos', name: 'Xiadosos család', place: 'Oázis', rows: 'A77:C77', branches: [
      parents(namedRelative('III. Xaraicos Sensos Xiadosos'), namedRelative('Luena Ramerin Xiadosos'), [
        familyBranch([namedRelative('Seferi Silzar Sensos Xiadosos'), namedRelative('Zerekay Siensos Sorposhos')], {
          relation: 'A táblázat szerinti pár', children: people('Zoru', 'Unukhay', 'Irka', 'Girma', 'Sisas', 'Piranka', 'Kanka', 'Orokha')
        }),
        ...people('Judas Ramerin Xiadosos', 'Freya Ramerin Xiadosos')
      ])
    ]},
    {id: 'mund', name: 'Mund család', place: 'Limpia', rows: 'A65:C65', branches: [
      parents(namedRelative('Sincler Mund'), namedRelative('Florance Mund'), [familyBranch([['gunther']]), ...people('Gino Mund', 'Felestra Mund')])
    ]},
    {id: 'arandua', name: 'Arandua család', place: 'Erdőség', rows: 'A67:C67', branches: [
      parents(namedRelative('Arzia Arandua'), namedRelative('Sisra Arandua'), people('Nozia Arandua', 'Fikrra Arandua', 'Aramia Arandua', 'Diadara Arandua', 'Didro Arandua'))
    ]},
    {id: 'lou', name: 'Lou család', place: 'Limpia', rows: 'A69:C69', branches: [
      parents(namedRelative('Zordo Lou'), namedRelative('Violet Lou'), people('Sophie Lou', 'Armando Lou'))
    ]},
    {id: 'orthea', name: 'Orthea család', place: 'Vermer, Limpia', rows: 'A86:C86', branches: [
      parents(namedRelative('Mikra Lurthea'), namedRelative('Lady Orthea'), [familyBranch([['berington']])])
    ], related: ['lurthea'], note: 'A táblázat Lady Ortheát Volis Lurthea testvérének első feleségeként említi.'},
    {id: 'havaseso', name: 'Havaseső család', place: 'Frosta', rows: 'A13:C13', branches: [
      familyBranch([['sirsi', 'Havaseső és Lightower névalakkal'], namedRelative('Sergey Snowtower')], {
        relation: 'A táblázat szerinti pár', children: people('Hilda Snowtower', 'Thomas Snowtower')
      })
    ], related: ['volumber'], note: 'A kézirat és a képregény Sirsi ágát Radaoushoz köti.'}
  ];

  return {variants, families};
})();
