
export const OPENINGS = [
  {
    id: 'vienna',
    name: 'Vienna Game',
    color: 'white',
    firstMoves: '1.e4 e5 2.Nc3',
    description:
      'The Vienna Game (1.e4 e5 2.Nc3) is a flexible fighting opening. White develops the queenside knight first, keeps the f-pawn free for a later f2-f4 thrust, and avoids the heavily analysed Ruy Lopez and Italian structures.',
    tree: {
      san: 'e4',
      note: 'The king\'s pawn opening: White fights for the centre, opens lines for the queen and king\'s bishop, and prepares quick development.',
      eval: 0.3,
      arrows: [['e2', 'e4']],
      children: [
        {
          san: 'e5',
          note: 'Black mirrors in the centre, the most classical and sound reply. Now White chooses the Vienna instead of the automatic 2.Nf3.',
          eval: 0.3,
          children: [
            {
              san: 'Nc3',
              note: 'The Vienna Game. White develops with tempo-free flexibility: the knight controls d5 and e4, does not block the f-pawn, and Black must already decide how to meet the f4/f3/Bc4 setups. Unlike 2.Nf3, White cannot be pinned by ...Bb4 ideas and keeps options open.',
              eval: 0.2,
              arrows: [['b1', 'c3']],
              children: [
                {
                  san: 'Nf6',
                  lineName: '2...Nf6 — the main reply',
                  note: 'The main line. Black attacks e4 and develops. White now chooses between the sharp Vienna Gambit (3.f4), the positional 3.Bc4 and the fianchetto Mieses line 3.g3.',
                  eval: 0.2,
                  children: [
                    {
                      san: 'f4',
                      lineName: 'Vienna Gambit (3.f4)',
                      note: 'The Vienna Gambit — White\'s most ambitious try. Like a King\'s Gambit but with Nc3 already played, White sacrifices the f-pawn to rip open the f-file and build a broad centre. Black\'s best answer is the counterstrike 3...d5.',
                      eval: 0.2,
                      arrows: [['f2', 'f4']],
                      children: [
                        {
                          san: 'd5',
                          note: 'The correct response, championed in all modern Vienna literature: Black strikes back in the centre instead of grabbing pawns. Taking on f4 is a mistake (see the 3...exf4 line).',
                          eval: 0.0,
                          arrows: [['d7', 'd5']],
                          children: [
                            {
                              san: 'fxe5',
                              note: 'Practically forced — otherwise Black simply takes on e4 or f4 with a great centre. White wins a pawn structure battle but cedes Black active piece play.',
                              eval: 0.0,
                              children: [
                                {
                                  san: 'Nxe4',
                                  note: 'Black centralises the knight with tempo. White must now choose how to complete development; the modern main line is 5.Nf3, simply developing.',
                                  eval: 0.0,
                                  children: [
                                    {
                                      san: 'Nf3',
                                      note: 'The main line and the recommendation of most modern Vienna resources. White develops, protects nothing yet but prepares d2-d4 to cement the centre. Old lines with 5.Qf3 or 5.d3 are inferior (see sidelines).',
                                      eval: 0.1,
                                      children: [
                                        {
                                          san: 'Be7',
                                          lineName: 'Vienna Gambit main line: 5...Be7',
                                          note: 'The solid main line — Black develops, avoids pins, and prepares to castle. White now builds the centre with d4.',
                                          eval: 0.1,
                                          children: [
                                            {
                                              san: 'd4',
                                              note: 'White erects the pawn centre. The e5-pawn cramps Black, but Black will attack it with ...f6 or ...c5. This tension defines the middlegame.',
                                              eval: 0.1,
                                              arrows: [['d2', 'd4']],
                                              children: [
                                                {
                                                  san: 'O-O',
                                                  note: 'Black castles into safety before opening the position — essential, because lines are about to open.',
                                                  eval: 0.1,
                                                  children: [
                                                    {
                                                      san: 'Bd3',
                                                      note: 'The most natural square: the bishop eyes h7, supports e4 ideas and prepares castling. White\'s attacking setup is Bd3, O-O, Qe1–h4 in some lines.',
                                                      eval: 0.2,
                                                      children: [
                                                        {
                                                          san: 'f5',
                                                          note: 'Black strikes the e5-pawn before White consolidates. Challenging the advanced pawn is the correct plan — passive play leaves White with a lasting space advantage.',
                                                          eval: 0.2,
                                                          children: [
                                                            {
                                                              san: 'exf6',
                                                              note: 'En passant is best — keeping the pawn on e5 would let Black win it with ...Nec6/...Bg4 pressure anyway. White opens the e-file and accepts isolated-pawn play.',
                                                              eval: 0.1,
                                                              children: [
                                                                {
                                                                  san: 'Bxf6',
                                                                  note: 'Black recaptures and has fully equalised: active pieces, no weaknesses. White still has the freer game and must play energetically with O-O, Qe1/Qe2 and pressure on the e-file. Theory considers the position roughly level but both sides have play.',
                                                                  eval: 0.1,
                                                                  children: [],
                                                                },
                                                              ],
                                                            },
                                                          ],
                                                        },
                                                        {
                                                          san: 'c5',
                                                          lineName: 'Gambit main line: 7...c5 counterplay',
                                                          note: 'The modern alternative — Black attacks the d4/e5 chain at its base immediately. White should maintain the tension and castle.',
                                                          eval: 0.1,
                                                          children: [
                                                            {
                                                              san: 'O-O',
                                                              note: 'White castles and keeps the central tension. After ...cxd4 cxd4 Nc6, White plays Be3/Nbd2 ideas with a small pull thanks to the space advantage, but Black\'s piece pressure on the centre gives full counterplay.',
                                                              eval: 0.1,
                                                              children: [],
                                                            },
                                                          ],
                                                        },
                                                      ],
                                                    },
                                                  ],
                                                },
                                              ],
                                            },
                                          ],
                                        },
                                        {
                                          san: 'Bc5',
                                          lineName: 'Gambit: the greedy 5...Bc5?!',
                                          note: 'Natural but inaccurate — the bishop is exposed and White can set serious problems with 6.Qe2!, pinning the e4-knight to the king along the e-file.',
                                          eval: 0.4,
                                          children: [
                                            {
                                              san: 'Qe2',
                                              note: 'The key move and the reason 5...Bc5 is risky. The knight on e4 is pinned in effect: Black must defend it, and ...Nxc3?? loses to Qxe5+ picking up the loose pieces and destroying Black\'s king position.',
                                              eval: 0.5,
                                              arrows: [['d1', 'e2'], ['e2', 'e4']],
                                              children: [
                                                {
                                                  san: 'Bf2+',
                                                  note: 'A typical tactical shot Black tries — but it only looks scary.',
                                                  eval: 0.8,
                                                  children: [
                                                    {
                                                      san: 'Kd1',
                                                      note: 'Calmly stepping aside. Black\'s pieces are hanging in the centre, the e4-knight is still pinned, and White will win material back with interest after Qxe4 or d3. This is exactly the kind of position the Vienna Gambit aims for: Black has a pawn, White has everything else.',
                                                      eval: 0.8,
                                                      children: [],
                                                    },
                                                  ],
                                                },
                                                {
                                                  san: 'Nc6',
                                                  lineName: 'Gambit: 6...Nc6 defence',
                                                  note: 'Black defends the knight sensibly. White continues d3, challenging the knight and forcing Black to decide.',
                                                  eval: 0.4,
                                                  children: [
                                                    {
                                                      san: 'd3',
                                                      note: 'White kicks the knight. After ...Nxc3 bxc3 Black\'s dark-squared bishop is misplaced on c5 and White has the bishop pair, the centre and easy development — a clear Vienna Gambit success.',
                                                      eval: 0.5,
                                                      children: [],
                                                    },
                                                  ],
                                                },
                                              ],
                                            },
                                          ],
                                        },
                                        {
                                          san: 'Nc6',
                                          lineName: 'Gambit: 5...Nc6 development',
                                          note: 'Solid development. White continues in main-line fashion with d4; Black will chip at the centre with ...Bc5/...Bg4/...f6.',
                                          eval: 0.2,
                                          children: [
                                            {
                                              san: 'd4',
                                              note: 'White takes space. Black should not capture en passant passively; after ...Bb4 or ...Be7 followed by ...f6, the game resembles the main line where White\'s centre is both a strength and a target.',
                                              eval: 0.2,
                                              children: [],
                                            },
                                          ],
                                        },
                                      ],
                                    },
                                    {
                                      san: 'Qf3',
                                      lineName: 'Gambit sideline: 5.Qf3?!',
                                      note: 'The old romantic line, but inaccurate — the queen is exposed and Black defends comfortably while gaining time on it.',
                                      eval: -0.1,
                                      children: [
                                        {
                                          san: 'Nc6',
                                          note: 'Simple and strong: Black defends the knight, develops, and prepares ...Bc5/...d4 ideas. White\'s queen on f3 blocks the natural Nf3 development and Black is already at least equal — the reason modern theory prefers 5.Nf3.',
                                          eval: -0.2,
                                          children: [],
                                        },
                                      ],
                                    },
                                    {
                                      san: 'd3',
                                      lineName: 'Gambit sideline: 5.d3?!',
                                      note: 'Challenging the knight immediately looks logical but fails to a central counterblow.',
                                      eval: -0.2,
                                      children: [
                                        {
                                          san: 'Nxc3',
                                          note: 'Black gives up the knight for structural damage.',
                                          eval: -0.2,
                                          children: [
                                            {
                                              san: 'bxc3',
                                              note: 'White accepts doubled c-pawns hoping the centre compensates...',
                                              eval: -0.2,
                                              children: [
                                                {
                                                  san: 'd4',
                                                  note: '...but this pawn sacrifice blow (the point of the whole line) wrecks White\'s centre. After exd6/ep or e6 ideas, Black activates everything while White\'s pawns crumble. A famous theoretical antidote — never allow it.',
                                                  eval: -0.4,
                                                  arrows: [['d5', 'd4']],
                                                  children: [],
                                                },
                                              ],
                                            },
                                          ],
                                        },
                                      ],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          san: 'exf4',
                          lineName: 'Gambit Accepted: 3...exf4?',
                          note: 'Accepting the gambit is exactly what White wants — unlike in the King\'s Gambit, the knight on c3 gives White extra central control.',
                          eval: 0.5,
                          children: [
                            {
                              san: 'e5',
                              note: 'The key resource that makes the Vienna Gambit sound: the f6-knight is kicked and has no good square. Black cannot hold both the f4-pawn and decent development.',
                              eval: 0.5,
                              arrows: [['e4', 'e5']],
                              children: [
                                {
                                  san: 'Ng8',
                                  note: 'A humiliating retreat, but the alternatives lose material (the knight has no other safe squares).',
                                  eval: 0.7,
                                  children: [
                                    {
                                      san: 'd4',
                                      note: 'White dominates the centre completely. Nf3, Bxf4, Bd3 and O-O follow with a crushing space advantage while Black\'s entire kingside is still on its starting squares. This is why theory long ago condemned 3...exf4.',
                                      eval: 0.8,
                                      children: [],
                                    },
                                  ],
                                },
                                {
                                  san: 'd5',
                                  lineName: 'Gambit Accepted: counter with 4...d5',
                                  note: 'Black\'s only active try — sacrificing back immediately to free the pieces.',
                                  eval: 0.4,
                                  children: [
                                    {
                                      san: 'exf6',
                                      note: 'White accepts and opens lines. After ...Nxf6 d4, White simply develops with Nf3, Bxf4, Bd3 and castling, with a safe extra central presence. Black has no compensation for the shattered structure and White keeps a stable edge.',
                                      eval: 0.5,
                                      children: [],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          san: 'd6',
                          lineName: 'Gambit declined: 3...d6',
                          note: 'Solid but passive — Black defends e5 and cedes White a free hand in the centre.',
                          eval: 0.4,
                          children: [
                            {
                              san: 'Nf3',
                              note: 'White simply develops. The plan is fxe5, d4, Bc4/Bb5 and rapid castling. Black\'s passive setup gives White exactly the kind of small but lasting edge the Vienna is designed for, with zero risk.',
                              eval: 0.4,
                              children: [],
                            },
                          ],
                        },
                        {
                          san: 'Nc6',
                          lineName: 'Gambit declined: 3...Nc6',
                          note: 'Black develops and keeps the tension, but the knight will be exposed after the centre opens.',
                          eval: 0.3,
                          children: [
                            {
                              san: 'fxe5',
                              note: 'White takes and forces a decision: the knight must move again or Black accepts a wrecked structure.',
                              eval: 0.3,
                              children: [
                                {
                                  san: 'Nxe5',
                                  note: 'The knight hops in, but it is loose.',
                                  eval: 0.3,
                                  children: [
                                    {
                                      san: 'd4',
                                      note: 'Blowing open the centre with tempo — the knight must move again and White builds the ideal pawn centre with Nf3 and Bd3 to follow. Black\'s loss of time tells.',
                                      eval: 0.5,
                                      arrows: [['d2', 'd4']],
                                      children: [],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                    {
                      san: 'Bc4',
                      lineName: 'Vienna Game proper (3.Bc4)',
                      note: 'The classical Vienna development — White eyes f7 and prepares a slow, dangerous attacking setup with d3, f4, Nf3 and a kingside build-up. Black must know the one accurate equaliser.',
                      eval: 0.2,
                      arrows: [['f1', 'c4']],
                      children: [
                        {
                          san: 'Nxe4',
                          lineName: '3...Nxe4! — the equaliser',
                          note: 'The critical test, known since the 19th century: Black grabs the central pawn. White\'s only serious try is the sharp 4.Qh5 — everything else just gives Black easy equality.',
                          eval: 0.0,
                          children: [
                            {
                              san: 'Qh5',
                              note: 'The only move that fights for an advantage: White attacks f7 and the e4-knight simultaneously, forcing Black into one of the most chaotic lines in all of opening theory.',
                              eval: 0.1,
                              arrows: [['d1', 'h5']],
                              children: [
                                {
                                  san: 'Nd6',
                                  note: 'Forced but good — the knight defends f7 while retreating with tempo on the bishop.',
                                  eval: 0.1,
                                  children: [
                                    {
                                      san: 'Bb3',
                                      note: 'White keeps the bishop — taking on f7+ leads nowhere. Now Black chooses between the main-line chaos after 5...Nc6 and the quieter 5...Be7.',
                                      eval: 0.1,
                                      children: [
                                        {
                                          san: 'Nc6',
                                          lineName: 'The famous Nc6/Nb5 melee',
                                          note: 'The main line, leading to the wildest position in the Vienna. White\'s best try is the piece sacrifice 6.Nb5!?',
                                          eval: 0.0,
                                          children: [
                                            {
                                              san: 'Nb5',
                                              note: 'White threatens Nxc7+ and the knight on d6 — but Black has a precise defensive sequence worked out over a century of analysis.',
                                              eval: 0.0,
                                              children: [
                                                {
                                                  san: 'g6',
                                                  note: 'First, kick the queen. Black must be careful with move order — this whole line is a forced sequence.',
                                                  eval: 0.0,
                                                  children: [
                                                    {
                                                      san: 'Qf3',
                                                      note: 'The queen keeps hitting f7.',
                                                      eval: 0.0,
                                                      children: [
                                                        {
                                                          san: 'f5',
                                                          note: 'Black defends f7 with the f-pawn and simultaneously opens counterplay — the point of Black\'s setup.',
                                                          eval: 0.0,
                                                          children: [
                                                            {
                                                              san: 'Qd5',
                                                              note: 'White centralises with threats against c6 and the loose black pieces. It looks crushing, but...',
                                                              eval: 0.0,
                                                              children: [
                                                                {
                                                                  san: 'Qe7',
                                                                  note: '...Black calmly defends everything with the queen. Now White\'s knight raid begins — and this is where the fun starts.',
                                                                  eval: 0.0,
                                                                  children: [
                                                                    {
                                                                      san: 'Nxc7+',
                                                                      note: 'White grabs the exchange — the only consistent follow-up.',
                                                                      eval: 0.0,
                                                                      children: [
                                                                        {
                                                                          san: 'Kd8',
                                                                          note: 'The king steps up. Black cannot capture the knight yet because the c6-knight hangs, but Black doesn\'t need to.',
                                                                          eval: 0.0,
                                                                          children: [
                                                                            {
                                                                              san: 'Nxa8',
                                                                              note: 'White wins the rook — but the knight will never come out alive.',
                                                                              eval: -0.2,
                                                                              children: [
                                                                                {
                                                                                  san: 'b6',
                                                                                  note: 'The famous trapper\'s move! Black simply prepares ...Bb7 and the knight on a8 is caught in a cage. Analysis going back to the classic Vienna literature (and confirmed by modern engines) gives Black full compensation: White\'s knight is doomed, Black will be the exchange up in effect, and Black\'s central mass of pawns rolls forward. This line is the reason 3.Bc4 is considered harmless at high level — but at club level, you will win many games because opponents don\'t know a single move of it.',
                                                                                  eval: -0.2,
                                                                                  arrows: [['b7', 'b6'], ['c8', 'b7']],
                                                                                  children: [],
                                                                                },
                                                                              ],
                                                                            },
                                                                          ],
                                                                        },
                                                                      ],
                                                                    },
                                                                  ],
                                                                },
                                                              ],
                                                            },
                                                          ],
                                                        },
                                                      ],
                                                    },
                                                  ],
                                                },
                                              ],
                                            },
                                          ],
                                        },
                                        {
                                          san: 'Be7',
                                          lineName: 'Quiet defence: 5...Be7',
                                          note: 'The solid alternative — Black avoids the melee, develops, and prepares castling. White gets nothing.',
                                          eval: 0.0,
                                          children: [
                                            {
                                              san: 'Nf3',
                                              note: 'White develops; after ...Nc6 and ...O-O the position is level. Black\'s plan is ...Bf6/...Ne8–f6 rerouting or ...f5 counterplay. As White, look for a d4 break in one go, but objectively Black has equalised — which is why ambitious Vienna players prefer 3.f4 or use 3.Bc4 lines where Black does not know 3...Nxe4.',
                                              eval: 0.0,
                                              children: [],
                                            },
                                          ],
                                        },
                                      ],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              san: 'Nxe4',
                              lineName: '4.Nxe4 — no advantage',
                              note: 'White recaptures but gets nothing — the symmetrical centre after Black\'s next is dead equal.',
                              eval: 0.0,
                              children: [
                                {
                                  san: 'd5',
                                  note: 'Black strikes the centre and after the coming exchanges (Bxd5 Qxd5) reaches a completely level position with easy development. This is why 4.Qh5 is the only try.',
                                  eval: 0.0,
                                  children: [],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          san: 'Nc6',
                          lineName: '3...Nc6 — the attacking setup',
                          note: 'The most common reply at club level — and exactly what the Vienna player wants. White now builds the patented Vienna attacking formation.',
                          eval: 0.3,
                          children: [
                            {
                              san: 'd3',
                              note: 'Quiet and strong. White reinforces e4, opens the c1-bishop, and prepares f4. The Vienna is a system opening: d3, f4, Nf3, O-O (or even O-O-O in sharp lines) with a kingside pawn storm is the universal plan.',
                              eval: 0.3,
                              children: [
                                {
                                  san: 'Bc5',
                                  note: 'Black develops symmetrically — the most natural move in the position.',
                                  eval: 0.3,
                                  children: [
                                    {
                                      san: 'f4',
                                      note: 'The point of the whole opening! White expands on the kingside with the f-pawn, exactly like a delayed King\'s Gambit but with a solid centre behind it.',
                                      eval: 0.4,
                                      arrows: [['f2', 'f4']],
                                      children: [
                                        {
                                          san: 'd6',
                                          note: 'Black solidifies. Now White completes development and the attack plays itself.',
                                          eval: 0.4,
                                          children: [
                                            {
                                              san: 'Nf3',
                                              note: 'White develops and the setup is complete. The middlegame plan: castle short, then Qe1–g3/h4, f5 or fxe5 followed by Bg5, Nd5 and a full kingside assault. Black\'s counterplay on the queenside is slow. This structure is the bread and butter of Vienna players — learn it once, play it for life.',
                                              eval: 0.4,
                                              arrows: [['d1', 'e1'], ['c3', 'd5']],
                                              children: [],
                                            },
                                          ],
                                        },
                                        {
                                          san: 'exf4',
                                          lineName: 'Bc4 system: grabbing 5...exf4',
                                          note: 'Black grabs the f4-pawn — greedy, and exactly the kind of move the Vienna system punishes.',
                                          eval: 0.3,
                                          children: [
                                            {
                                              san: 'Nf3',
                                              note: 'White develops and simply ignores the pawn — after O-O the f-file is half-open against Black\'s king, the e5-square is available for a knight, and d4 can follow. Black\'s extra pawn on f4 is weak rather than strong. Then Bxf4 at the right moment restores material with the better position.',
                                              eval: 0.3,
                                              children: [],
                                            },
                                          ],
                                        },
                                      ],
                                    },
                                  ],
                                },
                                {
                                  san: 'Na5',
                                  lineName: 'Bc4 system: 4...Na5 chasing the bishop',
                                  note: 'Black spends a tempo to trade the dangerous c4-bishop — but loses time.',
                                  eval: 0.4,
                                  children: [
                                    {
                                      san: 'Nge2',
                                      note: 'White ignores the threat and develops! If ...Nxc4 dxc4 White opens the d-file for free and keeps all the pluses. The knight on a5 is also badly placed. Then f4 follows as usual with advantage.',
                                      eval: 0.4,
                                      children: [],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          san: 'Bc5',
                          lineName: '3...Bc5 sideline',
                          note: 'Black develops the bishop. Playable, but White reaches the system setup unchallenged.',
                          eval: 0.3,
                          children: [
                            {
                              san: 'd3',
                              note: 'Same recipe: d3, then f4, Nf3. Black\'s bishop on c5 can become a target for d4 or Na4 ideas later. White is comfortable.',
                              eval: 0.3,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                    {
                      san: 'g3',
                      lineName: 'Mieses Variation (3.g3)',
                      note: 'The Mieses — White fianchettoes and plays a positional, reversed-King\'s-Indian style game. Less sharp than 3.f4 but very hard for Black to play against without preparation.',
                      eval: 0.2,
                      arrows: [['g2', 'g3']],
                      children: [
                        {
                          san: 'd5',
                          lineName: 'Mieses: the principled 3...d5',
                          note: 'The critical reply — Black must strike in the centre before White consolidates the fianchetto.',
                          eval: 0.1,
                          children: [
                            {
                              san: 'exd5',
                              note: 'White takes — otherwise Black builds a broad centre for free.',
                              eval: 0.1,
                              children: [
                                {
                                  san: 'Nxd5',
                                  note: 'Black recaptures and centralises. White now develops the fianchetto with pressure.',
                                  eval: 0.1,
                                  children: [
                                    {
                                      san: 'Bg2',
                                      note: 'The bishop arrives on the long diagonal. White\'s entire strategy: pressure the centre from a distance, castle fast, then hit with d4 or f4 at the right moment.',
                                      eval: 0.1,
                                      arrows: [['g2', 'd5']],
                                      children: [
                                        {
                                          san: 'Nxc3',
                                          note: 'Black usually exchanges to blunt the diagonal, damaging White\'s structure but strengthening the centre.',
                                          eval: 0.1,
                                          children: [
                                            {
                                              san: 'bxc3',
                                              note: 'White recaptures toward the centre. The doubled c-pawns are not weak here — they control d4 and support a later c4 or d4 push. White follows with Ne2, O-O, Rb1 and pressure against b7 — the long diagonal becomes a real factor in every endgame. A small, safe edge and exactly the kind of positional squeeze Mieses players aim for.',
                                              eval: 0.2,
                                              children: [],
                                            },
                                          ],
                                        },
                                      ],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          san: 'Bc5',
                          lineName: 'Mieses: 3...Bc5 development',
                          note: 'Black develops and waits. White sticks to the system.',
                          eval: 0.2,
                          children: [
                            {
                              san: 'Bg2',
                              note: 'White fianchettoes and follows with Nge2, d3 and O-O. The position resembles a reversed King\'s Indian Attack: slow, manoeuvring, and very forgiving. Ideal when you want a game rather than a theory duel.',
                              eval: 0.2,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  san: 'Nc6',
                  lineName: '2...Nc6 — the second main line',
                  note: 'The other main defence. Black develops without committing the king\'s knight. White\'s most dangerous setup remains the f4 thrust.',
                  eval: 0.2,
                  children: [
                    {
                      san: 'f4',
                      lineName: '2...Nc6 3.f4 — Hamppe-style gambit play',
                      note: 'White plays the Vienna Gambit anyway. Now taking on f4 is far more natural since ...d5 is no longer available in one move.',
                      eval: 0.2,
                      arrows: [['f2', 'f4']],
                      children: [
                        {
                          san: 'exf4',
                          note: 'Black accepts. White has two approaches: sharp gambit play with d4, or positional recovery with Nf3.',
                          eval: 0.2,
                          children: [
                            {
                              san: 'Nf3',
                              note: 'The solid main choice. White develops, prevents ...Qh4+ ideas, and prepares d4 with a strong centre. Black usually tries to hold the pawn with ...g5.',
                              eval: 0.3,
                              children: [
                                {
                                  san: 'g5',
                                  note: 'The classic pawn-grab defence — Black reinforces f4 but weakens the whole kingside.',
                                  eval: 0.3,
                                  children: [
                                    {
                                      san: 'd4',
                                      note: 'White ignores the pawn and builds the centre. The plan is Bxf4 at the right moment, Bc4, O-O and pressure down the f-file. Black\'s extended pawns on g5/f4 are weak, not strong — one well-timed h4 or Bxf4 breaks them and Black\'s king never finds safety. Long-established theory gives White a pleasant edge with easy, natural moves.',
                                      eval: 0.4,
                                      arrows: [['c1', 'f4']],
                                      children: [],
                                    },
                                  ],
                                },
                                {
                                  san: 'Nf6',
                                  lineName: '2...Nc6 gambit: solid 4...Nf6',
                                  note: 'Black develops instead of grabbing. Now White can transpose back toward normal Vienna waters.',
                                  eval: 0.3,
                                  children: [
                                    {
                                      san: 'e5',
                                      note: 'White gains space with tempo — the knight must move. After ...Ng4 or ...Ng8, White plays d4 and Bxf4 with a dominant centre and lead in development. The extra f-pawn means nothing compared to White\'s positional trumps.',
                                      eval: 0.4,
                                      children: [],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              san: 'd4',
                              lineName: 'The romantic 4.d4!? — Steinitz-style',
                              note: 'A wild gambit continuation for aggressive players: White sacrifices even more for a massive centre.',
                              eval: 0.1,
                              children: [
                                {
                                  san: 'Qh4+',
                                  note: 'Black\'s most annoying check, forcing the white king to walk.',
                                  eval: 0.0,
                                  children: [
                                    {
                                      san: 'Ke2',
                                      note: 'The king steps up Steinitz-style — "the king is a fighting piece". White\'s centre is enormous and Black\'s queen will lose time. Not for the faint-hearted, but scores well in practice. If this isn\'t your style, choose 4.Nf3 instead.',
                                      eval: 0.0,
                                      arrows: [['e1', 'e2']],
                                      children: [],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          san: 'd6',
                          lineName: '2...Nc6: declining with 3...d6',
                          note: 'Black solidifies e5 and declines the pawn — safe but passive.',
                          eval: 0.3,
                          children: [
                            {
                              san: 'Nf3',
                              note: 'White develops and reaches a stable small edge: fxe5 when convenient, d4, Bc4/Bb5 and castling. There is no risk for White in these positions — a big practical plus of the Vienna.',
                              eval: 0.3,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                    {
                      san: 'Bc4',
                      lineName: '2...Nc6 3.Bc4 — transpositional play',
                      note: 'White can also enter the system directly. After 3...Nf6 the game transposes into the 2...Nf6 3.Bc4 Nc6 lines — one reason the Vienna is so economical to learn.',
                      eval: 0.2,
                      children: [
                        {
                          san: 'Nf6',
                          note: 'Transposes to positions covered in the 2...Nf6 3.Bc4 Nc4/d3 system — review that variation: the same d3, f4, Nf3 attacking setup applies.',
                          eval: 0.3,
                          children: [
                            {
                              san: 'd3',
                              note: 'Same system, same plans: f4 next, then Nf3, O-O and the kingside build-up. The Vienna\'s greatest practical strength is exactly this — dozens of Black move orders funnel into one structure you know better than your opponent.',
                              eval: 0.3,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                    {
                      san: 'g3',
                      lineName: '2...Nc6 3.g3 — Mieses vs Nc6',
                      note: 'The Mieses setup also works here. White fianchettoes and plays the reversed King\'s Indian structure.',
                      eval: 0.2,
                      children: [
                        {
                          san: 'Bc5',
                          note: 'Black develops. White continues the system with Bg2, d3, Nge2 and a slow positional squeeze. Because Black has committed to ...Nc6 early, the knight blocks the c-pawn — Black cannot use the ...c6/...d5 structure that is the best antidote to these setups.',
                          eval: 0.2,
                          children: [],
                        },
                      ],
                    },
                  ],
                },
                {
                  san: 'Bc5',
                  lineName: 'Sideline: 2...Bc5',
                  note: 'Black develops the bishop early — playable but slightly passive since it doesn\'t challenge White\'s plans.',
                  eval: 0.3,
                  children: [
                    {
                      san: 'Nf3',
                      note: 'White develops calmly. White can choose f4 next or Bc4 setups; Black\'s early bishop development has conceded the central initiative. Comfortable edge with zero risk.',
                      eval: 0.3,
                      children: [],
                    },
                  ],
                },
                {
                  san: 'd6',
                  lineName: 'Sideline: 2...d6',
                  note: 'A passive Philidor-style setup. White has a free hand.',
                  eval: 0.3,
                  children: [
                    {
                      san: 'f4',
                      note: 'The standard Vienna answer — White claims the kingside. Black\'s passive structure has no good answer to the f4/d4/Nf3 central mass. Follow with Nf3 and Bc4 and enjoy the space advantage.',
                      eval: 0.4,
                      children: [],
                    },
                  ],
                },
                {
                  san: 'f5',
                  lineName: 'Sideline: 2...f5?! — the Vienna Counter-Gambit',
                  note: 'The mirror gambit! Aggressive but simply unsound — Black is a full tempo down on White\'s King\'s Gambit ideas.',
                  eval: 0.4,
                  children: [
                    {
                      san: 'exf5',
                      note: 'White simply takes. Black\'s intended ...e4 push can be met calmly, and the exposed kingside (remember: no f-pawn, weakened a2-g8 diagonal) is a permanent problem.',
                      eval: 0.5,
                      children: [
                        {
                          san: 'e4',
                          note: 'Black tries to close the position and trap the f3-knight\'s development — the point of the counter-gambit.',
                          eval: 0.4,
                          children: [
                            {
                              san: 'Qe2',
                              note: 'Simple and strong: White pins pressure on the e4-pawn, prepares d3 to break it up, and will follow with Nf3/d4 development. Black has nothing for the pawn — the counter-gambit is more fun than sound.',
                              eval: 0.5,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  },
];
