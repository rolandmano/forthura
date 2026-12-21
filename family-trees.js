'use strict';

// Each branch contains the people at one junction and any documented children or siblings.
function familyBranch(people, {relation, children, childLabel = 'Gyermekek'} = {}) {
  return {people, relation, children, childLabel};
}
const namedRelative = (name, detail) => [null, detail, name];

const familyTrees = [
  {
    id: 'lurthea', name: 'Lurthea-ház', place: 'Limpia · Büszkeségek Völgye',
    sections: [
      {title: 'A limpiai királyi ág', branches: [
        familyBranch([['seneca'], ['vivien']], {
          relation: 'Házastársak',
          children: [
            familyBranch([['uther', 'Limpia királya'], ['ginerva', 'Limpia királynéja']], {
              relation: 'Házastársak',
              children: [
                familyBranch([['thomas', 'Legidősebb fiú']]),
                familyBranch([['liona', 'Danzoo ikernővére'], ['danzoo', 'Liona ikeröccse']], {relation: 'Ikrek'}),
                familyBranch([['martin', 'Fiú']]),
                familyBranch([['lucius', 'Fagyalján született fiú'], ['whiteribbon', 'Névtelen gyermek']], {relation: 'Ikrek'})
              ]
            }),
            familyBranch([[null, 'Uther bátyja · a világtörténet szerint Lavos ostrománál halt meg', 'Otto Lurthea']])
          ]
        })
      ]},
      {title: 'A völgyi ág', branches: [
        familyBranch([['mangus', 'A Völgy ura'], ['lilly', 'A Völgy úrnője']], {
          relation: 'Házastársak',
          children: [
            familyBranch([['heralda', 'Legidősebb lány']]),
            familyBranch([['olivia', 'Középső lány']]),
            familyBranch([['mimi', 'Legfiatalabb lány']])
          ]
        })
      ], note: 'A kézirat és a képregény Uthert Mangus dédunokaöccsének nevezi. A világtörténet szerint Mangus Seneca testvére, így Uther nagybátyja lenne.'},
      {title: 'Volis három fia', branches: [
        familyBranch([['volis'], ['margaret', 'A Volumber-házból']], {
          relation: 'Házastársak a világtörténet szerint',
          children: [
            familyBranch([['seneca', 'Uther és Otto apja']]),
            familyBranch([['mangus', 'Magnus néven a világtörténetben']]),
            familyBranch([[null, 'Seneca legfiatalabb testvére és Holdja', 'Ivan Lurthea']])
          ]
        })
      ]},
      {title: 'A Lurthea-kor kezdete', branches: [
        familyBranch([['elizabeth', 'Az első Lurthea Limpia trónján'], [null, 'A Fáklyaláng családból', 'Armin']], {
          relation: 'Házastársak',
          children: [
            familyBranch([['foribius', 'Az idősebbik fiú'], [null, 'Richard Iceberg lánya', 'Lívia Iceberg']], {
              relation: 'Házastársak',
              children: [
                familyBranch([[null, 'Julia Volumber férje', 'Torus Lurthea'], [null, 'Torus felesége', 'Julia Volumber']], {relation: 'Házastársak'}),
                familyBranch([[null, 'Nevük nincs megadva', 'Foribius és Lívia további két fia']])
              ]
            }),
            familyBranch([[null, 'Foribius öccse', 'Elizabeth és Armin másik fia']])
          ]
        })
      ], note: 'A világtörténet Torus és Volis közvetlen rokonságát nem adja meg.'}
    ],
    related: ['volumber', 'valkur', 'iceberg', 'szarvko'],
    sources: ['thomas', 'danzoo', 'ginerva', 'lilly', 'lilly2', 'danzoo3', 'lilly4', 'rod3', 'ginerva6'],
    books: ['Forthura 2026 · Lilly és Mangus', 'Forthura világa · Lurthea uralom és a háborúk']
  },
  {
    id: 'volumber', name: 'Volumber-ház', place: 'Fagyalja · Frosta',
    sections: [
      {title: 'A fagyaljai ág', branches: [
        familyBranch([['volumber', 'A család feje', 'Lucius Volumber'], ['snowmother', 'Neve nem ismert', 'Ginerva édesanyja']], {
          children: [
            familyBranch([['paulina', 'Ginerva nővére'], [null, 'Paulina férje', 'A varnisz király']], {relation: 'Házastársak'}),
            familyBranch([['ginerva', 'Limpia királynéja'], ['uther', 'Ginerva férje']], {relation: 'Házastársak'}),
            familyBranch([['rhineris', 'Ginerva húga']]),
            familyBranch([['rikard', 'Ginerva öccse']]),
            familyBranch([['radaous', 'Krios királya'], ['sirsi', 'Radaous testvére']], {
              relation: 'Testvérek, akik közös gyermeket várnak',
              children: [familyBranch([[null, 'Sirsi várandósságáról tudunk', 'Közös gyermekük']])]
            }),
            familyBranch([['dregon', 'Fagyalja királya'], ['layla', 'Dregon felesége']], {
              relation: 'Házastársak',
              children: [familyBranch([[null, 'A szülés idején meghalt', 'Dregon és Layla gyermeke']])]
            })
          ]
        })
      ]},
      {title: 'A Lurthea–Volumber házasságok', branches: [
        familyBranch([[null, 'Torus felesége', 'Julia Volumber'], [null, 'Foribius és Lívia fia', 'Torus Lurthea']], {relation: 'Házastársak'}),
        familyBranch([['margaret', 'Ginerva nagyanyja'], ['volis', 'Margaret férje']], {relation: 'Házastársak a világtörténet szerint'}),
        familyBranch([['vivien', 'Uther anyja'], ['seneca', 'Uther apja']], {relation: 'Házastársak'})
      ], note: 'Margaret és Ginerva között a szülői ág nincs megnevezve. Vivien és Ginerva pontos rokonsági foka sem ismert.'}
    ],
    related: ['lurthea'],
    sources: ['ginerva', 'ginerva3', 'ginerva5', 'ginerva6', 'ginerva7'],
    books: ['Forthura 2026 · Ginerva fagyaljai fejezetei', 'Forthura világa · Torus, Volis és Seneca']
  },
  {
    id: 'heart', name: 'Heart-ház', place: 'Lavos · Lávakő',
    sections: [
      {title: 'A főnixkirálynők családja', branches: [
        familyBranch([['amanda', 'Julia nővére'], ['julia', 'Lavos királynője']], {relation: 'Nővérek'}),
        familyBranch([['julia', 'Lorena anyja'], [null, 'Neve nem ismert', 'Julia férje']], {
          relation: 'Házastársak',
          childLabel: 'Julia ismert gyermeke',
          children: [
            familyBranch([['lorena', 'A Főnixkirálynő', 'Lorena Heart'], ['redflower', 'Lorena férje']], {relation: 'Házastársak'})
          ]
        }),
        familyBranch([['karty', 'Lorena nővére'], ['lorena', 'Karty húga', 'Lorena Heart']], {relation: 'Nővérek'})
      ]},
      {title: 'Lavos korábbi főnixkirálynői', branches: [
        familyBranch([[null, 'Lavos alapítója', 'Lisa Heart']], {
          children: [familyBranch([[null, 'Lisa lánya', 'Siva Heart']])]
        }),
        familyBranch([[null, 'Lorena nagyanyja, 2142-ig uralkodott', 'Alisandra Heart']])
      ], note: 'A főnixtűz a Heart család női ágán öröklődik. Lisa és a későbbi királynők között a teljes leszármazási sor nem ismert.'}
    ],
    sources: ['prologus', 'lorena', 'lorena2', 'lorena3'],
    chronicle: true,
    books: ['Forthura 2026 · Lorena fejezetei', 'Forthura világa · Lavos kialakulása és Volis Lurthea kora']
  },
  {
    id: 'thodor', name: 'Thodor-ház', place: 'Sagar',
    sections: [
      {title: 'Rod családja', branches: [
        familyBranch([['ivan', 'Rod bátyja'], ['rod', 'Ivan öccse']], {relation: 'Fivérek'}),
        familyBranch([['rod', 'A Háború Mestere'], ['rodwife', 'Rod felesége']], {
          relation: 'Házastársak',
          children: [
            familyBranch([['holden', 'Rod és Olga fia']]),
            familyBranch([['julianna', 'Rod és Olga lánya', 'Julianna (Johanna) Thodor']])
          ]
        })
      ], note: 'A korábbi korszakban Leila Thodor Danzoo Valkűr felesége volt. Leila és Rod ága között a leszármazási lánc nem ismert.'}
    ],
    related: ['valkur'],
    sources: ['rod', 'rod2', 'lilly4', 'rod6'],
    books: ['Forthura 2026 · Rod és Johanna']
  },
  {
    id: 'fosterlick', name: 'Fosterlick-ház', place: 'Soras · Égtorony',
    sections: [
      {title: 'A Saskirály családja', branches: [
        familyBranch([['rohan', 'Soras királya'], ['selena', 'Rohan néhai felesége']], {
          relation: 'Házastársak',
          childLabel: 'Rohan ismert gyermekei',
          children: [
            familyBranch([['daron', 'Rohan legidősebb fia'], [null, 'Neve nem ismert', 'Daron felesége']], {relation: 'Házastársak'}),
            familyBranch([['pier', 'Rohan fia']], {children: [familyBranch([[null, 'Nevük nem ismert', 'Pier három gyermeke']])]}),
            familyBranch([['noel', 'Rohan fia']]),
            familyBranch([['peris', 'Rohan házasságon kívül született fia']]),
            familyBranch([['flora', 'Rohan lánya']])
          ]
        })
      ], note: 'Selena Perist sajátjaként szerette.'},
      {title: 'A Véres Kapu kora', branches: [
        familyBranch([['udor', 'Udor a Fosterlick-ház ismert őse']])
      ], note: 'Udor és Rohan között a nemzedékek sora nem ismert.'}
    ],
    sources: ['rod', 'prixy3', 'rod2', 'prixy4', 'thoros5', 'prixy7'],
    books: ['Forthura 2026 · Prixy sorasi látogatása']
  },
  {
    id: 'florento', name: 'Florento-ház', place: 'Ezüst Város',
    sections: [
      {title: 'Az Ezüst Rend Főházának családja', branches: [
        familyBranch([['florentos', 'Nevük nem ismert']], {
          children: [
            familyBranch([['ahel', 'Prixy bátyja']]),
            familyBranch([['prixy', 'Ahel húga']])
          ]
        })
      ], note: 'A három vén négy Florento-utód közül választott. A történet Prixyt és Ahelt nevezi meg, a másik két utód pontos rokonsági foka nem ismert.'}
    ],
    sources: ['prixy', 'prixy3'],
    books: ['Forthura 2026 · Prixy és Ahel']
  },
  {
    id: 'dandarion', name: 'Dandarion-ház', place: 'Ashay',
    sections: [
      {title: 'Lord Dén családja', branches: [
        familyBranch([['den', 'Ashay ura']], {
          children: [
            familyBranch([['ered', 'Idősebb fiú']]),
            familyBranch([['ashlord', 'Kisebbik fiú · keresztneve nem ismert']])
          ]
        })
      ]}
    ],
    sources: ['lilly2', 'rod4', 'thoros5'],
    books: ['Forthura 2026 · Thoros Ashayban']
  },
  {
    id: 'valkur', name: 'Valkűr-ház', place: 'Limpia · egykori uralkodóház',
    sections: [
      {title: 'Johannától Hidasig', branches: [
        familyBranch([namedRelative('Johanna Valkűr', 'A páncélos királynő'), namedRelative('A Thodor-házból származó férje')], {
          relation: 'Házastársak',
          children: [
            familyBranch([['oldking', 'Johanna legidősebb fia'], ['leila', 'Danzoo Valkűr felesége']], {
              relation: 'Házastársak',
              children: [
                familyBranch([namedRelative('Négy idősebb lány')]),
                familyBranch([namedRelative('Jahris Valkűr', 'A legfiatalabb fiú és trónörökös')], {
                  children: [
                    familyBranch([namedRelative('Hideran Valkűr')], {
                      children: [familyBranch([namedRelative('II. Sinarsa Valkűr')], {
                        children: [familyBranch([namedRelative('Hidas Valkűr')])]
                      })]
                    }),
                    familyBranch([namedRelative('Hideran névtelen fivére')])
                  ]
                })
              ]
            }),
            familyBranch([namedRelative('Johanna két további fia')])
          ]
        })
      ]},
      {title: 'A kezdetek és az örökösödési háború', branches: [
        familyBranch([namedRelative('Dioparta Valkűr')], {children: [familyBranch([namedRelative('II. Ranekton Valkűr', 'Dioparta házasságon kívül született fia')])]}),
        familyBranch([namedRelative('III. Ranekton Valkűr'), namedRelative('Zodiac Valkűr'), namedRelative('Rhineris Valkűr')], {relation: 'Testvérek'}),
        familyBranch([namedRelative('Rhineris Valkűr')], {
          children: [
            familyBranch([namedRelative('Torus Valkűr'), namedRelative('A Braveford-ház lánya')], {relation: 'Házastársak'}),
            familyBranch([namedRelative('Federic Valkűr')], {
              children: [familyBranch([namedRelative('II. Federic Valkűr', 'Federic vér szerinti fia'), namedRelative('A Fákhegyi-ház festője')], {
                relation: 'Házastársak',
                children: [familyBranch([namedRelative('Johanna Valkűr')]), familyBranch([namedRelative('Rhoneris Valkűr')])]
              })]
            }),
            familyBranch([namedRelative('Loanna Valkűr')])
          ]
        })
      ], note: 'A világtörténet szerint II. Federic édesanyja Torus felesége volt, vér szerinti apja pedig Torus testvére, Federic.'},
      {title: 'A sötét kor és az aranykor', branches: [
        familyBranch([['sierra', 'A gyermek királynő'], ['horthy', 'Sierra rokona és régense']], {relation: 'Pontosan nem megnevezett rokonság'}),
        familyBranch([namedRelative('Fodor Valkűr')], {children: [
          familyBranch([namedRelative('Rod Valkűr')]),
          familyBranch([namedRelative('Hamza Valkűr')]),
          familyBranch([namedRelative('Robert Valkűr')])
        ]}),
        familyBranch([namedRelative('Oberion Valkűr')], {children: [
          familyBranch([namedRelative('Mangus Valkűr', 'Oberion legidősebb fia')], {children: [
            familyBranch([namedRelative('II. Oberion Valkűr')], {children: [
              familyBranch([namedRelative('Valtiel Valkűr'), namedRelative('Valtiel névtelen felesége')], {
                relation: 'Házastársak',
                children: [
                  familyBranch([namedRelative('Két névtelen ikerfiú')]),
                  familyBranch([namedRelative('Samantha Valkűr')], {children: [
                    familyBranch([['rebeka', 'Samantha legidősebb lánya'], ['benjamin', 'Rebeka férje és Holdja']], {
                      relation: 'Házastársak',
                      children: [familyBranch([namedRelative('Xaradir Valkűr', 'Rebeka legidősebb fia')], {
                        children: [familyBranch([['oberion3', 'Xaradir fia'], namedRelative('Oberion névtelen felesége')], {relation: 'Házastársak'})]
                      })]
                    })
                  ]})
                ]
              }),
              familyBranch([namedRelative('Giodon Valkűr', 'Valtiel öccse és Samantha Holdja')])
            ]})
          ]})
        ]})
      ], note: 'Fodor négy házasságából születtek gyermekek. A világtörténet itt a megnevezett fiúkat emeli ki.'},
      {title: 'Az utolsó Valkűr-ágak', branches: [
        familyBranch([namedRelative('Anadeon Valkűr')], {children: [
          familyBranch([namedRelative('Ishara Valkűr', 'Anadeon egyetlen gyermeke')], {children: [
            familyBranch([namedRelative('II. Xaradir Valkűr'), namedRelative('Lilliana Lurthea')], {relation: 'Házastársak'})
          ]})
        ]}),
        familyBranch([namedRelative('Madrus Lurthea'), namedRelative('Lilliana Lurthea')], {relation: 'Testvérek'}),
        familyBranch([namedRelative('Madrus Lurthea')], {children: [
          familyBranch([namedRelative('Tiana Lurthea'), namedRelative('Baldir Valkűr')], {relation: 'Házastársak'})
        ]}),
        familyBranch([namedRelative('Jirsha Valkűr'), namedRelative('Oriena Lurthea')], {
          relation: 'Házastársak',
          children: [
            familyBranch([namedRelative('Két halva született gyermek')]),
            familyBranch([namedRelative('Horus Valkűr', 'Az utolsó Valkűr király'), namedRelative('Annabella Maria Lurthea')], {
              relation: 'Házastársak', children: [familyBranch([namedRelative('Négy Lurthea vezetéknevű lány')])]
            })
          ]
        })
      ], note: 'Az utódlás sorrendje több helyen ismert. A családfa a kimondott vérségi és házastársi kapcsolatokat követi.'}
    ],
    related: ['lurthea', 'thodor'],
    sources: ['danzoo', 'lilly2', 'lilly4', 'rod3'],
    books: ['Forthura világa · Örökösödési háború, Béke kora, Kegyetlen uralkodók kora, Az utolsó Valkűrök']
  },
  {
    id: 'szarvko', name: 'Serman-ház és Lilly', place: 'Szarvkő',
    sections: [
      {title: 'A Serman család', branches: [
        familyBranch([['otis', 'Szarvkő királya']], {
          children: [
            familyBranch([['sebastian', 'Otis fia'], ['lilly', 'Sebastian felesége']], {relation: 'Házastársak'}),
            familyBranch([['colt', 'Sebastian fivére']])
          ]
        })
      ]},
      {title: 'Lilly származása és házasságai', branches: [
        familyBranch([['parents', 'Szarvkői gazdálkodók']], {
          children: [familyBranch([['lilly', 'A gazdálkodók lánya']])]
        }),
        familyBranch([['lilly'], ['pirate', 'Lilly második férje', 'Flint']], {relation: 'Korábbi házasság'}),
        familyBranch([['lilly'], ['mangus', 'Lilly harmadik férje']], {relation: 'Házastársak'})
      ], note: 'Lilly és Mangus három lánya a Lurthea-ház völgyi ágán látható.'}
    ],
    related: ['lurthea'],
    sources: ['lilly', 'lilly2', 'lilly3', 'lilly4', 'lilly5']
  },
  {
    id: 'iceberg', name: 'Iceberg-ház', place: 'Frosta',
    sections: [{title: 'A vérszerződés kora', branches: [
      familyBranch([['richard', 'Frosta jégkirálya']], {
        childLabel: 'A szerződésben szereplő lánya',
        children: [familyBranch([[null, 'Richard lánya', 'Lívia Iceberg'], ['foribius', 'Lívia férje']], {
          relation: 'Házastársak',
          children: [
            familyBranch([[null, 'Limpia későbbi királya', 'Torus Lurthea']]),
            familyBranch([[null, 'Nevük nincs megadva', 'Lívia és Foribius további két fia']])
          ]
        })]
      })
    ], note: 'Richard és Foribius Lurthea vérszerződése előírta, hogy Limpia trónörökösei Frostából házasodjanak.'}],
    related: ['lurthea'],
    sources: ['danzoo3'],
    books: ['Forthura világa · Foribius és Torus Lurthea']
  },
  {
    id: 'blaze', name: 'Blaze-ház', place: 'Lavos',
    sections: [{title: 'Solon családja', branches: [
      familyBranch([['solon', 'A sárkánymágia örököse'], [null, 'Neve nem ismert', 'Solon felesége']], {
        relation: 'Házastársak',
        children: [familyBranch([['blazeson', 'A sárkánymágia tanulója']])]
      })
    ]}],
    sources: ['lorena2', 'marco2']
  },
  {
    id: 'nag', name: 'Nag család', place: 'Lavos',
    sections: [{title: 'Dorothy családja', branches: [
      familyBranch([[null, 'Neve nem ismert', 'Dorothy apja'], [null, 'A felszínről mesélt a lányának', 'Dorothy anyja']], {
        children: [familyBranch([['dorothy', 'A legfiatalabb helytartó']])]
      })
    ]}],
    sources: ['lorena2']
  },
  {
    id: 'arkanoria', name: 'Arkanória uralkodócsaládja', place: 'Arkanória',
    sections: [{title: 'Zikka és Zakura', branches: [
      familyBranch([[null, 'Arkanória egykori ura', 'Titán']], {
        children: [
          familyBranch([[null, 'Titán fia és utóda a világtörténet szerint', 'Lord Zork']])
        ]
      }),
      familyBranch([[null, 'Arkanória egykori ura', 'Zikka apja']], {
        children: [familyBranch([['zakura', 'Zikka nővére']]), familyBranch([['zikka', 'Arkanória hercege']])]
      })
    ], note: 'Az Excel Zorkot nevezi meg Zakura és Zikka apjaként. A jelenlegi történet csak az apa korábbi uralmát mondja ki.'}],
    sources: ['lorena', 'lorena2'],
    books: ['Forthura világa · Volis Lurthea kora', 'Forthura 2026 · Lorena találkozása Zikkával']
  },
  {
    id: 'colt', name: 'Gidion Colt családja', place: 'Limpia',
    sections: [{title: 'Az építészet mesterének családja', branches: [
      familyBranch([['gidion', 'Az építészet mestere'], ['gidionwife', 'Gidion félnefilin felesége']], {relation: 'Házastársak'})
    ]}],
    sources: ['rod2', 'thoros6']
  },
  {
    id: 'fjord', name: 'Fjord család', place: 'Aqraba',
    sections: [{title: 'A cápakirály családja', branches: [
      familyBranch([namedRelative('Walter Forjd', 'Aqraba királya'), namedRelative('Walter első felesége')], {
        relation: 'Első házasság',
        children: [familyBranch([namedRelative('Walter első lánya', 'A nevét a világtörténet nem közli')])]
      }),
      familyBranch([namedRelative('Walter Forjd'), namedRelative('Walter második felesége', 'A gyermek utód helyett kormányzott')], {
        relation: 'Második házasság',
        children: [familyBranch([namedRelative('Walter második lánya', 'Aqraba örököse')])]
      })
    ], note: 'A világtörténet Forjd, a korábbi karaktertáblázat Fjord alakban írja a családnevet.'}],
    books: ['Forthura világa · Aqraba bukása és Seneca halála']
  }
];

function setupFamilyTrees({base, profiles, portraitPath, openProfile, issueLinks, issueLabel}) {
  const picker = document.querySelector('#family-picker');
  const panel = document.querySelector('#family-tree');
  const availableTrees = [...familyTrees, ...familyRecords.families];
  const houses = new Map(availableTrees.map(house => [house.id, house]));
  const chapters = new Map(issueLinks.map((link, index) => [link.hash.split('/')[1], index]));
  const familyLink = house => `<a href="${base}/${house.id}">${house.name}</a>`;
  const artwork = {
    lurthea: ['wreath', 'uther'], volumber: ['winter', 'ginerva'], heart: ['phoenix', 'lorena'],
    thodor: ['storm', 'rod'], fosterlick: ['eagle', 'rohan'], florento: ['silver', 'prixy'],
    dandarion: ['green', 'den'], valkur: ['wreath', 'oldking'], szarvko: ['stag', 'otis'],
    iceberg: ['ice', 'richard'], blaze: ['dragon', 'solon'], nag: ['phoenix', 'dorothy'],
    arkanoria: ['cyber', 'zikka'], colt: ['smith', 'gidion'], jojokin: ['jewel'],
    ling: ['cyber'], deadport: ['port'], olis: ['phoenix', 'marco'], xiasondos: ['phoenix', 'jaffar'],
    xiadosos: ['oasis'], mund: ['storm', 'gunther'], arandua: ['grove'], lou: ['wreath'],
    fjord: ['sea'], orthea: ['wreath', 'berington'], havaseso: ['frost', 'sirsi']
  };
  const minZoom = 80;
  const maxZoom = 200;
  let zoom = 100;

  const options = families => families.map(house => `<option value="${house.id}">${house.name}</option>`).join('');
  picker.innerHTML = `<optgroup label="Kézirat, világtörténet és képregény">${options(familyTrees)}</optgroup>
    <optgroup label="Korábbi karaktertáblázat">${options(familyRecords.families)}</optgroup>`;
  picker.addEventListener('change', () => { location.hash = `${base}/${picker.value}`; });

  function member([id, detail, name]) {
    const profile = profiles.get(id);
    const label = name ?? profile[2];
    const role = detail ?? profile?.[3];
    const portrait = profile
      ? `<img class="family-avatar" src="${portraitPath(id, 0)}" alt="" width="84" height="84" loading="lazy">`
      : '<span class="family-avatar family-unknown" aria-hidden="true">◇</span>';
    const content = `${portrait}<span><strong>${label}</strong>${role ? `<small>${role}</small>` : ''}</span>`;
    return profile
      ? `<button class="family-person" type="button" data-profile="${id}">${content}</button>`
      : `<div class="family-person">${content}</div>`;
  }

  function renderBranches(branches) {
    return `<ul class="family-branches" role="list">${branches.map(branch => `
      <li>
        <div class="family-junction">
          ${branch.relation ? `<p class="family-relation">${branch.relation}</p>` : ''}
          <div class="family-members">${branch.people.map(member).join('')}</div>
        </div>
        ${branch.children ? `<div class="family-descendants">
          <p class="family-child-label">${branch.childLabel}</p>
          ${renderBranches(branch.children)}
        </div>` : ''}
      </li>`).join('')}</ul>`;
  }

  function renderSection({title, branches, note}) {
    return `<section class="family-section">
      <h3>${title}</h3>
      ${renderBranches(branches)}
      ${note ? `<p class="family-note">${note}</p>` : ''}
    </section>`;
  }

  function sourceLink(slug) {
    const index = chapters.get(slug);
    return `<a href="${issueLinks[index].hash}">${issueLabel(index)}</a>`;
  }

  function setZoom(value) {
    zoom = Math.max(minZoom, Math.min(maxZoom, value));
    panel.querySelector('.family-canvas').style.setProperty('--family-zoom', zoom / 100);
    panel.querySelector('[data-zoom="reset"]').textContent = `${zoom}%`;
    panel.querySelector('[data-zoom="out"]').disabled = zoom === minZoom;
    panel.querySelector('[data-zoom="in"]').disabled = zoom === maxZoom;
  }

  function updateFullscreenLabel() {
    const button = panel.querySelector('[data-zoom="full"]');
    if (!button) return;
    const active = document.fullscreenElement?.id === 'family-viewer';
    const title = active ? 'Kilépés a teljes képernyőről' : 'Teljes képernyő';
    button.innerHTML = icon(active ? 'small' : 'full');
    button.setAttribute('aria-label', title);
    button.title = title;
  }

  document.addEventListener('fullscreenchange', updateFullscreenLabel);
  panel.addEventListener('click', event => {
    const card = event.target.closest('button[data-profile]');
    if (card) openProfile(card.dataset.profile, {name: card.querySelector('strong').textContent});
    const action = event.target.closest('[data-zoom]')?.dataset.zoom;
    if (action === 'in') setZoom(zoom + 20);
    if (action === 'out') setZoom(zoom - 20);
    if (action === 'reset') setZoom(100);
    if (action === 'full') {
      const viewer = panel.querySelector('#family-viewer');
      const operation = document.fullscreenElement === viewer ? document.exitFullscreen() : viewer.requestFullscreen();
      operation.catch(() => { panel.querySelector('.family-view-status').textContent = 'A teljes képernyő most nem érhető el.'; });
    }
  });

  return function renderFamilyTree(id) {
    const house = houses.get(id) ?? familyTrees[0];
    picker.value = house.id;
    if (panel.dataset.family === house.id) return;
    panel.dataset.family = house.id;
    const [crest, hero] = artwork[house.id];
    const previousRecord = familyRecords.variants[house.id];
    const workbookSource = rows => `<p class="family-source">karakterek.xlsx · Characters · ${rows}</p>`;
    panel.innerHTML = `
      <div class="family-hero">
        ${hero ? `<img class="family-hero-art" src="${portraitPath(hero, 0)}" alt="">` : ''}
        <div class="family-heading">
          <img class="family-crest" src="crests/${crest}.svg?v=3" alt="" width="78" height="92">
          <div><p>${house.place}</p><h2>${house.name}</h2>
          ${house.rows ? '<span class="family-record-label">Korábbi karaktertáblázat</span>' : ''}</div>
        </div>
      </div>
      <div id="family-viewer">
        <div class="family-toolbar">
          <div class="family-zoom" role="group" aria-label="Családfa nagyítása">
            <button type="button" data-zoom="out" aria-label="Kicsinyítés" title="Kicsinyítés">${icon('minus')}</button>
            <button type="button" data-zoom="reset" title="Alapméret visszaállítása">100%</button>
            <button type="button" data-zoom="in" aria-label="Nagyítás" title="Nagyítás">${icon('plus')}</button>
          </div>
          <span class="family-view-status" role="status"></span>
          ${document.fullscreenEnabled ? '<button type="button" data-zoom="full"></button>' : ''}
        </div>
        <div class="family-viewport" tabindex="0" role="region" aria-label="Görgethető családfa">
          <div class="family-canvas">
            <div class="family-sections${house.rows ? ' family-archived' : ''}">
              ${house.sections ? house.sections.map(renderSection).join('') : renderSection({title: 'Rokonság a karaktertáblázat szerint', ...house})}
            </div>
            ${previousRecord ? `<details class="family-record">
              <summary>Korábbi karaktertáblázat</summary>
              <div class="family-archived">
                ${renderSection({title: 'Rokonság a karaktertáblázat szerint', ...previousRecord})}
                ${workbookSource(previousRecord.rows)}
              </div>
            </details>` : ''}
            ${house.rows ? workbookSource(house.rows) : ''}
          </div>
        </div>
      </div>
      <div class="family-references">
        ${house.related ? `<div><h3>Kapcsolódó családfák</h3>${house.related.map(id => familyLink(houses.get(id))).join('')}</div>` : ''}
        ${house.sources || house.books ? `<div><h3>Források</h3>
          ${house.sources?.map(sourceLink).join('') ?? ''}
          ${house.chronicle ? '<a href="#kronika">Krónika</a>' : ''}
          ${house.books?.map(book => `<p class="family-source">${book}</p>`).join('') ?? ''}
        </div>` : ''}
      </div>`;
    setZoom(zoom);
    updateFullscreenLabel();
  };
}
