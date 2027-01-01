import type { Direction, TileType } from './types';

const TS = 32;

export type PropLayer = 'bg' | 'mid' | 'fg';

export type PropKind =
  // Architecture & Facades
  | 'yoru_door'
  | 'yoru_window'
  | 'yoru_chimney'
  | 'yoru_scroll'
  | 'yoru_porch_sign'
  | 'cc_dome_logo'
  | 'cc_sliding_door'
  | 'cc_window'
  | 'cc_antenna'
  | 'house_door'
  | 'house_window'
  | 'shop_awning_red'
  | 'shop_awning_blue'
  | 'tourney_arch'
  | 'lookout_dome_door'
  | 'king_kai_door'
  // Cozy Domestic Furniture (Yoru & Briefs Homes)
  | 'rug_crimson'
  | 'rug_blue'
  | 'futon_bed'
  | 'modern_bed'
  | 'chabudai_table'
  | 'dining_table'
  | 'sofa_teal'
  | 'coffee_table'
  | 'tv_stand'
  | 'kitchen_counter'
  | 'fridge'
  | 'bookshelf'
  | 'potted_plant'
  | 'bonsai'
  | 'flower_box'
  | 'bench'
  | 'barrel'
  | 'clothesline'
  // Capsule Corp & Ship Tech
  | 'cc_computer'
  | 'cc_server'
  | 'cryo_pod'
  | 'gravity_console'
  | 'ship_bunk'
  | 'pipe_run'
  | 'hover_bike'
  | 'radar_post'
  | 'cell_camera'
  // Outdoor / Region / Sacred / Tournament
  | 'signpost'
  | 'brazier'
  | 'banner_red'
  | 'banner_gold'
  | 'pennant_line'
  | 'check_in_desk'
  | 'trophy_pedestal'
  | 'weights_rack'
  | 'wood_stump'
  | 'water_jar'
  | 'kaioshin_pillar'
  | 'kaioshin_orb'
  | 'crater_debris'
  | 'broken_pillar'
  | 'frieza_conduit'
  | 'dragon_pedestal'
  | 'stone_lantern'
  | 'window_glow_warm'
  | 'window_glow_cyan';

export interface PropInteraction {
  label: string;
  action: 'heal_full' | 'heal_ki' | 'computer_info' | 'dialogue';
  speaker?: string;
  text?: string;
}

export interface WorldPropDef {
  id: string;
  kind: PropKind;
  x: number; // tile coordinates (can be fractional)
  y: number;
  w?: number; // tile width (default 1)
  h?: number; // tile height (default 1)
  layer: PropLayer;
  facing?: Direction;
  interact?: PropInteraction;
}

function r(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function shadow(ctx: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, alpha = 0.24) {
  ctx.fillStyle = `rgba(10, 14, 24, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Curated architectural, furniture, tech, and environmental props per map.
 * All coordinates are carefully placed so NO NPC, portal, chest, spawn, or trigger is blocked.
 */
export const MAP_PROPS: Record<string, WorldPropDef[]> = {
  // =========================================================================
  // CASA DE YORU — Lar acolhedor estilo Monte Paozu (Infância & Adolescência)
  // House roof: x=7..14, y=1; walls: x=7..14, y=2; interior wood: x=9..12, y=3..4; doorway: x=9..12, y=5
  // Note: chest_yoru_start at (11,3), yoru NPC at (10,8), shrine at (19,5)
  // =========================================================================
  yoru_home: [
    // Exterior roof & facade identity
    { id: 'yh_chimney', kind: 'yoru_chimney', x: 13.0, y: 0.75, layer: 'fg' },
    { id: 'yh_win_l', kind: 'yoru_window', x: 7.4, y: 2.0, layer: 'mid' },
    { id: 'yh_win_r', kind: 'yoru_window', x: 13.6, y: 2.0, layer: 'mid' },
    { id: 'yh_door', kind: 'yoru_door', x: 10.0, y: 4.35, w: 2, layer: 'mid' },
    { id: 'yh_sign', kind: 'yoru_porch_sign', x: 12.6, y: 5.05, layer: 'mid' },
    { id: 'yh_win_glow_l', kind: 'window_glow_warm', x: 7.9, y: 2.9, layer: 'fg' },
    { id: 'yh_win_glow_r', kind: 'window_glow_warm', x: 14.1, y: 2.9, layer: 'fg' },
    // Interior rugs & personal storytelling furniture (keeping chest 11,3 clear!)
    { id: 'yh_rug', kind: 'rug_crimson', x: 9.2, y: 3.3, w: 2.6, h: 1.5, layer: 'bg' },
    { id: 'yh_scroll', kind: 'yoru_scroll', x: 10.0, y: 2.15, layer: 'mid' },
    {
      id: 'yh_bed',
      kind: 'futon_bed',
      x: 9.0,
      y: 3.05,
      layer: 'mid',
      interact: {
        label: '[E] Descansar no futon',
        action: 'heal_full',
      },
    },
    {
      id: 'yh_table',
      kind: 'chabudai_table',
      x: 10.05,
      y: 4.0,
      layer: 'mid',
      interact: {
        label: '[E] Olhar mesa de chá',
        action: 'dialogue',
        speaker: 'Mesa da Família',
        text: 'Duas xícaras de chá de bambu ainda mornas sobre a mesa baixa. Um cheiro doce de arroz cozido perfuma toda a casa.',
      },
    },
    { id: 'yh_kitchen', kind: 'kitchen_counter', x: 12.0, y: 3.0, layer: 'mid' },
    { id: 'yh_plant_in', kind: 'potted_plant', x: 12.15, y: 4.05, layer: 'mid' },
    // Warm yard details (lived-in family home)
    { id: 'yh_fbox_l', kind: 'flower_box', x: 6.2, y: 4.2, layer: 'mid' },
    { id: 'yh_fbox_r', kind: 'flower_box', x: 15.0, y: 4.2, layer: 'mid' },
    { id: 'yh_barrel', kind: 'barrel', x: 15.1, y: 2.8, layer: 'mid' },
    { id: 'yh_bench', kind: 'bench', x: 4.1, y: 6.9, layer: 'mid' },
    { id: 'yh_lantern_l', kind: 'stone_lantern', x: 7.4, y: 6.1, layer: 'mid' },
    { id: 'yh_lantern_r', kind: 'stone_lantern', x: 14.0, y: 6.1, layer: 'mid' },
    { id: 'yh_weights', kind: 'weights_rack', x: 17.6, y: 7.1, layer: 'mid' },
    { id: 'yh_sign_s', kind: 'signpost', x: 12.4, y: 15.1, layer: 'mid', interact: { label: '[E] Ler placa', action: 'dialogue', speaker: 'Placa do Vale', text: 'Sul: Floresta de Bambu · Leste: Trilha da Montanha Esmeralda.' } },
    { id: 'yh_clothes', kind: 'clothesline', x: 3.2, y: 2.1, layer: 'mid' },
  ],

  // =========================================================================
  // RESIDÊNCIA BRIEFS — Casa + Laboratório da Capsule Corp (Arcos 3 e 4)
  // Building roof: x=9..16, y=1; walls: x=9..16, y=2; interior stone: x=10..15, y=3..4; door: x=12..13, y=5
  // Note: chest_briefs_feast (21,4), chest_briefs_senzu (21,14), yoru_bh (15,7), bulma_bh (10,8), trunks_bh (11,8)
  // =========================================================================
  briefs_home: [
    // Iconic Capsule Corp facade
    { id: 'bh_cc_logo', kind: 'cc_dome_logo', x: 12.0, y: 1.0, w: 2, layer: 'fg' },
    { id: 'bh_antenna', kind: 'cc_antenna', x: 15.6, y: 0.55, layer: 'fg' },
    { id: 'bh_win_l', kind: 'cc_window', x: 9.6, y: 2.0, layer: 'mid' },
    { id: 'bh_win_r', kind: 'cc_window', x: 14.4, y: 2.0, layer: 'mid' },
    { id: 'bh_glow_l', kind: 'window_glow_cyan', x: 10.1, y: 2.8, layer: 'fg' },
    { id: 'bh_glow_r', kind: 'window_glow_cyan', x: 14.9, y: 2.8, layer: 'fg' },
    { id: 'bh_door', kind: 'cc_sliding_door', x: 12.0, y: 4.35, w: 2, layer: 'mid' },
    // Living & Tech Interior (x=10..15, y=3..4)
    { id: 'bh_rug', kind: 'rug_blue', x: 11.4, y: 3.3, w: 3.2, h: 1.5, layer: 'bg' },
    {
      id: 'bh_computer',
      kind: 'cc_computer',
      x: 10.0,
      y: 3.0,
      layer: 'mid',
      interact: {
        label: '[E] Acessar terminal CC',
        action: 'computer_info',
      },
    },
    { id: 'bh_sofa', kind: 'sofa_teal', x: 12.2, y: 3.05, layer: 'mid' },
    { id: 'bh_coffee', kind: 'coffee_table', x: 12.4, y: 4.0, layer: 'mid' },
    { id: 'bh_tv', kind: 'tv_stand', x: 13.55, y: 3.05, layer: 'mid' },
    { id: 'bh_fridge', kind: 'fridge', x: 14.95, y: 3.0, layer: 'mid' },
    { id: 'bh_plant_in', kind: 'potted_plant', x: 10.1, y: 4.1, layer: 'mid' },
    // Exterior Capsule Corp Estate & Garden
    { id: 'bh_hover', kind: 'hover_bike', x: 6.2, y: 5.8, layer: 'mid' },
    { id: 'bh_radar', kind: 'radar_post', x: 18.6, y: 4.8, layer: 'mid' },
    { id: 'bh_table_out', kind: 'dining_table', x: 20.0, y: 6.1, layer: 'mid', interact: { label: '[E] Ver mesa do jardim', action: 'dialogue', speaker: 'Jardim Briefs', text: 'A mesa onde a família se reúne para o almoço ao sol depois de cada treino.' } },
    { id: 'bh_bonsai_l', kind: 'bonsai', x: 8.1, y: 4.9, layer: 'mid' },
    { id: 'bh_bonsai_r', kind: 'bonsai', x: 17.0, y: 4.9, layer: 'mid' },
    { id: 'bh_fbox_1', kind: 'flower_box', x: 5.4, y: 10.4, layer: 'mid' },
    { id: 'bh_fbox_2', kind: 'flower_box', x: 19.6, y: 10.4, layer: 'mid' },
    { id: 'bh_bench_l', kind: 'bench', x: 7.4, y: 12.1, layer: 'mid' },
    { id: 'bh_bench_r', kind: 'bench', x: 15.6, y: 14.1, layer: 'mid' },
    { id: 'bh_sign_wt', kind: 'signpost', x: 14.2, y: 15.4, layer: 'mid', interact: { label: '[E] Ler placa', action: 'dialogue', speaker: 'Placa da Ilha', text: 'Oeste: Cidade do Oeste · Leste: Planícies do Sul · Sul: 25º Torneio Mundial.' } },
    {
      id: 'bh_bed_l',
      kind: 'modern_bed',
      x: 11.0,
      y: 3.05,
      layer: 'mid',
      interact: {
        label: '[E] Descansar',
        action: 'heal_full',
      },
    },
  ],

  // =========================================================================
  // CIDADE DO OESTE — Laboratório Capsule Corp + Centro Comercial
  // Lab left: x=4..11, y=1..5 (interior lab_floor: x=5..10, y=3..4); House right: x=14..21, y=1..5
  // South houses: x=4..9, y=12..14 and x=16..21, y=12..14
  // =========================================================================
  west_city_outskirts: [
    // Left Capsule Corp Lab building
    { id: 'wc_cc_logo', kind: 'cc_dome_logo', x: 7.0, y: 1.0, w: 2, layer: 'fg' },
    { id: 'wc_antenna', kind: 'cc_antenna', x: 10.4, y: 0.55, layer: 'fg' },
    { id: 'wc_lab_win1', kind: 'cc_window', x: 4.5, y: 2.0, layer: 'mid' },
    { id: 'wc_lab_win2', kind: 'cc_window', x: 9.5, y: 2.0, layer: 'mid' },
    { id: 'wc_lab_door', kind: 'cc_sliding_door', x: 7.0, y: 4.65, w: 2, layer: 'mid' },
    { id: 'wc_glow_l', kind: 'window_glow_cyan', x: 5.0, y: 2.8, layer: 'fg' },
    { id: 'wc_glow_r', kind: 'window_glow_cyan', x: 10.0, y: 2.8, layer: 'fg' },
    // Lab interior (x=5..10, y=3..4; keep chest_wc_relic at 9,4 free!)
    {
      id: 'wc_comp1',
      kind: 'cc_computer',
      x: 5.05,
      y: 3.0,
      layer: 'mid',
      interact: { label: '[E] Consultar computador CC', action: 'computer_info' },
    },
    { id: 'wc_server', kind: 'cc_server', x: 6.2, y: 3.0, layer: 'mid' },
    { id: 'wc_cryo', kind: 'cryo_pod', x: 9.9, y: 3.0, layer: 'mid' },
    { id: 'wc_pipes', kind: 'pipe_run', x: 5.2, y: 4.2, w: 2, layer: 'bg' },
    // Right Capsule Shop / Tech Wing (x=14..21, y=1..5)
    { id: 'wc_awning_b', kind: 'shop_awning_blue', x: 15.0, y: 4.7, w: 2, layer: 'mid' },
    { id: 'wc_shop_door', kind: 'cc_sliding_door', x: 17.0, y: 4.65, w: 2, layer: 'mid' },
    { id: 'wc_desk', kind: 'check_in_desk', x: 15.3, y: 3.1, layer: 'mid' },
    { id: 'wc_books', kind: 'bookshelf', x: 19.6, y: 3.0, layer: 'mid' },
    { id: 'wc_plant1', kind: 'potted_plant', x: 14.3, y: 4.1, layer: 'mid' },
    // South cozy houses with doors, awnings & flowerbeds
    { id: 'wc_sh_door_l', kind: 'house_door', x: 6.2, y: 12.6, layer: 'mid' },
    { id: 'wc_sh_win_l', kind: 'house_window', x: 4.5, y: 13.0, layer: 'mid' },
    { id: 'wc_sh_awn_l', kind: 'shop_awning_red', x: 5.8, y: 12.1, w: 1.8, layer: 'mid' },
    { id: 'wc_sh_door_r', kind: 'house_door', x: 18.2, y: 12.6, layer: 'mid' },
    { id: 'wc_sh_win_r', kind: 'house_window', x: 16.5, y: 13.0, layer: 'mid' },
    { id: 'wc_sh_awn_r', kind: 'shop_awning_blue', x: 17.8, y: 12.1, w: 1.8, layer: 'mid' },
    // Plaza life
    { id: 'wc_hover', kind: 'hover_bike', x: 11.1, y: 6.9, layer: 'mid' },
    { id: 'wc_bench_1', kind: 'bench', x: 9.6, y: 10.6, layer: 'mid' },
    { id: 'wc_fbox_1', kind: 'flower_box', x: 3.1, y: 10.8, layer: 'mid' },
    { id: 'wc_fbox_2', kind: 'flower_box', x: 22.8, y: 10.8, layer: 'mid' },
    { id: 'wc_sign', kind: 'signpost', x: 15.2, y: 16.2, layer: 'mid', interact: { label: '[E] Ler placa', action: 'dialogue', speaker: 'Cidade do Oeste', text: 'Norte: Laboratório Cápsula · Leste: Residência Briefs · Sul: Praça do Torneio.' } },
  ],

  // =========================================================================
  // NAVE CÁPSULA — Rumo a Namekusei (Sala de Gravidade + Ponte)
  // =========================================================================
  capsule_ship: [
    { id: 'cs_pipes_l', kind: 'pipe_run', x: 2.0, y: 1.2, w: 4, layer: 'bg' },
    { id: 'cs_pipes_r', kind: 'pipe_run', x: 15.0, y: 1.2, w: 4, layer: 'bg' },
    { id: 'cs_grav', kind: 'gravity_console', x: 10.0, y: 1.15, w: 2, layer: 'mid', interact: { label: '[E] Verificar Gravidade', action: 'dialogue', speaker: 'Painel de Gravidade', text: 'Gravidade artificial estável em 10G · 50G · 100G. Todos os sistemas da Nave Cápsula operam em segurança rumo a Namekusei.' } },
    { id: 'cs_cryo_l', kind: 'cryo_pod', x: 3.1, y: 2.1, layer: 'mid', interact: { label: '[E] Cápsula Médica', action: 'heal_full' } },
    { id: 'cs_server_l', kind: 'cc_server', x: 4.5, y: 2.1, layer: 'mid' },
    { id: 'cs_comp_r', kind: 'cc_computer', x: 15.2, y: 2.1, layer: 'mid', interact: { label: '[E] Monitor de Rota', action: 'computer_info' } },
    { id: 'cs_cryo_r', kind: 'cryo_pod', x: 17.5, y: 2.1, layer: 'mid' },
    { id: 'cs_bunk_l', kind: 'ship_bunk', x: 2.4, y: 6.8, layer: 'mid', interact: { label: '[E] Descansar no beliche', action: 'heal_ki' } },
    { id: 'cs_bunk_r', kind: 'ship_bunk', x: 18.2, y: 6.8, layer: 'mid' },
    { id: 'cs_rug', kind: 'rug_blue', x: 9.2, y: 6.9, w: 3.6, h: 2.9, layer: 'bg' },
    { id: 'cs_plant', kind: 'bonsai', x: 13.0, y: 11.4, layer: 'mid' },
  ],

  // =========================================================================
  // VILA DE NAMEKUSEI — Cúpulas tradicionais Namekuseijins
  // =========================================================================
  namek_village: [
    { id: 'nv_pedestal', kind: 'dragon_pedestal', x: 13.0, y: 2.6, layer: 'mid' },
    { id: 'nv_jar_1', kind: 'water_jar', x: 6.4, y: 3.2, layer: 'mid' },
    { id: 'nv_jar_2', kind: 'water_jar', x: 20.6, y: 3.2, layer: 'mid' },
    { id: 'nv_jar_3', kind: 'water_jar', x: 11.2, y: 9.2, layer: 'mid' },
    { id: 'nv_jar_4', kind: 'water_jar', x: 15.6, y: 9.2, layer: 'mid' },
    { id: 'nv_brazier_l', kind: 'brazier', x: 9.3, y: 4.1, layer: 'mid' },
    { id: 'nv_brazier_r', kind: 'brazier', x: 17.6, y: 4.1, layer: 'mid' },
    { id: 'nv_bonsai_1', kind: 'bonsai', x: 8.1, y: 12.1, layer: 'mid' },
    { id: 'nv_bonsai_2', kind: 'bonsai', x: 18.8, y: 12.1, layer: 'mid' },
  ],

  // =========================================================================
  // PLATAFORMA CELESTE — Templo Sagrado de Kami-Sama
  // =========================================================================
  kame_lookout: [
    { id: 'kl_dome', kind: 'lookout_dome_door', x: 10.5, y: 1.0, w: 3, layer: 'mid' },
    { id: 'kl_braz_1', kind: 'brazier', x: 7.4, y: 4.2, layer: 'mid' },
    { id: 'kl_braz_2', kind: 'brazier', x: 15.6, y: 4.2, layer: 'mid' },
    { id: 'kl_braz_3', kind: 'brazier', x: 7.4, y: 11.2, layer: 'mid' },
    { id: 'kl_braz_4', kind: 'brazier', x: 15.6, y: 11.2, layer: 'mid' },
    { id: 'kl_ban_l', kind: 'banner_gold', x: 8.2, y: 2.1, layer: 'mid' },
    { id: 'kl_ban_r', kind: 'banner_gold', x: 14.8, y: 2.1, layer: 'mid' },
    { id: 'kl_bonsai_l', kind: 'bonsai', x: 5.0, y: 7.2, layer: 'mid' },
    { id: 'kl_bonsai_r', kind: 'bonsai', x: 18.0, y: 7.2, layer: 'mid' },
  ],

  // =========================================================================
  // PLANETA DO SR. KAIOH
  // =========================================================================
  king_kai_planet: [
    { id: 'kk_door', kind: 'king_kai_door', x: 11.0, y: 4.0, w: 2, layer: 'mid' },
    { id: 'kk_chimney', kind: 'yoru_chimney', x: 13.4, y: 2.75, layer: 'fg' },
    { id: 'kk_weights', kind: 'weights_rack', x: 6.2, y: 6.2, layer: 'mid' },
    { id: 'kk_fbox', kind: 'flower_box', x: 16.0, y: 5.8, layer: 'mid' },
    { id: 'kk_sign', kind: 'signpost', x: 9.2, y: 13.1, layer: 'mid', interact: { label: '[E] Ler placa', action: 'dialogue', speaker: 'Planeta do Sr. Kaioh', text: 'Gravidade 10x maior que a Terra! Respire fundo antes de tentar acompanhar o Bubbles.' } },
  ],

  // =========================================================================
  // PRAÇA DO TORNEIO (Adolescência — Tenkaichi Budokai)
  // =========================================================================
  tournament_grounds: [
    { id: 'tg_arch', kind: 'tourney_arch', x: 9.0, y: 0.7, w: 4, layer: 'fg' },
    { id: 'tg_pennant_l', kind: 'pennant_line', x: 3.0, y: 3.4, w: 5, layer: 'fg' },
    { id: 'tg_pennant_r', kind: 'pennant_line', x: 13.0, y: 3.4, w: 5, layer: 'fg' },
    { id: 'tg_desk', kind: 'check_in_desk', x: 7.2, y: 5.1, layer: 'mid' },
    { id: 'tg_awning', kind: 'shop_awning_red', x: 14.0, y: 4.8, w: 2, layer: 'mid' },
    { id: 'tg_ban_l', kind: 'banner_red', x: 5.0, y: 2.1, layer: 'mid' },
    { id: 'tg_ban_r', kind: 'banner_red', x: 16.0, y: 2.1, layer: 'mid' },
    { id: 'tg_trophy', kind: 'trophy_pedestal', x: 14.2, y: 10.1, layer: 'mid' },
    { id: 'tg_sign', kind: 'signpost', x: 8.1, y: 12.1, layer: 'mid', interact: { label: '[E] Ler regulamento', action: 'dialogue', speaker: 'Regulamento do Torneio', text: 'Proibido armas, golpes mortais ou sair do tatame! Vença por nocaute, contagem ou queda para fora da arena.' } },
  ],

  // =========================================================================
  // 25º TORNEIO MUNDIAL (Saga Buu)
  // =========================================================================
  world_tournament_25: [
    { id: 'wt_arch', kind: 'tourney_arch', x: 10.0, y: 8.85, w: 4, layer: 'fg' },
    { id: 'wt_pennant_l', kind: 'pennant_line', x: 3.0, y: 10.75, w: 5, layer: 'fg' },
    { id: 'wt_pennant_r', kind: 'pennant_line', x: 16.0, y: 10.75, w: 5, layer: 'fg' },
    { id: 'wt_ban_l', kind: 'banner_gold', x: 4.2, y: 2.1, layer: 'mid' },
    { id: 'wt_ban_r', kind: 'banner_gold', x: 18.8, y: 2.1, layer: 'mid' },
    { id: 'wt_ban_r2', kind: 'banner_red', x: 18.8, y: 6.2, layer: 'mid' },
    { id: 'wt_ban_l2', kind: 'banner_red', x: 4.2, y: 6.2, layer: 'mid' },
    { id: 'wt_trophy', kind: 'trophy_pedestal', x: 16.6, y: 11.15, layer: 'mid' },
    { id: 'wt_desk', kind: 'check_in_desk', x: 6.1, y: 11.15, layer: 'mid' },
    { id: 'wt_fbox_l', kind: 'flower_box', x: 3.1, y: 15.1, layer: 'mid' },
    { id: 'wt_fbox_r', kind: 'flower_box', x: 19.6, y: 15.1, layer: 'mid' },
    { id: 'wt_sign', kind: 'signpost', x: 14.3, y: 15.4, layer: 'mid', interact: { label: '[E] Ler regulamento', action: 'dialogue', speaker: '25º Torneio Mundial', text: 'Chave Infantil + Chave Adulta! Lembre-se de visitar os bastidores antes das finais.' } },
  ],

  // =========================================================================
  // PLANETA DOS KAIOSHINS (Batalha Final — Kid Buu)
  // =========================================================================
  kaioshin_realm: [
    { id: 'kr_pil_nw', kind: 'kaioshin_pillar', x: 5.0, y: 2.1, layer: 'mid' },
    { id: 'kr_pil_ne', kind: 'kaioshin_pillar', x: 18.0, y: 2.1, layer: 'mid' },
    { id: 'kr_pil_sw', kind: 'kaioshin_pillar', x: 5.0, y: 10.6, layer: 'mid' },
    { id: 'kr_pil_se', kind: 'kaioshin_pillar', x: 18.0, y: 10.6, layer: 'mid' },
    { id: 'kr_orb_1', kind: 'kaioshin_orb', x: 8.6, y: 3.2, layer: 'fg' },
    { id: 'kr_orb_2', kind: 'kaioshin_orb', x: 14.4, y: 3.2, layer: 'fg' },
    { id: 'kr_braz_l', kind: 'brazier', x: 9.0, y: 14.2, layer: 'mid' },
    { id: 'kr_braz_r', kind: 'brazier', x: 14.0, y: 14.2, layer: 'mid' },
  ],

  // =========================================================================
  // ARENA DOS JOGOS DE CELL
  // =========================================================================
  cell_games_arena: [
    { id: 'cg_cam', kind: 'cell_camera', x: 20.5, y: 2.6, layer: 'mid', interact: { label: '[E] Olhar câmera', action: 'dialogue', speaker: 'Transmissão Mundial', text: 'Uma câmera abandonada pela equipe de TV ainda grava o silêncio tenso da arena.' } },
    { id: 'cg_braz_nw', kind: 'brazier', x: 6.2, y: 2.2, layer: 'mid' },
    { id: 'cg_braz_ne', kind: 'brazier', x: 19.8, y: 2.2, layer: 'mid' },
    { id: 'cg_broken_l', kind: 'broken_pillar', x: 3.4, y: 13.0, layer: 'mid' },
    { id: 'cg_broken_r', kind: 'broken_pillar', x: 22.0, y: 12.6, layer: 'mid' },
  ],

  // =========================================================================
  // FORTALEZA DE FREEZA (Namekusei)
  // =========================================================================
  namek_frieza_zone: [
    { id: 'nf_cond_1', kind: 'frieza_conduit', x: 5.0, y: 2.1, layer: 'mid' },
    { id: 'nf_cond_2', kind: 'frieza_conduit', x: 23.0, y: 2.1, layer: 'mid' },
    { id: 'nf_cond_3', kind: 'frieza_conduit', x: 5.0, y: 16.0, layer: 'mid' },
    { id: 'nf_cond_4', kind: 'frieza_conduit', x: 23.0, y: 16.0, layer: 'mid' },
  ],

  // =========================================================================
  // AMBIENTES NATURAIS E DE TREINO (Identidade regional)
  // =========================================================================
  bamboo_forest: [
    { id: 'bf_lan_1', kind: 'stone_lantern', x: 9.2, y: 3.4, layer: 'mid' },
    { id: 'bf_lan_2', kind: 'stone_lantern', x: 14.2, y: 7.4, layer: 'mid' },
    { id: 'bf_stump', kind: 'wood_stump', x: 7.1, y: 10.6, layer: 'mid' },
    { id: 'bf_sign', kind: 'signpost', x: 12.4, y: 2.1, layer: 'mid', interact: { label: '[E] Ler placa', action: 'dialogue', speaker: 'Bosque de Bambu', text: 'Norte: Casa de Yoru · Leste: Serra da Cratera.' } },
  ],
  crater_ridge: [
    { id: 'cr_deb_1', kind: 'crater_debris', x: 10.2, y: 7.4, layer: 'mid' },
    { id: 'cr_deb_2', kind: 'crater_debris', x: 14.0, y: 9.6, layer: 'mid' },
  ],
  mountain_trail: [
    { id: 'mt_sign', kind: 'signpost', x: 6.2, y: 7.4, layer: 'mid', interact: { label: '[E] Ler placa', action: 'dialogue', speaker: 'Trilha da Montanha', text: 'Oeste: Casa de Yoru · Leste: Cidade do Oeste.' } },
    { id: 'mt_bench', kind: 'bench', x: 16.2, y: 7.1, layer: 'mid' },
  ],
  lookout_training: [
    { id: 'lt_weights', kind: 'weights_rack', x: 7.0, y: 6.2, layer: 'mid' },
    { id: 'lt_braz_l', kind: 'brazier', x: 6.2, y: 12.0, layer: 'mid' },
    { id: 'lt_braz_r', kind: 'brazier', x: 17.2, y: 12.0, layer: 'mid' },
  ],
  wasteland_battlefield: [
    { id: 'wb_p1', kind: 'broken_pillar', x: 6.0, y: 5.0, layer: 'mid' },
    { id: 'wb_p2', kind: 'broken_pillar', x: 22.0, y: 14.0, layer: 'mid' },
  ],
  south_plains_arc3: [
    { id: 'sp_p1', kind: 'broken_pillar', x: 6.5, y: 4.5, layer: 'mid' },
    { id: 'sp_p2', kind: 'broken_pillar', x: 20.5, y: 13.0, layer: 'mid' },
  ],
};

export function drawWorldProp(
  ctx: CanvasRenderingContext2D,
  prop: WorldPropDef,
  time: number
) {
  const x = Math.round(prop.x * TS);
  const y = Math.round(prop.y * TS);
  const w = Math.round((prop.w ?? 1) * TS);
  const h = Math.round((prop.h ?? 1) * TS);

  switch (prop.kind) {
    // -----------------------------------------------------------------------
    // DOORS & WINDOWS & ROOFS
    // -----------------------------------------------------------------------
    case 'yoru_door': {
      // Open-framed traditional Japanese sliding shoji entrance with flanking warm panels & indigo noren
      r(ctx, x, y + 1, w, 26, '#3b210e');
      // Open interior threshold glow (clearly readable walkable opening)
      r(ctx, x + 16, y + 6, w - 32, 22, 'rgba(251, 191, 36, 0.24)');
      // Left & right slid-back shoji panels
      const g = 0.88 + Math.sin(time * 2.1) * 0.08;
      r(ctx, x + 2, y + 4, 13, 22, '#5c3415');
      r(ctx, x + w - 15, y + 4, 13, 22, '#5c3415');
      r(ctx, x + 4, y + 6, 9, 18, `rgba(254, 232, 168, ${g})`);
      r(ctx, x + w - 13, y + 6, 9, 18, `rgba(254, 220, 140, ${g})`);
      r(ctx, x + 4, y + 12, 9, 1.5, '#6b3e1b');
      r(ctx, x + 4, y + 18, 9, 1.5, '#6b3e1b');
      r(ctx, x + w - 13, y + 12, 9, 1.5, '#6b3e1b');
      r(ctx, x + w - 13, y + 18, 9, 1.5, '#6b3e1b');
      // Indigo noren curtain across top of open doorway
      r(ctx, x + 14, y + 1, w - 28, 7, '#1e3a5f');
      r(ctx, x + w / 2 - 1, y + 4, 2, 4, '#3b210e');
      r(ctx, x + 19, y + 3, 5, 3, '#fef3c7');
      r(ctx, x + w - 24, y + 3, 5, 3, '#fef3c7');
      // Woven welcome threshold mat
      r(ctx, x + 16, y + 26, w - 32, 5, '#7c2d12');
      r(ctx, x + 18, y + 27, w - 36, 3, '#b45309');
      break;
    }
    case 'yoru_window': {
      r(ctx, x + 2, y + 5, 24, 20, '#3b210e');
      r(ctx, x + 4, y + 7, 20, 16, '#fde68a');
      r(ctx, x + 4, y + 14, 20, 2, '#5c3415');
      r(ctx, x + 13, y + 7, 2, 16, '#5c3415');
      r(ctx, x + 1, y + 23, 26, 4, '#6b3e1b');
      break;
    }
    case 'yoru_chimney': {
      r(ctx, x + 6, y + 4, 14, 18, '#334155');
      r(ctx, x + 4, y + 2, 18, 5, '#475569');
      r(ctx, x + 7, y + 2, 12, 3, '#1e293b');
      // Soft rising animated smoke puffs
      for (let i = 0; i < 3; i++) {
        const phase = (time * 0.65 + i * 0.33) % 1;
        const sx = x + 13 + Math.sin(time * 2 + i * 2) * (3 + phase * 6);
        const sy = y - phase * 24;
        const sr = 3 + phase * 5.5;
        ctx.fillStyle = `rgba(241, 245, 249, ${(1 - phase) * 0.42})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'yoru_scroll': {
      r(ctx, x + 6, y + 2, 20, 24, '#fef3c7');
      r(ctx, x + 4, y + 1, 24, 3, '#7c2d12');
      r(ctx, x + 4, y + 25, 24, 3, '#7c2d12');
      // Kanji-inspired brushwork for 「再生」
      r(ctx, x + 13, y + 7, 6, 2, '#991b1b');
      r(ctx, x + 15, y + 9, 2, 12, '#991b1b');
      r(ctx, x + 11, y + 13, 10, 2, '#991b1b');
      break;
    }
    case 'yoru_porch_sign': {
      r(ctx, x + 6, y + 14, 4, 14, '#451a03');
      r(ctx, x + 2, y + 6, 12, 10, '#78350f');
      r(ctx, x + 3, y + 7, 10, 8, '#f5deb3');
      r(ctx, x + 5, y + 10, 6, 2, '#991b1b');
      break;
    }
    case 'cc_dome_logo': {
      // Iconic white-and-blue Capsule Corp emblem mounted over the curved dome roof
      shadow(ctx, x + w / 2, y + 26, 20, 5, 0.25);
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 14, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 14, 13.5, 0, Math.PI * 2);
      ctx.fill();
      // Classic red/blue diagonal capsule badge
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 14, 10, Math.PI * 0.15, Math.PI * 1.15);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 14, 10, Math.PI * 1.15, Math.PI * 2.15);
      ctx.fill();
      r(ctx, x + w / 2 - 4, y + 10, 8, 8, '#f8fafc');
      r(ctx, x + w / 2 - 2, y + 12, 4, 4, '#1e3a8a');
      break;
    }
    case 'cc_sliding_door': {
      shadow(ctx, x + w / 2, y + 29, w * 0.45, 5, 0.22);
      r(ctx, x + 2, y + 2, w - 4, 27, '#0f172a');
      r(ctx, x + 4, y + 4, w - 8, 24, '#bae6fd');
      r(ctx, x + 5, y + 5, w / 2 - 6, 22, '#7dd3fc');
      r(ctx, x + w / 2 + 1, y + 5, w / 2 - 6, 22, '#38bdf8');
      // Metallic frame & subtle diagonal glass reflection
      r(ctx, x + w / 2 - 1, y + 4, 2, 24, '#e2e8f0');
      r(ctx, x + 10, y + 7, 4, 12, 'rgba(255,255,255,0.55)');
      r(ctx, x + w - 16, y + 8, 3, 10, 'rgba(255,255,255,0.45)');
      // Glowing automatic door status bar
      r(ctx, x + 10, y + 1, w - 20, 3, '#22d3ee');
      r(ctx, x + 8, y + 28, w - 16, 4, '#475569');
      break;
    }
    case 'cc_window': {
      r(ctx, x + 2, y + 5, 28, 18, '#0f172a');
      r(ctx, x + 4, y + 7, 24, 14, '#0ea5e9');
      r(ctx, x + 6, y + 8, 20, 6, '#7dd3fc');
      r(ctx, x + 15, y + 7, 2, 14, '#f8fafc');
      r(ctx, x + 2, y + 21, 28, 3, '#cbd5e1');
      break;
    }
    case 'cc_antenna': {
      const blink = Math.sin(time * 5.2) > 0.25;
      r(ctx, x + 12, y + 10, 4, 20, '#64748b');
      r(ctx, x + 6, y + 18, 16, 3, '#94a3b8');
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x + 14, y + 9, 8, Math.PI * 0.15, Math.PI * 0.85, true);
      ctx.stroke();
      ctx.fillStyle = blink ? '#ef4444' : '#7f1d1d';
      ctx.beginPath();
      ctx.arc(x + 14, y + 4, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'house_door': {
      r(ctx, x + 4, y + 2, 22, 28, '#3b210e');
      r(ctx, x + 6, y + 4, 18, 26, '#8b4513');
      r(ctx, x + 8, y + 6, 14, 10, '#a0522d');
      r(ctx, x + 8, y + 18, 14, 10, '#a0522d');
      r(ctx, x + 20, y + 16, 3, 3, '#facc15');
      r(ctx, x + 6, y + 29, 18, 4, '#64748b');
      break;
    }
    case 'house_window': {
      r(ctx, x + 4, y + 6, 22, 18, '#334155');
      r(ctx, x + 6, y + 8, 18, 14, '#fef08a');
      r(ctx, x + 14, y + 8, 2, 14, '#334155');
      r(ctx, x + 6, y + 14, 18, 2, '#334155');
      r(ctx, x + 2, y + 23, 26, 3, '#475569');
      break;
    }
    case 'shop_awning_red':
    case 'shop_awning_blue': {
      const c1 = prop.kind === 'shop_awning_red' ? '#dc2626' : '#2563eb';
      const c2 = '#f8fafc';
      shadow(ctx, x + w / 2, y + 20, w * 0.48, 4, 0.2);
      for (let sx = 0; sx < w; sx += 8) {
        r(ctx, x + sx, y + 4, 8, 14, (sx / 8) % 2 === 0 ? c1 : c2);
        r(ctx, x + sx, y + 17, 8, 3, (sx / 8) % 2 === 0 ? '#7f1d1d' : '#cbd5e1');
      }
      r(ctx, x, y + 3, w, 2, '#0f172a');
      break;
    }
    case 'tourney_arch': {
      // Grand Tenkaichi Budokai vermilion & gold entrance arch
      r(ctx, x + 6, y + 2, 10, 32, '#991b1b');
      r(ctx, x + w - 16, y + 2, 10, 32, '#991b1b');
      r(ctx, x + 4, y + 2, 14, 5, '#fbbf24');
      r(ctx, x + w - 18, y + 2, 14, 5, '#fbbf24');
      r(ctx, x, y - 4, w, 12, '#7f1d1d');
      r(ctx, x + 2, y - 2, w - 4, 8, '#dc2626');
      r(ctx, x + 10, y - 1, w - 20, 6, '#facc15');
      r(ctx, x + w / 2 - 14, y - 2, 28, 8, '#fef08a');
      r(ctx, x + w / 2 - 6, y, 12, 4, '#991b1b');
      break;
    }
    case 'lookout_dome_door': {
      r(ctx, x + 10, y, w - 20, 28, '#e2e8f0');
      r(ctx, x + 18, y - 6, w - 36, 12, '#f8fafc');
      r(ctx, x + w / 2 - 4, y - 14, 8, 10, '#facc15');
      r(ctx, x + w / 2 - 14, y + 10, 28, 18, '#7c2d12');
      r(ctx, x + w / 2 - 11, y + 12, 22, 16, '#b45309');
      r(ctx, x + w / 2 - 1, y + 12, 2, 16, '#451a03');
      break;
    }
    case 'king_kai_door': {
      r(ctx, x + 12, y + 2, w - 24, 26, '#3b210e');
      r(ctx, x + 15, y + 4, w - 30, 22, '#92400e');
      r(ctx, x + 18, y + 6, w - 36, 10, '#fde68a');
      r(ctx, x + w - 22, y + 16, 4, 4, '#facc15');
      break;
    }

    // -----------------------------------------------------------------------
    // INTERIOR FURNITURE & COZY DECOR
    // -----------------------------------------------------------------------
    case 'rug_crimson': {
      r(ctx, x, y, w, h, '#7f1d1d');
      r(ctx, x + 3, y + 3, w - 6, h - 6, '#b91c1c');
      r(ctx, x + 6, y + 6, w - 12, h - 12, '#d97706');
      r(ctx, x + 9, y + 9, w - 18, h - 18, '#991b1b');
      break;
    }
    case 'rug_blue': {
      r(ctx, x, y, w, h, '#1e3a8a');
      r(ctx, x + 3, y + 3, w - 6, h - 6, '#2563eb');
      r(ctx, x + 6, y + 6, w - 12, h - 12, '#38bdf8');
      r(ctx, x + 9, y + 9, w - 18, h - 18, '#1e40af');
      break;
    }
    case 'futon_bed': {
      shadow(ctx, x + 16, y + 26, 14, 5, 0.25);
      r(ctx, x + 3, y + 4, 26, 22, '#0f172a');
      r(ctx, x + 4, y + 5, 24, 20, '#fef3c7');
      r(ctx, x + 6, y + 6, 20, 7, '#e2e8f0'); // pillow
      r(ctx, x + 4, y + 13, 24, 12, '#166534'); // green quilt
      r(ctx, x + 6, y + 15, 20, 3, '#22c55e');
      break;
    }
    case 'modern_bed': {
      shadow(ctx, x + 16, y + 26, 14, 5, 0.25);
      r(ctx, x + 3, y + 2, 26, 24, '#1e3a8a');
      r(ctx, x + 5, y + 4, 22, 6, '#f8fafc');
      r(ctx, x + 4, y + 10, 24, 15, '#3b82f6');
      r(ctx, x + 6, y + 12, 20, 4, '#93c5fd');
      break;
    }
    case 'chabudai_table': {
      shadow(ctx, x + 16, y + 22, 14, 6, 0.25);
      r(ctx, x + 3, y + 6, 26, 16, '#451a03');
      r(ctx, x + 5, y + 7, 22, 12, '#92400e');
      r(ctx, x + 6, y + 8, 20, 3, '#b45309');
      // Teapot & two cups
      r(ctx, x + 13, y + 9, 6, 6, '#334155');
      r(ctx, x + 15, y + 7, 2, 2, '#f8fafc');
      r(ctx, x + 8, y + 12, 4, 4, '#fef3c7');
      r(ctx, x + 21, y + 12, 4, 4, '#fef3c7');
      break;
    }
    case 'dining_table': {
      shadow(ctx, x + 16, y + 24, 16, 6, 0.22);
      r(ctx, x + 1, y + 6, 30, 16, '#451a03');
      r(ctx, x + 3, y + 8, 26, 12, '#d97706');
      r(ctx, x + 6, y + 10, 6, 6, '#f8fafc');
      r(ctx, x + 20, y + 10, 6, 6, '#f8fafc');
      r(ctx, x + 13, y + 9, 6, 4, '#ef4444');
      break;
    }
    case 'sofa_teal': {
      shadow(ctx, x + 16, y + 22, 15, 5, 0.24);
      r(ctx, x + 2, y + 6, 28, 16, '#0f172a');
      r(ctx, x + 3, y + 7, 26, 7, '#0f766e');
      r(ctx, x + 3, y + 14, 26, 7, '#14b8a6');
      r(ctx, x + 5, y + 15, 9, 4, '#5eead4');
      r(ctx, x + 18, y + 15, 9, 4, '#5eead4');
      break;
    }
    case 'coffee_table': {
      shadow(ctx, x + 14, y + 16, 11, 4, 0.2);
      r(ctx, x + 4, y + 6, 20, 10, '#334155');
      r(ctx, x + 5, y + 7, 18, 7, '#bae6fd');
      r(ctx, x + 8, y + 8, 6, 3, '#f8fafc');
      break;
    }
    case 'tv_stand': {
      shadow(ctx, x + 16, y + 24, 14, 4, 0.22);
      r(ctx, x + 3, y + 14, 26, 10, '#334155');
      r(ctx, x + 5, y + 4, 22, 12, '#0f172a');
      const flick = 0.78 + Math.sin(time * 9) * 0.14;
      r(ctx, x + 7, y + 6, 18, 8, `rgba(56, 189, 248, ${flick})`);
      break;
    }
    case 'kitchen_counter': {
      shadow(ctx, x + 16, y + 26, 15, 5, 0.22);
      r(ctx, x + 1, y + 4, 30, 22, '#451a03');
      r(ctx, x + 2, y + 5, 28, 8, '#cbd5e1');
      r(ctx, x + 2, y + 13, 28, 12, '#a16207');
      // Stove burner & rice pot
      r(ctx, x + 5, y + 6, 8, 6, '#334155');
      r(ctx, x + 7, y + 7, 4, 4, '#ef4444');
      r(ctx, x + 18, y + 4, 9, 8, '#e2e8f0');
      r(ctx, x + 20, y + 2, 5, 3, '#94a3b8');
      break;
    }
    case 'fridge': {
      shadow(ctx, x + 14, y + 28, 11, 4, 0.25);
      r(ctx, x + 4, y + 1, 20, 27, '#475569');
      r(ctx, x + 5, y + 2, 18, 11, '#f8fafc');
      r(ctx, x + 5, y + 14, 18, 13, '#e2e8f0');
      r(ctx, x + 19, y + 5, 2, 5, '#64748b');
      r(ctx, x + 19, y + 17, 2, 6, '#64748b');
      break;
    }
    case 'bookshelf': {
      r(ctx, x + 2, y + 2, 28, 26, '#3b210e');
      r(ctx, x + 4, y + 4, 24, 9, '#78350f');
      r(ctx, x + 4, y + 15, 24, 10, '#78350f');
      const cols = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7'];
      for (let i = 0; i < 5; i++) {
        r(ctx, x + 5 + i * 4.5, y + 5, 3.5, 8, cols[i]);
        r(ctx, x + 5 + i * 4.5, y + 16, 3.5, 9, cols[(i + 2) % 5]);
      }
      break;
    }
    case 'potted_plant': {
      shadow(ctx, x + 13, y + 25, 8, 3, 0.22);
      r(ctx, x + 8, y + 16, 10, 10, '#9a3412');
      r(ctx, x + 7, y + 14, 12, 3, '#c2410c');
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.arc(x + 13, y + 11, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(x + 11, y + 9, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'bonsai': {
      shadow(ctx, x + 16, y + 27, 10, 4, 0.22);
      r(ctx, x + 8, y + 18, 16, 8, '#475569');
      r(ctx, x + 7, y + 17, 18, 3, '#64748b');
      r(ctx, x + 14, y + 10, 4, 8, '#5c3415');
      ctx.fillStyle = '#14532d';
      ctx.beginPath();
      ctx.arc(x + 16, y + 9, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(x + 14, y + 7, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'flower_box': {
      shadow(ctx, x + 16, y + 22, 14, 4, 0.2);
      r(ctx, x + 2, y + 11, 28, 12, '#78350f');
      r(ctx, x + 4, y + 12, 24, 6, '#365314');
      const fc = ['#fb7185', '#fef08a', '#f472b6', '#38bdf8'];
      for (let i = 0; i < 4; i++) {
        r(ctx, x + 6 + i * 6, y + 9 + (i % 2), 4, 4, fc[i]);
      }
      break;
    }
    case 'bench': {
      shadow(ctx, x + 16, y + 23, 14, 4, 0.22);
      r(ctx, x + 2, y + 8, 28, 6, '#92400e');
      r(ctx, x + 2, y + 15, 28, 5, '#b45309');
      r(ctx, x + 4, y + 19, 3, 6, '#334155');
      r(ctx, x + 25, y + 19, 3, 6, '#334155');
      break;
    }
    case 'barrel': {
      shadow(ctx, x + 14, y + 24, 10, 4, 0.24);
      r(ctx, x + 6, y + 6, 16, 19, '#78350f');
      r(ctx, x + 5, y + 9, 18, 2, '#334155');
      r(ctx, x + 5, y + 19, 18, 2, '#334155');
      r(ctx, x + 7, y + 5, 14, 4, '#a16207');
      break;
    }
    case 'clothesline': {
      const sway = Math.sin(time * 2.2) * 1.6;
      r(ctx, x + 2, y + 8, 3, 22, '#5c3415');
      r(ctx, x + 48, y + 8, 3, 22, '#5c3415');
      r(ctx, x + 3, y + 10, 46, 1.5, '#f1f5f9');
      r(ctx, x + 9, y + 11, 10, 12 + sway * 0.4, '#38bdf8');
      r(ctx, x + 22, y + 11, 10, 11 - sway * 0.4, '#fef3c7');
      r(ctx, x + 35, y + 11, 9, 12 + sway * 0.4, '#fb7185');
      break;
    }

    // -----------------------------------------------------------------------
    // CAPSULE CORP & SHIP TECHNOLOGY
    // -----------------------------------------------------------------------
    case 'cc_computer': {
      shadow(ctx, x + 16, y + 25, 14, 4, 0.24);
      r(ctx, x + 2, y + 10, 28, 16, '#334155');
      r(ctx, x + 4, y + 3, 24, 13, '#0f172a');
      const blink = Math.sin(time * 4.5) > 0;
      r(ctx, x + 6, y + 5, 20, 9, '#0c4a6e');
      r(ctx, x + 8, y + 7, 10, 2, '#22d3ee');
      r(ctx, x + 8, y + 10, blink ? 14 : 9, 2, '#4ade80');
      r(ctx, x + 6, y + 19, 20, 4, '#cbd5e1');
      r(ctx, x + 20, y + 20, 3, 2, blink ? '#ef4444' : '#f59e0b');
      break;
    }
    case 'cc_server': {
      shadow(ctx, x + 16, y + 27, 12, 4, 0.25);
      r(ctx, x + 5, y + 2, 22, 26, '#1e293b');
      r(ctx, x + 7, y + 4, 18, 22, '#334155');
      for (let i = 0; i < 4; i++) {
        const on = Math.sin(time * 6 + i * 1.9) > 0;
        r(ctx, x + 9, y + 6 + i * 5, 14, 2, '#0f172a');
        r(ctx, x + 20, y + 6 + i * 5, 2, 2, on ? '#22d3ee' : '#22c55e');
      }
      break;
    }
    case 'cryo_pod': {
      shadow(ctx, x + 16, y + 29, 12, 4, 0.26);
      r(ctx, x + 6, y + 1, 20, 28, '#475569');
      r(ctx, x + 8, y + 4, 16, 20, '#0891b2');
      r(ctx, x + 10, y + 6, 12, 16, '#22d3ee');
      const bubY = (time * 18) % 14;
      r(ctx, x + 12, y + 20 - bubY, 2, 2, '#e0f2fe');
      r(ctx, x + 18, y + 21 - ((bubY + 7) % 14), 2, 2, '#e0f2fe');
      r(ctx, x + 5, y + 24, 22, 5, '#cbd5e1');
      break;
    }
    case 'gravity_console': {
      shadow(ctx, x + w / 2, y + 26, w * 0.45, 5, 0.25);
      r(ctx, x + 2, y + 6, w - 4, 20, '#1e293b');
      r(ctx, x + 6, y + 8, w - 12, 12, '#0c4a6e');
      const pulse = 0.55 + Math.sin(time * 4) * 0.35;
      ctx.strokeStyle = `rgba(56, 189, 248, ${pulse})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 14, 7, 0, Math.PI * 2);
      ctx.stroke();
      r(ctx, x + w / 2 - 2, y + 12, 4, 4, '#facc15');
      break;
    }
    case 'ship_bunk': {
      // Capsule Corp steel sleeping pod bunk with pillow, folded blanket & cyan reading LED
      shadow(ctx, x + 16, y + 26, 14, 4, 0.28);
      r(ctx, x + 2, y + 3, 28, 22, '#334155');
      r(ctx, x + 3, y + 4, 26, 4, '#94a3b8'); // headboard rail
      r(ctx, x + 4, y + 8, 24, 15, '#1e3a8a'); // mattress frame
      r(ctx, x + 5, y + 9, 8, 12, '#f8fafc'); // pillow
      r(ctx, x + 13, y + 9, 14, 12, '#2563eb'); // blanket
      r(ctx, x + 13, y + 9, 3, 12, '#93c5fd'); // folded top sheet
      r(ctx, x + 26, y + 5, 2, 2, '#22d3ee'); // status LED
      break;
    }
    case 'pipe_run': {
      r(ctx, x, y + 8, w, 6, '#64748b');
      r(ctx, x, y + 9, w, 2, '#cbd5e1');
      for (let px = 0; px < w; px += 24) {
        r(ctx, x + px + 10, y + 6, 4, 10, '#334155');
      }
      break;
    }
    case 'hover_bike': {
      const bob = Math.sin(time * 3.5) * 1.4;
      shadow(ctx, x + 18, y + 24, 16, 4, 0.22);
      r(ctx, x + 4, y + 10 + bob, 28, 10, '#ef4444');
      r(ctx, x + 8, y + 8 + bob, 14, 5, '#0f172a');
      r(ctx, x + 24, y + 6 + bob, 6, 7, '#38bdf8');
      r(ctx, x + 2, y + 14 + bob, 6, 5, '#facc15');
      break;
    }
    case 'radar_post': {
      r(ctx, x + 13, y + 12, 6, 18, '#64748b');
      r(ctx, x + 8, y + 4, 16, 12, '#0f172a');
      r(ctx, x + 10, y + 6, 12, 8, '#14532d');
      const sweep = Math.sin(time * 3) * 4;
      r(ctx, x + 15 + sweep, y + 9, 2, 2, '#facc15');
      break;
    }
    case 'cell_camera': {
      r(ctx, x + 14, y + 16, 4, 14, '#334155');
      r(ctx, x + 8, y + 8, 16, 10, '#475569');
      r(ctx, x + 4, y + 10, 6, 6, '#0f172a');
      r(ctx, x + 20, y + 10, 2, 2, Math.sin(time * 4) > 0 ? '#ef4444' : '#7f1d1d');
      break;
    }

    // -----------------------------------------------------------------------
    // OUTDOOR, TOURNAMENT, SACRED & ENVIRONMENTAL
    // -----------------------------------------------------------------------
    case 'signpost': {
      shadow(ctx, x + 14, y + 27, 8, 3, 0.22);
      r(ctx, x + 12, y + 14, 4, 14, '#5c3415');
      r(ctx, x + 3, y + 5, 22, 12, '#451a03');
      r(ctx, x + 5, y + 7, 18, 8, '#d6b485');
      r(ctx, x + 7, y + 10, 14, 2, '#78350f');
      break;
    }
    case 'stone_lantern': {
      shadow(ctx, x + 16, y + 27, 9, 3.5, 0.24);
      r(ctx, x + 11, y + 16, 10, 12, '#64748b');
      r(ctx, x + 9, y + 9, 14, 8, '#475569');
      const glow = 0.72 + Math.sin(time * 4.5 + prop.x) * 0.16;
      r(ctx, x + 12, y + 11, 8, 5, `rgba(254, 240, 138, ${glow})`);
      r(ctx, x + 7, y + 6, 18, 4, '#94a3b8');
      ctx.fillStyle = `rgba(254, 240, 138, ${glow * 0.24})`;
      ctx.beginPath();
      ctx.arc(x + 16, y + 13, 18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'brazier': {
      shadow(ctx, x + 16, y + 26, 10, 4, 0.25);
      r(ctx, x + 10, y + 16, 12, 10, '#334155');
      r(ctx, x + 6, y + 12, 20, 6, '#475569');
      const fl = 0.8 + Math.sin(time * 9 + prop.x * 2) * 0.2;
      ctx.fillStyle = `rgba(249, 115, 22, ${fl})`;
      ctx.beginPath();
      ctx.arc(x + 16, y + 10, 7, 0, Math.PI * 2);
      ctx.fill();
      r(ctx, x + 13, y + 5 + Math.sin(time * 12) * 1.5, 6, 7, '#fef08a');
      ctx.fillStyle = 'rgba(251, 146, 60, 0.2)';
      ctx.beginPath();
      ctx.arc(x + 16, y + 10, 22, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'banner_red':
    case 'banner_gold': {
      const col = prop.kind === 'banner_red' ? '#dc2626' : '#d97706';
      const trim = prop.kind === 'banner_red' ? '#facc15' : '#fef08a';
      const sway = Math.sin(time * 3 + prop.x) * 1.5;
      r(ctx, x + 6, y + 2, 20, 4, '#451a03');
      r(ctx, x + 8, y + 6, 16, 20, col);
      r(ctx, x + 8 + sway * 0.4, y + 24, 16, 4, trim);
      r(ctx, x + 13, y + 11, 6, 8, trim);
      break;
    }
    case 'pennant_line': {
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y + 6);
      ctx.quadraticCurveTo(x + w / 2, y + 14, x + w, y + 6);
      ctx.stroke();
      const colors = ['#ef4444', '#facc15', '#3b82f6', '#22c55e', '#f472b6'];
      for (let i = 0; i < Math.floor(w / 18); i++) {
        const px = x + 10 + i * 18;
        const py = y + 8 + Math.sin((i / (w / 18)) * Math.PI) * 4;
        ctx.fillStyle = colors[i % colors.length];
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + 10, py);
        ctx.lineTo(px + 5, py + 10);
        ctx.fill();
      }
      break;
    }
    case 'check_in_desk': {
      shadow(ctx, x + 16, y + 24, 15, 4, 0.22);
      r(ctx, x + 1, y + 8, 30, 16, '#451a03');
      r(ctx, x + 2, y + 9, 28, 6, '#f59e0b');
      r(ctx, x + 2, y + 15, 28, 8, '#78350f');
      r(ctx, x + 10, y + 10, 8, 4, '#f8fafc');
      break;
    }
    case 'trophy_pedestal': {
      shadow(ctx, x + 16, y + 27, 10, 4, 0.25);
      r(ctx, x + 9, y + 17, 14, 11, '#334155');
      r(ctx, x + 11, y + 12, 10, 6, '#b45309');
      r(ctx, x + 9, y + 5, 14, 8, '#facc15');
      r(ctx, x + 11, y + 6, 4, 4, '#fef9c3');
      break;
    }
    case 'weights_rack': {
      shadow(ctx, x + 16, y + 25, 14, 4, 0.22);
      r(ctx, x + 4, y + 14, 24, 4, '#475569');
      r(ctx, x + 2, y + 10, 6, 12, '#1e293b');
      r(ctx, x + 24, y + 10, 6, 12, '#1e293b');
      r(ctx, x + 3, y + 11, 2, 10, '#64748b');
      r(ctx, x + 25, y + 11, 2, 10, '#64748b');
      break;
    }
    case 'wood_stump': {
      shadow(ctx, x + 16, y + 24, 11, 4, 0.22);
      r(ctx, x + 7, y + 14, 18, 12, '#5c3415');
      ctx.fillStyle = '#d6b485';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 14, 9, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'water_jar': {
      // Namekian glazed ceramic water amphora with curved belly & turquoise rim
      shadow(ctx, x + 16, y + 25, 8, 3.2, 0.24);
      ctx.fillStyle = '#0f766e';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 18, 7.5, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#14b8a6';
      ctx.beginPath();
      ctx.ellipse(x + 14.5, y + 17, 4, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      r(ctx, x + 11, y + 8, 10, 4, '#0e7490');
      r(ctx, x + 10, y + 7, 12, 2.5, '#67e8f9');
      r(ctx, x + 12, y + 17, 8, 2, '#fef08a');
      break;
    }
    case 'kaioshin_pillar': {
      shadow(ctx, x + 16, y + 29, 12, 4, 0.28);
      r(ctx, x + 7, y + 2, 18, 28, '#475569');
      r(ctx, x + 9, y + 4, 14, 24, '#e2e8f0');
      r(ctx, x + 6, y + 1, 20, 5, '#facc15');
      r(ctx, x + 6, y + 25, 20, 5, '#facc15');
      r(ctx, x + 14, y + 8, 4, 14, '#f59e0b');
      break;
    }
    case 'kaioshin_orb': {
      const float = Math.sin(time * 2.8 + prop.x) * 4;
      ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
      ctx.beginPath();
      ctx.arc(x + 16, y + 12 + float, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(x + 16, y + 12 + float, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'dragon_pedestal': {
      shadow(ctx, x + 16, y + 26, 13, 5, 0.25);
      r(ctx, x + 5, y + 14, 22, 12, '#0f766e');
      r(ctx, x + 7, y + 10, 18, 6, '#facc15');
      const pulse = 0.7 + Math.sin(time * 3.5) * 0.25;
      ctx.fillStyle = `rgba(251, 146, 60, ${pulse})`;
      ctx.beginPath();
      ctx.arc(x + 16, y + 7, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'frieza_conduit': {
      const glow = 0.55 + Math.sin(time * 4 + prop.x) * 0.35;
      r(ctx, x + 9, y + 2, 14, 28, '#1e293b');
      r(ctx, x + 12, y + 4, 8, 24, `rgba(168, 85, 247, ${glow})`);
      r(ctx, x + 7, y + 2, 18, 4, '#475569');
      r(ctx, x + 7, y + 26, 18, 4, '#475569');
      break;
    }
    case 'crater_debris': {
      shadow(ctx, x + 16, y + 24, 12, 4, 0.22);
      r(ctx, x + 6, y + 12, 18, 12, '#334155');
      r(ctx, x + 10, y + 10, 10, 6, '#94a3b8');
      r(ctx, x + 14, y + 13, 4, 3, '#ef4444');
      break;
    }
    case 'broken_pillar': {
      shadow(ctx, x + 16, y + 25, 11, 4, 0.22);
      r(ctx, x + 9, y + 10, 14, 16, '#78716c');
      r(ctx, x + 9, y + 8, 10, 4, '#a8a29e');
      break;
    }
    case 'window_glow_warm': {
      const a = 0.14 + Math.sin(time * 2.2 + prop.x) * 0.04;
      const grad = ctx.createRadialGradient(x, y, 2, x, y, 28);
      grad.addColorStop(0, `rgba(254, 230, 138, ${a})`);
      grad.addColorStop(1, 'rgba(254, 230, 138, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x - 28, y - 28, 56, 56);
      break;
    }
    case 'window_glow_cyan': {
      const a = 0.14 + Math.sin(time * 2.6 + prop.x) * 0.04;
      const grad = ctx.createRadialGradient(x, y, 2, x, y, 28);
      grad.addColorStop(0, `rgba(56, 189, 248, ${a})`);
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x - 28, y - 28, 56, 56);
      break;
    }
  }
}

/**
 * Draw soft architectural contact shadows on walkable tiles directly south of solid roofs/walls.
 */
export function drawTileContactShadow(
  ctx: CanvasRenderingContext2D,
  tile: TileType,
  northTile: TileType | undefined,
  x: number,
  y: number
) {
  if (!northTile) return;
  const isWallOrRoof = (t: TileType) =>
    t === 'wall_wood' ||
    t === 'wall_stone' ||
    t === 'lab_wall' ||
    t === 'roof_red' ||
    t === 'roof_blue' ||
    t === 'frieza_wall' ||
    t === 'space_wall' ||
    t === 'cliff' ||
    t === 'canyon_wall' ||
    t === 'namek_house';
  if (!isWallOrRoof(tile) && isWallOrRoof(northTile)) {
    const grad = ctx.createLinearGradient(x, y, x, y + 12);
    grad.addColorStop(0, 'rgba(10, 14, 24, 0.34)');
    grad.addColorStop(1, 'rgba(10, 14, 24, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, TS, 12);
  }
}
