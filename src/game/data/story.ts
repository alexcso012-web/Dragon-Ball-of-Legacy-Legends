import type { CutsceneDef, DialogueLine } from '../types';

export const CUTSCENES: Record<string, CutsceneDef> = {
  cs_prologue_opening: {
    id: 'cs_prologue_opening',
    title: 'Prologue — The Child Who Fell to Earth',
    onCompleteFlag: 'opening_seen',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'banner', title: 'PROLOGUE', subtitle: 'The Child Who Fell to Earth', duration: 2.6 },
      { type: 'dialogue', speaker: 'Narrator', expression: 'neutral', text: 'Years ago, two Saiyan pods crossed a silent sky toward Earth. One fell near Mount Paozu. The other carved a crater east of a quiet bamboo valley.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Morning, Liam! Still checking the horizon before breakfast?' },
      { type: 'move', actor: 'player', x: 10, y: 9, duration: 0.6, dir: 'up' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'smiling', text: 'Good morning, Mom! I dreamed about shooting stars again... and another kid who looked just like me.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'sad', useKeyPortrait: true, text: '...Strength alone does not make a life whole, Liam. What matters is the heart behind your choices.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Go warm up on the wooden dummy to the east, then speak with me. I finished sewing something special for your journey.' },
      { type: 'setFlag', flag: 'prologue_talked_yoru' },
    ],
  },

  cs_crater_memory: {
    id: 'cs_crater_memory',
    title: 'Echoes of the Pod',
    onCompleteFlag: 'crater_seen',
    actions: [
      { type: 'effect', kind: 'shake', duration: 0.4 },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'shocked', text: 'This crater... the stone is still warm after all these years. This is where Mom found me.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_child', expression: 'determined', text: 'Whoever sent me here... Earth is my home now. Yoru is my family.' },
    ],
  },

  cs_arc1_arrive: {
    id: 'cs_arc1_arrive',
    title: 'Arc 1 — The Tournament',
    onCompleteFlag: 'arrived_tournament',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'banner', title: 'ARC 1 · THE TOURNAMENT', subtitle: 'Liam — Age 16', duration: 2.5 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Look at you, sixteen already. Wear the 「再生」 kanji with pride, Liam. Rebirth means every day is a choice.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'determined', text: 'I won’t forget a single lesson you taught me. Wait—that fighter by the left pillar...' },
      { type: 'dialogue', speaker: 'Stranger', character: 'abel', expression: 'neutral', useKeyPortrait: true, text: '...' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'shocked', text: 'He... has my exact eyes.' },
    ],
  },

  cs_tourney_r1_intro: {
    id: 'cs_tourney_r1_intro',
    onCompleteFlag: 'tourney_r1_start',
    actions: [
      { type: 'music', track: 'tournament' },
      { type: 'banner', title: 'QUARTERFINAL', subtitle: 'Liam vs. Goro the Boulder', duration: 2.0 },
      { type: 'dialogue', speaker: 'Announcer', character: 'announcer', expression: 'happy', text: 'Ladies and gentlemen! Wearing the bold kanji of Rebirth—Liam enters the ring against Goro!' },
      { type: 'dialogue', speaker: 'Goro', character: 'fighter_a', expression: 'angry', text: 'No kid in a homemade gi is knocking me out of bounds!' },
      { type: 'startBoss', spawnId: 'boss_tourney_1' },
    ],
  },

  cs_tourney_r2_intro: {
    id: 'cs_tourney_r2_intro',
    onCompleteFlag: 'tourney_r2_start',
    actions: [
      { type: 'healFull' },
      { type: 'banner', title: 'SEMIFINAL', subtitle: 'Liam vs. Renji · Twin Step', duration: 2.0 },
      { type: 'dialogue', speaker: 'Announcer', character: 'announcer', expression: 'happy', text: 'Unbelievable speed! Goro falls! Next up: Renji of the Twin Step school!' },
      { type: 'dialogue', speaker: 'Renji', character: 'fighter_b', expression: 'determined', text: 'Your stance is serene, Liam. Show me what your master carved into you!' },
      { type: 'startBoss', spawnId: 'boss_tourney_2' },
    ],
  },

  cs_arc1_abel_reveal: {
    id: 'cs_arc1_abel_reveal',
    onCompleteFlag: 'tourney_final_start',
    actions: [
      { type: 'healFull' },
      { type: 'music', track: 'boss' },
      { type: 'banner', title: 'TOURNAMENT FINAL', subtitle: 'Twin Brothers Collide', duration: 2.4 },
      { type: 'effect', kind: 'flash', duration: 0.25 },
      { type: 'spawn', actor: 'abel_cs', character: 'abel', x: 11, y: 6, dir: 'down', name: 'Abel' },
      { type: 'dialogue', speaker: 'Announcer', character: 'announcer', expression: 'shocked', text: 'The final match—wait! These two fighters look almost identical!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'angry', useKeyPortrait: true, text: 'I finally found you, Liam. My biological twin brother.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'shocked', text: 'Brother...? You’re saying we’re from—' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'determined', useKeyPortrait: true, text: 'We are Saiyans. A warrior empire crushed beneath a tyrant’s heel. Join me! Together, we can rebuild our people from the ashes!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'determined', text: 'I’m sorry, Abel. If rebuilding an empire means tearing down the world that raised me... my answer is no.' },
      { type: 'anim', actor: 'player', anim: 'charge', duration: 0.6 },
      { type: 'unlockSkill', skillId: 'dragon_pulse' },
      { type: 'effect', kind: 'aura_burst', color: '#fbbf24', duration: 0.5 },
      { type: 'sfx', id: 'dragon_pulse' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'angry', text: 'Feel this new technique—DRAGON PULSE! (Pulso do Dragão unlocked on [I]!)' },
      { type: 'remove', actor: 'abel_cs' },
      { type: 'startBoss', spawnId: 'boss_abel_t' },
    ],
  },

  cs_arc1_ending: {
    id: 'cs_arc1_ending',
    onCompleteFlag: 'arc1_done',
    onCompleteMap: { mapId: 'yoru_home', x: 10, y: 9, dir: 'up' },
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'effect', kind: 'flash', duration: 0.35 },
      { type: 'sfx', id: 'dragon_pulse' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'determined', text: 'DRAGON PULSE!!' },
      { type: 'effect', kind: 'shake', duration: 0.55 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'injured', useKeyPortrait: true, text: 'Gah...! That golden spiral... where did a soft Earth-raised Saiyan learn power like that?' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_teen', expression: 'sad', text: 'Go, Abel. I won’t cage my own brother. When you’re ready to see Earth without conqueror’s eyes... find me.' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'angry', useKeyPortrait: true, text: 'Mercy is a chain, Liam. You’ll regret sparing me when I return stronger.' },
      { type: 'banner', title: 'TOGETHER', subtitle: 'Back at the Homestead', duration: 2.0 },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'You had every reason to strike him down, yet you chose restraint. I have never been prouder to call you my son.' },
      { type: 'healFull' },
    ],
  },

  cs_timeskip: {
    id: 'cs_timeskip',
    title: 'Nine Years Later',
    onCompleteFlag: 'timeskip_seen',
    actions: [
      { type: 'music', track: 'title' },
      { type: 'timeskip', stage: 'adult', powerLevel: 12800, levelBoost: 5 },
      { type: 'banner', title: 'NINE YEARS LATER', subtitle: 'Liam · Age 25 · Power Level: 12,800', duration: 3.0 },
      { type: 'dialogue', speaker: 'Narrator', expression: 'neutral', text: 'Nine quiet years pass beneath the bamboo canopy. Liam still wears the 「再生」 gi sewn by Yoru. His documented Power Level now stands at 12,800.' },
      { type: 'dialogue', speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'A bright streak just tore over the southern plains, Liam. It feels like the morning I found your pod.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'I feel it too—an overwhelming Ki heading toward the Rocky Plains. Take care of the house, Mom. I’ll check it out.' },
    ],
  },

  cs_arc2_raditz_intro: {
    id: 'cs_arc2_raditz_intro',
    onCompleteFlag: 'raditz_fight_start',
    actions: [
      { type: 'music', track: 'boss' },
      { type: 'banner', title: 'ARC 2 · RADITZ', subtitle: 'The Stranger from the Stars', duration: 2.4 },
      { type: 'dialogue', speaker: 'Raditz', character: 'raditz', expression: 'shocked', text: 'WAIT! My scouter—it’s glitching! Who is the third Saiyan?! Twelve thousand eight hundred?!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Whoa! That guy’s Ki is incredible—and he’s on our side!' },
      { type: 'dialogue', speaker: 'Piccolo', character: 'piccolo', expression: 'shocked', text: 'Even stronger than Raditz... stay sharp, both of you!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Let’s end this threat together—before he hurts your son, Goku!' },
      { type: 'startBoss', spawnId: 'boss_raditz' },
    ],
  },

  cs_arc2_goku_sacrifice: {
    id: 'cs_arc2_goku_sacrifice',
    onCompleteFlag: 'arc2_raditz_done',
    onCompleteMap: { mapId: 'west_city_outskirts', x: 10, y: 9, dir: 'up' },
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'effect', kind: 'flash', duration: 0.3 },
      { type: 'dialogue', speaker: 'Raditz', character: 'raditz', expression: 'injured', text: 'You broke my armor... then you’re coming down with me! Two more Saiyans arrive in one year—monsters far beyond me!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'I’ve got him locked! Piccolo—fire NOW!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'shocked', useKeyPortrait: true, text: 'Goku, NO—move!!' },
      { type: 'effect', kind: 'shake', duration: 0.6 },
      { type: 'sfx', id: 'explosion' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'smiling', text: 'Heh... glad we got to meet, Liam. Watch over Gohan for me till I come back, okay?' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'sad', useKeyPortrait: true, text: '...I swear it, Goku. I won’t let them take anyone else.' },
      { type: 'dialogue', speaker: 'Narrator', expression: 'neutral', text: 'True to legend, Goku gave his life to stop Raditz. Head to West City Outskirts to meet Bulma and the Z Fighters.' },
      { type: 'healFull' },
    ],
  },

  cs_arc2_bulma_intro: {
    id: 'cs_arc2_bulma_intro',
    onCompleteFlag: 'arc2_bulma_met',
    actions: [
      { type: 'music', track: 'city' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'shocked', useKeyPortrait: true, text: 'Hold on—you’re the guy with the 12,800 reading?! And you still wear a hand-stitched kanji gi? Not bad at all.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'happy', useKeyPortrait: true, text: 'My mom made it. You must be Bulma—Goku’s friends told me you’re the smartest person on Earth.' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'smiling', useKeyPortrait: true, text: 'Flattery works faster than Ki blasts! Stick around after your errands, okay? I’d like to get to know you.' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'neutral', useKeyPortrait: true, text: 'And Gohan’s waiting north at the Training Plateau. He looks up to you already.' },
    ],
  },

  cs_arc2_gohan_intro: {
    id: 'cs_arc2_gohan_intro',
    onCompleteFlag: 'arrived_lookout',
    actions: [
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'happy', text: 'Liam! You really came to train with me?' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Of course, little brother. I’m not here to replace your dad—nobody could. I’m here to help you find your own courage.' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'Okay! Don’t hold back—well, maybe hold back a little!' },
      { type: 'setFlag', flag: 'gohan_spar_start' },
    ],
  },

  cs_arc2_complete: {
    id: 'cs_arc2_complete',
    onCompleteFlag: 'arc2_done',
    actions: [
      { type: 'music', track: 'village' },
      { type: 'healFull' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'happy', text: 'I actually blocked your combo! Wait till Dad sees how strong we got!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'You’ve got more heart than half the fighters at the Tournament. Now let’s head back south—the Saiyan invasion is nearly here.' },
      { type: 'banner', title: 'PATH OPENED', subtitle: 'Desolate Canyon Unlocked', duration: 2.2 },
    ],
  },

  cs_arc3_invasion_intro: {
    id: 'cs_arc3_invasion_intro',
    onCompleteFlag: 'nappa_fight_start',
    actions: [
      { type: 'music', track: 'boss' },
      { type: 'banner', title: 'ARC 3 · THE SAIYAN INVASION', subtitle: 'No One Dies Today', duration: 2.6 },
      { type: 'dialogue', speaker: 'Nappa', character: 'nappa', expression: 'angry', text: 'Plant the Saibamen! Let’s wipe these weaklings off the rock!' },
      { type: 'effect', kind: 'explosion', x: 12, y: 10, duration: 0.45 },
      { type: 'sfx', id: 'explosion' },
      { type: 'dialogue', speaker: 'Kuririn', character: 'kuririn', expression: 'determined', text: 'No way! NOT TODAY! SCATTERING BULLET!!' },
      { type: 'effect', kind: 'flash', duration: 0.35 },
      { type: 'effect', kind: 'shake', duration: 0.5 },
      { type: 'sfx', id: 'heavy_hit' },
      { type: 'dialogue', speaker: 'Narrator', expression: 'neutral', text: 'In a dazzling burst of mastery, Kuririn wipes out every single Saibaman! Not one Z Fighter falls!' },
      { type: 'dialogue', speaker: 'Nappa', character: 'nappa', expression: 'shocked', text: 'Tch—useless seeds! Fine, I’ll crush you all myself!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'Stay back, everyone! Not one of you is dying to Nappa today!' },
      { type: 'startBoss', spawnId: 'boss_nappa' },
    ],
  },

  cs_arc4_brothers_intro: {
    id: 'cs_arc4_brothers_intro',
    onCompleteFlag: 'abel_return_start',
    actions: [
      { type: 'timeskip', stage: 'adult', powerLevel: 45300, levelBoost: 4 },
      { type: 'music', track: 'boss' },
      { type: 'banner', title: 'ARC 4 · THE BROTHERS’ RETURN', subtitle: 'Power Level: 45,300', duration: 2.8 },
      { type: 'dialogue', speaker: 'Nappa', character: 'nappa', expression: 'injured', text: 'Im-impossible... beaten by an Earth-raised Saiyan...!' },
      { type: 'dialogue', speaker: 'Goku', character: 'goku', expression: 'determined', text: 'I’ve got Vegeta, Liam! Go take care of your brother!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'angry', useKeyPortrait: true, text: 'Nine years, Liam. I trained under brutal skies to prove the Saiyan way was right. Scouter reads 45,300... impressive.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'determined', useKeyPortrait: true, text: 'You’re wrong, Abel. Everything I gained came from defending people I love—not ruling over them.' },
      { type: 'unlockSkill', skillId: 'tempest_blast' },
      { type: 'effect', kind: 'aura_burst', color: '#60a5fa', duration: 0.55 },
      { type: 'sfx', id: 'tempest_blast' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'angry', useKeyPortrait: true, text: 'Brace yourself! TEMPEST BLAST — Rajada Tempestuosa unlocked on [I]!' },
      { type: 'healFull' },
      { type: 'startBoss', spawnId: 'boss_abel_return' },
    ],
  },

  cs_arc5_great_ape_intro: {
    id: 'cs_arc5_great_ape_intro',
    onCompleteFlag: 'great_ape_start',
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'effect', kind: 'flash', duration: 0.3 },
      { type: 'sfx', id: 'tempest_blast' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'injured', useKeyPortrait: true, text: 'TEMPEST BLAST...!!' },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'injured', useKeyPortrait: true, text: '...So the heart you protected... really was stronger than an empire. Forgive me... brother.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'There’s nothing left to forgive. Stand beside me—look up!' },
      { type: 'music', track: 'ikari' },
      { type: 'banner', title: 'ARC 5 · THE GREAT APE', subtitle: 'Awaken Ikari Form [T]', duration: 2.8 },
      { type: 'effect', kind: 'shake', duration: 0.7 },
      { type: 'dialogue', speaker: 'Vegeta', character: 'great_ape_vegeta', expression: 'angry', text: 'ROOOAAAR!! ALL OF YOU WILL BE CRUSHED BENEATH THE GREAT APE!!' },
      { type: 'unlockSkill', skillId: 'ikari_form' },
      { type: 'anim', actor: 'player', anim: 'transform', duration: 1.0 },
      { type: 'effect', kind: 'aura_burst', color: '#22c55e', duration: 0.7 },
      { type: 'sfx', id: 'transform' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam_ikari', expression: 'angry', text: 'No more mercy for tyranny... THIS IS MY IKARI FORM! Press [T] anytime to ignite it!' },
      { type: 'healFull' },
      { type: 'startBoss', spawnId: 'boss_great_ape' },
    ],
  },

  cs_final_rebirth: {
    id: 'cs_final_rebirth',
    onCompleteFlag: 'arc5_done',
    actions: [
      { type: 'music', track: 'rebirth' },
      { type: 'banner', title: 'FINAL ARC · REBIRTH', subtitle: '「再生」', duration: 3.0 },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'injured', useKeyPortrait: true, text: 'H-how... a low-class orphan shattered my Great Ape form... finish me then!' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'injured', useKeyPortrait: true, text: 'No. Climb into your pod and leave, Vegeta. Maybe one day you’ll understand what Yoru taught me—strength isn’t who you are.' },
      { type: 'dialogue', speaker: 'Vegeta', character: 'vegeta', expression: 'shocked', useKeyPortrait: true, text: '...Foolish. Remember my name. I will return.' },
      { type: 'anim', actor: 'player', anim: 'kneel', duration: 1.0 },
      { type: 'dialogue', speaker: 'Abel', character: 'abel', expression: 'sad', useKeyPortrait: true, text: 'Liam! Your chest—the recoil from Tempest Blast and Ikari Form—your body is shutting down!' },
      { type: 'dialogue', speaker: 'Gohan', character: 'gohan', expression: 'sad', text: 'Liam, please don’t close your eyes! We have Senzu Beans—!' },
      { type: 'dialogue', speaker: 'Bulma', character: 'bulma', expression: 'sad', useKeyPortrait: true, text: 'Hold my hand, idiot. You promised we’d go out for dinner once this was over...' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Heh... nobody died today, right? Not Kuririn, not Gohan, not Piccolo... not even my brother.' },
      { type: 'dialogue', speaker: 'Liam', character: 'liam', expression: 'smiling', useKeyPortrait: true, text: 'Tell Mom... her 「再生」 gi carried me all the way home. I’m glad I chose Earth.' },
      { type: 'dialogue', speaker: 'Narrator', expression: 'neutral', text: 'Surrounded by the family he fought to protect—looking toward the Z Fighters and his reconciled brother—Liam dies smiling beneath the golden dawn.' },
      { type: 'ending' },
    ],
  },
};

export const DIALOGUES: Record<string, (flags: Record<string, boolean>, counters: Record<string, number>) => DialogueLine[]> = {
  yoru_home: (flags, counters) => {
    if (!flags.prologue_talked_yoru) {
      return [
        { speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Try the wooden training dummy east of the path, Liam! Let’s see that stance.' },
      ];
    }
    if (flags.dummy_defeated && !flags.prologue_done) {
      return [
        { speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'Strong strikes, steady breathing. You’re ready for the wider world, Liam.' },
        { speaker: 'Yoru', character: 'yoru', expression: 'happy', useKeyPortrait: true, text: 'Take this pass for the World Martial Arts Tournament north along the Mountain Trail. Oh—and I also need 3 Silver Bamboo Herbs from the southern forest if you have time.' },
        {
          speaker: 'Yoru',
          character: 'yoru',
          expression: 'smiling',
          useKeyPortrait: true,
          text: 'Will you help me gather them along the way?',
          choices: [
            { label: 'Of course, Mom!', setFlag: 'prologue_done', giveItem: 'tournament_pass' },
            { label: 'I’ll start the herb quest too', setFlag: 'quest_herbs_started', giveItem: 'tournament_pass' },
          ],
        },
      ];
    }
    if (flags.quest_herbs_started && !flags.quest_herbs_done && (counters.herbs_gathered ?? 0) >= 3) {
      return [
        {
          speaker: 'Yoru',
          character: 'yoru',
          expression: 'happy',
          useKeyPortrait: true,
          text: 'Oh, fresh Silver Bamboo Herbs! Thank you, Liam. Here—warm Herb Tea for the road.',
          choices: [
            { label: 'Thanks, Mom!', setFlag: 'quest_herbs_done', giveItem: 'herb_tea' },
          ],
        },
      ];
    }
    return [
      {
        speaker: 'Yoru',
        character: 'yoru',
        expression: 'smiling',
        useKeyPortrait: true,
        text: flags.arc1_done
          ? 'Rest whenever you need, Liam. My kitchen always has warm tea waiting.'
          : 'The Tournament lies north past the Mountain Trail. Remember to breathe before you strike.',
        choices: [
          { label: 'Rest & heal HP/Ki', action: 'heal' },
          { label: 'Maybe later' },
        ],
      },
    ];
  },

  elder_forest: (flags) => [
    {
      speaker: 'Old Ken',
      character: 'elder',
      expression: 'neutral',
      text: flags.quest_herbs_done
        ? 'Your spirit echoes with kindness, young fighter. Good fortune on the mountain road.'
        : 'Look for the rustling herb bushes deeper in the bamboo groves. And watch out for Timber Fangs!',
    },
  ],

  merchant_camp: () => [
    {
      speaker: 'Trail Trader',
      character: 'merchant',
      expression: 'happy',
      text: 'Long road to West City or the Tournament! Need supplies or wraps?',
      choices: [
        { label: 'Browse Supplies', action: 'shop' },
        { label: 'Leave' },
      ],
    },
  ],

  merchant_city: () => [
    {
      speaker: 'Capsule Vendor',
      character: 'merchant',
      expression: 'happy',
      text: 'Fresh Capsule Corp gear, Weighted Gis, and rare Senzu Beans!',
      choices: [
        { label: 'Open Shop', action: 'shop' },
        { label: 'Leave' },
      ],
    },
  ],

  announcer_reg: (flags) => {
    if (flags.arc1_done) {
      return [
        { speaker: 'Announcer', character: 'announcer', expression: 'happy', text: 'What a legend! That Dragon Pulse finale will be talked about for decades!' },
      ];
    }
    if (flags.tournament_registered) {
      return [
        { speaker: 'Announcer', character: 'announcer', expression: 'happy', text: 'You’re registered! Step right through the northern gate into the Grand Ring!' },
      ];
    }
    return [
      {
        speaker: 'Announcer',
        character: 'announcer',
        expression: 'happy',
        text: 'Welcome to the World Martial Arts Tournament! Ready to put your name in the bracket?',
        choices: [
          { label: 'Register for the Tournament', action: 'register_tournament', setFlag: 'tournament_registered' },
          { label: 'Look around first' },
        ],
      },
    ];
  },

  goro_pre: () => [
    { speaker: 'Goro', character: 'fighter_a', expression: 'angry', text: 'Hope you’re tough, kid. I shatter boulders before breakfast!' },
  ],
  renji_pre: () => [
    { speaker: 'Renji', character: 'fighter_b', expression: 'determined', text: 'A clean bout, nothing less. May the sharpest discipline win.' },
  ],
  yoru_tourney: () => [
    { speaker: 'Yoru', character: 'yoru', expression: 'smiling', useKeyPortrait: true, text: 'I’ll be cheering from the front row, Liam. Win or lose, fight as yourself.' },
  ],
  abel_foreshadow: () => [
    { speaker: 'Stranger', character: 'abel', expression: 'neutral', useKeyPortrait: true, text: 'We will speak properly inside the ring. Do not lose before then.' },
  ],
  announcer_ring: () => [
    { speaker: 'Announcer', character: 'announcer', expression: 'happy', text: 'Step toward the center of the ring to begin the next match!' },
  ],
  bulma_city: (flags, counters) => {
    if (flags.quest_radar_started && !flags.quest_radar_done && (counters.coils_gathered ?? 0) >= 2) {
      return [
        {
          speaker: 'Bulma',
          character: 'bulma',
          expression: 'happy',
          useKeyPortrait: true,
          text: 'You actually grabbed both coils! You know, Liam, for a serious martial artist you’re pretty sweet.',
          choices: [
            { label: 'Glad I could help, Bulma', setFlag: 'quest_radar_done', affection: 2, giveItem: 'capsule_gauntlets' },
          ],
        },
      ];
    }
    return [
      {
        speaker: 'Bulma',
        character: 'bulma',
        expression: 'smiling',
        useKeyPortrait: true,
        text: flags.arc2_done
          ? 'Please come back in one piece from that canyon, Liam. Dinner’s on me when you do.'
          : 'If you find 2 Scouter Coils inside crates on the Mountain Trail or Rocky Plains, bring them by—I’ll craft something sharp for your wrists!',
        choices: flags.quest_radar_started
          ? [
              { label: 'Rest at Capsule Lab', action: 'heal', affection: 1 },
              { label: 'See you soon' },
            ]
          : [
              { label: 'I’ll find those coils', setFlag: 'quest_radar_started', affection: 1 },
              { label: 'Rest at Capsule Lab', action: 'heal' },
            ],
      },
    ];
  },
  kuririn_city: () => [
    { speaker: 'Kuririn', character: 'kuririn', expression: 'determined', text: 'I’ve been training my Scattering Bullet nonstop. Nobody’s getting caught off guard next time!' },
  ],
  civ_wc_2: () => [
    { speaker: 'Mina', character: 'civilian_b', expression: 'happy', text: 'Did you see that capsule ship parked behind the lab? Bulma never sleeps!' },
  ],
  goku_rp: () => [
    { speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Let’s push forward together! We’ll rescue Gohan!' },
  ],
  piccolo_rp: () => [
    { speaker: 'Piccolo', character: 'piccolo', expression: 'angry', text: 'Stay focused. Raditz fights dirty.' },
  ],
  gohan_training: () => [
    {
      speaker: 'Gohan',
      character: 'gohan',
      expression: 'determined',
      text: 'Ready to spar, Liam?',
      choices: [
        { label: 'Begin training bout', action: 'start_spar', setFlag: 'gohan_spar_start' },
        { label: 'Give me a minute' },
      ],
    },
  ],
  kuririn_wb: () => [
    { speaker: 'Kuririn', character: 'kuririn', expression: 'happy', text: 'All the Saibamen are gone! Go handle Nappa—we’ve got your back!' },
  ],
  gohan_wb: () => [
    { speaker: 'Gohan', character: 'gohan', expression: 'determined', text: 'I’m not scared anymore, Liam! I’ll guard everyone!' },
  ],
  piccolo_wb: () => [
    { speaker: 'Piccolo', character: 'piccolo', expression: 'neutral', text: 'You’ve surpassed expectations, Saiyan. Don’t hesitate now.' },
  ],
  goku_wb: () => [
    { speaker: 'Goku', character: 'goku', expression: 'determined', text: 'Vegeta’s all mine! End this fight with your brother!' },
  ],
  abel_after: () => [
    { speaker: 'Abel', character: 'abel', expression: 'sad', useKeyPortrait: true, text: '...I spent years building anger instead of understanding what you protected. Don’t fall here, brother.' },
  ],
};
