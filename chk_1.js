
'use strict';
/* =======================================================================
   诡秘对抗赛 MYSTERY DUEL
   单文件横版造兵对战 · 22 条神之途径 · 序列 9→0
   ======================================================================= */

/* ---------------------- 基础数据表 ---------------------- */
const SEQ_HP   = [70, 108, 166, 258, 392, 588, 880, 1330, 1990, 2960];
const SEQ_ATK  = [9, 14, 22, 33, 50, 75, 112, 168, 252, 372];
const SEQ_SPD  = [74, 73, 71, 69, 67, 65, 63, 61, 59, 57];
const SEQ_RNG  = [34, 34, 36, 38, 40, 44, 48, 54, 60, 66];
const SEQ_INT  = [1.00, 1.00, 0.98, 0.96, 0.94, 0.92, 0.90, 0.88, 0.86, 0.84];
const SEQ_COST = [44, 72, 116, 184, 288, 440, 656, 960, 1360, 1920];
const SEQ_CD   = [0.85, 1.2, 1.6, 2.2, 3.0, 4.2, 5.6, 7.5, 10.0, 14.0];
const SEQ_UNL  = [0, 220, 480, 850, 1400, 2100, 3000, 4200, 5800, 8000];
const SEQ_CAP  = [99, 12, 10, 9, 8, 7, 6, 5, 3, 1];

const ARCH = {
  melee:   {hp:1.12, atk:1.00, spd:1.05, rng:1.00, cost:1.00, size:28, label:'近战'},
  tank:    {hp:1.75, atk:0.74, spd:0.86, rng:1.00, cost:1.14, size:34, label:'重装'},
  ranged:  {hp:0.82, atk:0.96, spd:0.96, rng:2.55, cost:1.05, size:25, label:'远程'},
  mage:    {hp:0.74, atk:1.26, spd:0.94, rng:2.20, cost:1.14, size:26, label:'秘法'},
  support: {hp:0.84, atk:0.70, spd:1.00, rng:2.05, cost:1.02, size:25, label:'辅助'},
  assassin:{hp:0.72, atk:1.36, spd:1.46, rng:0.92, cost:1.06, size:25, label:'刺杀'},
  fly:     {hp:0.86, atk:1.06, spd:1.26, rng:1.00, cost:1.10, size:26, label:'飞行'}
};

/* =======================================================================
   兵种外观表：22 途径 × 10 序列 = 220 套独立形象
   k=躯干骨 kind  h=头饰  w=手持物  x=周身特效  a=该兵种强调色
   顺序：序列 9 → 序列 0
   ======================================================================= */
const LOOKS = {
diviner:[
 {k:'robe',h:'cap',w:'orb',x:'stars',a:'#cbb8ff'},
 {k:'suit',h:'jester',w:'dagger',x:'none',a:'#ff8b9a'},
 {k:'suit',h:'tophat',w:'cards',x:'petals',a:'#e8dcc0'},
 {k:'robe',h:'mask',w:'dagger',x:'fog',a:'#bfc7d6'},
 {k:'coat',h:'hat',w:'chain',x:'fog',a:'#c9b48a'},
 {k:'robe',h:'hood',w:'staff',x:'fog',a:'#9fb4ff'},
 {k:'robe',h:'lens',w:'book',x:'runes',a:'#d9c08a'},
 {k:'suit',h:'tophat',w:'orb',x:'stars',a:'#fff0c0'},
 {k:'suit',h:'hood',w:'lantern',x:'fog',a:'#c9b8a0'},
 {k:'robe',h:'mask',w:'scepter',x:'fog',a:'#ffd98a'}
],
apprentice:[
 {k:'coat',h:'cap',w:'none',x:'none',a:'#9cc0e8'},
 {k:'suit',h:'cap',w:'cards',x:'petals',a:'#7fd4ff'},
 {k:'robe',h:'hood',w:'orb',x:'stars',a:'#a8c8ff'},
 {k:'coat',h:'none',w:'book',x:'runes',a:'#cdd9ee'},
 {k:'coat',h:'hat',w:'staff',x:'fog',a:'#b8a888'},
 {k:'robe',h:'hood',w:'staff',x:'runes',a:'#7fa8ff'},
 {k:'winged',h:'hood',w:'none',x:'stars',a:'#9fd8ff'},
 {k:'robe',h:'hood',w:'scepter',x:'runes',a:'#8fb8ff'},
 {k:'robe',h:'tiara',w:'scepter',x:'stars',a:'#dfe9ff'},
 {k:'winged',h:'halo',w:'scepter',x:'stars',a:'#a8e0ff'}
],
thief:[
 {k:'coat',h:'hood',w:'dagger',x:'none',a:'#b99a7a'},
 {k:'suit',h:'hat',w:'pistol',x:'none',a:'#e8c66a'},
 {k:'coat',h:'lens',w:'orb',x:'runes',a:'#c0a8e0'},
 {k:'ragged',h:'hood',w:'lantern',x:'flame',a:'#ff9a4a'},
 {k:'robe',h:'cap',w:'orb',x:'fog',a:'#b8a0ff'},
 {k:'organic',h:'hood',w:'claw',x:'tentacle',a:'#8a6ab0'},
 {k:'suit',h:'mask',w:'staff',x:'runes',a:'#c9a0ff'},
 {k:'mech',h:'gear',w:'dagger',x:'gears',a:'#d0a060'},
 {k:'mech',h:'gear',w:'none',x:'gears',a:'#e0c070'},
 {k:'mech',h:'gear',w:'scepter',x:'gears',a:'#b090ff'}
],
spectator:[
 {k:'coat',h:'hat',w:'book',x:'none',a:'#cfd8e0'},
 {k:'coat',h:'lens',w:'none',x:'eye',a:'#b8d0e0'},
 {k:'coat',h:'none',w:'bell',x:'runes',a:'#e8e0d0'},
 {k:'robe',h:'hood',w:'scepter',x:'fog',a:'#a890d0'},
 {k:'robe',h:'cap',w:'orb',x:'fog',a:'#b0c0f0'},
 {k:'robe',h:'mask',w:'chain',x:'tentacle',a:'#a898c8'},
 {k:'robe',h:'veil',w:'chain',x:'runes',a:'#d8d0f0'},
 {k:'holy',h:'halo',w:'none',x:'eye',a:'#e8e8f0'},
 {k:'suit',h:'none',w:'book',x:'runes',a:'#e0d8c8'},
 {k:'winged',h:'crown',w:'book',x:'stars',a:'#d8d0e8'}
],
bard:[
 {k:'holy',h:'hood',w:'book',x:'petals',a:'#ffe9b0'},
 {k:'holy',h:'cowl',w:'lantern',x:'flame',a:'#ffe0a0'},
 {k:'holy',h:'tiara',w:'scepter',x:'flame',a:'#ffd070'},
 {k:'suit',h:'hat',w:'book',x:'runes',a:'#f0e8d8'},
 {k:'holy',h:'halo',w:'spear',x:'spark',a:'#fff0c0'},
 {k:'holy',h:'halo',w:'scepter',x:'spark',a:'#ffffff'},
 {k:'holy',h:'tiara',w:'shield',x:'runes',a:'#fff4d0'},
 {k:'winged',h:'halo',w:'wingblade',x:'stars',a:'#ffe8b0'},
 {k:'winged',h:'halo',w:'scepter',x:'stars',a:'#fff8e8'},
 {k:'winged',h:'crown',w:'scepter',x:'flame',a:'#ffd24a'}
],
reader:[
 {k:'coat',h:'lens',w:'book',x:'none',a:'#e0d0b0'},
 {k:'coat',h:'cap',w:'orb',x:'none',a:'#d8c8a8'},
 {k:'robe',h:'hood',w:'chain',x:'runes',a:'#c8b090'},
 {k:'robe',h:'hood',w:'book',x:'runes',a:'#e8dcc0'},
 {k:'robe',h:'cowl',w:'staff',x:'runes',a:'#b8a888'},
 {k:'robe',h:'veil',w:'cards',x:'eye',a:'#e8d8a8'},
 {k:'robe',h:'lens',w:'none',x:'eye',a:'#c8b8a0'},
 {k:'winged',h:'halo',w:'scepter',x:'eye',a:'#e8e4d8'},
 {k:'winged',h:'halo',w:'orb',x:'eye',a:'#fff0c8'},
 {k:'giant',h:'tiara',w:'scepter',x:'runes',a:'#ece4d4'}
],
sailor:[
 {k:'coat',h:'cap',w:'none',x:'none',a:'#8fb8d8'},
 {k:'ragged',h:'none',w:'ax',x:'none',a:'#c88a6a'},
 {k:'coat',h:'hat',w:'orb',x:'fog',a:'#d0b070'},
 {k:'winged',h:'hood',w:'wingblade',x:'spark',a:'#a8e0f0'},
 {k:'robe',h:'none',w:'bell',x:'drip',a:'#6fc8e0'},
 {k:'robe',h:'hood',w:'staff',x:'spark',a:'#90b0d8'},
 {k:'armor',h:'crown',w:'spear',x:'drip',a:'#4fc0e8'},
 {k:'wraith',h:'hood',w:'staff',x:'spark',a:'#7090c0'},
 {k:'armor',h:'crown',w:'spear',x:'spark',a:'#c0a0ff'},
 {k:'giant',h:'crown',w:'scepter',x:'spark',a:'#a070ff'}
],
mystic:[
 {k:'robe',h:'hood',w:'dagger',x:'runes',a:'#c88a96'},
 {k:'robe',h:'none',w:'bell',x:'runes',a:'#d0c0c0'},
 {k:'monk',h:'cowl',w:'chain',x:'fog',a:'#8a7880'},
 {k:'monk',h:'tiara',w:'staff',x:'petals',a:'#d06070'},
 {k:'monk',h:'hood',w:'staff',x:'fog',a:'#d8d0c0'},
 {k:'armor',h:'helm',w:'spear',x:'fog',a:'#a05060'},
 {k:'armor',h:'helm',w:'greatsword',x:'runes',a:'#c8a060'},
 {k:'monk',h:'cowl',w:'staff',x:'tentacle',a:'#b05060'},
 {k:'winged',h:'halo',w:'wingblade',x:'fog',a:'#a07090'},
 {k:'wraith',h:'none',w:'chain',x:'drip',a:'#c05060'}
],
undertaker:[
 {k:'coat',h:'cap',w:'claw',x:'none',a:'#9098a0'},
 {k:'ragged',h:'cap',w:'hammer',x:'none',a:'#a89070'},
 {k:'robe',h:'hood',w:'bell',x:'fog',a:'#a0b0c0'},
 {k:'robe',h:'hood',w:'staff',x:'runes',a:'#d8d0c0'},
 {k:'armor',h:'helm',w:'shield',x:'none',a:'#8898a8'},
 {k:'ragged',h:'helm',w:'sword',x:'drip',a:'#c8c0b0'},
 {k:'wraith',h:'hood',w:'staff',x:'fog',a:'#708090'},
 {k:'robe',h:'crown',w:'scythe',x:'fog',a:'#b0a8a0'},
 {k:'robe',h:'tiara',w:'scepter',x:'fog',a:'#e0dcd0'},
 {k:'winged',h:'crown',w:'scythe',x:'fog',a:'#d0d0c8'}
],
insomniac:[
 {k:'coat',h:'none',w:'lantern',x:'none',a:'#9aa8c8'},
 {k:'suit',h:'none',w:'book',x:'petals',a:'#b8c8e8'},
 {k:'wraith',h:'hood',w:'claw',x:'fog',a:'#8a6aa8'},
 {k:'robe',h:'veil',w:'bell',x:'fog',a:'#c8c8d8'},
 {k:'wraith',h:'hood',w:'staff',x:'drip',a:'#a0c0d0'},
 {k:'coat',h:'hat',w:'lantern',x:'fog',a:'#8898b8'},
 {k:'monk',h:'crown',w:'staff',x:'fog',a:'#6a5a8a'},
 {k:'wraith',h:'mask',w:'dagger',x:'fog',a:'#5a5a7a'},
 {k:'armor',h:'helm',w:'spear',x:'fog',a:'#7a7a9a'},
 {k:'wraith',h:'none',w:'scepter',x:'fog',a:'#4a4a6a'}
],
warrior:[
 {k:'armor',h:'helm',w:'sword',x:'none',a:'#b0c0d0'},
 {k:'ragged',h:'none',w:'claw',x:'none',a:'#c8b090'},
 {k:'coat',h:'cap',w:'ax',x:'none',a:'#a8b0c0'},
 {k:'armor',h:'crest',w:'sword',x:'spark',a:'#d0dce8'},
 {k:'armor',h:'helm',w:'shield',x:'none',a:'#8aa0c0'},
 {k:'coat',h:'hat',w:'sword',x:'none',a:'#c0c8d0'},
 {k:'armor',h:'crest',w:'spear',x:'spark',a:'#e0e8f0'},
 {k:'armor',h:'crown',w:'greatsword',x:'stars',a:'#f0e8d0'},
 {k:'giant',h:'helm',w:'greatsword',x:'spark',a:'#e8d0a0'},
 {k:'giant',h:'crown',w:'greatsword',x:'flame',a:'#c8a070'}
],
hunter:[
 {k:'coat',h:'cap',w:'bow',x:'none',a:'#d8a070'},
 {k:'ragged',h:'none',w:'dagger',x:'none',a:'#c88060'},
 {k:'ragged',h:'cap',w:'lantern',x:'flame',a:'#ff8040'},
 {k:'coat',h:'hat',w:'pistol',x:'none',a:'#a08080'},
 {k:'ragged',h:'hat',w:'scythe',x:'drip',a:'#d06040'},
 {k:'armor',h:'helm',w:'greatsword',x:'flame',a:'#b05040'},
 {k:'holy',h:'crown',w:'bell',x:'flame',a:'#e0b060'},
 {k:'robe',h:'hood',w:'staff',x:'spark',a:'#a0a8c0'},
 {k:'armor',h:'crown',w:'greatsword',x:'flame',a:'#e0a050'},
 {k:'robe',h:'crown',w:'scepter',x:'flame',a:'#ff5030'}
],
assassin:[
 {k:'suit',h:'mask',w:'dagger',x:'none',a:'#e08a9a'},
 {k:'robe',h:'veil',w:'dagger',x:'fog',a:'#b07090'},
 {k:'skirt',h:'tophat',w:'staff',x:'flame',a:'#c060e0'},
 {k:'skirt',h:'veil',w:'dagger',x:'petals',a:'#ff90b0'},
 {k:'robe',h:'hood',w:'whip',x:'drip',a:'#d05060'},
 {k:'wraith',h:'veil',w:'none',x:'fog',a:'#a0a0b0'},
 {k:'skirt',h:'tiara',w:'dagger',x:'stars',a:'#f0d0e0'},
 {k:'robe',h:'hood',w:'scepter',x:'spark',a:'#a04060'},
 {k:'wraith',h:'crown',w:'scepter',x:'flame',a:'#e05030'},
 {k:'skirt',h:'crown',w:'scepter',x:'drip',a:'#e03060'}
],
lawyer:[
 {k:'suit',h:'none',w:'book',x:'none',a:'#c0a070'},
 {k:'ragged',h:'none',w:'ax',x:'none',a:'#b09070'},
 {k:'suit',h:'hat',w:'orb',x:'none',a:'#e8c860'},
 {k:'suit',h:'tiara',w:'sword',x:'none',a:'#b090a0'},
 {k:'robe',h:'mask',w:'staff',x:'runes',a:'#a070c0'},
 {k:'suit',h:'crown',w:'scepter',x:'runes',a:'#9060a0'},
 {k:'robe',h:'mask',w:'staff',x:'flame',a:'#c060a0'},
 {k:'robe',h:'crown',w:'scepter',x:'fog',a:'#8070a0'},
 {k:'suit',h:'crown',w:'dagger',x:'runes',a:'#d0b070'},
 {k:'giant',h:'crown',w:'scepter',x:'runes',a:'#e8c060'}
],
arbiter:[
 {k:'coat',h:'cap',w:'hammer',x:'none',a:'#a0a8b0'},
 {k:'coat',h:'cap',w:'pistol',x:'none',a:'#c0c8d0'},
 {k:'coat',h:'none',w:'lantern',x:'none',a:'#d0d8e0'},
 {k:'suit',h:'wig',w:'hammer',x:'runes',a:'#e0d8c8'},
 {k:'armor',h:'helm',w:'chain',x:'spark',a:'#a0a8b8'},
 {k:'robe',h:'tiara',w:'book',x:'runes',a:'#e8e0c0'},
 {k:'ragged',h:'hood',w:'chain',x:'fog',a:'#908890'},
 {k:'holy',h:'tiara',w:'scepter',x:'runes',a:'#e8e4d8'},
 {k:'giant',h:'helm',w:'scepter',x:'runes',a:'#f0e8d0'},
 {k:'winged',h:'crown',w:'hammer',x:'spark',a:'#fff0d0'}
],
farmer:[
 {k:'ragged',h:'hat',w:'hammer',x:'petals',a:'#c8c070'},
 {k:'coat',h:'cap',w:'flask',x:'petals',a:'#e8e8d0'},
 {k:'robe',h:'tiara',w:'scythe',x:'petals',a:'#e0c060'},
 {k:'coat',h:'lens',w:'flask',x:'tentacle',a:'#a8b880'},
 {k:'organic',h:'horns',w:'staff',x:'tentacle',a:'#7aa050'},
 {k:'robe',h:'hood',w:'flask',x:'flame',a:'#d0b060'},
 {k:'giant',h:'hat',w:'none',x:'fog',a:'#807870'},
 {k:'organic',h:'hood',w:'staff',x:'tentacle',a:'#a0b080'},
 {k:'organic',h:'horns',w:'staff',x:'petals',a:'#6ab060'},
 {k:'giant',h:'tiara',w:'scepter',x:'petals',a:'#c8d070'}
],
apothecary:[
 {k:'coat',h:'cap',w:'flask',x:'none',a:'#e0a0b0'},
 {k:'coat',h:'hat',w:'whip',x:'tentacle',a:'#c09060'},
 {k:'suit',h:'none',w:'claw',x:'drip',a:'#e04060'},
 {k:'robe',h:'hood',w:'flask',x:'fog',a:'#b060a0'},
 {k:'robe',h:'hood',w:'book',x:'drip',a:'#c03050'},
 {k:'robe',h:'crown',w:'staff',x:'drip',a:'#a02040'},
 {k:'robe',h:'hood',w:'staff',x:'runes',a:'#c060c0'},
 {k:'organic',h:'none',w:'staff',x:'tentacle',a:'#e07090'},
 {k:'skirt',h:'tiara',w:'scepter',x:'petals',a:'#f0c0d0'},
 {k:'robe',h:'crown',w:'orb',x:'petals',a:'#e04070'}
],
criminal:[
 {k:'ragged',h:'none',w:'dagger',x:'drip',a:'#a07060'},
 {k:'winged',h:'none',w:'wingblade',x:'drip',a:'#c8a0a0'},
 {k:'coat',h:'hat',w:'sword',x:'none',a:'#a08080'},
 {k:'organic',h:'horns',w:'claw',x:'flame',a:'#c04030'},
 {k:'robe',h:'veil',w:'none',x:'petals',a:'#e080b0'},
 {k:'giant',h:'horns',w:'scepter',x:'flame',a:'#a03020'},
 {k:'wraith',h:'hood',w:'staff',x:'fog',a:'#907090'},
 {k:'suit',h:'tiara',w:'scepter',x:'drip',a:'#e03040'},
 {k:'organic',h:'crown',w:'scepter',x:'drip',a:'#90a050'},
 {k:'giant',h:'horns',w:'scepter',x:'tentacle',a:'#c03030'}
],
prisoner:[
 {k:'ragged',h:'none',w:'chain',x:'none',a:'#b0a080'},
 {k:'ragged',h:'none',w:'dagger',x:'none',a:'#a09080'},
 {k:'beast',h:'animal',w:'claw',x:'none',a:'#a09070'},
 {k:'ragged',h:'helm',w:'claw',x:'drip',a:'#90a080'},
 {k:'wraith',h:'none',w:'none',x:'fog',a:'#a0c0c0'},
 {k:'mech',h:'none',w:'none',x:'gears',a:'#c0a080'},
 {k:'monk',h:'cowl',w:'none',x:'fog',a:'#807880'},
 {k:'organic',h:'horns',w:'claw',x:'tentacle',a:'#908870'},
 {k:'giant',h:'horns',w:'claw',x:'drip',a:'#b08080'},
 {k:'giant',h:'hood',w:'chain',x:'runes',a:'#c8c0a0'}
],
seer:[
 {k:'robe',h:'hood',w:'orb',x:'stars',a:'#a090e0'},
 {k:'coat',h:'cap',w:'claw',x:'runes',a:'#b0a090'},
 {k:'robe',h:'tophat',w:'staff',x:'flame',a:'#9070d0'},
 {k:'robe',h:'hood',w:'book',x:'runes',a:'#d0c090'},
 {k:'robe',h:'tiara',w:'orb',x:'stars',a:'#8070d0'},
 {k:'robe',h:'mask',w:'staff',x:'runes',a:'#a080e0'},
 {k:'robe',h:'veil',w:'cards',x:'eye',a:'#c0a0f0'},
 {k:'holy',h:'none',w:'book',x:'stars',a:'#e8e0f0'},
 {k:'robe',h:'crown',w:'scepter',x:'runes',a:'#c0a0ff'},
 {k:'robe',h:'hood',w:'lantern',x:'stars',a:'#7050a0'}
],
polymath:[
 {k:'coat',h:'cap',w:'hammer',x:'gears',a:'#d0b080'},
 {k:'coat',h:'hat',w:'hammer',x:'none',a:'#c0a070'},
 {k:'coat',h:'lens',w:'orb',x:'none',a:'#d8c090'},
 {k:'mech',h:'gear',w:'none',x:'gears',a:'#d0a060'},
 {k:'robe',h:'hood',w:'orb',x:'stars',a:'#8090c0'},
 {k:'robe',h:'mask',w:'flask',x:'flame',a:'#c09060'},
 {k:'armor',h:'helm',w:'book',x:'runes',a:'#c0a070'},
 {k:'robe',h:'none',w:'book',x:'runes',a:'#d8c8a8'},
 {k:'holy',h:'halo',w:'book',x:'stars',a:'#f0e0b0'},
 {k:'winged',h:'gear',w:'greatsword',x:'gears',a:'#e0c070'}
],
monster:[
 {k:'organic',h:'none',w:'claw',x:'tentacle',a:'#a8a8a0'},
 {k:'mech',h:'gear',w:'hammer',x:'gears',a:'#a0a0a8'},
 {k:'suit',h:'cap',w:'cards',x:'petals',a:'#e8e0a0'},
 {k:'monk',h:'cowl',w:'none',x:'fog',a:'#806060'},
 {k:'suit',h:'tophat',w:'cards',x:'none',a:'#e0c060'},
 {k:'robe',h:'hood',w:'staff',x:'fog',a:'#707080'},
 {k:'wraith',h:'mask',w:'none',x:'runes',a:'#a090b0'},
 {k:'robe',h:'veil',w:'orb',x:'eye',a:'#d8d8e0'},
 {k:'beast',h:'none',w:'none',x:'gears',a:'#d0d8e0'},
 {k:'mech',h:'gear',w:'scepter',x:'gears',a:'#e8d090'}
]
};

/* =======================================================================
   兵种形象绘制：按 LOOKS 表给 220 个兵种各自的外观
   ======================================================================= */
const LOOK_AT = (function(){
  const m = {};
  for(const pid in LOOKS){
    LOOKS[pid].forEach(function(v,i){ m[pid+'|'+(9-i)] = v; });
  }
  return m;
})();
function lookOf(pathId, seq){
  return LOOK_AT[pathId+'|'+seq] || {k:'robe',h:'hood',w:'none',x:'none',a:'#d8d0c0'};
}

function hexA(hex, a){
  let h = (hex||'#cccccc').replace('#','');
  if(h.length===3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
  const n = parseInt(h,16)||0;
  return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')';
}

/* ---------- 兵种绘制：地面光池 + 圆角血条 + 徽章 ---------- */
function rrPath(ctx, x, y, w, h, r){
  r = Math.min(r, h/2, w/2);
  ctx.beginPath();
  ctx.moveTo(x+r, y);
  ctx.lineTo(x+w-r, y);
  ctx.quadraticCurveTo(x+w, y, x+w, y+r);
  ctx.lineTo(x+w, y+h-r);
  ctx.quadraticCurveTo(x+w, y+h, x+w-r, y+h);
  ctx.lineTo(x+r, y+h);
  ctx.quadraticCurveTo(x, y+h, x, y+h-r);
  ctx.lineTo(x, y+r);
  ctx.quadraticCurveTo(x, y, x+r, y);
  ctx.closePath();
}

/* ===== 兵种立绘（豆包 AI 生成，220 张，assets/units/*.webp） ===== */
const SPRITE = {};
let SPR_POKE = false;
function spriteURL(pathId, seq){ return 'assets/units/' + pathId + '_' + seq + '.webp'; }
function unitSprite(pathId, seq){
  const k = pathId + '_' + seq;
  if(k in SPRITE) return SPRITE[k];
  SPRITE[k] = null;
  const im = new Image();
  im.onload = function(){ SPRITE[k] = im; sprPoke(); };
  im.onerror = function(){ SPRITE[k] = false; };
  im.src = spriteURL(pathId, seq);
  return null;
}
/* 立绘缩放缓存：同一兵种同一像素高度只缩一次，混战时省掉每帧重采样 */
let SPR_S = Object.create(null), SPR_SN = 0;
function spriteScaled(spr, key, ih){
  const h = Math.max(8, Math.round(ih));
  const k = key + '|' + h;
  const hit = SPR_S[k];
  if(hit) return hit;
  const w = Math.max(1, Math.round(h * (spr.width / spr.height)));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.imageSmoothingQuality = 'high';
  x.drawImage(spr, 0, 0, w, h);
  if(SPR_SN > 420){ SPR_S = Object.create(null); SPR_SN = 0; }
  SPR_S[k] = c; SPR_SN++;
  return c;
}
function sprPoke(){
  if(SPR_POKE) return;
  SPR_POKE = true;
  setTimeout(function(){
    SPR_POKE = false;
    try{ if(document.querySelector('#ucards .ucard')) paintDock(); }catch(e){}
    try{ if(document.querySelectorAll('#app canvas.cprev').length) paintCodex(); }catch(e){}
  }, 80);
}
function preloadSprites(list){
  for(const id of list){ if(!id) continue;
    for(let q=9;q>=0;q--) unitSprite(id, q);
  }
}

function drawUnitNew(ctx, u, t){
  const s = u.st.size * 1.36 * (u.sizeMul || 1);
  const L = lookOf(u.pathId, u.seq);
  const C = u.color, A = L.a;
  const rimB = u.side==='left' ? '#f0d79a' : '#d85f58';
  const rim = u.side==='left' ? 'rgba(240,215,154,.52)' : 'rgba(216,95,88,.46)';
  const dk1 = u.side==='left' ? 'rgba(46,38,68,.97)' : 'rgba(72,30,38,.97)';
  const dk2 = u.side==='left' ? 'rgba(12,9,22,.99)' : 'rgba(20,8,12,.99)';
  const bob = Math.sin(t*3 + u.bob)*0.9;
  const baseY = s*0.32;
  const isL = u.side === 'left';

  ctx.save();
  ctx.translate(u.x, u.y);

  // —— 地面层（不随呼吸起伏）——
  ctx.fillStyle = 'rgba(0,0,0,.46)';
  ctx.beginPath(); ctx.ellipse(0, baseY, s*0.40, s*0.13, 0, 0, 6.29); ctx.fill();
  const sg2 = ctx.createRadialGradient(0, baseY, 1, 0, baseY, s*0.46);
  sg2.addColorStop(0,'rgba(0,0,0,.30)');
  sg2.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle = sg2;
  ctx.beginPath(); ctx.ellipse(0, baseY, s*0.46, s*0.16, 0, 0, 6.29); ctx.fill();
  if(!u.noRing){
    const c1 = isL ? 'rgba(240,215,154,' : 'rgba(216,95,88,';
    ctx.fillStyle = c1 + '0.055)';
    ctx.beginPath(); ctx.ellipse(0, baseY, s*0.66, s*0.22, 0, 0, 6.29); ctx.fill();
    ctx.strokeStyle = c1 + '0.15)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(0, baseY, s*0.66, s*0.22, 0, 0, 6.29); ctx.stroke();
    ctx.fillStyle = c1 + '0.05)';
    ctx.beginPath(); ctx.ellipse(0, baseY, s*0.52, s*0.17, 0, 0, 6.29); ctx.fill();
    ctx.strokeStyle = c1 + '0.52)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, baseY, s*0.52, s*0.17, 0, 0, 6.29); ctx.stroke();
  }

  // —— 身体 ——
  ctx.save();
  ctx.translate(0, bob);
  if(L.k==='giant') ctx.scale(1.12, 1.12);
  if(u.side==='right') ctx.scale(-1, 1);

  if(u.stealth) ctx.globalAlpha = 0.32;
  if(u.auraA||u.auraS||u.auraD){
    ctx.strokeStyle = C; ctx.globalAlpha = (u.stealth?0.12:0.18);
    ctx.beginPath(); ctx.arc(0,0,s*2.1,0,6.29); ctx.stroke();
    ctx.globalAlpha = u.stealth?0.32:1;
  }
  if(u.shield>0){
    ctx.strokeStyle='rgba(159,208,255,.40)'; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.arc(0,0,s*1.5,0,6.29); ctx.stroke();
    ctx.fillStyle='rgba(159,208,255,.05)';
    ctx.beginPath(); ctx.arc(0,0,s*1.5,0,6.29); ctx.fill();
  }
  ctx.lineCap='round'; ctx.lineJoin='round';
  const spr = unitSprite(u.pathId, u.seq);
  if(spr && spr.width){
    const ih0 = s*1.66;
    const sc = spriteScaled(spr, u.pathId + '_' + u.seq, ih0);
    const iw = sc.width, ih = sc.height;
    const bx0 = -iw*0.5, by0 = baseY - ih + s*0.10;
    if(u.stealth) ctx.globalAlpha = 0.45;
    ctx.drawImage(sc, bx0, by0);
    if(!u.stealth && !OPTS.lite){
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.13;
      ctx.drawImage(sc, bx0, by0);
      ctx.restore();
    } else { ctx.globalAlpha = 0.32; }
  } else {
    drawSigLayer(ctx, s, L, A, C, t, true);
    drawBody(ctx, s, L, C, A, rim, dk1, dk2, u);
    drawHead(ctx, s, L, C, A, rim, t);
    drawHand(ctx, s, L, C, A, rim, t);
    drawSigLayer(ctx, s, L, A, C, t, false);
  }

  // 序列徽记（带外辉）
  const sprTopY = (spr && spr.width) ? (s*0.32 - s*1.66) : (-s*1.02);
  const bx = 0, by = sprTopY - s*0.15, br = s*0.17;
  if(!u.noBadge){
  const halo = ctx.createRadialGradient(bx, by, br*0.6, bx, by, br*1.65);
  halo.addColorStop(0, A.replace(/[\d.]+\)$/, '0.20)'));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(bx, by, br*1.65, 0, 6.29); ctx.fill();

  ctx.beginPath(); ctx.arc(bx, by, br, 0, 6.29);
  ctx.fillStyle='rgba(6,4,12,.96)'; ctx.fill();
  ctx.strokeStyle=A; ctx.lineWidth=1.9; ctx.stroke();
  ctx.fillStyle='#f7efda';
  ctx.font='700 '+Math.round(s*0.30)+'px "Noto Serif SC",serif';
  ctx.textAlign='center'; ctx.textBaseline='middle';
  if(u.side==='right'){ ctx.save(); ctx.scale(-1,1); ctx.fillText(String(u.seq), 0, by); ctx.restore(); }
  else ctx.fillText(String(u.seq), 0, by);
  }

  // 状态点
  const sy = sprTopY - s*0.62;
  const dots = [];
  if(u.burnT>0) dots.push('#e08a3a');
  if(u.poiT>0) dots.push('#7fbd8f');
  if(u.stunT>0) dots.push('#e8d3a0');
  if(u.fearT>0) dots.push('#9a7ae0');
  if(u.curseT>0) dots.push('#a05a8a');
  if(u.slowT>0) dots.push('#6fa8dc');
  dots.slice(0,4).forEach((c,i)=>{
    ctx.fillStyle=c; ctx.beginPath(); ctx.arc(-s+3+i*6, sy, 2.1, 0, 6.29); ctx.fill();
  });

  // 血条
  if(u.hp < u.maxHp*0.999 || u.shield>0){
    const w = s*1.42, h = 4.2, hy = sprTopY - s*0.34;
    ctx.fillStyle = 'rgba(4,3,10,.80)';
    rrPath(ctx, -w/2-1.2, hy-1.2, w+2.4, h+2.4, (h+2.4)/2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.09)';
    rrPath(ctx, -w/2, hy, w, h, h/2); ctx.fill();
    const ratio = Math.max(0, Math.min(1, u.hp/u.maxHp));
    if(ratio > 0.001){
      const ww = Math.max(h, w*ratio);
      const g = ctx.createLinearGradient(0, hy, 0, hy+h);
      if(isL){ g.addColorStop(0,'#b6edbc'); g.addColorStop(.48,'#5fbb72'); g.addColorStop(1,'#2c6f41'); }
      else { g.addColorStop(0,'#f2b0a8'); g.addColorStop(.48,'#c95a52'); g.addColorStop(1,'#752725'); }
      ctx.fillStyle = g;
      rrPath(ctx, -w/2, hy, ww, h, h/2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.28)';
      rrPath(ctx, -w/2+1.4, hy+0.7, Math.max(h*0.5, ww-2.8), h*0.32, h*0.16); ctx.fill();
    }
    if(u.shield>0){
      const sw = w*Math.min(1, u.shield/(u.maxHp*0.4));
      ctx.fillStyle='rgba(159,208,255,.88)';
      rrPath(ctx, -w/2, hy-2.6, w, 1.6, 0.8); ctx.fillStyle='rgba(159,208,255,.16)'; ctx.fill(); rrPath(ctx, -w/2, hy-2.6, Math.max(2, sw), 1.6, 0.8); ctx.fillStyle='rgba(159,208,255,.88)'; ctx.fill();
    }
  }

  ctx.restore();
  ctx.restore();
}

function bodyGrad(ctx, s, C, A, dk1, dk2){
  const g = ctx.createLinearGradient(0, -s*1.72, 0, s*0.28);
  g.addColorStop(0, A);
  g.addColorStop(.28, C);
  g.addColorStop(.64, dk1);
  g.addColorStop(1, dk2);
  return g;
}

/* ---------------- 躯干 ---------------- */
function drawBody(ctx, s, L, C, A, rim, dk1, dk2, u){
  const k = L.k;
  const g = bodyGrad(ctx, s, C, A, dk1, dk2);
  if(k==='winged'){
    ctx.fillStyle = 'rgba(232,228,216,.16)';
    ctx.strokeStyle = A; ctx.lineWidth = 1.3; ctx.globalAlpha = .62;
    for(const dir of [-1,1]){
      ctx.beginPath();
      ctx.moveTo(dir*s*0.24, -s*1.06);
      ctx.quadraticCurveTo(dir*s*1.38, -s*1.66, dir*s*1.12, -s*0.32);
      ctx.quadraticCurveTo(dir*s*0.72, -s*0.56, dir*s*0.24, -s*0.80);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(dir*s*0.30, -s*0.86);
      ctx.quadraticCurveTo(dir*s*0.98, -s*1.18, dir*s*0.92, -s*0.54);
      ctx.stroke();
    }
    ctx.globalAlpha = u.stealth?0.32:1;
  }
  ctx.beginPath();
  if(k==='coat'){
    ctx.moveTo(-s*0.46, s*0.04);
    ctx.lineTo(-s*0.43, -s*0.96);
    ctx.quadraticCurveTo(-s*0.30, -s*1.24, 0, -s*1.26);
    ctx.quadraticCurveTo(s*0.30, -s*1.24, s*0.43, -s*0.96);
    ctx.lineTo(s*0.46, s*0.04);
    ctx.closePath();
  } else if(k==='armor'){
    ctx.moveTo(-s*0.44, -s*1.18);
    ctx.lineTo(-s*0.34, s*0.06);
    ctx.lineTo(s*0.34, s*0.06);
    ctx.lineTo(s*0.44, -s*1.18);
    ctx.closePath();
  } else if(k==='ragged'){
    ctx.moveTo(-s*0.48, s*0.02);
    ctx.quadraticCurveTo(-s*0.45, -s*0.90, -s*0.28, -s*1.26);
    ctx.lineTo(s*0.28, -s*1.26);
    ctx.quadraticCurveTo(s*0.45, -s*0.90, s*0.48, s*0.02);
    ctx.lineTo(s*0.32, s*0.14); ctx.lineTo(s*0.17, 0);
    ctx.lineTo(0, s*0.16); ctx.lineTo(-s*0.17, 0);
    ctx.lineTo(-s*0.32, s*0.14);
    ctx.closePath();
  } else if(k==='suit'){
    ctx.moveTo(-s*0.36, s*0.10);
    ctx.lineTo(-s*0.38, -s*0.98);
    ctx.quadraticCurveTo(-s*0.28, -s*1.24, 0, -s*1.26);
    ctx.quadraticCurveTo(s*0.28, -s*1.24, s*0.38, -s*0.98);
    ctx.lineTo(s*0.36, s*0.10);
    ctx.lineTo(0, s*0.02);
    ctx.closePath();
  } else if(k==='holy'){
    ctx.moveTo(-s*0.50, s*0.14);
    ctx.quadraticCurveTo(-s*0.46, -s*0.80, -s*0.26, -s*1.24);
    ctx.lineTo(s*0.26, -s*1.24);
    ctx.quadraticCurveTo(s*0.46, -s*0.80, s*0.50, s*0.14);
    ctx.quadraticCurveTo(0, s*0.30, -s*0.50, s*0.14);
    ctx.closePath();
  } else if(k==='monk'){
    ctx.moveTo(-s*0.52, s*0.10);
    ctx.quadraticCurveTo(-s*0.50, -s*0.86, -s*0.30, -s*1.22);
    ctx.lineTo(s*0.30, -s*1.22);
    ctx.quadraticCurveTo(s*0.50, -s*0.86, s*0.52, s*0.10);
    ctx.closePath();
  } else if(k==='organic'){
    ctx.moveTo(-s*0.48, s*0.06);
    ctx.bezierCurveTo(-s*0.60, -s*0.50, -s*0.36, -s*1.20, -s*0.04, -s*1.24);
    ctx.bezierCurveTo(s*0.34, -s*1.28, s*0.58, -s*0.60, s*0.48, s*0.04);
    ctx.bezierCurveTo(s*0.20, s*0.30, -s*0.20, s*0.28, -s*0.48, s*0.06);
    ctx.closePath();
  } else if(k==='skirt'){
    ctx.moveTo(-s*0.28, -s*1.24);
    ctx.lineTo(s*0.28, -s*1.24);
    ctx.quadraticCurveTo(s*0.34, -s*0.70, s*0.68, s*0.02);
    ctx.quadraticCurveTo(s*0.32, s*0.22, 0, s*0.08);
    ctx.quadraticCurveTo(-s*0.32, s*0.22, -s*0.68, s*0.02);
    ctx.quadraticCurveTo(-s*0.34, -s*0.70, -s*0.28, -s*1.24);
    ctx.closePath();
  } else if(k==='giant'){
    ctx.moveTo(-s*0.58, s*0.10);
    ctx.quadraticCurveTo(-s*0.56, -s*0.90, -s*0.34, -s*1.26);
    ctx.lineTo(s*0.34, -s*1.26);
    ctx.quadraticCurveTo(s*0.56, -s*0.90, s*0.58, s*0.10);
    ctx.quadraticCurveTo(0, s*0.26, -s*0.58, s*0.10);
    ctx.closePath();
  } else {
    ctx.moveTo(-s*0.52, s*0.04);
    ctx.quadraticCurveTo(-s*0.50, -s*0.84, -s*0.29, -s*1.28);
    ctx.lineTo(s*0.29, -s*1.28);
    ctx.quadraticCurveTo(s*0.50, -s*0.84, s*0.52, s*0.04);
    ctx.quadraticCurveTo(0, s*0.22, -s*0.52, s*0.04);
    ctx.closePath();
  }
  if(k==='beast'){
    ctx.save();
    ctx.translate(-s*0.02, -s*0.62); ctx.rotate(-0.16);
    ctx.beginPath(); ctx.ellipse(0,0,s*0.42,s*0.60,0,0,6.29);
    ctx.restore();
  }
  if(k==='mech'){
    ctx.rect(-s*0.40, -s*1.18, s*0.80, s*1.24);
  }
  if(k==='wraith'){
    const g2 = ctx.createLinearGradient(0, -s*1.3, 0, s*0.46);
    g2.addColorStop(0, A); g2.addColorStop(.24, C); g2.addColorStop(.55, dk1); g2.addColorStop(1, 'rgba(10,8,18,0)');
    ctx.beginPath();
    ctx.moveTo(-s*0.46, -s*0.10);
    ctx.quadraticCurveTo(-s*0.44, -s*0.90, -s*0.26, -s*1.26);
    ctx.lineTo(s*0.26, -s*1.26);
    ctx.quadraticCurveTo(s*0.44, -s*0.90, s*0.46, -s*0.10);
    ctx.quadraticCurveTo(s*0.24, s*0.38, 0, s*0.18);
    ctx.quadraticCurveTo(-s*0.24, s*0.38, -s*0.46, -s*0.10);
    ctx.closePath();
    ctx.fillStyle = g2; ctx.fill();
    ctx.strokeStyle = rim; ctx.lineWidth = 1.3; ctx.globalAlpha *= .8; ctx.stroke();
    ctx.globalAlpha = u.stealth?0.32:1;
  } else {
    ctx.fillStyle = g;
    ctx.shadowColor = C; ctx.shadowBlur = 10; ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = rim; ctx.lineWidth = 1.5; ctx.stroke();
  }
  // ---- 细节 ----
  ctx.lineWidth = 1.1;
  if(k==='robe'){
    ctx.strokeStyle='rgba(255,255,255,.20)';
    ctx.beginPath(); ctx.moveTo(-s*0.19,-s*1.22); ctx.lineTo(0,-s*1.00); ctx.lineTo(s*0.19,-s*1.22); ctx.stroke();
    ctx.strokeStyle=A; ctx.globalAlpha=.28;
    ctx.beginPath(); ctx.moveTo(-s*0.20,-s*0.76); ctx.lineTo(-s*0.26,s*0.02); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s*0.20,-s*0.76); ctx.lineTo(s*0.26,s*0.02); ctx.stroke();
    ctx.globalAlpha = u.stealth?0.32:1;
  } else if(k==='coat'){
    ctx.strokeStyle='rgba(255,255,255,.20)';
    ctx.beginPath(); ctx.moveTo(0,-s*1.20); ctx.lineTo(0,s*0.02); ctx.stroke();
    ctx.fillStyle=A; ctx.globalAlpha=.85;
    for(let i=0;i<3;i++){ ctx.beginPath(); ctx.arc(0,-s*0.92+i*s*0.22,s*0.04,0,6.29); ctx.fill(); }
    ctx.globalAlpha = u.stealth?0.32:1;
    ctx.strokeStyle=A; ctx.globalAlpha=.35;
    ctx.beginPath(); ctx.moveTo(-s*0.26,-s*1.14); ctx.lineTo(-s*0.05,-s*0.70); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s*0.26,-s*1.14); ctx.lineTo(s*0.05,-s*0.70); ctx.stroke();
    ctx.globalAlpha = u.stealth?0.32:1;
  } else if(k==='armor'){
    ctx.fillStyle='rgba(255,255,255,.16)';
    ctx.beginPath(); ctx.ellipse(-s*0.44,-s*1.04,s*0.20,s*0.13,0,0,6.29); ctx.fill();
    ctx.beginPath(); ctx.ellipse(s*0.44,-s*1.04,s*0.20,s*0.13,0,0,6.29); ctx.fill();
    ctx.strokeStyle=A; ctx.globalAlpha=.45;
    ctx.beginPath(); ctx.moveTo(0,-s*1.10); ctx.lineTo(0,-s*0.50); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s*0.30,-s*0.42); ctx.lineTo(s*0.30,-s*0.42); ctx.stroke();
    ctx.globalAlpha = u.stealth?0.32:1;
    ctx.fillStyle=A; ctx.globalAlpha=.40;
    ctx.fillRect(-s*0.30,-s*0.40,s*0.60,s*0.10);
    ctx.globalAlpha = u.stealth?0.32:1;
  } else if(k==='ragged'){
    ctx.strokeStyle='rgba(0,0,0,.55)';
    ctx.beginPath(); ctx.moveTo(-s*0.14,-s*0.72); ctx.lineTo(-s*0.06,-s*0.36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s*0.18,-s*0.52); ctx.lineTo(s*0.24,-s*0.24); ctx.stroke();
    ctx.strokeStyle=A; ctx.globalAlpha=.25;
    ctx.beginPath(); ctx.moveTo(-s*0.30,-s*0.92); ctx.lineTo(-s*0.22,-s*0.20); ctx.stroke();
    ctx.globalAlpha = u.stealth?0.32:1;
  } else if(k==='suit'){
    ctx.fillStyle=A; ctx.globalAlpha=.55;
    ctx.beginPath(); ctx.moveTo(-s*0.13,-s*1.16); ctx.lineTo(s*0.13,-s*1.16); ctx.lineTo(0,-s*0.70); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = u.stealth?0.32:1;
    ctx.strokeStyle='rgba(255,255,255,.22)';
    ctx.beginPath(); ctx.moveTo(0,-s*0.64); ctx.lineTo(0,0); ctx.stroke();
  } else if(k==='holy'){
    ctx.fillStyle='rgba(255,255,255,.22)';
    ctx.beginPath(); ctx.moveTo(-s*0.26,-s*1.24); ctx.lineTo(-s*0.10,-s*1.54); ctx.lineTo(-s*0.04,-s*1.18); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(s*0.26,-s*1.24); ctx.lineTo(s*0.10,-s*1.54); ctx.lineTo(s*0.04,-s*1.18); ctx.closePath(); ctx.fill();
    ctx.fillStyle=A; ctx.globalAlpha=.62;
    ctx.fillRect(-s*0.34,-s*0.50,s*0.68,s*0.11);
    ctx.globalAlpha = u.stealth?0.32:1;
    ctx.strokeStyle=A; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.arc(0,-s*0.90,s*0.13,0,6.29); ctx.stroke();
  } else if(k==='monk'){
    ctx.strokeStyle=A; ctx.lineWidth=2.2;
    ctx.beginPath(); ctx.moveTo(-s*0.44,-s*0.46); ctx.lineTo(s*0.44,-s*0.46); ctx.stroke();
    ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(-s*0.10,-s*0.46); ctx.lineTo(-s*0.16,-s*0.02); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s*0.10,-s*0.46); ctx.lineTo(s*0.16,-s*0.02); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,-s*0.46,s*0.08,0,6.29); ctx.stroke();
  } else if(k==='organic'){
    ctx.fillStyle=A; ctx.globalAlpha=.34;
    for(const p of [[-0.24,-0.86,0.11],[0.18,-0.60,0.14],[-0.10,-0.26,0.10],[0.26,-0.98,0.08]]){
      ctx.beginPath(); ctx.arc(s*p[0],s*p[1],s*p[2],0,6.29); ctx.fill();
    }
    ctx.globalAlpha = u.stealth?0.32:1;
    ctx.strokeStyle='rgba(255,255,255,.16)';
    ctx.beginPath(); ctx.moveTo(-s*0.20,-s*1.02); ctx.quadraticCurveTo(-s*0.02,-s*0.58,-s*0.14,-s*0.08); ctx.stroke();
  } else if(k==='skirt'){
    ctx.strokeStyle='rgba(255,255,255,.18)';
    for(let i=-1;i<=1;i++){
      ctx.beginPath(); ctx.moveTo(s*i*0.10,-s*0.64); ctx.quadraticCurveTo(s*i*0.32,-s*0.28,s*i*0.50,s*0.02); ctx.stroke();
    }
    ctx.fillStyle=A; ctx.globalAlpha=.55;
    ctx.fillRect(-s*0.27,-s*0.72,s*0.54,s*0.09);
    ctx.globalAlpha = u.stealth?0.32:1;
  } else if(k==='giant'){
    ctx.strokeStyle='rgba(0,0,0,.55)'; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(-s*0.12,-s*1.18); ctx.lineTo(-s*0.02,-s*0.78); ctx.lineTo(-s*0.16,-s*0.48); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s*0.18,-s*1.08); ctx.lineTo(s*0.10,-s*0.60); ctx.stroke();
    ctx.strokeStyle=A; ctx.globalAlpha=.55; ctx.lineWidth=1.8;
    ctx.beginPath(); ctx.moveTo(-s*0.34,-s*0.88); ctx.lineTo(s*0.34,-s*0.88); ctx.stroke();
    ctx.globalAlpha = u.stealth?0.32:1;
  } else if(k==='beast'){
    ctx.fillStyle='rgba(12,9,18,.85)';
    for(let i=0;i<4;i++){
      const bx = -s*0.42 + i*s*0.10, by = -s*1.06 + i*s*0.06;
      ctx.beginPath(); ctx.moveTo(bx,by); ctx.lineTo(bx-s*0.15,by-s*0.15); ctx.lineTo(bx-s*0.02,by+s*0.10); ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle='rgba(12,9,18,.9)'; ctx.lineWidth=s*0.13;
    ctx.beginPath(); ctx.moveTo(s*0.16,-s*0.22); ctx.lineTo(s*0.20,s*0.06); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s*0.36,-s*0.20); ctx.lineTo(s*0.42,s*0.06); ctx.stroke();
    ctx.strokeStyle=A; ctx.globalAlpha=.4; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.moveTo(-s*0.28,-s*0.92); ctx.lineTo(s*0.24,-s*0.80); ctx.stroke();
    ctx.globalAlpha = u.stealth?0.32:1;
  } else if(k==='mech'){
    ctx.strokeStyle='rgba(255,255,255,.24)'; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.moveTo(-s*0.40,-s*0.64); ctx.lineTo(s*0.40,-s*0.64); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0,-s*1.16); ctx.lineTo(0,-s*0.66); ctx.stroke();
    ctx.fillStyle=A; ctx.globalAlpha=.85;
    for(const p of [[-0.30,-0.96],[0.30,-0.96],[-0.30,-0.40],[0.30,-0.40]]){
      ctx.beginPath(); ctx.arc(s*p[0],s*p[1],s*0.05,0,6.29); ctx.fill();
    }
    ctx.globalAlpha = u.stealth?0.32:1;
    ctx.strokeStyle=A; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.arc(-s*0.46,-s*1.08,s*0.11,0,6.29); ctx.stroke();
    ctx.beginPath(); ctx.arc(s*0.46,-s*1.08,s*0.11,0,6.29); ctx.stroke();
  } else if(k==='winged'){
    ctx.strokeStyle='rgba(255,255,255,.20)';
    ctx.beginPath(); ctx.moveTo(0,-s*1.18); ctx.lineTo(0,-s*0.10); ctx.stroke();
  }
}

/* ---------------- 头部 ---------------- */
function drawHead(ctx, s, L, C, A, rim, t){
  const hy = -s*1.50, hr = s*0.285;
  const h = L.h;
  const k = L.k;
  ctx.save();
  if(k==='beast'){ ctx.translate(s*0.14, s*0.10); }
  // 后层
  if(h==='wig'){
    ctx.fillStyle='rgba(24,18,34,.96)';
    for(const dir of [-1,1]){
      ctx.beginPath();
      ctx.moveTo(dir*hr*0.7, hy-hr*0.6);
      ctx.quadraticCurveTo(dir*s*0.58, hy+s*0.14, dir*s*0.38, hy+s*0.72);
      ctx.quadraticCurveTo(dir*s*0.14, hy+s*0.48, dir*hr*0.5, hy+hr*0.4);
      ctx.closePath(); ctx.fill();
    }
  }
  if(h==='horns'){
    ctx.strokeStyle=A; ctx.lineWidth=Math.max(2, s*0.085);
    for(const dir of [-1,1]){
      ctx.beginPath();
      ctx.moveTo(dir*hr*0.72, hy-hr*0.60);
      ctx.quadraticCurveTo(dir*s*0.50, hy-s*0.36, dir*s*0.38, hy-s*0.92);
      ctx.stroke();
    }
  }
  if(h==='veil'){
    ctx.fillStyle=A; ctx.globalAlpha=.32;
    ctx.beginPath();
    ctx.moveTo(-hr*1.08, hy-hr*0.66);
    ctx.lineTo(hr*1.08, hy-hr*0.66);
    ctx.quadraticCurveTo(hr*1.55, hy+s*0.48, hr*0.54, hy+s*0.64);
    ctx.lineTo(-hr*0.54, hy+s*0.64);
    ctx.quadraticCurveTo(-hr*1.55, hy+s*0.48, -hr*1.08, hy-hr*0.66);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
  }
  if(h==='halo'){
    ctx.strokeStyle=A; ctx.globalAlpha=.22; ctx.lineWidth=7;
    ctx.beginPath(); ctx.ellipse(0, hy-hr*1.58, s*0.28, s*0.10, 0, 0, 6.29); ctx.stroke();
    ctx.globalAlpha=.92; ctx.lineWidth=2;
    ctx.beginPath(); ctx.ellipse(0, hy-hr*1.58, s*0.28, s*0.10, 0, 0, 6.29); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  if(h==='gear'){
    ctx.save(); ctx.translate(0, hy-hr*0.95); ctx.rotate(t*0.5);
    ctx.strokeStyle=A; ctx.lineWidth=1.8;
    ctx.beginPath(); ctx.arc(0,0,s*0.23,0,6.29); ctx.stroke();
    for(let i=0;i<6;i++){
      const a = i/6*6.283;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a)*s*0.20, Math.sin(a)*s*0.20);
      ctx.lineTo(Math.cos(a)*s*0.31, Math.sin(a)*s*0.31);
      ctx.stroke();
    }
    ctx.restore();
  }
  if(h==='jester'){
    for(const dir of [-1,1]){
      ctx.fillStyle='rgba(30,20,40,.97)'; ctx.strokeStyle=A; ctx.lineWidth=1.5;
      ctx.beginPath();
      ctx.moveTo(dir*hr*0.35, hy-hr*0.70);
      ctx.quadraticCurveTo(dir*s*0.46, hy-s*0.84, dir*s*0.56, hy-s*0.46);
      ctx.quadraticCurveTo(dir*s*0.26, hy-s*0.60, dir*hr*0.20, hy-hr*0.88);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle=A;
      ctx.beginPath(); ctx.arc(dir*s*0.56, hy-s*0.46, s*0.06, 0, 6.29); ctx.fill();
    }
  }
  // 头：竖椭圆，顶端受光，下颚沉入阴影
  const hw = hr*0.86;
  const hg = ctx.createLinearGradient(0, hy-hr*1.02, 0, hy+hr*1.10);
  hg.addColorStop(0, hexA(A,.36));
  hg.addColorStop(.46, hexA(A,.17));
  hg.addColorStop(.82, 'rgba(44,36,58,.95)');
  hg.addColorStop(1, 'rgba(20,14,30,.98)');
  ctx.beginPath(); ctx.ellipse(0, hy, hw, hr, 0, 0, 6.29);
  ctx.fillStyle=hg; ctx.fill();
  ctx.strokeStyle=hexA(A,.92); ctx.lineWidth=1.6;
  ctx.beginPath(); ctx.ellipse(0, hy, hw, hr, 0, 0, 6.29); ctx.stroke();
  // 侧光
  ctx.strokeStyle='rgba(255,255,255,.16)'; ctx.lineWidth=1;
  ctx.beginPath(); ctx.ellipse(0, hy, hw*0.94, hr*0.94, 0, Math.PI*1.10, Math.PI*1.62); ctx.stroke();
  // 两点幽光
  if(h==='helm'){
    ctx.fillStyle='rgba(150,220,255,.72)';
    ctx.fillRect(-hr*0.62, hy+hr*0.06, hr*1.24, Math.max(1.8, s*0.05));
  } else if(h==='mask'){
    // 面具自带眼缝
  } else {
    ctx.fillStyle='rgba(214,238,255,.88)'; ctx.shadowColor=A; ctx.shadowBlur=7;
    ctx.beginPath(); ctx.ellipse(-s*0.062, hy-hr*0.10, s*0.019, s*0.026, 0, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.ellipse( s*0.062, hy-hr*0.10, s*0.019, s*0.026, 0, 0, 6.29); ctx.fill();
    ctx.shadowBlur=0;
  }
  // 前层
  if(h==='hood'){
    ctx.beginPath();
    ctx.arc(0, hy, hr*1.42, Math.PI*1.02, Math.PI*1.92);
    ctx.quadraticCurveTo(-s*0.54, hy-s*0.36, -s*0.12, hy-s*0.46);
    ctx.quadraticCurveTo(-s*0.36, hy-s*0.08, -s*0.36, hy+s*0.18);
    ctx.closePath();
    ctx.fillStyle='rgba(13,9,21,.97)'; ctx.fill();
    ctx.strokeStyle=A; ctx.lineWidth=1.8; ctx.stroke();
  } else if(h==='cowl'){
    // 开口兜帽：环形包住头顶与两侧，露出面部
    ctx.beginPath();
    ctx.arc(0, hy, s*0.46, Math.PI*0.88, Math.PI*2.12, false);
    ctx.arc(0, hy, s*0.31, Math.PI*2.12, Math.PI*0.88, true);
    ctx.closePath();
    ctx.fillStyle='rgba(10,8,18,.98)'; ctx.fill();
    ctx.strokeStyle=A; ctx.lineWidth=1.8; ctx.stroke();
    ctx.fillStyle='rgba(216,238,255,.95)';
    ctx.beginPath(); ctx.ellipse(-s*0.082, hy+hr*0.04, s*0.024, s*0.032, 0, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.ellipse( s*0.082, hy+hr*0.04, s*0.024, s*0.032, 0, 0, 6.29); ctx.fill();
  } else if(h==='hat'){
    ctx.beginPath(); ctx.ellipse(0, hy-hr*0.74, s*0.60, s*0.12, 0, 0, 6.29);
    ctx.fillStyle='rgba(26,20,36,.98)'; ctx.fill();
    ctx.strokeStyle=A; ctx.lineWidth=1.5; ctx.stroke();
    ctx.fillStyle='rgba(26,20,36,.98)';
    ctx.fillRect(-s*0.23, hy-hr*0.74-s*0.44, s*0.46, s*0.44);
    ctx.strokeRect(-s*0.23, hy-hr*0.74-s*0.44, s*0.46, s*0.44);
    ctx.fillStyle=A; ctx.globalAlpha=.75;
    ctx.fillRect(-s*0.23, hy-hr*0.74-s*0.12, s*0.46, s*0.06);
    ctx.globalAlpha = 1;
  } else if(h==='tophat'){
    ctx.beginPath(); ctx.ellipse(0, hy-hr*0.78, s*0.44, s*0.10, 0, 0, 6.29);
    ctx.fillStyle='rgba(20,15,28,.98)'; ctx.fill();
    ctx.strokeStyle=A; ctx.lineWidth=1.5; ctx.stroke();
    ctx.fillStyle='rgba(20,15,28,.98)';
    ctx.fillRect(-s*0.19, hy-hr*0.78-s*0.52, s*0.38, s*0.52);
    ctx.strokeRect(-s*0.19, hy-hr*0.78-s*0.52, s*0.38, s*0.52);
  } else if(h==='cap'){
    ctx.beginPath(); ctx.arc(0, hy-hr*0.50, hr*1.18, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle='rgba(26,20,36,.98)'; ctx.fill();
    ctx.strokeStyle=A; ctx.lineWidth=1.5; ctx.stroke();
    ctx.strokeStyle=A; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(hr*0.66, hy-hr*0.54); ctx.lineTo(hr*1.80, hy-hr*0.42); ctx.stroke();
  } else if(h==='crown'){
    const y0 = hy-hr*0.80, w = s*0.32;
    ctx.beginPath(); ctx.moveTo(-w, y0);
    for(let i=0;i<5;i++){
      const x0 = -w + (i*2*w/5);
      ctx.lineTo(x0 + w*0.10, y0-s*0.27);
      ctx.lineTo(x0 + w*0.20, y0);
      ctx.lineTo(x0 + w*0.30, y0-s*0.27);
      ctx.lineTo(x0 + w*0.40, y0);
    }
    ctx.lineTo(w, y0); ctx.lineTo(w, y0+s*0.07); ctx.lineTo(-w, y0+s*0.07); ctx.closePath();
    ctx.fillStyle=A; ctx.globalAlpha=.92; ctx.fill(); ctx.globalAlpha=1;
    ctx.strokeStyle='rgba(255,255,255,.45)'; ctx.lineWidth=1.1; ctx.stroke();
    ctx.fillStyle='#fff8e0';
    ctx.beginPath(); ctx.arc(0, y0+s*0.02, s*0.05, 0, 6.29); ctx.fill();
  } else if(h==='tiara'){
    const y0 = hy-hr*0.80;
    ctx.strokeStyle=A; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(-s*0.24, y0); ctx.lineTo(s*0.24, y0); ctx.stroke();
    for(let i=-1;i<=1;i++){
      ctx.beginPath(); ctx.moveTo(i*s*0.15, y0); ctx.lineTo(i*s*0.15, y0-s*0.16); ctx.stroke();
    }
    ctx.fillStyle=A;
    ctx.save(); ctx.translate(0,y0-s*0.05); ctx.rotate(Math.PI/4);
    ctx.fillRect(-s*0.05,-s*0.05,s*0.10,s*0.10); ctx.restore();
  } else if(h==='mask'){
    ctx.beginPath(); ctx.ellipse(0, hy+hr*0.08, hr*0.96, hr*1.12, 0, 0, 6.29);
    const mg = ctx.createLinearGradient(0, hy-hr*1.05, 0, hy+hr*1.20);
    mg.addColorStop(0, hexA(A,.38));
    mg.addColorStop(.55, hexA(A,.14));
    mg.addColorStop(1, 'rgba(12,9,20,.99)');
    ctx.fillStyle=mg; ctx.fill();
    ctx.strokeStyle=hexA(A,.92); ctx.lineWidth=1.3; ctx.stroke();
    ctx.fillStyle='rgba(4,3,8,.95)';
    ctx.beginPath(); ctx.ellipse(-hr*0.34, hy-hr*0.04, hr*0.21, hr*0.13, 0, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.ellipse(hr*0.34, hy-hr*0.04, hr*0.21, hr*0.13, 0, 0, 6.29); ctx.fill();
    ctx.strokeStyle='rgba(8,6,14,.85)'; ctx.lineWidth=1.3;
    ctx.beginPath(); ctx.moveTo(-hr*0.34, hy+hr*0.46); ctx.quadraticCurveTo(0, hy+hr*0.62, hr*0.34, hy+hr*0.46); ctx.stroke();
  } else if(h==='helm'){
    ctx.beginPath();
    ctx.arc(0, hy, hr*1.18, Math.PI*0.92, Math.PI*2.08);
    ctx.lineTo(hr*1.04, hy+hr*0.88);
    ctx.lineTo(-hr*1.04, hy+hr*0.88);
    ctx.closePath();
    ctx.fillStyle='rgba(28,26,36,.98)'; ctx.fill();
    ctx.strokeStyle=rim; ctx.lineWidth=1.4; ctx.stroke();
    ctx.strokeStyle=A; ctx.lineWidth=1.6;
    ctx.beginPath(); ctx.moveTo(0, hy-hr*1.18); ctx.lineTo(0, hy-hr*0.34); ctx.stroke();
    ctx.strokeStyle='rgba(150,210,250,.65)'; ctx.lineWidth=1.8;
    ctx.beginPath(); ctx.moveTo(-hr*0.60, hy+hr*0.12); ctx.lineTo(hr*0.60, hy+hr*0.12); ctx.stroke();
  } else if(h==='animal'){
    ctx.fillStyle='rgba(16,12,24,.97)';
    for(const dir of [-1,1]){
      ctx.beginPath();
      ctx.moveTo(dir*hr*0.72, hy-hr*0.54);
      ctx.lineTo(dir*hr*1.42, hy-hr*1.58);
      ctx.lineTo(dir*hr*0.22, hy-hr*0.92);
      ctx.closePath(); ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(hr*0.80, hy-hr*0.16);
    ctx.lineTo(hr*1.66, hy+hr*0.26);
    ctx.lineTo(hr*0.78, hy+hr*0.60);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle=rim; ctx.lineWidth=1.1; ctx.stroke();
    ctx.fillStyle='rgba(210,236,255,.9)';
    ctx.beginPath(); ctx.ellipse(hr*0.24, hy-hr*0.12, s*0.020, s*0.028, 0, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-hr*0.24, hy-hr*0.12, s*0.020, s*0.028, 0, 0, 6.29); ctx.fill();
  } else if(h==='lens'){
    ctx.strokeStyle=A; ctx.lineWidth=1.8;
    ctx.beginPath(); ctx.arc(hr*0.50, hy-hr*0.02, s*0.11, 0, 6.29); ctx.stroke();
    ctx.globalAlpha=.4; ctx.strokeStyle='#fff'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.arc(hr*0.50, hy-hr*0.02, s*0.08, -2.2, 0.4); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.strokeStyle=A; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(hr*0.58, hy+s*0.08); ctx.lineTo(hr*0.86, hy+s*0.44); ctx.stroke();
  } else if(h==='crest'){
    ctx.strokeStyle=A; ctx.lineWidth=2.2;
    for(let i=-1;i<=1;i++){
      ctx.beginPath();
      ctx.moveTo(i*hr*0.32, hy-hr*0.92);
      ctx.quadraticCurveTo(i*hr*0.60, hy-hr*1.80, i*hr*0.22, hy-hr*2.02);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------------- 手持物 ---------------- */
function drawHand(ctx, s, L, C, A, rim, t){
  const w = L.w;
  const W1 = Math.max(1.8, s*0.09);
  ctx.save();
  ctx.translate(s*0.45, -s*0.90); ctx.scale(1.14,1.14); ctx.translate(-s*0.45, s*0.90);
  if(w!=='none'){
    // 持握的手
    ctx.beginPath(); ctx.arc(s*0.38, -s*0.86, s*0.10, 0, 6.29);
    ctx.fillStyle=A; ctx.globalAlpha=.92; ctx.fill(); ctx.globalAlpha=1;
    ctx.strokeStyle='rgba(0,0,0,.45)'; ctx.lineWidth=1; ctx.stroke();
  }
  if(w==='sword' || w==='greatsword'){
    const big = w==='greatsword';
    const ex = big ? 1.36 : 1.12, ey = big ? -1.74 : -1.50;
    ctx.strokeStyle='rgba(246,242,228,.96)'; ctx.lineWidth = big ? s*0.19 : s*0.12;
    ctx.beginPath(); ctx.moveTo(s*0.34, -s*0.70); ctx.lineTo(s*ex, s*ey); ctx.stroke();
    ctx.lineWidth = big ? s*0.10 : Math.max(1.3, s*0.065);
    ctx.beginPath(); ctx.moveTo(s*0.14, -s*(big?0.98:0.90)); ctx.lineTo(s*(big?0.68:0.62), -s*(big?0.46:0.54)); ctx.stroke();
    ctx.fillStyle=A; ctx.beginPath(); ctx.arc(s*ex, s*ey, s*0.06, 0, 6.29); ctx.fill();
  } else if(w==='dagger'){
    ctx.strokeStyle='rgba(240,236,222,.94)'; ctx.lineWidth=s*0.11;
    ctx.beginPath(); ctx.moveTo(s*0.38, -s*0.76); ctx.lineTo(s*0.86, -s*1.14); ctx.stroke();
    ctx.lineWidth=Math.max(1.2,s*0.055);
    ctx.beginPath(); ctx.moveTo(s*0.30, -s*0.86); ctx.lineTo(s*0.50, -s*0.68); ctx.stroke();
  } else if(w==='staff'){
    ctx.strokeStyle='rgba(214,194,152,.94)'; ctx.lineWidth=W1;
    ctx.beginPath(); ctx.moveTo(s*0.50, -s*0.22); ctx.lineTo(s*0.62, -s*2.00); ctx.stroke();
    ctx.fillStyle=A; ctx.shadowColor=A; ctx.shadowBlur=12;
    ctx.beginPath(); ctx.arc(s*0.62, -s*2.06, s*0.18, 0, 6.29); ctx.fill();
    ctx.shadowBlur=0;
  } else if(w==='bow'){
    ctx.strokeStyle='rgba(216,192,148,.94)'; ctx.lineWidth=W1;
    ctx.beginPath(); ctx.arc(s*0.24, -s*0.96, s*0.66, -1.05, 1.05); ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=1.1;
    ctx.beginPath();
    ctx.moveTo(s*0.24+Math.cos(-1.05)*s*0.66, -s*0.96+Math.sin(-1.05)*s*0.66);
    ctx.lineTo(s*0.24+Math.cos(1.05)*s*0.66, -s*0.96+Math.sin(1.05)*s*0.66);
    ctx.stroke();
  } else if(w==='orb'){
    ctx.fillStyle=A; ctx.shadowColor=A; ctx.shadowBlur=14;
    ctx.beginPath(); ctx.arc(s*0.64, -s*1.02, s*0.18, 0, 6.29); ctx.fill();
    ctx.shadowBlur=0;
    ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.lineWidth=1.1;
    ctx.beginPath(); ctx.ellipse(s*0.64, -s*1.02, s*0.26, s*0.10, t*0.8, 0, 6.29); ctx.stroke();
  } else if(w==='book'){
    ctx.fillStyle='rgba(240,230,206,.96)';
    ctx.beginPath(); ctx.moveTo(s*0.28,-s*0.98); ctx.lineTo(s*0.58,-s*1.10); ctx.lineTo(s*0.58,-s*0.70); ctx.lineTo(s*0.28,-s*0.62); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(s*0.60,-s*1.10); ctx.lineTo(s*0.88,-s*0.96); ctx.lineTo(s*0.88,-s*0.58); ctx.lineTo(s*0.60,-s*0.70); ctx.closePath(); ctx.fill();
    ctx.strokeStyle=A; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.moveTo(s*0.59,-s*1.10); ctx.lineTo(s*0.59,-s*0.70); ctx.stroke();
  } else if(w==='hammer'){
    ctx.strokeStyle='rgba(208,188,152,.94)'; ctx.lineWidth=W1;
    ctx.beginPath(); ctx.moveTo(s*0.32,-s*0.50); ctx.lineTo(s*0.86,-s*1.52); ctx.stroke();
    ctx.save(); ctx.translate(s*0.88,-s*1.56); ctx.rotate(-0.6);
    ctx.fillStyle=A; ctx.globalAlpha=.92;
    ctx.fillRect(-s*0.18,-s*0.11,s*0.36,s*0.22);
    ctx.globalAlpha=1; ctx.strokeStyle=rim; ctx.lineWidth=1.1; ctx.strokeRect(-s*0.18,-s*0.11,s*0.36,s*0.22);
    ctx.restore();
  } else if(w==='scythe'){
    ctx.strokeStyle='rgba(200,182,148,.94)'; ctx.lineWidth=W1;
    ctx.beginPath(); ctx.moveTo(s*0.66,-s*0.16); ctx.lineTo(s*0.54,-s*2.08); ctx.stroke();
    ctx.fillStyle=A; ctx.globalAlpha=.9;
    ctx.beginPath(); ctx.moveTo(s*0.54,-s*2.06);
    ctx.quadraticCurveTo(s*1.38,-s*2.14,s*1.42,-s*1.46);
    ctx.quadraticCurveTo(s*1.00,-s*1.82,s*0.54,-s*1.86);
    ctx.closePath(); ctx.fill(); ctx.globalAlpha=1;
    ctx.strokeStyle=rim; ctx.lineWidth=1; ctx.stroke();
  } else if(w==='scepter'){
    ctx.strokeStyle='rgba(216,196,152,.94)'; ctx.lineWidth=W1;
    ctx.beginPath(); ctx.moveTo(s*0.48,-s*0.34); ctx.lineTo(s*0.60,-s*1.88); ctx.stroke();
    ctx.save(); ctx.translate(s*0.60,-s*1.98); ctx.rotate(Math.PI/4);
    ctx.fillStyle=A; ctx.globalAlpha=.96;
    ctx.fillRect(-s*0.11,-s*0.11,s*0.22,s*0.22);
    ctx.globalAlpha=1; ctx.strokeStyle=rim; ctx.lineWidth=1; ctx.strokeRect(-s*0.11,-s*0.11,s*0.22,s*0.22);
    ctx.restore();
  } else if(w==='claw'){
    ctx.strokeStyle='rgba(242,234,216,.92)'; ctx.lineWidth=Math.max(1.5,s*0.065);
    for(const p of [[0.64,-0.48],[0.68,-0.76],[0.58,-1.04]]){
      ctx.beginPath(); ctx.moveTo(s*0.18,-s*0.90);
      ctx.quadraticCurveTo(s*0.50,-s*0.94,s*p[0],s*p[1]); ctx.stroke();
    }
  } else if(w==='lantern'){
    ctx.strokeStyle='rgba(202,192,172,.9)'; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.arc(s*0.62,-s*1.12,s*0.11,Math.PI,0); ctx.stroke();
    ctx.fillStyle=A; ctx.globalAlpha=.46;
    ctx.fillRect(s*0.48,-s*1.08,s*0.28,s*0.34);
    ctx.globalAlpha=1; ctx.strokeStyle=rim; ctx.lineWidth=1.2;
    ctx.strokeRect(s*0.48,-s*1.08,s*0.28,s*0.34);
    ctx.fillStyle='#fff3c0'; ctx.shadowColor='#ffd070'; ctx.shadowBlur=12;
    ctx.beginPath(); ctx.arc(s*0.62,-s*0.92,s*0.07,0,6.29); ctx.fill();
    ctx.shadowBlur=0;
  } else if(w==='chain'){
    ctx.strokeStyle='rgba(200,200,210,.92)'; ctx.lineWidth=Math.max(1.2,s*0.055);
    for(let i=0;i<3;i++){
      ctx.beginPath(); ctx.ellipse(s*(0.46+0.04*(i%2)), -s*(0.94+i*0.26), s*0.06, s*0.12, 0, 0, 6.29); ctx.stroke();
    }
  } else if(w==='cards'){
    for(let i=-1;i<=1;i++){
      ctx.save(); ctx.translate(s*0.58, -s*0.96); ctx.rotate(i*0.42);
      ctx.fillStyle='rgba(248,244,232,.97)';
      ctx.fillRect(-s*0.06,-s*0.18,s*0.12,s*0.36);
      ctx.strokeStyle=A; ctx.lineWidth=1.1; ctx.strokeRect(-s*0.06,-s*0.18,s*0.12,s*0.36);
      ctx.restore();
    }
  } else if(w==='spear'){
    ctx.strokeStyle='rgba(218,198,162,.94)'; ctx.lineWidth=Math.max(1.5,s*0.065);
    ctx.beginPath(); ctx.moveTo(s*0.06,-s*0.28); ctx.lineTo(s*1.30,-s*1.64); ctx.stroke();
    ctx.fillStyle='rgba(246,242,228,.96)';
    ctx.beginPath(); ctx.moveTo(s*1.46,-s*1.78); ctx.lineTo(s*1.20,-s*1.64); ctx.lineTo(s*1.32,-s*1.46); ctx.closePath(); ctx.fill();
  } else if(w==='shield'){
    ctx.beginPath();
    ctx.moveTo(s*0.34,-s*1.12); ctx.lineTo(s*0.86,-s*1.02); ctx.lineTo(s*0.90,-s*0.22);
    ctx.quadraticCurveTo(s*0.62,s*0.16,s*0.34,-s*0.14);
    ctx.closePath();
    ctx.fillStyle='rgba(16,13,26,.95)'; ctx.fill();
    ctx.fillStyle=A; ctx.globalAlpha=.38; ctx.fill(); ctx.globalAlpha=1;
    ctx.strokeStyle=rim; ctx.lineWidth=1.8; ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.32)'; ctx.lineWidth=1.3;
    ctx.beginPath(); ctx.moveTo(s*0.62,-s*0.96); ctx.lineTo(s*0.62,-s*0.22); ctx.stroke();
  } else if(w==='pistol'){
    ctx.strokeStyle='rgba(200,204,216,.96)'; ctx.lineWidth=Math.max(1.8,s*0.095);
    ctx.beginPath(); ctx.moveTo(s*0.40,-s*0.94); ctx.lineTo(s*0.96,-s*1.04); ctx.stroke();
    ctx.lineWidth=Math.max(1.3,s*0.07);
    ctx.beginPath(); ctx.moveTo(s*0.66,-s*0.96); ctx.lineTo(s*0.58,-s*0.62); ctx.stroke();
  } else if(w==='flask'){
    ctx.fillStyle=A; ctx.globalAlpha=.65;
    ctx.beginPath(); ctx.arc(s*0.56,-s*0.90,s*0.13,0,6.29); ctx.fill();
    ctx.globalAlpha=1;
    ctx.strokeStyle='rgba(232,232,244,.85)'; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.arc(s*0.56,-s*0.90,s*0.13,0,6.29); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s*0.52,-s*1.02); ctx.lineTo(s*0.52,-s*1.16); ctx.lineTo(s*0.60,-s*1.16); ctx.lineTo(s*0.60,-s*1.02); ctx.stroke();
  } else if(w==='wingblade'){
    ctx.fillStyle=A; ctx.globalAlpha=.6; ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.lineWidth=1.2;
    for(const dir of [-1,1]){
      ctx.beginPath();
      ctx.moveTo(dir*s*0.22,-s*0.94);
      ctx.quadraticCurveTo(dir*s*1.02,-s*1.38,dir*s*0.86,-s*0.42);
      ctx.quadraticCurveTo(dir*s*0.42,-s*0.58,dir*s*0.22,-s*0.80);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.globalAlpha=1;
  } else if(w==='whip'){
    ctx.strokeStyle=A; ctx.lineWidth=Math.max(1.4,s*0.06);
    ctx.beginPath(); ctx.moveTo(s*0.36,-s*0.74);
    ctx.bezierCurveTo(s*0.92,-s*1.40,s*1.58,-s*0.92,s*1.66,-s*0.14); ctx.stroke();
  } else if(w==='bell'){
    ctx.fillStyle='rgba(228,208,142,.9)';
    ctx.beginPath();
    ctx.moveTo(s*0.44,-s*1.24); ctx.lineTo(s*0.80,-s*1.24);
    ctx.lineTo(s*0.92,-s*0.88); ctx.quadraticCurveTo(s*0.62,-s*0.74,s*0.32,-s*0.88);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle=rim; ctx.lineWidth=1.1; ctx.stroke();
    ctx.fillStyle=A; ctx.beginPath(); ctx.arc(s*0.62,-s*0.78,s*0.06,0,6.29); ctx.fill();
  } else if(w==='ax'){
    ctx.strokeStyle='rgba(208,188,152,.94)'; ctx.lineWidth=W1;
    ctx.beginPath(); ctx.moveTo(s*0.28,-s*0.48); ctx.lineTo(s*0.94,-s*1.54); ctx.stroke();
    ctx.fillStyle='rgba(222,226,236,.92)';
    ctx.beginPath();
    ctx.moveTo(s*0.96,-s*1.56); ctx.quadraticCurveTo(s*1.42,-s*1.46,s*1.24,-s*1.08);
    ctx.quadraticCurveTo(s*1.04,-s*1.24,s*0.86,-s*1.34);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle=rim; ctx.lineWidth=1; ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 周身特效 ---------------- */
function drawSigLayer(ctx, s, L, A, C, t, back){
  const x = L.x;
  if(back){
    if(x==='tentacle'){
      ctx.strokeStyle=A; ctx.globalAlpha=.6; ctx.lineWidth=Math.max(1.6,s*0.065);
      for(const dir of [-1,1]){
        ctx.beginPath(); ctx.moveTo(dir*s*0.18,-s*1.02);
        ctx.bezierCurveTo(dir*s*0.94,-s*(1.52+0.10*Math.sin(t*2)),
                          dir*s*0.74,-s*(0.30+0.12*Math.cos(t*1.7)),
                          dir*s*1.00,-s*0.02);
        ctx.stroke();
      }
      ctx.globalAlpha=1;
    }
    return;
  }
  if(x==='stars'){
    ctx.fillStyle=A; ctx.shadowColor=A; ctx.shadowBlur=7;
    for(let i=0;i<4;i++){
      const a = t*0.9 + i*1.57;
      const rx = s*(0.66+0.10*Math.sin(t+i)), ry = s*(1.74+0.14*Math.cos(t*0.8+i));
      const px = Math.cos(a)*rx, py = -s*0.9 - Math.abs(Math.sin(a))*ry;
      const r = s*0.055;
      ctx.beginPath();
      ctx.moveTo(px, py-r*2); ctx.lineTo(px+r*0.6, py); ctx.lineTo(px, py+r*2); ctx.lineTo(px-r*0.6, py);
      ctx.closePath(); ctx.fill();
    }
    ctx.shadowBlur=0;
  } else if(x==='fog'){
    ctx.fillStyle=A; ctx.globalAlpha=.15;
    for(const p of [[-0.44,0.10,0.44,0.17],[0.40,0.16,0.38,0.15]]){
      const ox = Math.sin(t*0.9 + p[0]*6)*s*0.06;
      ctx.beginPath(); ctx.ellipse(s*p[0]+ox, s*p[1], s*p[2], s*p[3], 0, 0, 6.29); ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if(x==='flame'){
    for(let i=0;i<3;i++){
      const px = s*(-0.38+i*0.38), hgt = s*(0.24+0.11*Math.sin(t*7+i));
      ctx.fillStyle = i%2 ? A : 'rgba(255,196,110,.8)';
      ctx.beginPath();
      ctx.moveTo(px, s*0.06);
      ctx.quadraticCurveTo(px-s*0.11, -hgt*0.4, px, -hgt);
      ctx.quadraticCurveTo(px+s*0.11, -hgt*0.4, px, s*0.06);
      ctx.fill();
    }
  } else if(x==='spark'){
    ctx.strokeStyle=A; ctx.lineWidth=1.5; ctx.globalAlpha=.8;
    for(let i=0;i<2;i++){
      const a0 = t*3 + i*3.1;
      const x0 = s*0.32*Math.cos(a0), y0 = -s*0.9 + s*0.42*Math.sin(a0);
      ctx.beginPath(); ctx.moveTo(x0, y0);
      ctx.lineTo(x0+s*0.11, y0-s*0.17);
      ctx.lineTo(x0-s*0.02, y0-s*0.32);
      ctx.stroke();
    }
    ctx.globalAlpha=1;
  } else if(x==='runes'){
    ctx.strokeStyle=A; ctx.globalAlpha=.42; ctx.lineWidth=1.3;
    ctx.beginPath(); ctx.ellipse(0, s*0.92, s*0.82, s*0.25, 0, 0.2, Math.PI-0.2); ctx.stroke();
    ctx.globalAlpha=.8;
    for(let i=0;i<3;i++){
      const a = 0.5 + i*0.9;
      const px = Math.cos(a)*s*0.78, py = s*0.92 + Math.sin(a)*s*0.21;
      ctx.save(); ctx.translate(px,py); ctx.rotate(a);
      ctx.strokeRect(-s*0.04,-s*0.04,s*0.08,s*0.08);
      ctx.restore();
    }
    ctx.globalAlpha=1;
  } else if(x==='gears'){
    ctx.strokeStyle=A; ctx.globalAlpha=.65; ctx.lineWidth=1.3;
    for(let i=0;i<2;i++){
      const px = s*(i? 0.60 : -0.60), py = -s*(i? 1.44 : 1.66), r = s*(i?0.16:0.12);
      ctx.save(); ctx.translate(px,py); ctx.rotate(t*(i?-1.2:0.8));
      ctx.beginPath(); ctx.arc(0,0,r,0,6.29); ctx.stroke();
      for(let j=0;j<5;j++){
        const a = j/5*6.283;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a)*r, Math.sin(a)*r);
        ctx.lineTo(Math.cos(a)*r*1.5, Math.sin(a)*r*1.5);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalAlpha=1;
  } else if(x==='petals'){
    ctx.fillStyle=A;
    for(let i=0;i<3;i++){
      const ph = (t*0.5 + i*0.33) % 1;
      const px = s*(-0.54 + i*0.54 + 0.12*Math.sin(t*2+i));
      const py = -s*(2.0 - ph*2.1);
      ctx.globalAlpha = 0.9*(1-ph*0.6);
      ctx.save(); ctx.translate(px,py); ctx.rotate(t*2+i);
      ctx.beginPath(); ctx.ellipse(0,0,s*0.08,s*0.038,0,0,6.29); ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha=1;
  } else if(x==='snow'){
    ctx.fillStyle='#eef2f8';
    for(let i=0;i<4;i++){
      const ph = (t*0.6 + i*0.25) % 1;
      const px = s*(-0.6 + i*0.4 + 0.1*Math.sin(t+i));
      const py = -s*(2.1 - ph*2.2);
      ctx.globalAlpha = 0.85*(1-ph*0.5);
      ctx.beginPath(); ctx.arc(px,py,s*0.038,0,6.29); ctx.fill();
    }
    ctx.globalAlpha=1;
  } else if(x==='drip'){
    ctx.strokeStyle=A; ctx.globalAlpha=.7; ctx.lineWidth=1.5;
    for(let i=0;i<2;i++){
      const px = s*(i?0.36:-0.32);
      const len = s*(0.18+0.08*Math.sin(t*3+i));
      ctx.beginPath(); ctx.moveTo(px, s*0.14); ctx.lineTo(px, s*0.14+len); ctx.stroke();
      ctx.beginPath(); ctx.arc(px, s*0.14+len+s*0.045, s*0.04, 0, 6.29); ctx.fillStyle=A; ctx.fill();
    }
    ctx.globalAlpha=1;
  } else if(x==='eye'){
    const py = -s*2.10 + Math.sin(t*1.6)*s*0.06;
    ctx.fillStyle='rgba(240,232,208,.92)';
    ctx.beginPath(); ctx.ellipse(0, py, s*0.22, s*0.12, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle=A;
    ctx.beginPath(); ctx.arc(0, py, s*0.08, 0, 6.29); ctx.fill();
    ctx.fillStyle='#0b0813';
    ctx.beginPath(); ctx.arc(0, py, s*0.036, 0, 6.29); ctx.fill();
  }
}


/* 途径定义：id, 名称, 序列0名, 主色, 源质组, 10 个序列 */
const PATHS = [];
function P(id, name, god, color, group, desc, seqs){
  PATHS.push({id, name, god, color, group, desc, seqs});
}

/* 1 占卜家 */
P('diviner','占卜家','愚者','#8f7ae0','源堡','以占卜窥探命运，以秘偶操纵战场。',
[['占卜家','ranged',[['crit',.2,1.8]],'占卜敌手破绽，20% 几率造成双倍伤害'],
 ['小丑','melee',[['dodge',.22],['taunt']],'滑稽戏耍，22% 闪避并吸引敌方攻击'],
 ['魔术师','mage',[['crit',.15,2],['burn',8,3]],'火焰戏法，暴击并点燃目标'],
 ['无面人','assassin',[['stealth'],['first',2.2]],'伪装潜入，首击造成 220% 伤害'],
 ['秘偶大师','ranged',[['summon',6,1],['ls',.15]],'操纵秘偶，定期唤起傀儡作战'],
 ['诡法师','mage',[['splash',62,.6],['blink',5]],'诡术位移，范围秘法爆发'],
 ['古代学者','support',[['auraA',.2,170],['mark',.15,3]],'古代知识，标记弱点并增幅友军'],
 ['奇迹师','support',[['revive',1],['heal',90,4]],'创造奇迹，复活一名阵亡友军'],
 ['诡秘侍者','support',[['auraD',.2,210],['auraS',.15,210]],'侍奉诡秘，全队减伤并加速'],
 ['愚者','mage',[['revive',1],['boom',280,120],['trueD',.3]],'愚弄命运，陨落时引爆诡秘之力']]);

/* 2 学徒 */
P('apprentice','学徒','门','#6fa8dc','源堡','行走于灵界与现实的缝隙，以空间为兵刃。',
[['学徒','melee',[['crit',.12,1.6]],'勤学不辍，战斗中愈发精准'],
 ['戏法大师','assassin',[['dodge',.25]],'障眼法，四分之一攻击落空'],
 ['占星人','ranged',[['mark',.2,4]],'星象标记，使目标承受更多伤害'],
 ['记录官','ranged',[['first',1.8],['crit',.15,2]],'记录并复刻，首击格外沉重'],
 ['旅行家','assassin',[['blink',4],['dodge',.2]],'空间跳跃，越过前排直取后排'],
 ['秘法师','mage',[['splash',72,.7]],'秘法轰击，波及周围敌人'],
 ['漫游者','fly',[['auraS',.2,160]],'灵界漫游，为全队提速'],
 ['旅法师','mage',[['summon',8,2],['blink',5]],'开启传送门，召唤学徒助战'],
 ['星之匙','mage',[['stun',.3,1.2],['chain',3,.6]],'星门触手，连锁控制敌人'],
 ['门','mage',[['summon',5,2],['splash',92,.8],['shield',200,6]],'门扉洞开，无尽召唤与空间撕裂']]);

/* 3 偷盗者 */
P('thief','偷盗者','错误','#a06cc4','源堡','偷走你的力量、记忆，乃至命运本身。',
[['偷盗者','assassin',[['crit',.18,1.8],['ls',.1]],'窃取弱点，暴击并汲取生命'],
 ['诈骗师','ranged',[['curse',.2,3]],'花言巧语，削弱目标攻击'],
 ['解密学者','ranged',[['mark',.25,4],['trueD',.15]],'看破结构，部分伤害无视减伤'],
 ['盗火人','assassin',[['ls',.25],['burn',10,3]],'盗取生命之火，灼烧并回复'],
 ['窃梦家','mage',[['stun',.3,1.5]],'窃走梦境，使目标陷入沉睡'],
 ['寄生者','assassin',[['summon',5,1],['ls',.2]],'寄生宿主，陨落后孵化子体'],
 ['欺瞒导师','mage',[['dodge',.2],['curse',.25,4]],'谎言护身，并削弱敌人'],
 ['命运木马','assassin',[['blink',4],['exec',.2]],'替换命运，斩杀残血目标'],
 ['时之虫','fly',[['slow',.35,2],['chain',3,.7]],'啃噬时间，减速并连锁'],
 ['错误','mage',[['stun',.25,1],['trueD',.4],['boom',240,110]],'扭曲现实，让一切成为错误']]);

/* 4 观众 */
P('spectator','观众','空想家','#d9a35b','混沌海','冷眼旁观，然后改写你看到的一切。',
[['观众','ranged',[['mark',.12,3]],'旁观者的注视，标记破绽'],
 ['读心者','ranged',[['crit',.28,1.9]],'读取心思，精准命中要害'],
 ['心理医生','support',[['heal',70,4]],'心理治疗，持续回复友军'],
 ['催眠师','mage',[['stun',.35,1.5]],'催眠暗示，使目标无法行动'],
 ['梦境行者','mage',[['fear',.35,1.8],['poi',10,4]],'拖入梦境，惊恐并持续流失'],
 ['操纵师','mage',[['curse',.3,4],['mark',.2,4]],'操纵心智，双重削弱'],
 ['织梦人','mage',[['summon',7,2]],'编织梦境生物投入战场'],
 ['洞察者','support',[['auraA',.22,180],['crit',.2,1.8]],'洞察全局，提升全队杀伤'],
 ['作家','support',[['auraD',.18,200],['heal',110,4]],'书写结局，庇护并治愈同伴'],
 ['空想家','mage',[['summon',6,2],['splash',82,.8],['shield',260,7]],'空想具现，让想象成为真实']]);

/* 5 歌颂者 */
P('bard','歌颂者','太阳','#e8c46a','混沌海','以光与颂歌驱散黑暗，灼烧一切邪祟。',
[['歌颂者','support',[['heal',45,3],['auraD',.06,120]],'颂歌鼓舞，微幅治疗与减伤'],
 ['祈光人','support',[['heal',75,3.5]],'祈请圣光，治疗重伤友军'],
 ['太阳神官','mage',[['trueD',.3],['splash',52,.6]],'圣光灼烧，克制邪祟之躯'],
 ['公证人','support',[['shield',120,4],['auraD',.12,160]],'公证庇护，为友军披上圣盾'],
 ['光之祭司','mage',[['splash',86,.8]],'光爆轰击，净化一片区域'],
 ['无暗者','mage',[['stun',.2,1],['trueD',.25]],'驱散黑暗，短暂致盲敌人'],
 ['正义导师','support',[['auraA',.25,190]],'正义指引，大幅提升友军攻击'],
 ['逐光者','fly',[['auraS',.25,180],['crit',.2,2]],'逐光冲锋，速度与暴击齐升'],
 ['纯白天使','support',[['revive',1],['shield',220,6],['heal',100,4]],'圣洁庇护，复活并守护'],
 ['太阳','mage',[['splash',112,1],['burn',24,5],['trueD',.35]],'烈日当空，焚尽视野内一切']]);

/* 6 阅读者 */
P('reader','阅读者','白塔','#cfd8e3','混沌海','知识即力量，而白塔知晓一切。',
[['阅读者','ranged',[['mark',.15,3]],'阅读积累，逐步看穿对手'],
 ['推理学员','ranged',[['trueD',.2]],'逻辑推理，绕开部分防御'],
 ['守知者','support',[['shield',130,4]],'守护知识，为友军加持护盾'],
 ['博学者','mage',[['chain',3,.6]],'博学多术，法术在敌群间跳跃'],
 ['秘术导师','mage',[['chain',4,.7],['splash',55,.5]],'秘术连锁，连锁并溅射'],
 ['预言家','ranged',[['dodge',.25],['crit',.2,2]],'预见攻击，闪避后反击'],
 ['洞悉者','ranged',[['trueD',.4]],'洞悉本质，大量真实伤害'],
 ['智天使','support',[['auraS',.3,200],['auraA',.15,200]],'智慧光环，攻速与攻击同增'],
 ['全知之眼','support',[['mark',.3,5],['auraA',.2,220]],'全知标记，全场敌人无所遁形'],
 ['白塔','mage',[['trueD',.5],['chain',5,.7],['splash',70,.6]],'知识洪流，冲刷一切虚妄']]);

/* 7 水手 */
P('sailor','水手','暴君','#4f86c6','混沌海','风暴与雷霆的眷者，海洋即权柄。',
[['水手','melee',[['dodge',.15]],'水性灵动，小幅闪避'],
 ['暴怒之民','melee',[['rage',.4,.5]],'暴怒，残血时伤害剧增'],
 ['航海家','support',[['auraS',.2,160]],'航海号令，提升全队移速'],
 ['风眷者','fly',[['dodge',.25],['slow',.2,2]],'风之眷顾，闪避并减速敌人'],
 ['海洋歌者','mage',[['slow',.35,3],['splash',50,.5]],'海之歌，迟滞并波及'],
 ['灾难主祭','mage',[['splash',90,.8],['fear',.25,1.5]],'召唤灾难，震慑敌军'],
 ['海王','mage',[['slow',.4,2.5],['splash',96,.85]],'掀起海啸，大范围冲击'],
 ['天灾','mage',[['burn',20,5],['chain',4,.6]],'雷暴天灾，持续灼烧与连锁'],
 ['雷神','mage',[['chain',5,.75],['stun',.25,1]],'雷霆万钧，连锁麻痹'],
 ['暴君','mage',[['chain',6,.8],['splash',102,.9],['stun',.3,1.2]],'暴君雷罚，整片战场化为焦土']]);

/* 8 秘祈人 */
P('mystic','秘祈人','倒吊人','#8a5a5a','混沌海','以血肉献祭，以苦痛换取力量。',
[['秘祈人','melee',[['ls',.2]],'秘祈仪式，攻击汲取生命'],
 ['倾听者','ranged',[['crit',.3,2]],'倾听弱点，精准重击'],
 ['隐修士','tank',[['auraD',.15,140]],'隐修苦行，庇护周围友军'],
 ['蔷薇主教','tank',[['thorns',.35]],'蔷薇荆棘，反弹近身伤害'],
 ['牧羊人','support',[['summon',7,2]],'牧养信徒，召唤助战者'],
 ['黑骑士','melee',[['fear',.3,1.5],['splash',55,.5]],'黑骑冲锋，恐惧并撕裂'],
 ['三首圣堂','melee',[['pierce',3],['crit',.2,1.8]],'三首连击，同时命中多个目标'],
 ['秽语长老','mage',[['curse',.35,4],['poi',14,4]],'秽语诅咒，削弱并腐蚀'],
 ['暗天使','fly',[['blink',4],['crit',.25,2.2]],'暗翼俯冲，越过前排重创后排'],
 ['倒吊人','mage',[['exec',.35],['ls',.35],['splash',82,.7]],'献祭倒吊，处决弱者并汲取']]);

/* 9 收尸人 */
P('undertaker','收尸人','死神','#7d8b7a','永暗之河','死亡不是终点，只是另一支军队的开始。',
[['收尸人','melee',[['ls',.15],['regen',.02]],'收敛尸体，缓缓自愈'],
 ['掘墓人','melee',[['summon',8,1]],'掘开坟土，唤出骸骨'],
 ['通灵者','mage',[['summon',7,1],['trueD',.2]],'通灵唤魂，穿透防御'],
 ['死灵导师','support',[['summon',6,2]],'死灵军团，持续增兵'],
 ['看门人','tank',[['boom',90,80],['thorns',.2]],'冥界守门，陨落时爆散'],
 ['不死者','melee',[['revive',1],['ls',.2]],'不死之身，倒下后再度站起'],
 ['摆渡人','mage',[['stun',.3,1.5],['fear',.3,1.5]],'摆渡冥河，放逐并震慑'],
 ['死亡执政官','support',[['revive',1],['summon',8,1]],'死亡执政，令亡者归队'],
 ['苍白皇帝','support',[['auraD',.22,220],['poi',16,5]],'苍白笼罩，削弱并腐蚀全场'],
 ['死神','mage',[['exec',.4],['trueD',.4],['poi',20,5]],'死亡裁定，收割将逝之魂']]);

/* 10 不眠者 */
P('insomniac','不眠者','黑暗','#5b5f9e','永暗之河','长夜不眠，因为黑暗本身就是清醒的。',
[['不眠者','melee',[['crit',.15,1.7],['regen',.015]],'不眠不休，缓慢自愈'],
 ['午夜诗人','mage',[['fear',.3,1.5]],'午夜诗篇，令人胆寒'],
 ['梦魇','mage',[['poi',12,4],['fear',.2,1.2]],'梦魇缠身，持续侵蚀'],
 ['安魂师','support',[['heal',80,4],['shield',90,4]],'安魂曲，治疗并护佑'],
 ['灵巫','mage',[['curse',.3,4],['poi',12,4]],'灵界诅咒，双重削弱'],
 ['守夜人','tank',[['thorns',.3],['shield',120,4]],'守夜，反伤并自我护盾'],
 ['恐惧主教','mage',[['fear',.4,2],['curse',.25,4]],'恐惧领域，敌军四散'],
 ['隐秘之仆','assassin',[['stealth'],['crit',.3,2.2]],'隐秘潜行，背刺致命'],
 ['厄难骑士','melee',[['poi',18,4],['splash',60,.6],['rage',.5,.6]],'厄难缠身，越战越凶'],
 ['黑暗','mage',[['fear',.5,2.5],['trueD',.3],['splash',92,.8]],'黑暗降临，吞没整个战场']]);

/* 11 战士 */
P('warrior','战士','黄昏巨人','#b07a4a','永暗之河','最古老的答案：用拳头解决。',
[['战士','melee',[['crit',.12,1.6]],'战斗本能，稳定输出'],
 ['格斗家','melee',[['pierce',2],['crit',.15,1.7]],'格斗连击，贯穿前排'],
 ['武器大师','melee',[['trueD',.25]],'精通兵器，破开护甲'],
 ['黎明骑士','melee',[['splash',50,.5],['shield',80,4]],'黎明冲锋，携盾突进'],
 ['守护者','tank',[['auraD',.18,160],['taunt']],'守护，替友军承受攻击'],
 ['猎魔者','melee',[['trueD',.3],['crit',.2,2]],'猎魔，专克非凡之躯'],
 ['银骑士','tank',[['thorns',.4]],'银甲反伤，四成伤害返还'],
 ['荣耀者','melee',[['rage',.45,.6],['auraA',.15,160]],'荣耀，越战越勇并鼓舞同伴'],
 ['神明之手','melee',[['splash',82,.7],['stun',.3,1]],'神明之手，重击掀飞敌人'],
 ['黄昏巨人','tank',[['splash',122,1],['boom',200,110],['auraD',.2,220]],'黄昏巨人，践踏大地']]);

/* 12 猎人 */
P('hunter','猎人','红祭司','#c85a3a','黑皇帝','火焰、鲜血与狩猎的快感。',
[['猎人','ranged',[['crit',.25,1.8],['exec',.15]],'狩猎本能，专杀残血'],
 ['挑衅者','melee',[['taunt'],['thorns',.25]],'挑衅，吸引火力并反伤'],
 ['纵火家','mage',[['burn',18,4],['splash',45,.45]],'纵火，点燃一片'],
 ['阴谋家','ranged',[['mark',.25,5]],'阴谋标记，引导集火'],
 ['收割者','melee',[['exec',.3],['crit',.2,2]],'收割，斩杀后气势更盛'],
 ['铁血骑士','melee',[['splash',55,.55],['burn',10,3]],'铁血冲锋，撕裂并灼烧'],
 ['战争主教','support',[['auraA',.3,200]],'战争号令，全军攻击大涨'],
 ['天气术士','mage',[['splash',86,.8],['burn',16,4]],'召来火雨，覆盖战场'],
 ['征服者','melee',[['fear',.35,1.5],['curse',.3,4]],'征服，令敌人闻风丧胆'],
 ['红祭司','mage',[['burn',25,5],['splash',112,1],['trueD',.3]],'血祭之火，焚尽一切']]);

/* 13 刺客 */
P('assassin','刺客','魔女','#b0416b','深渊','欲望、痛苦与诅咒，都是武器。',
[['刺客','assassin',[['crit',.28,2]],'暗杀，直取要害'],
 ['教唆者','ranged',[['curse',.3,4],['fear',.15,1]],'教唆，挑动恐惧与内讧'],
 ['女巫','mage',[['poi',14,4],['curse',.25,4]],'巫术，中毒并削弱'],
 ['欢愉','assassin',[['ls',.35],['stun',.15,1]],'欢愉，汲取生命并麻痹'],
 ['痛苦','mage',[['poi',18,5],['curse',.2,3]],'痛苦加深，持续侵蚀'],
 ['绝望','mage',[['curse',.35,5],['fear',.3,2]],'绝望蔓延，敌军溃散'],
 ['不老','assassin',[['revive',1],['ls',.3]],'不老之身，倒下再度归来'],
 ['灾难','mage',[['splash',92,.85],['poi',16,4]],'灾难降临，腐蚀一片'],
 ['末日','mage',[['trueD',.45],['splash',100,.9]],'末日预言，真实伤害倾泻'],
 ['魔女','mage',[['stun',.4,2],['exec',.3],['ls',.3]],'魔女魅惑，令敌自相残杀']]);

/* 14 耕种者 */
P('farmer','耕种者','母亲','#6fa05a','母巢','大地、血肉与生长，皆归于母神。',
[['耕种者','melee',[['regen',.03],['ls',.1]],'耕种，缓慢恢复'],
 ['医师','support',[['heal',70,3.5]],'医术，治疗重伤友军'],
 ['丰收祭司','support',[['auraD',.15,160],['heal',50,4]],'丰收，庇护并回血'],
 ['生物学家','mage',[['summon',7,1]],'培育生物，投入战场'],
 ['德鲁伊','tank',[['regen',.05],['splash',45,.45]],'变形，坚韧并范围践踏'],
 ['古代炼金师','support',[['shield',140,4],['heal',80,4]],'炼金药剂，护盾与治疗'],
 ['抬棺人','tank',[['boom',120,90],['summon',10,1]],'抬棺，陨落后生出树人'],
 ['荒芜主母','mage',[['ls',.3],['poi',14,4]],'荒芜，吸取并腐蚀'],
 ['自然行者','mage',[['slow',.35,3],['summon',8,1]],'藤蔓缠绕，召唤自然之仆'],
 ['母亲','support',[['heal',140,4],['revive',1],['auraD',.2,240]],'母神庇佑，生生不息']]);

/* 15 药师 */
P('apothecary','药师','月亮','#a8607a','母巢','药剂、血液与月光下的蜕变。',
[['药师','ranged',[['poi',10,4]],'毒药剂，持续中毒'],
 ['驯兽师','mage',[['summon',6,1],['crit',.15,1.7]],'驯兽，驱使野兽'],
 ['吸血鬼','assassin',[['ls',.4]],'血之渴望，四成伤害转化为生命'],
 ['魔药教授','support',[['heal',85,4],['shield',100,4]],'魔药，治疗并护盾'],
 ['深红学者','mage',[['ls',.3],['splash',66,.65]],'深红血术，汲取并溅射'],
 ['巫王','mage',[['curse',.3,4],['summon',8,1]],'巫王，诅咒并召唤'],
 ['召唤大师','mage',[['summon',5,2]],'召唤血仆，源源不断'],
 ['创生者','mage',[['summon',6,2],['regen',.03]],'创生，制造血肉造物'],
 ['美神','mage',[['ls',.35],['stun',.25,1.2]],'美神魅惑，令敌失神'],
 ['月亮','mage',[['ls',.45],['splash',100,.9],['poi',20,5]],'血月降临，万物同蚀']]);

/* 16 律师 */
P('lawyer','律师','黑皇帝','#6b6b8a','黑皇帝','规则由胜利者书写，而你可以改写规则。',
[['律师','tank',[['shield',90,4]],'辩护，为自己开脱伤害'],
 ['野蛮人','melee',[['rage',.4,.55]],'野蛮，残血时暴走'],
 ['贿赂者','ranged',[['curse',.3,4],['loot',6]],'贿赂，削弱敌人并掠夺金币'],
 ['腐化男爵','melee',[['trueD',.3],['curse',.2,3]],'腐化，侵蚀护甲'],
 ['混乱导师','mage',[['stun',.25,1.2],['fear',.25,1.5]],'混乱，使敌阵自乱'],
 ['堕落伯爵','mage',[['exec',.3],['ls',.25]],'堕落，处决并汲取'],
 ['狂乱法师','mage',[['fear',.4,2],['splash',70,.7]],'狂乱，恐惧并爆裂'],
 ['熵之公爵','mage',[['poi',18,5],['trueD',.35]],'熵增，万物归于衰败'],
 ['弑序亲王','assassin',[['exec',.4],['crit',.3,2.2]],'弑序，专杀高位者'],
 ['黑皇帝','mage',[['curse',.45,6],['splash',96,.85],['trueD',.3]],'规则扭曲，全场陷入混乱']]);

/* 17 仲裁人 */
P('arbiter','仲裁人','审判者','#c9b06a','黑皇帝','秩序、律令与最后的审判。',
[['仲裁人','melee',[['crit',.15,1.7],['trueD',.1]],'仲裁，公正而沉重'],
 ['治安官','melee',[['slow',.25,2]],'治安，迟滞不法者'],
 ['审讯者','ranged',[['mark',.25,4],['trueD',.2]],'审讯，逼出破绽'],
 ['法官','ranged',[['exec',.3]],'判决，对重伤者格外致命'],
 ['惩戒骑士','melee',[['thorns',.3],['crit',.2,1.9]],'惩戒，以伤换伤'],
 ['律令法师','mage',[['stun',.35,1.5]],'律令，定身敌人'],
 ['混乱猎手','assassin',[['exec',.35],['blink',4]],'猎手，瞬移追杀残血'],
 ['平衡者','support',[['auraD',.2,180],['heal',90,4]],'平衡，分担并治疗'],
 ['秩序之手','support',[['auraD',.25,220],['shield',160,5]],'秩序之手，全队坚韧'],
 ['审判者','mage',[['chain',5,.8],['trueD',.4],['exec',.3]],'天罚审判，雷霆落于罪人']]);

/* 18 罪犯 */
P('criminal','罪犯','深渊','#8a3a3a','深渊','罪孽越深，力量越强。',
[['罪犯','melee',[['crit',.2,1.8]],'犯罪，出手狠辣'],
 ['折翼天使','fly',[['blink',4],['splash',42,.4]],'折翼俯冲，掠过前排'],
 ['连环杀手','assassin',[['exec',.25],['crit',.2,1.9]],'连环，杀戮不止'],
 ['恶魔','melee',[['burn',14,4],['fear',.2,1.2]],'恶魔之火，灼烧并恐吓'],
 ['欲望使徒','mage',[['stun',.25,1.5],['ls',.2]],'欲望，令敌失神并吸血'],
 ['魔鬼','mage',[['ls',.3],['curse',.3,4]],'契约，窃取力量'],
 ['呓语者','mage',[['fear',.35,2],['poi',14,4]],'呓语，精神污染'],
 ['鲜血大公','mage',[['splash',92,.85],['ls',.25]],'血池，范围汲取'],
 ['污秽君王','mage',[['poi',20,5],['curse',.3,5]],'污秽，腐蚀一切'],
 ['深渊','mage',[['exec',.45],['ls',.4],['splash',100,.9]],'深渊吞噬，无可挽回']]);

/* 19 囚犯 */
P('prisoner','囚犯','被缚者','#7a6a5a','深渊','束缚、疯狂与畸变的身体。',
[['囚犯','melee',[['rage',.35,.5]],'囚徒，绝境反扑'],
 ['疯子','melee',[['crit',.3,2.1],['dodge',.1]],'疯狂，毫无章法却致命'],
 ['狼人','melee',[['pierce',2],['ls',.2]],'狼人，撕咬并贯穿'],
 ['活尸','tank',[['revive',1]],'活尸，倒下后重新爬起'],
 ['怨魂','fly',[['dodge',.3],['trueD',.3]],'怨魂，物理难伤'],
 ['木偶','tank',[['thorns',.35],['shield',100,4]],'木偶，以线代甲'],
 ['沉默门徒','mage',[['stun',.35,1.6],['curse',.25,4]],'沉默，封锁敌人行动'],
 ['古代邪物','mage',[['fear',.4,2],['splash',82,.8]],'邪物，令战场陷入恐慌'],
 ['神孽','melee',[['rage',.5,.7],['ls',.3]],'神孽，伤痛即是力量'],
 ['被缚者','mage',[['slow',.5,3],['stun',.35,1.5],['trueD',.3]],'万物被缚，寸步难行']]);

/* 20 窥秘人 */
P('seer','窥秘人','隐者','#4a8a8a','知识荒野','窥探隐秘，然后付出血的代价。',
[['窥秘人','ranged',[['trueD',.15],['crit',.15,1.7]],'窥秘，穿透虚饰'],
 ['格斗学者','melee',[['crit',.18,1.8],['dodge',.12]],'格斗学，攻守兼备'],
 ['巫师','mage',[['splash',56,.55],['burn',10,3]],'巫师火球，点燃一片'],
 ['卷轴教授','mage',[['chain',3,.6],['poi',8,3]],'卷轴，法术连锁'],
 ['星象师','mage',[['splash',82,.8]],'陨石，从天而降'],
 ['神秘学家','mage',[['summon',7,1],['trueD',.2]],'召唤神秘生物'],
 ['预言大师','ranged',[['dodge',.3],['crit',.25,2]],'预言，先一步避开攻击'],
 ['贤者','support',[['auraA',.3,200],['trueD',.2]],'贤者，增幅全队'],
 ['知识皇帝','mage',[['chain',4,.75],['splash',86,.8]],'知识，化作洪流'],
 ['隐者','mage',[['stealth'],['trueD',.5],['splash',96,.9]],'隐匿真言，无形而致命']]);

/* 21 通识者 */
P('polymath','通识者','完美者','#7a8a9a','知识荒野','通晓万物，然后造出完美之物。',
[['通识者','melee',[['crit',.12,1.6],['dodge',.1]],'通识，样样本领'],
 ['考古学家','melee',[['loot',8],['regen',.02]],'考古，从战场挖出金币'],
 ['鉴定师','ranged',[['mark',.25,4],['trueD',.2]],'鉴定，看穿弱点'],
 ['机械专家','support',[['summon',7,1],['shield',100,4]],'机械傀儡，随行作战'],
 ['天文学家','mage',[['splash',86,.8]],'星轨炮，精准轰击'],
 ['炼金术士','mage',[['boom',110,80],['splash',60,.6]],'炼金炸弹，爆炸与溅射'],
 ['奥秘学者','support',[['shield',150,4],['auraD',.15,180]],'奥秘护盾，庇护全队'],
 ['知识导师','support',[['auraA',.22,190],['auraS',.18,190]],'教导，全面提升'],
 ['启蒙者','support',[['auraA',.28,210],['heal',100,4]],'启蒙，鼓舞并治愈'],
 ['完美者','melee',[['crit',.25,2],['auraD',.15,200],['trueD',.25],['shield',180,6]],'完美造物，无懈可击']]);

/* 22 怪物 */
P('monster','怪物','命运之轮','#a89050','命运','概率、厄运与命运的恶作剧。',
[['怪物','melee',[['crit',.25,2.1],['dodge',.1]],'怪力，随机而暴烈'],
 ['机器','tank',[['shield',100,4],['thorns',.2]],'机械体，坚硬反震'],
 ['幸运儿','ranged',[['dodge',.3],['crit',.3,2]],'幸运，总能躲开并命中'],
 ['灾祸教士','mage',[['curse',.3,4],['poi',12,4]],'灾祸，降下诅咒'],
 ['赢家','melee',[['loot',15],['crit',.2,1.8]],'赢家，掠夺战场财富'],
 ['厄运法师','mage',[['curse',.35,5],['dodge',.15]],'厄运，使敌处处失手'],
 ['混乱行者','mage',[['blink',3],['splash',72,.7]],'混乱传送，忽隐忽现'],
 ['先知','support',[['shield',160,5],['dodge',.25]],'先知，预先规避伤害'],
 ['水银之蛇','fly',[['auraS',.3,180],['dodge',.3]],'水银，快得难以捕捉'],
 ['命运之轮','mage',[['chain',4,.8],['crit',.3,2.2],['revive',1]],'命运轮转，结局由它决定']]);

/* 相邻途径（同源质互换，另加一条命运之轮—错误） */
const CROSS = [['monster','thief']];
const PATH_BY_ID = {};
PATHS.forEach(p=>{ PATH_BY_ID[p.id]=p; p.seqs.forEach((s,i)=>{ s.seq = 9-i; }); });
function neighbors(id){
  const me = PATH_BY_ID[id]; const out = new Set();
  PATHS.forEach(p=>{ if(p.id!==id && p.group===me.group) out.add(p.id); });
  CROSS.forEach(([a,b])=>{ if(a===id) out.add(b); if(b===id) out.add(a); });
  return [...out];
}
function pathName(id){ return PATH_BY_ID[id] ? PATH_BY_ID[id].name : id; }

/* 剧情关卡 */
const STORY = [
  {n:1, title:'廷根的雨夜', sub:'安提哥努斯家族的阴影', enemy:'thief', tier:9, income:8.5, hp:2600, reward:320,
   desc:'值夜者小队的第一次出击。雨幕之下，安提哥努斯家族笔记的余孽正在苏醒。'},
  {n:2, title:'贝克兰德大雾霾', sub:'极光会与真实造物主', enemy:'mystic', tier:8, income:7.5, hp:2700, reward:420,
   desc:'雾气吞没东区，四万人在瘟疫中死去。极光会要用这场灾难迎接邪神降临。'},
  {n:3, title:'班西港风暴', sub:'风暴教会与邪教徒', enemy:'sailor', tier:8, income:8.0, hp:2900, reward:520,
   desc:'港口在两派神职者的雷霆中燃烧。克莱恩只想活着离开，但风暴不答应。'},
  {n:4, title:'南大陆军火', sub:'死神陵寝的低语', enemy:'undertaker', tier:7, income:8.5, hp:3200, reward:640,
   desc:'以格尔曼之名贩运军火，在黄沙与陵墓之间，死亡执政官的过去正在回响。'},
  {n:5, title:'贝克兰德空袭', sub:'弗萨克帝国的铁蹄', enemy:'warrior', tier:7, income:9.5, hp:3500, reward:760,
   desc:'飞艇遮蔽天空，国王要用战争完成他的成神仪式。你必须打断这场献祭。'},
  {n:6, title:'神弃之地', sub:'阿蒙的分身', enemy:'thief', tier:6, income:10.5, hp:3800, reward:900,
   desc:'终年无光的大地，切尔诺贝利的残骸。渎神者笑着说：把源堡交出来。'},
  {n:7, title:'巨人王庭', sub:'白银城的黎明', enemy:'insomniac', tier:5, income:11.5, hp:4100, reward:1040,
   desc:'被黑暗囚禁了两千年的城邦。打开那扇门，是戴里克一生的愿望。'},
  {n:8, title:'乌托邦', sub:'秘偶城镇的主人', enemy:'diviner', tier:4, income:12.5, hp:4400, reward:1200,
   desc:'一座由秘偶构成的城镇，每个人都在微笑，每个人都不是人。'},
  {n:9, title:'诸神混战', sub:'七神的联军', enemy:'bard', tier:2, income:14.0, hp:4800, reward:1400,
   desc:'容纳唯一性的仪式惊动了所有真神。他们不允许第二位诡秘之主诞生。'},
  {n:10, title:'愚者登神', sub:'渎神者阿蒙', enemy:'thief', tier:0, income:16.0, hp:5400, reward:1700,
   desc:'命运的最后一次赌博。赢的人成为诡秘之主，输的人成为他的养分。'}
];

/* 段位 */
const RANKS = [
  {tier:9, name:'序列 9', title:'凡人',   income:7.0,  hp:2800, reward:240,  note:'初入非凡，只识得最粗浅的把戏。'},
  {tier:8, name:'序列 8', title:'初窥',   income:8.0,  hp:3000, reward:300,  note:'窥见门径，开始学会扮演。'},
  {tier:7, name:'序列 7', title:'入门',   income:9.0,  hp:3200, reward:380,  note:'掌握一门像样的能力，能在暗处行走。'},
  {tier:6, name:'序列 6', title:'中坚',   income:10.0, hp:3400, reward:480,  note:'教会的正式执事，处理地区级事件。'},
  {tier:5, name:'序列 5', title:'精锐',   income:11.5, hp:3620, reward:600,  note:'一城之力，足以左右一场小规模冲突。'},
  {tier:4, name:'序列 4', title:'半神',   income:13.0, hp:3900, reward:750,  note:'半神之姿，凡俗的军队已无法阻拦。'},
  {tier:3, name:'序列 3', title:'圣者',   income:14.5, hp:4200, reward:920,  note:'圣者，一言一行都在改写现实。'},
  {tier:2, name:'序列 2', title:'天使',   income:16.0, hp:4520, reward:1100, note:'天使，神话在人间行走的形状。'},
  {tier:1, name:'序列 1', title:'天使之王',income:18.0, hp:4900, reward:1300, note:'天使之王，距离神座只差一步。'},
  {tier:0, name:'序列 0', title:'真神',   income:20.0, hp:5400, reward:1600, note:'真神。祂的注视本身就是审判。'}
];
// 每个段位升到下一段位所需胜场（序列 0 为顶点，不再升段）
const RANK_NEED = [2,2,3,3,4,4,5,5,6,0];
function rankIndexOf(save){
  const i = (save && typeof save.rank === 'number') ? save.rank : 0;
  return Math.max(0, Math.min(9, i));
}

/* ---------------- 赛季：按自然月切换，按段位对战胜场计分 ---------------- */
function seasonNow(){
  const d = new Date();
  const id = d.getFullYear()*100 + (d.getMonth()+1);
  const names = ['灰雾季','红月季','白银季','深黯季','烬火季','逆旅季','星门季','静默季','黄金季','凛冬季','暮春季','长夜季'];
  return { id:id, name: names[(d.getMonth()+ (d.getFullYear()%3)) % 12] + ' · ' + d.getFullYear() + '.' + (d.getMonth()+1) };
}
const SEASON_TIERS = [
  {pts:0,  n:'见习'},
  {pts:12, n:'执灯者'},
  {pts:30, n:'巡夜人'},
  {pts:60, n:'守秘人'},
  {pts:100,n:'灰雾行者'},
  {pts:160,n:'神眷者'}
];
function seasonTierOf(pts){ let t = SEASON_TIERS[0]; for(const x of SEASON_TIERS){ if(pts >= x.pts) t = x; } return t; }

/* ---------------- 每日挑战：同一天所有人拿到同一套条件 ---------------- */
function dayKey(){
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}
function dayHash(str){
  let h = 2166136261;
  for(let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h);
}
const DAILY_MODS = [
  {id:'rush',   n:'急袭',     d:'敌方出击间隔缩短 25%',      pace:0.75},
  {id:'tough',  n:'铁壁',     d:'敌方基座生命 +35%',          hp:1.35},
  {id:'poor',   n:'贫血',     d:'我方初始金币减半',           gold:0.5},
  {id:'rich',   n:'暴富',     d:'双方金币收入 +30%，节奏更快', income:1.3},
  {id:'bounty', n:'悬赏',     d:'击杀赏金翻倍',               bounty:2},
  {id:'elite',  n:'精英',     d:'敌方只出高序列单位',         elite:1}
];
function dailySpec(){
  const key = dayKey(), h = dayHash(key);
  const pathIds = PATHS.map(function(p){ return p.id; });
  const pid = pathIds[h % pathIds.length];
  const mod = DAILY_MODS[(h >> 5) % DAILY_MODS.length];
  const tier = 3 + ((h >> 9) % 7);            // 序列 3~9 之间浮动
  return { key:key, pathId:pid, mod:mod, tier:tier, reward: 520 + ((h>>13)%6)*90 };
}


/* =======================================================================
   存档
   ======================================================================= */
const SAVE_KEY = 'mystery_duel_saves_v2';
const BK_KEY = 'mystery_duel_backup_v1';
const SCHEMA_VER = 3;
let MEM = {};
let LOADED_SLOT_IDX = -1;
let STORE_FAILED = false;
function readStore(){
  try{ const raw = localStorage.getItem(SAVE_KEY); return raw?JSON.parse(raw):{}; }
  catch(e){ return MEM; }
}
function writeStore(o){
  try{ localStorage.setItem(SAVE_KEY, JSON.stringify(o)); STORE_FAILED = false; }
  catch(e){
    MEM = o; STORE_FAILED = true;
    try{ if(typeof toast === 'function') toast('存档写入失败：本地存储不足，请到设置里导出备份'); }catch(_){}
  }
}
/* 历史快照：启动时与导入前各留一份，滚动保留最近 3 份 */
function readBackups(){
  try{
    const a = JSON.parse(localStorage.getItem(BK_KEY) || '[]');
    return Array.isArray(a) ? a.filter(function(x){ return x && x.raw; }) : [];
  }catch(e){ return []; }
}
function makeBackup(force){
  try{
    const raw = localStorage.getItem(SAVE_KEY);
    if(!raw) return false;
    const arr = readBackups();
    if(!force && arr.length && arr[0].raw === raw) return false;
    arr.unshift({at: Date.now(), raw: raw});
    localStorage.setItem(BK_KEY, JSON.stringify(arr.slice(0,3)));
    return true;
  }catch(e){ return false; }
}
function restoreBackup(at){
  const arr = readBackups();
  const hit = arr.filter(function(b){ return b.at === at; })[0] || arr[0];
  if(!hit) return false;
  try{ localStorage.setItem(SAVE_KEY, hit.raw); return true; }
  catch(e){ return false; }
}
/* 把一份存档原文打包导出（Electron 走 IPC 写下载目录，浏览器退回 Blob） */
function exportRaw(raw, prefix){
  const pack = { app:'mystery-duel', ver:APP_VER, at:new Date().toISOString(), saves: raw };
  const text = JSON.stringify(pack, null, 2);
  const d = new Date();
  const stamp = d.getFullYear() + String(d.getMonth()+1).padStart(2,'0') + String(d.getDate()).padStart(2,'0');
  const fname = (prefix || '诡秘对抗赛存档_') + stamp + '.json';
  if(window.duel && window.duel.saveFile){
    window.duel.saveFile(fname, text).then(function(r){
      if(r && r.ok) toast('已导出到 ' + r.path);
      else toast('导出失败：' + ((r && r.error) || '未知错误'));
    }).catch(function(e){ toast('导出失败：' + e.message); });
  } else {
    const blob = new Blob([text], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = fname;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ try{ URL.revokeObjectURL(url); }catch(e){} }, 5000);
    toast('存档已导出到下载目录');
  }
}
/* 导入存档：校验结构 -> 覆盖整份存档 -> 重载页面 */
function applyImportText(text){
  try{
    const o = JSON.parse(String(text));
    const raw = (o && typeof o.saves === 'string') ? o.saves : '';
    if(!raw) throw new Error('不是有效的存档文件');
    const st = JSON.parse(raw);
    if(!st || !Array.isArray(st.slots)) throw new Error('存档结构不对');
    const hasAny = st.slots.some(function(sl){ return !!sl; });
    makeBackup(true);
    localStorage.setItem(SAVE_KEY, raw);
    toast(hasAny ? '存档已导入，正在重载…' : '存档已导入（内容为空）');
    setTimeout(function(){ location.reload(); }, 600);
    return true;
  }catch(e){ toast('导入失败：' + e.message); return false; }
}
function loadSaves(){
  const o = readStore();
  // 旧版本是固定三个位置（可能带 null），这里统一收敛成「只留真实存档」的列表
  const arr = (Array.isArray(o.slots) ? o.slots : []).filter(sl=>!!sl);
  arr.forEach(sl=>{
    if(!sl) return;
    if(typeof sl.rank !== 'number' || sl.rank < 0) sl.rank = 0;
    if(typeof sl.rankPts !== 'number') sl.rankPts = 0;
    if(typeof sl.kills !== 'number') sl.kills = 0;
    if(typeof sl.goldEarned !== 'number') sl.goldEarned = 0;
    if(typeof sl.streak !== 'number') sl.streak = 0;
    if(typeof sl.best !== 'number') sl.best = 0;
    if(!sl.stars || typeof sl.stars !== 'object') sl.stars = {};
    if(!Array.isArray(sl.ach)) sl.ach = [];
    if(typeof sl.name !== 'string') sl.name = '';
    if(typeof sl.pin !== 'boolean') sl.pin = false;
    if(typeof sl.lastPlay !== 'number') sl.lastPlay = sl.created || 0;
    if(typeof sl.endlessBest !== 'number') sl.endlessBest = 0;
    if(typeof sl.endlessRuns !== 'number') sl.endlessRuns = 0;
    if(typeof sl.dailyDate !== 'string') sl.dailyDate = '';
    if(typeof sl.dailyDone !== 'number') sl.dailyDone = 0;
    if(typeof sl.seasonPts !== 'number') sl.seasonPts = 0;
    if(typeof sl.seasonId !== 'number') sl.seasonId = 0;
  });
  const idx = (typeof o.slotIdx === 'number') ? o.slotIdx : -1;
  LOADED_SLOT_IDX = (idx >= 0 && idx < arr.length) ? idx : -1;
  // 存档结构升级：老档补齐字段后回写一次，避免每次启动重复归一化
  if((typeof o.sv !== 'number' ? 0 : o.sv) < SCHEMA_VER){
    try{ writeStore({sv: SCHEMA_VER, slots: arr, slotIdx: LOADED_SLOT_IDX}); }catch(e){}
  }
  return arr;
}
function saveAll(slots){
  const o = {sv: SCHEMA_VER, slots};
  try{ if(state) o.slotIdx = state.slotIdx; }catch(e){}
  writeStore(o);
}
function newSave(pathId){
  return {
    pathId, name:'', gold: 600, known: {[pathId]:[9]}, story: 0, rank: 0, rankPts: 0,
    transitions: 0, wins: 0, losses: 0, created: Date.now(), lastPlay: Date.now(),
    kills: 0, goldEarned: 0, streak: 0, best: 0, stars: {}, ach: [], pin: false
  };
}
function unlockedOf(save, pathId){
  return (save.known && save.known[pathId]) || [];
}
function isUnlocked(save, pathId, seq){
  return unlockedOf(save, pathId).indexOf(seq) >= 0;
}
function unlockCost(seq){ return SEQ_UNL[9-seq]; }
function transferCost(save){ const n = (save && typeof save.transitions === 'number') ? save.transitions : 0; return 5000 + n*3000; }

/* =======================================================================
   工具
   ======================================================================= */
const $ = s => document.querySelector(s);
function el(html){ const d=document.createElement('div'); d.innerHTML=html.trim(); return d.firstElementChild; }
function esc(s){ return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function fmt(n){ return Math.floor(n).toLocaleString('en-US'); }
let toastTimer=null;
function toast(msg){
  const t=$('#toast'); t.textContent=msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('on'),1600);
}
function lerp(a,b,t){ return a+(b-a)*t; }
function rand(a,b){ return a+Math.random()*(b-a); }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

/* 简易音效 */
const SFX = (()=>{
  let ctx=null, on=true, master=0.75;
  function ac(){ if(!ctx){ try{ ctx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } return ctx; }
  function tone(freq,dur,type,vol,slide){
    if(!on) return; const c=ac(); if(!c) return;
    const o=c.createOscillator(), g=c.createGain();
    o.type=type||'sine'; o.frequency.value=freq;
    if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(40,slide), c.currentTime+dur);
    g.gain.setValueAtTime((vol||0.05)*master, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime+dur);
    o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime+dur);
  }
  return {
    toggle(){ on=!on; return on; },
    setVol(v){ master=Math.max(0,Math.min(1,v)); },
    getVol(){ return master; },
    isOn(){ return on; },
    click(){ tone(520,0.05,'triangle',0.035); },
    spawn(){ tone(300,0.07,'sine',0.03,420); },
    hit(){ tone(160,0.05,'square',0.02,110); },
    boom(){ tone(90,0.25,'sawtooth',0.05,40); },
    win(){ tone(440,0.5,'triangle',0.05,880); setTimeout(()=>tone(660,0.6,'triangle',0.05,990),120); },
    lose(){ tone(220,0.7,'sine',0.05,90); }
  };
})();

/* 战斗数值：由序列 + 职业原型生成 */
function unitStats(pathId, seq){
  const p = PATH_BY_ID[pathId];
  const d = p.seqs[9-seq];
  const a = ARCH[d[1]] || ARCH.melee;
  const i = 9-seq;
  return {
    pathId, pathName:p.name, color:p.color, name:d[0], arch:d[1], archLabel:a.label,
    seq, skills:d[2], desc:d[3],
    hp: Math.round(SEQ_HP[i]*a.hp),
    atk: SEQ_ATK[i]*a.atk,
    spd: SEQ_SPD[i]*a.spd,
    range: Math.round(SEQ_RNG[i]*a.rng),
    interval: SEQ_INT[i],
    cost: Math.round(SEQ_COST[i]*a.cost),
    cd: SEQ_CD[i],
    cap: SEQ_CAP[i],
    size: a.size
  };
}

/* =======================================================================
   战斗引擎
   ======================================================================= */
const SPD_K = 1.15;
const W = 2600, H = 622, GROUND = 528, VW = 1200, DECK = 268;
const LEFT_BASE = 120, RIGHT_BASE = W - 120;

class Battle {
  constructor(cfg){
    this.cfg = cfg;
    this.units = []; this.fx = []; this.projs = [];
    this.uid = 0;
    this.t = 0; this.over = false; this.paused = false;
  this.speed = 1;
  try{ if(typeof OPTS !== 'undefined' && OPTS.speed) this.speed = OPTS.speed; }catch(e){}
    this.gold = {left: cfg.startGold || 260, right: 260};
    this.cd = {left:{}, right:{}};
    this.hp = {left: cfg.baseHp, right: cfg.baseHp};
    this.hpMax = {left: cfg.baseHp, right: cfg.baseHp};
    this.aiTimer = 1.0;
    this.kills = {left:0, right:0};
    this.dealt = {left:0, right:0};
    this.made = {left:0, right:0};
    this.aura = {left:{atk:0,spd:0,def:0}, right:{atk:0,spd:0,def:0}};
    this.selPath = {left: cfg.pathId, right: cfg.enemyPath};
    this.availPath = {left: cfg.playerPaths, right: [cfg.enemyPath]};
    this.rankTier = cfg.enemyTier;
    this.camShake = 0;
    this.camX = 0;
    this.camY = 0;
    this.zoom = 1;        // 摄像机缩放 1 ~ 2.2
    this.freeCam = false; // 手动操控后暂停自动跟随
    this.tickAcc = 0;
    this.scene = SCN_OF(cfg);
    this.bg = this.makeBg();
    // v1.12：战场指令 / 单局增益 / 无尽波次 / 连杀
    this.order = null;                 // {type:'focus'|'hold'|'retreat', t:剩余秒}
    this.buff = cfg.buff || null;      // {id,name,desc}
    this.wave = 1;
    this.waveT = 0;
    this.bossTimer = cfg.boss ? 14 : 0;
    this.streakKills = 0;
    this.streakT = 0;
    this.killBanner = null;
    this.aiStyle = cfg.aiStyle || 'steady';
    // 联机：host 权威运算，client 只渲染快照
    this.netRole = cfg.netRole || null;
    this.mySide = this.netRole === 'client' ? 'right' : 'left';
    this.snapT = 0;
    this.snapAcc = 0;
    // 回放：10Hz 录制 / 播放
    this.rec = [];
    this.recT = 0;
    this.replayMode = false;
    this.replayFrames = null;
    this.ri = 0;
    this.rt = 0;
  }

  makeBg(){ return SCN_BUILD(this.scene); }

  /* ---------- 兵种可用性 ---------- */
  canBuild(side, pathId, seq){
    if(side==='left') return true;             // 未解锁可租借，费用上浮
    return seq >= this.cfg.enemyTier;
  }
  costOf(side, pathId, seq){
    const st = unitStats(pathId, seq);
    const bf = this.cfg.buff;
    let v = st.cost;
    if(side==='left' && !this.cfg.isUnlocked(pathId, seq)) v = st.cost*1.6;
    if(side==='left' && bf && bf.cost) v *= bf.cost;
    return Math.round(v);
  }
  cdOf(side, pathId, seq){
    const st = unitStats(pathId, seq);
    const bf = this.cfg.buff;
    if(side==='left' && bf && bf.cd) return st.cd*bf.cd;
    return st.cd;
  }
  cdLeft(side, pathId, seq){
    return this.cd[side][pathId+'_'+seq] || 0;
  }
  aliveCount(side, pathId, seq){
    let n=0; for(const u of this.units){ if(!u.dead && u.side===side && u.pathId===pathId && u.seq===seq && !u.minion) n++; }
    return n;
  }

  /* ---------- 造兵 ---------- */
  build(side, pathId, seq){
    if(this.over) return false;
    if(this.replayMode) return false;
    // 客机：不在本地模拟，只把指令发给主机
    if(this.netRole === 'client'){
      const st0 = unitStats(this.cfg.pathId, seq);
      if(this.gold[this.mySide] < st0.cost){ toast('金币不足'); return false; }
      if(this.cdLeft(this.mySide, this.cfg.pathId, seq) > 0) return false;
      netSend({ t:'build', seq:seq });
      this.cd[this.mySide][this.cfg.pathId+'_'+seq] = st0.cd;
      SFX.spawn();
      return true;
    }
    if(!this.canBuild(side, pathId, seq)){ if(side==='left') toast('该兵种尚未解锁'); return false; }
    const cost = this.costOf(side, pathId, seq);
    const st = unitStats(pathId, seq);
    if(this.gold[side] < cost){ if(side==='left') toast('金币不足'); return false; }
    if(this.cdLeft(side,pathId,seq) > 0) return false;
    if(this.aliveCount(side,pathId,seq) >= st.cap){ if(side==='left') toast('已达该序列同时在场上限'); return false; }
    this.gold[side] -= cost;
    this.cd[side][pathId+'_'+seq] = this.cdOf(side, pathId, seq);
    this.spawn(side, pathId, seq);
    if(side==='left') SFX.spawn();
    return true;
  }

  spawn(side, pathId, seq, isMinion){
    const st = unitStats(pathId, seq);
    const u = {
      id: ++this.uid, side, pathId, seq, st, minion: !!isMinion,
      name: st.name, color: st.color, arch: st.arch,
      hp: st.hp, maxHp: st.hp, atk: st.atk, spd: st.spd,
      range: st.range, interval: st.interval,
      x: side==='left' ? LEFT_BASE+34 : RIGHT_BASE-34,
      y: (() => {
        const LANES = [324, 368, 412, 456, 500];
        let best = LANES[0], bc = 1e9;
        for(const ly of LANES){
          let c = 0;
          for(const o of this.units) if(!o.dead && o.side===side && Math.abs(o.y-ly) < 30) c++;
          if(c < bc){ bc = c; best = ly; }
        }
        return best + rand(-6,6);
      })(),
      dir: side==='left' ? 1 : -1,
      atkTimer: rand(0,0.3), hits: 0, dead: false,
      slowT:0, slowV:0, stunT:0, fearT:0, burnT:0, burnD:0,
      poiT:0, poiD:0, curseT:0, curseV:0, markT:0, markV:0,
      shield:0, shieldCd:0, healCd:0, summonCd:2, blinkCd:1.5,
      revives:0, thorns:0, regenP:0, loot:0, pierce:0, execTh:0,
      critC:0, critM:1, dodge:0, ls:0, trueD:0, firstM:1,
      splashR:0, splashP:0, chainN:0, chainP:0, boomD:0, boomR:0,
      rageT:0, rageP:0, taunt:false, stealth:false,
      auraA:null, auraS:null, auraD:null,
      burnOn:null, poiOn:null, slowOn:null, stunOn:null, fearOn:null, curseOn:null, markOn:null,
      bob: rand(0,6.28), summons: 0, life: 0,
      rankJ: (this.aliveCount(side,pathId,seq) % 4) * 42,
      laneY: 0
    };
    u.laneY = u.y;
    if(isMinion){
      u.hp = u.maxHp = Math.round(st.hp*0.3); u.atk = st.atk*0.45; u.spd=st.spd*1.15;
      u.range=Math.round(st.range*0.9); u.critC=0; u.cd=0;
    }
    // 解析技能
    for(const sk of st.skills){
      const k = sk[0];
      if(k==='crit'){ u.critC=sk[1]; u.critM=sk[2]; }
      else if(k==='dodge'){ u.dodge=sk[1]; }
      else if(k==='ls'){ u.ls=sk[1]; }
      else if(k==='splash'){ u.splashR=sk[1]; u.splashP=sk[2]; }
      else if(k==='burn'){ u.burnOn=[sk[1],sk[2]]; }
      else if(k==='poi'){ u.poiOn=[sk[1],sk[2]]; }
      else if(k==='slow'){ u.slowOn=[sk[1],sk[2]]; }
      else if(k==='stun'){ u.stunOn=[sk[1],sk[2]]; }
      else if(k==='fear'){ u.fearOn=[sk[1],sk[2]]; }
      else if(k==='curse'){ u.curseOn=[sk[1],sk[2]]; }
      else if(k==='mark'){ u.markOn=[sk[1],sk[2]]; }
      else if(k==='shield'){ u.shield=sk[1]; u.shieldMax=sk[1]; u.shieldCdMax=sk[2]; u.shieldCd=sk[2]; }
      else if(k==='heal'){ u.healAmt=sk[1]; u.healCdMax=sk[2]; u.healCd=rand(0.8,2); }
      else if(k==='auraA'){ u.auraA=sk; }
      else if(k==='auraS'){ u.auraS=sk; }
      else if(k==='auraD'){ u.auraD=sk; }
      else if(k==='summon'){ u.summonCdMax=sk[1]; u.summonN=sk[2]; u.summonCd=rand(1,2.4); }
      else if(k==='revive'){ u.revives=sk[1]; }
      else if(k==='boom'){ u.boomD=sk[1]; u.boomR=sk[2]; }
      else if(k==='chain'){ u.chainN=sk[1]; u.chainP=sk[2]; }
      else if(k==='trueD'){ u.trueD=sk[1]; }
      else if(k==='exec'){ u.execTh=sk[1]; }
      else if(k==='taunt'){ u.taunt=true; }
      else if(k==='stealth'){ u.stealth=true; }
      else if(k==='thorns'){ u.thorns=sk[1]; }
      else if(k==='regen'){ u.regenP=sk[1]; }
      else if(k==='curse'){ u.curseOn=sk[1]; }
      else if(k==='loot'){ u.loot=sk[1]; }
      else if(k==='pierce'){ u.pierce=sk[1]; }
      else if(k==='blink'){ u.blinkCdMax=sk[1]; u.blinkCd=rand(0.6,2); }
      else if(k==='rage'){ u.rageT=sk[1]; u.rageP=sk[2]; }
      else if(k==='first'){ u.firstM=sk[1]; }
    }
    // 单局增益（仅我方）
    const bf = this.cfg.buff;
    if(bf && side==='left'){
      if(bf.atk){ u.atk = Math.round(u.atk*bf.atk); }
      if(bf.spd){ u.spd = u.spd*bf.spd; }
      if(bf.range){ u.range = Math.round(u.range*bf.range); }
      if(bf.first){ u.firstM = (u.firstM||1)*bf.first; }
    }
    this.units.push(u);
    if(this.made) this.made[u.side] = (this.made[u.side]||0) + 1;
    this.fx.push({t:'ring', x:u.x, y:u.y, r:6, r2:34, life:.45, max:.45, color:u.color});
    return u;
  }

  /* ---------- 光环计算 ---------- */
  computeAuras(){
    this.aura = {left:{atk:0,spd:0,def:0}, right:{atk:0,spd:0,def:0}};
    for(const s of this.units){
      if(s.dead) continue;
      const pickBuf = [s.auraA, s.auraS, s.auraD];
      if(!s.auraA && !s.auraS && !s.auraD) continue;
      for(const t of this.units){
        if(t.dead || t.side!==s.side) continue;
        if(Math.abs(t.x-s.x) > 240 || Math.abs(t.y-s.y) > 160) continue;
        if(s.auraA) this.aura[s.side].atk = Math.max(this.aura[s.side].atk, s.auraA[1]);
        if(s.auraS) this.aura[s.side].spd = Math.max(this.aura[s.side].spd, s.auraS[1]);
        if(s.auraD) this.aura[s.side].def = Math.max(this.aura[s.side].def, s.auraD[1]);
      }
    }
  }

  /* ---------- 目标选择 ---------- */
  findTarget(u){
    const dir = u.dir;
    // 集火指令：优先锁定被标记的目标
    if(u.focusId){
      for(const t of this.units){
        if(t.id===u.focusId && !t.dead && t.side!==u.side){
          if((t.x-u.x)*dir > -40) return t;
        }
      }
      u.focusId = null;
    }
    let best=null, bestD=1e9;
    for(const t of this.units){
      if(t.dead || t.side===u.side) continue;
      if(t.stealth) continue;
      const dx = (t.x-u.x)*dir;
      if(dx < -26) continue;                    // 只打前方/贴身
      const d = Math.abs(t.x-u.x) + Math.abs(t.y-u.y)*0.35;
      // 嘲讽优先
      if(t.taunt) return t;
      if(d < bestD){ bestD=d; best=t; }
    }
    return best;
  }
  baseOf(side){ return side==='left' ? {x:LEFT_BASE, side:'left'} : {x:RIGHT_BASE, side:'right'}; }

  /* ---------- 伤害 ---------- */
  damage(src, tgt, amount, opt){
    opt = opt || {};
    if(tgt.dead) return 0;
    let raw = amount;
    if(tgt.markT>0) raw *= (1+tgt.markV);
    const tp = raw * (src.trueD||0);
    let np = raw - tp;
    const def = this.aura[tgt.side].def;
    np *= (1-def);
    let dmg = np + tp;
    if(tgt.shield>0){
      const a = Math.min(tgt.shield, dmg);
      tgt.shield -= a; dmg -= a; raw -= a;
      if(a>0) this.fx.push({t:'ring',x:tgt.x,y:tgt.y,r:tgt.st.size*1.6,r2:tgt.st.size*2.2,life:.2,max:.2,color:'#9fd0ff'});
    }
    if(dmg<=0) return 0;
    tgt.hp -= dmg;
    this.dealt[src.side] += dmg;
    // 吸血
    if(src.ls && !opt.noLifesteal){
      const heal = dmg*src.ls;
      src.hp = Math.min(src.maxHp, src.hp+heal);
    }
    // 反伤
    if(tgt.thorns && !opt.noThorns){
      this.damage(tgt, src, dmg*tgt.thorns, {noThorns:true, noLifesteal:true});
    }
    // 伤害数字
    if(dmg>=1){
      this.fx.push({t:'dmg', x:tgt.x+rand(-6,6), y:tgt.y-tgt.st.size-6, vy:-32, life:.7, max:.7,
        text:(opt.crit?'✦':'')+Math.round(dmg), color: opt.crit?'#ffd98a':'#e9dfc6', size: opt.crit?15:11});
    }
    if(tgt.hp<=0) this.kill(tgt, src.side, src);
    return dmg;
  }

  kill(u, killerSide, killer){
    if(u.dead) return;
    if(u.revives>0 && !u.minion){
      u.revives--; u.hp = u.maxHp*0.65; u.dead=false; u.stunT=0; u.stealth=false;
      this.fx.push({t:'ring', x:u.x, y:u.y, r:8, r2:52, life:.55, max:.55, color:'#f0d79a'});
      this.fx.push({t:'text', x:u.x, y:u.y-30, vy:-20, life:1, max:1, text:'复活', color:'#f0d79a', size:12});
      return;
    }
    u.dead = true;
    // 死亡爆炸
    if(u.boomD){
      this.fx.push({t:'boom', x:u.x, y:u.y, r:u.boomR, life:.5, max:.5, color:u.color});
      for(const t of this.units){
        if(t.dead || t.side===u.side) continue;
        if(Math.abs(t.x-u.x) < u.boomR && Math.abs(t.y-u.y) < u.boomR*0.8)
          this.damage({side:u.side, trueD:0, ls:0}, t, u.boomD);
      }
      this.camShake = Math.max(this.camShake, 5);
      SFX.boom();
    }
    // 击杀奖励
    let bounty = u.boss ? u.bounty : Math.round(u.st.cost*0.35 * ((this.cfg.buff && this.cfg.buff.bounty && killerSide==='left') ? this.cfg.buff.bounty : 1) * (this.cfg.bountyMul || 1));
    this.gold[killerSide] = Math.min(9999, this.gold[killerSide] + bounty);
    if(killer && killer.loot) this.gold[killer.side] = Math.min(9999, this.gold[killer.side]+killer.loot);
    this.kills[killerSide]++;
    if(u.boss && killerSide==='left') this.bossKilled = (this.bossKilled||0) + 1;
    // 连杀播报（我方连续击杀，4 秒内中断则重置）
    if(killerSide === 'left'){
      this.streakKills = (this.streakKills||0) + 1;
      this.streakT = 4;
      if(this.streakKills > (this.maxStreak||0)) this.maxStreak = this.streakKills;
      const st = this.streakKills;
      const marks = {3:'三 连 杀',5:'五 连 杀',8:'八 连 杀',12:'十 二 连 杀',16:'杀 戮 盛 宴'};
      if(marks[st]){
        this.killBanner = { text: marks[st], sub: '连续击杀 ' + st, t: 1.8 };
        SFX.streak ? SFX.streak(st) : SFX.boom();
        this.camShake = Math.max(this.camShake, 3);
      }
    }
    this.fx.push({t:'text', x:u.x, y:u.y-20, vy:-26, life:.8, max:.8, text:'+'+bounty, color:'#f0d79a', size:11});
    // 死亡碎片
    for(let i=0;i<5;i++){
      this.fx.push({t:'bit', x:u.x, y:u.y, vx:rand(-70,70), vy:rand(-90,-20), life:.6, max:.6, color:u.color, r:rand(1.5,3)});
    }
  }

  /* ---------- 攻击 ---------- */
  attack(u, tgt){
    u.hits++;
    let mult = 1;
    if(u.hits===1 && u.firstM>1) mult *= u.firstM;
    if(u.rageT>0 && u.hp/u.maxHp < u.rageT) mult *= (1+u.rageP);
    if(u.curseT>0) mult *= (1-u.curseV);
    const av = this.aura[u.side].atk;
    mult *= (1+av);
    // 序列联动加成（场上不同序列越多，全体越强）
    if(this.link && this.link[u.side]) mult *= (1 + this.link[u.side]);
    let crit = false;
    if(u.critC>0 && Math.random()<u.critC){ mult *= u.critM; crit = true; }
    u.stealth = false;

    const isRanged = u.range > 70 || u.arch==='ranged' || u.arch==='mage' || u.arch==='support';
    if(isRanged){
      this.projs.push({x:u.x, y:u.y-u.st.size, tx:tgt.x, ty:tgt.y, life:.18, max:.18, color:u.color, crit});
    } else {
      this.fx.push({t:'slash', x:(u.x+tgt.x)/2, y:(u.y+tgt.y)/2-6, a:Math.atan2(tgt.y-u.y,tgt.x-u.x), life:.16, max:.16, color:u.color});
    }

    const dmg = u.atk*mult;
    const killedHp = tgt.hp;
    this.damage(u, tgt, dmg, {crit});
    // 斩杀
    if(u.execTh>0 && !tgt.dead && tgt.hp>0 && tgt.hp < tgt.maxHp*u.execTh){
      this.fx.push({t:'text', x:tgt.x, y:tgt.y-34, vy:-24, life:.9, max:.9, text:'处决', color:'#ff8a7a', size:13});
      this.damage(u, tgt, tgt.hp+50, {crit:true});
    }
    // 命中附加
    if(!tgt.dead){
      if(u.burnOn){ tgt.burnT = u.burnOn[1]; tgt.burnD = u.burnOn[0]; }
      if(u.poiOn){ tgt.poiT = u.poiOn[1]; tgt.poiD = u.poiOn[0]; }
      if(u.slowOn){ tgt.slowT = u.slowOn[1]; tgt.slowV = u.slowOn[0]; }
      if(u.stunOn && Math.random()<u.stunOn[0]) tgt.stunT = Math.max(tgt.stunT, u.stunOn[1]);
      if(u.fearOn && Math.random()<u.fearOn[0]) tgt.fearT = Math.max(tgt.fearT, u.fearOn[1]);
      if(u.curseOn){ tgt.curseT = u.curseOn[1]; tgt.curseV = u.curseOn[0]; }
      if(u.markOn){ tgt.markT = u.markOn[1]; tgt.markV = u.markOn[0]; }
      // 溅射
      if(u.splashR>0){
        this.fx.push({t:'boom', x:tgt.x, y:tgt.y, r:u.splashR, life:.32, max:.32, color:u.color});
        for(const t of this.units){
          if(t.dead || t===tgt || t.side===u.side) continue;
          if(Math.abs(t.x-tgt.x) < u.splashR && Math.abs(t.y-tgt.y) < u.splashR*0.9)
            this.damage(u, t, dmg*u.splashP, {});
        }
      }
      // 连锁
      if(u.chainN>0){
        let from = tgt, used = [tgt];
        for(let i=0;i<u.chainN;i++){
          let nx=null, nd=1e9;
          for(const t of this.units){
            if(t.dead || t.side===u.side || used.indexOf(t)>=0) continue;
            const d = Math.abs(t.x-from.x);
            if(d<160 && d<nd){ nd=d; nx=t; }
          }
          if(!nx) break;
          this.fx.push({t:'bolt', x1:from.x, y1:from.y-8, x2:nx.x, y2:nx.y-8, life:.18, max:.18, color:u.color});
          this.damage(u, nx, dmg*u.chainP, {});
          used.push(nx); from = nx;
        }
      }
      // 穿透
      if(u.pierce>0){
        const list = this.units.filter(t=>!t.dead && t.side!==u.side && t!==tgt && Math.abs(t.x-tgt.x)<70 && Math.abs(t.y-tgt.y)<40);
        list.slice(0,u.pierce).forEach(t=>this.damage(u, t, dmg*0.55, {}));
      }
    }
    SFX.hit();
  }

  /* ---------- 主动技能 ---------- */
  tickSkills(u, dt){
    if(u.shieldCdMax){
      u.shieldCd -= dt;
      if(u.shieldCd<=0){ u.shieldCd = u.shieldCdMax; u.shield = u.shieldMax;
        this.fx.push({t:'ring', x:u.x, y:u.y, r:6, r2:26, life:.4, max:.4, color:'#9fd0ff'}); }
    }
    if(u.healCdMax){
      u.healCd -= dt;
      if(u.healCd<=0){
        u.healCd = u.healCdMax;
        let best=null, low=1;
        for(const t of this.units){ if(t.dead||t.side!==u.side) continue; const r=t.hp/t.maxHp; if(r<low && r<0.92){low=r;best=t;} }
        if(best){
          best.hp = Math.min(best.maxHp, best.hp+u.healAmt);
          this.fx.push({t:'text', x:best.x, y:best.y-30, vy:-26, life:.8, max:.8, text:'+'+u.healAmt, color:'#8fd6a0', size:12});
          this.fx.push({t:'ring', x:best.x, y:best.y, r:4, r2:24, life:.4, max:.4, color:'#8fd6a0'});
        }
      }
    }
    if(u.summonCdMax){
      u.summonCd -= dt;
      if(u.summonCd<=0 && u.summons<6){
        u.summonCd = u.summonCdMax; u.summons++;
        const m = this.spawn(u.side, u.pathId, u.seq, true);
        m.hp = m.maxHp = Math.round(u.maxHp*0.22); m.atk = u.atk*0.32; m.life = 14;
        m.minion = true; m.color = u.color;
        this.fx.push({t:'ring', x:u.x, y:u.y, r:4, r2:30, life:.4, max:.4, color:u.color});
      }
    }
    if(u.blinkCdMax){
      u.blinkCd -= dt;
      if(u.blinkCd<=0){
        u.blinkCd = u.blinkCdMax;
        const enemies = this.units.filter(t=>!t.dead && t.side!==u.side);
        if(enemies.length){
          const farthest = enemies.reduce((a,b)=> (Math.abs(b.x-u.x)>Math.abs(a.x-u.x)?b:a));
          if(Math.abs(farthest.x-u.x) > 90){
            this.fx.push({t:'ring', x:u.x, y:u.y, r:4, r2:26, life:.3, max:.3, color:u.color});
            u.x = farthest.x - u.dir*40;
            this.fx.push({t:'ring', x:u.x, y:u.y, r:4, r2:26, life:.3, max:.3, color:u.color});
          }
        }
      }
    }
    if(u.pierce && u.pierceOn){} // 保留
  }

  /* ---------- 每帧 ---------- */
  update(dt){
    if(this.replayMode){ this.replayTick(dt); return; }
    if(this.over || this.paused) return;
    this.t += dt;
    if(this.netRole === 'client'){
      this.updateCam(dt);
      this.interpTick(dt);
      this.camShake *= 0.88;
      return;
    }
    this.camShake *= 0.88;
    if(this.order && this.order.t>0){
      this.order.t -= dt;
      if(this.order.t<=0){ this.order = null; if(window.onOrderEnd) window.onOrderEnd(); }
    }
    if(this.streakT>0){ this.streakT -= dt; if(this.streakT<=0) this.streakKills = 0; }
    if(this.killBanner){ this.killBanner.t -= dt; if(this.killBanner.t<=0) this.killBanner = null; }
    // 金币
    const gm = (this.buff && this.buff.gold ? this.buff.gold : 1) * (this.cfg.incomeMul || 1);
    let incL = (11 + Math.min(15, this.t*0.025)) * gm;
    const incR = (this.cfg.enemyIncome + Math.min(12, this.t*0.015)) * (this.cfg.mode==='endless' ? (1 + (this.wave-1)*0.14) : 1);
    this.gold.left = Math.min(9999, this.gold.left + (this.cfg.mode==='train' ? 999*dt : incL*dt));
    this.gold.right = Math.min(9999, this.gold.right + incR*dt);
    // 序列联动：同方场上凑齐 3 / 6 个不同序列，全体攻击 +4% / +8%
    const seenSeq = { left:{}, right:{} };
    let nL = 0, nR = 0;
    for(const u of this.units){
      if(u.dead || u.minion) continue;
      const m = seenSeq[u.side];
      if(m[u.seq]) continue;
      m[u.seq] = 1;
      if(u.side === 'left') nL++; else nR++;
    }
    this.linkN = { left:nL, right:nR };
    this.link = { left: nL>=6 ? .08 : (nL>=3 ? .04 : 0), right: nR>=6 ? .08 : (nR>=3 ? .04 : 0) };
    // 增益：基座缓慢回复
    if(this.cfg.buff && this.cfg.buff.regen && this.hp.left>0)
      this.hp.left = Math.min(this.hpMax.left, this.hp.left + this.cfg.buff.regen*dt);
    // Boss 关：定期空投一位高序列首领
    if(this.cfg.boss && !this.over){
      this.bossTimer -= dt;
      if(this.bossTimer <= 0){
        const bseq = Math.max(this.cfg.enemyTier, 1);
        this.spawnBoss('right', this.cfg.enemyPath, bseq);
        this.bossTimer = Math.max(11, 26 - this.t*0.12);
      }
    }
    // CD
    for(const side of ['left','right']){
      for(const k in this.cd[side]){ if(this.cd[side][k]>0) this.cd[side][k] = Math.max(0, this.cd[side][k]-dt); }
    }
    this.computeAuras();
    this.updateCam(dt);

    // AI
    this.aiTimer -= dt;
    if(this.aiTimer<=0) this.aiThink();

    // 单位
    for(const u of this.units){
      if(u.dead) continue;
      u.life += dt;
      if(u.minion && u.life>16){ u.dead = true; continue; }
      // DOT
      if(u.burnT>0){ u.burnT-=dt; u.hp -= u.burnD*dt; if(u.hp<=0){ this.kill(u, u.side==='left'?'right':'left', null); continue; } }
      if(u.poiT>0){ u.poiT-=dt; u.hp -= u.poiD*dt; if(u.hp<=0){ this.kill(u, u.side==='left'?'right':'left', null); continue; } }
      if(u.regenP>0) u.hp = Math.min(u.maxHp, u.hp + u.maxHp*u.regenP*dt);
      // 状态
      if(u.markT>0) u.markT-=dt;
      if(u.curseT>0) u.curseT-=dt;
      if(u.slowT>0) u.slowT-=dt;
      if(u.fearT>0) u.fearT-=dt;
      if(u.stunT>0){ u.stunT-=dt; continue; }
      this.tickSkills(u, dt);

      const tgt = this.findTarget(u);
      const dir = u.dir;
      let spd = u.spd * SPD_K * (1 + this.aura[u.side].spd) * (1 - (u.slowT>0?u.slowV:0));
      // 开局 60 秒双方行军 +20%：地图拉长后第一波照样能在一分钟内接敌
      if(this.t < 60 && this.cfg.openRush !== 0) spd *= 1.2;
      // 战场指令：撤退 / 坚守（只对自己人下）
      if(this.order && this.order.t>0 && u.side === (this.mySide || 'left')){
        if(this.order.type==='retreat'){
          u.x = Math.max(LEFT_BASE+18, u.x - dir*spd*0.9*dt);
          continue;
        }
        if(this.order.type==='hold' && !tgt) continue;
      }
      const tgtIsBase = !tgt;

      if(tgt){
        const dx = (tgt.x - u.x)*dir;
        const dy = Math.abs(tgt.y - u.y);
        const inRange = dx <= u.range + 6;
        if(inRange && dy < 132 && dx > -10){
          u.atkTimer -= dt;
          if(u.atkTimer<=0){ u.atkTimer = u.interval; this.attack(u, tgt); }
        } else if(inRange){
          // 已在射程内但高度差过大：回到自己的道，不越过敌人
          u.y += Math.sign(u.laneY-u.y) * Math.min(spd*1.1, 66) * dt;
          if(dy > 170) u.x += dir*spd*0.30*dt;
        } else {
          let jam = false;
          for(const o of this.units){
            if(o===u || o.dead || o.side!==u.side) continue;
            const gx = (o.x-u.x)*dir;
            if(gx>0 && gx<40 && Math.abs(o.y-u.y)<24){ jam = true; break; }
          }
          u.x += dir*spd*(jam?0.14:1)*dt;
          if(Math.abs(u.laneY-u.y) > 4) u.y += Math.sign(u.laneY-u.y) * Math.min(spd*0.7, 44) * dt;
        }
        if(u.fearT>0) u.x -= dir*spd*1.2*dt;
      } else {
        const bx = dir>0 ? RIGHT_BASE : LEFT_BASE;
        if(Math.abs(u.x-bx) <= 44 + u.range + (u.rankJ||0)){
          u.atkTimer -= dt;
          if(u.atkTimer<=0){
            u.atkTimer = u.interval;
            const side = u.side==='left'?'right':'left';
            let mult = 1;
            if(u.curseT>0) mult *= (1-u.curseV);
            mult *= (1+this.aura[u.side].atk);
            if(u.rageT>0 && u.hp/u.maxHp<u.rageT) mult *= (1+u.rageP);
            let crit=false;
            if(u.critC>0 && Math.random()<u.critC){ mult*=u.critM; crit=true; }
            const dmg = u.atk*mult;
            this.hp[side] = Math.max(0, this.hp[side]-dmg);
            this.camShake = Math.max(this.camShake, crit?4:1.5);
            this.fx.push({t:'dmg', x:bx+rand(-14,14), y:GROUND-rand(40,90), vy:-34, life:.7, max:.7, text:(crit?'✦':'')+Math.round(dmg), color:'#ffb0a0', size: crit?16:12});
            if(u.chainN){} // 对基地不连锁
            if(this.hp[side]<=0) this.finish(side==='right');
          }
        } else {
          u.x += dir*spd*dt;
        }
      }
      // 边界
      u.x = Math.max(LEFT_BASE+18, Math.min(RIGHT_BASE-18, u.x));
      u.y = Math.max(252, Math.min(GROUND-8, u.y));
    }

    // 队列分离：同阵营单位错开站位，避免叠成一团
    const arr = this.units;
    for(let i=0;i<arr.length;i++){
      const a = arr[i]; if(a.dead) continue;
      for(let j=i+1;j<arr.length;j++){
        const b = arr[j]; if(b.dead) continue;
        const ax = Math.abs(b.x-a.x), ay = Math.abs(b.y-a.y);
        const minGap = (a.st.size + b.st.size) * 0.74;
        if(ax < (a.st.size+b.st.size)*0.6 && ay < minGap){
          const sgn = ay===0 ? (i<j?-1:1) : Math.sign(b.y-a.y);
          const amt = (minGap-ay) * dt * 3.2;
          a.y -= sgn*amt; b.y += sgn*amt;
        }
      }
    }

    // 清理
    if(this.units.length>260) this.units = this.units.filter(u=>!u.dead || Math.random()<0.5);
    else this.units = this.units.filter(u=>!u.dead);

    // 特效
    for(const f of this.fx){ f.life -= dt; if(f.vy!==undefined) f.y += f.vy*dt; if(f.vx!==undefined){ f.x+=f.vx*dt; f.y+=f.vy*dt; f.vy+=260*dt; } }
    this.fx = this.fx.filter(f=>f.life>0);
    if(this.fx.length>220) this.fx.splice(0, this.fx.length-220);
    for(const p of this.projs){ p.life -= dt; }
    this.projs = this.projs.filter(p=>p.life>0);

    // 战况采样（结算曲线用）
    this.sampleT = (this.sampleT||0) + dt;
    if(this.sampleT >= 1){
      this.sampleT = 0;
      if(!this.series) this.series = [];
      let nl=0, nr=0, fl=0, fr=-1;
      for(const u of this.units){
        if(u.dead) continue;
        if(u.side==='left'){ nl++; if(u.x>fl) fl=u.x; }
        else { nr++; if(fr<0 || u.x<fr) fr=u.x; }
      }
      this.series.push({ t:Math.round(this.t), gl:this.gold.left, gr:this.gold.right, nl:nl, nr:nr, fl:fl, fr:fr });
      if(this.series.length>600) this.series.shift();
    }

    // 结算
    if(!this.over){
      if(this.cfg.mode==='train'){
        this.hp.left = this.hpMax.left; this.hp.right = this.hpMax.right;
      } else if(this.hp.right<=0){
        if(this.cfg.mode==='endless') this.nextWave();
        else this.finish(true);
      } else if(this.hp.left<=0) this.finish(false);
    }

    // 联机：主机以 10Hz 推送快照
    if(this.netRole === 'host' && !this.over){
      this.snapT += dt;
      if(this.snapT >= 0.1){ this.snapT = 0; this.sendSnap(); }
    }
    // 回放录制：10Hz，最多 9000 帧（约 15 分钟），训练场不录
    if(this.cfg.record !== 0 && this.cfg.mode !== 'train' && !this.over && this.rec.length < 9000){
      this.recT += dt;
      if(this.recT >= 0.1){ this.recT = 0; this.rec.push(this.snapData()); }
    }
  }

  /* 回放：按录制时间轴推帧，镜头仍可自由拖拽 */
  replayTick(dt){
    if(this.paused) return;
    this.rt += dt;
    const R = this.replayFrames || [];
    while(this.ri < R.length && (R[this.ri].time || 0) <= this.rt){
      this.applySnapshot(R[this.ri]);
      this.ri++;
    }
    if(R.length) this.t = Math.min(this.rt, R[R.length-1].time);
    this.camShake *= 0.9;
    this.updateCam(dt);
    this.interpTick(dt);
    if(this.ri >= R.length && !this.replayDone){
      this.replayDone = true;
      if(window.onReplayEnd) window.onReplayEnd();
    }
  }

  /* ---------- 联机同步 ---------- */
  snapData(){
    const u = [];
    for(const x of this.units){
      if(x.dead) continue;
      u.push({ i:x.id, s:x.side, p:x.pathId, q:x.seq,
        x:Math.round(x.x), y:Math.round(x.y),
        h:Math.round(x.hp), m:Math.round(x.maxHp),
        sh:Math.round(x.shield||0), b:x.boss?1:0, z:x.sizeMul||1, n:x.minion?1:0 });
    }
    return { u:u,
      hp:[Math.round(this.hp.left), Math.round(this.hp.right)],
      hpM:[this.hpMax.left, this.hpMax.right],
      g:[Math.round(this.gold.left), Math.round(this.gold.right)],
      k:[this.kills.left, this.kills.right],
      m:[this.made.left, this.made.right],
      d:[Math.round(this.dealt.left), Math.round(this.dealt.right)],
      time:Math.round(this.t*10)/10, w:this.wave };
  }
  sendSnap(){
    const s = this.snapData();
    s.t = 'snap';
    netSend(s);
  }
  applySnapshot(m){
    if(m.hp && m.hpM){
      this.hp.left = m.hp[0]; this.hp.right = m.hp[1];
      this.hpMax.left = m.hpM[0]; this.hpMax.right = m.hpM[1];
    }
    if(m.g){ this.gold.left = m.g[0]; this.gold.right = m.g[1]; }
    if(m.k){ this.kills.left = m.k[0]; this.kills.right = m.k[1]; }
    if(m.m){ this.made.left = m.m[0]; this.made.right = m.m[1]; }
    if(m.d){ this.dealt.left = m.d[0]; this.dealt.right = m.d[1]; }
    if(typeof m.w === 'number') this.wave = m.w;
    if(typeof m.time === 'number') this.t = Math.max(this.t, m.time);
    const alive = {}, next = [];
    for(const s of (m.u || [])){
      let u = null;
      for(const x of this.units){ if(x.id === s.i){ u = x; break; } }
      if(!u){
        u = { id:s.i, side:s.s, pathId:s.p, seq:s.q, st:unitStats(s.p, s.q),
          color:(PATH_BY_ID[s.p] && PATH_BY_ID[s.p].color) || '#c9a86a',
          name:(PATH_BY_ID[s.p] ? '' : '') + unitStats(s.p, s.q).name,
          bob:Math.random()*6.28, x:s.x, y:s.y, tx:s.x, ty:s.y, laneY:s.y,
          hp:s.h, maxHp:s.m, atk:0, spd:0, range:0, interval:1, dir:s.s==='left'?1:-1,
          shield:s.sh||0, boss:!!s.b, sizeMul:s.z||1, minion:!!s.n,
          stunT:0, burnT:0, poiT:0, slowT:0, fearT:0, curseT:0, markT:0, stealth:false, dead:false };
      }
      u.tx = s.x; u.ty = s.y;
      u.hp = s.h; u.maxHp = s.m; u.shield = s.sh || 0;
      if(Math.abs(u.x - s.x) > 90) u.x = s.x;   // 位移/复活直接对齐
      alive[s.i] = 1;
      next.push(u);
    }
    this.units = next;
  }
  interpTick(dt){
    const k = Math.min(1, dt*12);
    for(const u of this.units){
      if(u.tx != null){ u.x += (u.tx - u.x)*k; u.y += (u.ty - u.y)*k; }
    }
  }

  /* 无尽模式：推平一波后敌方基地重建，强度与解锁序列继续上探 */
  nextWave(){
    this.wave++;
    this.hpMax.right = Math.round(this.hpMax.right*1.24);
    this.hp.right = this.hpMax.right;
    for(const u of this.units){ if(u.side==='right' && !u.dead){ u.dead = true; } }
    this.gold.left = Math.min(9999, this.gold.left + 220);
    this.killBanner = { text:'第 ' + this.wave + ' 波', sub:'敌方基座重建 · 强度提升', t:2.4 };
    SFX.win();
    if(window.onWave) window.onWave(this.wave);
  }

  /* 首领空投：同途径、体型与血量大幅强化，击败后给大额赏金 */
  spawnBoss(side, pathId, seq){
    const u = this.spawn(side, pathId, seq, false);
    if(!u) return null;
    u.boss = true;
    u.hp = u.maxHp = Math.round(u.maxHp*2.4);
    u.atk *= 1.35;
    u.sizeMul = 1.42;
    u.name = '首领 · ' + u.name;
    u.bounty = Math.round(u.st.cost*2.2);
    this.fx.push({t:'ring', x:u.x, y:u.y, r:10, r2:90, life:.8, max:.8, color:'#d9a35b'});
    this.killBanner = { text:'首 领 降 临', sub:u.st.name, t:2.2 };
    this.camShake = Math.max(this.camShake, 6);
    return u;
  }

  aiThink(){
    const cfg = this.cfg;
    const side = 'right';
    if(cfg.mode==='train'){ this.aiTimer = 2; return; }
    const tier = cfg.mode==='endless' ? Math.max(0, cfg.enemyTier - (this.wave-1)) : cfg.enemyTier;
    const opts = [];
    for(let s=tier; s<=9; s++){
      const st = unitStats(cfg.enemyPath, s);
      if(this.gold[side] >= st.cost && this.cdLeft(side,cfg.enemyPath,s)<=0 && this.aliveCount(side,cfg.enemyPath,s) < st.cap)
        opts.push(s);
    }
    if(!opts.length){ this.aiTimer = 0.45; return; }
    // 段位风格：蜂群早攻 / 稳健 / 快攻 / 科技憋大兵
    const style = this.aiStyle || 'steady';
    let pick, pace = 1;
    if(style==='swarm'){
      pick = opts[Math.floor(Math.random()*Math.min(opts.length, 4))];
      pace = rand(0.32, 0.72);
    } else if(style==='rush'){
      const top = opts.slice(0, Math.min(3, opts.length));
      pick = top[Math.floor(Math.random()*top.length)];
      pace = rand(0.26, 0.6);
    } else if(style==='tech'){
      const big = opts[opts.length-1];
      const cost = unitStats(cfg.enemyPath, big).cost;
      if(this.gold[side] < cost*1.45){ this.aiTimer = 0.35; return; }
      const top = opts.slice(Math.max(0, opts.length-2));
      pick = top[Math.floor(Math.random()*top.length)];
      pace = rand(0.6, 1.15);
    } else {
      pick = Math.random() < cfg.aiSmart ? opts[0] : opts[Math.floor(Math.random()*Math.min(opts.length,3))];
      pace = rand(0.55, 1.5);
    }
    this.build(side, cfg.enemyPath, pick);
    this.aiTimer = pace * cfg.aiPace;
  }

  finish(win){
    if(this.over) return;
    this.over = true;
    this.win = win;
    if(this.netRole === 'host') netSend({ t:'end', win:!!win });
    setTimeout(()=>{ if(window.onBattleEnd) window.onBattleEnd(win, this); }, 900);
  }

  updateCam(dt){
    if(this.freeCam) return; // 手动操控期间不抢镜头
    const visW = VW / this.zoom, visH = H / this.zoom;
    let tgt;
    if(this.netRole === 'client'){
      // 客机：自己的部队在右方，把最靠左的己方单位放在视口 62% 处
      let ef = -1;
      for(const u of this.units){ if(u.dead || u.side!=='right') continue; if(ef<0 || u.x<ef) ef = u.x; }
      tgt = ef < 0 ? W - visW : ef - visW*0.62;
      tgt = Math.max(0, Math.min(W - visW, tgt));
      this.camX += (tgt - this.camX) * Math.min(1, dt*3.4);
      const ty0 = Math.max(0, (H - visH)/2);
      this.camY += (ty0 - this.camY) * Math.min(1, dt*3.4);
      return;
    }
    let mf = -1, ef = -1;
    for(const u of this.units){
      if(u.dead) continue;
      if(u.side==='left'){ if(u.x > mf) mf = u.x; }
      else { if(ef < 0 || u.x < ef) ef = u.x; }
    }
    if(mf >= 0) tgt = mf - visW*0.30;
    else if(ef >= 0) tgt = ef - visW*0.70;
    else tgt = 0;
    tgt = Math.max(0, Math.min(W - visW, tgt));
    this.camX += (tgt - this.camX) * Math.min(1, dt*3.4);
    const ty = Math.max(0, (H - visH)/2);
    this.camY += (ty - this.camY) * Math.min(1, dt*3.4);
  }

  /* ---------- 摄像机：自由平移与缩放 ---------- */
  camClamp(){
    const visW = VW / this.zoom, visH = H / this.zoom;
    this.camX = Math.max(0, Math.min(Math.max(0, W - visW), this.camX));
    this.camY = Math.max(0, Math.min(Math.max(0, H - visH), this.camY));
  }
  moveCam(dx, dy){
    this.camX += dx; this.camY += dy; this.camClamp();
  }
  setZoom(z){
    z = Math.max(1, Math.min(2, Math.round(z*100)/100));
    const oldW = VW / this.zoom, oldH = H / this.zoom;
    const cx = this.camX + oldW/2, cy = this.camY + oldH/2;
    this.zoom = z;
    const visW = VW/z, visH = H/z;
    this.camX = cx - visW/2; this.camY = cy - visH/2;
    this.camClamp();
  }
  resetCam(){
    this.zoom = 1; this.camY = 0; this.freeCam = false; this.camClamp();
  }

  /* ---------- 渲染 ---------- */
  render(ctx, cw, ch, dpr){
    const z = this.zoom || 1;
    // 虚拟视口 VW×H 等比放进画布；缩放时保持同一画面框，只缩小取景范围
    const boxW = Math.min(cw, ch*VW/H), boxH = boxW*H/VW;
    const ox = (cw - boxW)/2, oy = (ch - boxH)/2;
    const scale = boxW / (VW/z);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    // 等比留边别留成死黑：用一层夜雾渐变把画布四边收进去
    const bgGrad = ctx.createLinearGradient(0, 0, 0, ch);
    bgGrad.addColorStop(0, '#0b0a19');
    bgGrad.addColorStop(.52, '#080712');
    bgGrad.addColorStop(1, '#050409');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, cw, ch);
    const shake = (OPTS && OPTS.shake === 0) ? 0 : this.camShake;
    const jx = (Math.random()-.5)*shake, jy = (Math.random()-.5)*shake;
    const visW = VW / z, visH = H / z;
    const cam = Math.max(0, Math.min(Math.max(0, W - visW), this.camX));
    const camY = Math.max(0, Math.min(Math.max(0, H - visH), this.camY || 0));
    ctx.setTransform(dpr*scale,0,0,dpr*scale, dpr*(ox - cam*scale + jx), dpr*(oy - camY*scale + jy));

    // 背景：整张场景底图（随镜头与缩放一起动）
    if(this.bg){
      ctx.drawImage(this.bg, 0, 0);
    }

    // 世界层
    ctx.save();

    scnWeather(ctx, this.t, this.scene);

    this.drawBase(ctx, 'left');
    this.drawBase(ctx, 'right');

    const arr = this.units.filter(u=>!u.dead).slice().sort((a,b)=>a.y-b.y);
    for(const u of arr) this.drawUnit(ctx, u);

    for(const p of this.projs){
      const k = 1 - p.life/p.max;
      const x = lerp(p.x, p.tx, k), y = lerp(p.y, p.ty, k);
      ctx.globalAlpha = Math.max(0, p.life/p.max);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(x, y, p.crit?5:3, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;
    }

    for(const f of this.fx) this.drawFx(ctx, f);

    // 边界光
    const lg = ctx.createLinearGradient(0,0,70,0);
    lg.addColorStop(0,'rgba(201,168,106,.12)'); lg.addColorStop(1,'rgba(201,168,106,0)');
    ctx.fillStyle=lg; ctx.fillRect(0,280,70,240);
    const rg = ctx.createLinearGradient(W,0,W-70,0);
    rg.addColorStop(0,'rgba(192,80,77,.12)'); rg.addColorStop(1,'rgba(192,80,77,0)');
    ctx.fillStyle=rg; ctx.fillRect(W-70,280,70,240);

    ctx.restore();

    // 低血警示（屏幕空间）
    const hpRatio = this.hp.left / this.hpMax.left;
    if(hpRatio < 0.28 && !this.over){
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const puls = 0.55 + 0.45*Math.sin(this.t*4.2);
      const vg = ctx.createRadialGradient(cw*0.5, ch*0.5, Math.min(cw,ch)*0.26, cw*0.5, ch*0.5, Math.max(cw,ch)*0.62);
      vg.addColorStop(0,'rgba(150,30,30,0)');
      vg.addColorStop(1,'rgba(160,26,26,'+(0.42*puls*(1-hpRatio/0.28)).toFixed(3)+')');
      ctx.fillStyle = vg; ctx.fillRect(0,0,cw,ch);
    }

    // 连杀 / 波次横幅（屏幕空间）
    if(this.killBanner && this.killBanner.t > 0){
      const kb = this.killBanner;
      const k = Math.min(1, kb.t/0.45);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.globalAlpha = k;
      const cxp = cw/2, cyp = ch*0.26;
      const g = ctx.createLinearGradient(cxp-260, 0, cxp+260, 0);
      g.addColorStop(0,'rgba(201,168,106,0)'); g.addColorStop(.5,'rgba(201,168,106,.20)'); g.addColorStop(1,'rgba(201,168,106,0)');
      ctx.fillStyle = g; ctx.fillRect(cxp-260, cyp-30, 520, 66);
      ctx.textAlign='center'; ctx.textBaseline='alphabetic';
      ctx.fillStyle = '#f2e2b8';
      ctx.font = '600 ' + Math.round(Math.min(38, cw*0.034)) + 'px "Noto Serif SC",serif';
      ctx.fillText(kb.text, cxp, cyp+6);
      ctx.fillStyle = 'rgba(216,200,170,.8)';
      ctx.font = '400 ' + Math.round(Math.min(13, cw*0.012)) + 'px "Noto Sans SC",sans-serif';
      ctx.fillText(kb.sub || '', cxp, cyp+26);
      ctx.globalAlpha = 1;
    }
  }

  drawBase(ctx, side){ scnDrawBase(ctx, this, side); }

  drawUnit(ctx, u){ drawUnitNew(ctx, u, this.t); }

  drawFx(ctx, f){
    const k = f.life/f.max;
    ctx.save();
    if(f.t==='dmg' && OPTS && OPTS.dmg === 0){ ctx.restore(); return; }
    if(f.t==='dmg' || f.t==='text'){
      ctx.globalAlpha = Math.min(1, k*1.8);
      ctx.fillStyle = f.color || '#fff';
      ctx.font = '600 ' + (f.size||11) + 'px "Noto Sans SC",sans-serif';
      ctx.textAlign='center';
      ctx.fillText(f.text, f.x, f.y);
    } else if(f.t==='boom'){
      const r = f.r * (1-k*0.9);
      const g = ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,Math.max(1,r));
      g.addColorStop(0,'rgba(255,240,200,'+(k*0.55)+')');
      g.addColorStop(.4, f.color);
      g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.globalAlpha = k*0.75;
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(f.x,f.y,r,0,6.29); ctx.fill();
      ctx.globalAlpha = k*0.5; ctx.strokeStyle=f.color; ctx.lineWidth=1.5;
      ctx.beginPath(); ctx.arc(f.x,f.y,r,0,6.29); ctx.stroke();
    } else if(f.t==='ring'){
      const r = lerp(f.r, f.r2, 1-k);
      ctx.globalAlpha = k*0.8;
      ctx.strokeStyle = f.color; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(f.x,f.y,r,0,6.29); ctx.stroke();
    } else if(f.t==='slash'){
      ctx.globalAlpha = k*0.9;
      ctx.strokeStyle = f.color; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 16, f.a-1.0, f.a+1.0);
      ctx.stroke();
    } else if(f.t==='bolt'){
      ctx.globalAlpha = k;
      ctx.strokeStyle = f.color; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(f.x1,f.y1);
      const seg = 4;
      for(let i=1;i<seg;i++){
        const tt=i/seg;
        ctx.lineTo(lerp(f.x1,f.x2,tt)+rand(-6,6), lerp(f.y1,f.y2,tt)+rand(-6,6));
      }
      ctx.lineTo(f.x2,f.y2); ctx.stroke();
    } else if(f.t==='bit'){
      ctx.globalAlpha = k;
      ctx.fillStyle = f.color;
      ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,6.29); ctx.fill();
    }
    ctx.restore();
  }
}

/* =======================================================================
   状态与路由
   ======================================================================= */
const state = {
  view:'menu', slots: loadSaves(), slotIdx: LOADED_SLOT_IDX, selPath:null,
  battle:null, raf:null, ctx:null, cw:0, ch:0, dpr:1, codexPath:'diviner', last:0, tutStep:0
};
try{ makeBackup(); }catch(e){}
function curSave(){ return state.slots[state.slotIdx] || null; }
function go(v, silent){
  state.view = v;
  if(!silent){ try{ history.replaceState(null,'','#'+v); }catch(e){} }
  render();
}

/* =======================================================================
   视图渲染
   ======================================================================= */
function render(){
  if(state.view==='battle') return;
  $('#app').style.display='block';
  const app = $('#app');
  switch(state.view){
    case 'menu': app.innerHTML = menuHtml(); paintMenuBg(); break;
    case 'saves': app.innerHTML = savesHtml(); break;
    case 'pathway': app.innerHTML = pathwayHtml(); break;
    case 'hub': app.innerHTML = hubHtml(); break;
    case 'story': app.innerHTML = storyHtml(); break;
    case 'rank': app.innerHTML = rankHtml(); break;
    case 'codex': app.innerHTML = codexHtml(); paintCodex(); preloadSprites([state.codexPath]); break;
    case 'ach': app.innerHTML = achHtml(); break;
    case 'help': app.innerHTML = helpHtml(); break;
    default: app.innerHTML = menuHtml(); paintMenuBg();
  }
}

function paintMenuBg(){
  const cv = document.getElementById('menuBg');
  if(!cv) return;
  const ls = SCN_LIST && SCN_LIST[0] ? SCN_LIST[0] : null;
  cv.width = VW; cv.height = H;
  const x = cv.getContext('2d');
  if(ls){
    const bg = SCN_BUILD(ls);
    const sx0 = Math.max(0, (bg.width - VW) * 0.5);
    x.drawImage(bg, sx0, 0, VW, H, 0, 0, VW, H);
    x.save();
    try { scnWeather(x, 1.4, ls); } catch(e){}
    x.restore();
  }
  const g = x.createRadialGradient(VW*0.5, H*0.46, 60, VW*0.5, H*0.46, VW*0.62);
  g.addColorStop(0,'rgba(7,6,14,.44)');
  g.addColorStop(.52,'rgba(7,6,14,.66)');
  g.addColorStop(1,'rgba(5,4,10,.88)');
  x.fillStyle = g; x.fillRect(0,0,VW,H);
}

function menuHtml(){
  let idx = (state.slotIdx>=0 && state.slots[state.slotIdx]) ? state.slotIdx : state.slots.findIndex(s=>!!s);
  const artId = idx>=0 ? state.slots[idx].pathId : 'diviner';
  let cont = '';
  if(idx>=0){
    const sv = state.slots[idx], p = PATH_BY_ID[sv.pathId];
    cont = `<button class="btn big" data-act="uiContinue" data-i="${idx}">
      <span class="bi"><span>◉</span></span>
      <span class="bt">继 续 游 戏</span>
      <span class="bd">${sv.name?esc(sv.name)+' · ':''}${p.name} · 序列 0 ${p.seqs[9][0]} · ${fmt(sv.gold)} 金币</span>
      <span class="soon">存档 ${idx+1}</span>
    </button>`;
  }
  return `<section class="screen on menu-screen">
    <canvas class="menu-bg" id="menuBg"></canvas>
    <div class="vignette"></div>
    <div class="menu-art"><img class="a1" src="assets/heroes/${artId}_0.webp" alt="" onerror="this.onerror=null;this.src='assets/units/${artId}_0.webp'"><img class="a2" src="assets/heroes/${artId}_6.webp" alt="" onerror="this.onerror=null;this.src='assets/units/${artId}_6.webp'"></div>
    <div class="menu-top">
      <div class="brand-mini"><b>诡秘对抗赛</b><span>v${APP_VER}</span></div>
      <div class="top-acts">
        <button class="topbtn" data-act="uiSettings" title="设置">⚙<em>设置</em></button>
        <button class="topbtn" data-act="uiFull" title="全屏（F11）">⛶<em>全屏</em></button>
      </div>
    </div>

    <div class="menu-main">
      <div class="crest"><span class="ce">✦</span></div>
      <h1 class="logo">诡秘对抗赛</h1>
      <div class="logo-en"><i></i>MYSTERY&nbsp;DUEL<i></i></div>
      <p class="tagline">二十二条途径 · 十阶序列 · 从<b>凡人</b>到<b>真神</b></p>

      <div class="menu">
        ${cont}
        <button class="btn big" data-act="toSaves">
          <span class="bi"><span>⚔</span></span>
          <span class="bt">单 机 模 式</span>
          <span class="bd">故事战役 · 人机对抗</span>
        </button>
        <button class="btn big" data-act="online">
          <span class="bi"><span>◈</span></span>
          <span class="bt">联 机 模 式</span>
          <span class="bd">局域网直连 · 一台建房，一台加入</span>
        </button>
        <div class="menu-row">
          <button class="btn ghost" data-act="toCodex">途 径 图 鉴</button>
          <button class="btn ghost" data-act="toAch">成 就 档 案</button>
          <button class="btn ghost" data-act="toHelp">玩 法 说 明</button>
          <button class="btn ghost" data-act="sponsor">赞 助 作 者</button>
        </div>
      </div>
    </div>

    <div class="menu-foot">
      <span>v${APP_VER} · MIT 开源</span><span class="dot">·</span>
      <span><em>空格</em> 暂停 · <em>1-0</em> 造兵</span><span class="dot">·</span>
      <span>同人作品，背景来自《诡秘之主》</span>
    </div>
  </section>`;
}

function timeAgo(ts){
  if(!ts) return '—';
  const d = Date.now() - ts;
  if(d < 60000) return '刚刚';
  const m = Math.floor(d/60000);
  if(m < 60) return m + ' 分钟前';
  const h = Math.floor(m/60);
  if(h < 24) return h + ' 小时前';
  const day = Math.floor(h/24);
  if(day === 1) return '昨天';
  if(day < 30) return day + ' 天前';
  const dt = new Date(ts);
  return (dt.getMonth()+1) + ' 月 ' + dt.getDate() + ' 日';
}

function sortSlots(mode){
  const arr = state.slots;
  arr.sort(function(a,b){
    const pa = a.pin ? 1 : 0, pb = b.pin ? 1 : 0;
    if(pa !== pb) return pb - pa;
    if(mode === 'recent') return (b.lastPlay||0) - (a.lastPlay||0);
    return (a.created||0) - (b.created||0);
  });
  saveAll(arr);
}
function savesHtml(){
  let cards='';
  const mode = (typeof OPTS !== 'undefined' && OPTS.sort) ? OPTS.sort : 'created';
  state.slots.forEach((s,i)=>{
    const p = PATH_BY_ID[s.pathId] || PATHS[0];
    const unr = Object.keys(s.known||{}).reduce((a,k)=>a+((s.known[k]||[]).length),0);
    const paths = Object.keys(s.known||{}).length;
    const title = s.name ? esc(s.name) : p.name;
    cards += `<div class="slot${s.pin?' pinned':''}" data-act="openSlot" data-i="${i}">
      <div class="tools"><span data-act="pinSlot" data-i="${i}">${s.pin?'取消置顶':'置顶'}</span><span data-act="exportSlot" data-i="${i}">导出</span><span data-act="renameSlot" data-i="${i}">改名</span><span class="tdel" data-act="delSlot" data-i="${i}">删除</span></div>
      <div>
        <div class="st">存 档 ${i+1}${s.pin?' · 置顶':''}</div>
        <div class="pn" style="color:${p.color}">${title}</div>
        <div class="pg">序列 0 · ${p.seqs[9][0]}${s.name?' · 途径 '+p.name:''}</div>
        <div class="meta">
          金币 <b>${fmt(s.gold)}</b> · 已解锁 <b>${unr}</b> 个兵种${paths>1?'（'+paths+' 条途径）':''}<br>
          故事 ${s.story}/10 · 段位 ${s.rank<0?'未定级':'序列'+(9-s.rank)} · 战绩 ${s.wins||0}胜${s.losses||0}负
        </div>
      </div>
      <div class="sub2"><span>最近 <b>${timeAgo(s.lastPlay)}</b></span><span>建于 <b>${timeAgo(s.created)}</b></span></div>
    </div>`;
  });
  cards += `<div class="slot empty" data-act="newSlot">
    <div class="plus">+</div><div class="st">新 建 存 档</div>
    <div class="st" style="margin-top:6px;color:#4e4858">选择一条神之途径开始，存档数量不限</div>
  </div>`;
  return `<section class="screen on">
    <div class="head"><div><h2>存档 <span style="font-size:13px;color:#6d6678;letter-spacing:.1em">${state.slots.length} 个</span></h2>
      <p>一条主途径一档，可花金币转跳相邻途径；数量不限，可改名区分同途径的多条存档</p></div>
      <div class="acts">
        <button class="btn small ghost" data-act="sortSlots" data-mode="recent" style="${mode==='recent'?'border-color:rgba(201,168,106,.6);color:#f0d79a':''}">最近游玩</button>
        <button class="btn small ghost" data-act="sortSlots" data-mode="created" style="${mode==='created'?'border-color:rgba(201,168,106,.6);color:#f0d79a':''}">创建顺序</button>
        <button class="btn small" data-act="newSlot">新 建 存 档</button>
        <button class="btn small ghost" data-act="back">返回</button></div></div>
    <div class="slots">${cards}</div>
  </section>`;
}

function pathwayHtml(){
  let cards='';
  PATHS.forEach(p=>{
    cards += `<div class="pcard ${state.selPath===p.id?'sel':''}" data-act="pickPath" data-id="${p.id}" style="--c:${p.color}">
      <div class="pn">${p.name}</div>
      <div class="pg">序列 0 · ${p.seqs[9][0]}</div>
      <div class="pgrp">${p.group} · 相邻 ${neighbors(p.id).length} 条</div>
      <div class="pdesc">${p.desc}</div>
    </div>`;
  });
  const sel = state.selPath ? PATH_BY_ID[state.selPath] : null;
  return `<section class="screen on" style="justify-content:flex-start;padding-top:34px">
    <div class="head">
      <div><h2>选择你的途径</h2><p>开局仅解锁序列 9，其余九个序列需以金币逐步解锁</p></div>
      <div class="acts"><button class="btn small ghost" data-act="back">返回</button></div>
    </div>
    <div class="grid" style="margin-bottom:20px">${cards}</div>
    <div style="display:flex;gap:12px;align-items:center;padding:6px 0 20px">
      <span class="mini-tip">${sel?'已选：<b style="color:'+sel.color+'">'+sel.name+'</b> · 序列 0「'+sel.seqs[9][0]+'」':'尚未选择途径'}</span>
      <button class="btn small" data-act="createSave" ${sel?'':'disabled'}>创 建 存 档</button>
    </div>
  </section>`;
}

function hubHtml(){
  const s = curSave();
  if(!s) return savesHtml();
  const p = PATH_BY_ID[s.pathId];
  try{ if(typeof checkAch === 'function') checkAch(s); }catch(e){}
  const known = s.known[s.pathId] || [9];
  const total = Object.keys(s.known||{}).reduce((a,k)=>a+((s.known[k]||[]).length),0);
  const knownN = Object.keys(s.known||{}).length;
  const cost = transferCost(s);
  let lads = '';
  for(let seq=9; seq>=0; seq--){
    const st = unitStats(s.pathId, seq);
    const un = known.indexOf(seq) >= 0;
    lads += `<div class="lad ${un?'':'lk'}" data-act="ladInfo" data-path="${s.pathId}" data-seq="${seq}">
      <img src="assets/units/${s.pathId}_${seq}.webp" alt="${st.name}" onerror="this.style.visibility='hidden'">
      <div class="ls">序列 ${seq}</div>
      <div class="ln">${st.name}</div>
      ${un?'':'<span class="lock">未解锁</span>'}
    </div>`;
  }
  return `<section class="screen on" style="justify-content:center;padding-top:16px">
    <div class="head">
      <div><h2 style="color:${p.color}">${p.name}</h2><p>序列 0 · ${p.seqs[9][0]} &nbsp;|&nbsp; ${p.group}</p></div>
      <div class="acts">
        <button class="btn small ghost" data-act="toSaves">切换存档</button>
        <button class="btn small ghost" data-act="toCodex">图鉴</button>
      </div>
    </div>
    <div class="hub">
      <div class="panel">
        <h3>状 态</h3>
        <div class="gold-big">${fmt(s.gold)}<small>金币</small></div>
        <div style="height:12px"></div>
        <div class="kv"><span>主途径</span><span style="color:${p.color}">${p.name}</span></div>
        <div class="kv"><span>已解锁兵种</span><span>${total} / ${knownN*10}</span></div>
        <div class="kv"><span>故事进度</span><span>${s.story} / 10</span></div>
        <div class="kv"><span>对战段位</span><span>${s.rank<0?'未定级':'序列 '+(9-s.rank)+' · '+RANKS[s.rank].title}</span></div>
        <div class="kv"><span>战绩</span><span>${s.wins} 胜 / ${s.losses} 负</span></div>
        <div class="kv"><span>最长连胜</span><span>${s.best||0} 场</span></div>
        <div class="kv" style="border:0"><span>故事星数</span><span class="stars">${totalStars(s)} / 30</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px">
          <button class="btn small" style="white-space:nowrap" data-act="toTroops">兵 种</button>
          <button class="btn small" style="white-space:nowrap" data-act="transfer">转 跳</button>
          <button class="btn small" style="white-space:nowrap" data-act="toAch">成 就</button>
          <button class="btn small ghost" style="white-space:nowrap" data-act="openPrologue">序 章</button>
        </div>
        <div class="mini-tip" style="margin-top:9px;line-height:1.6">转跳相邻途径需 ${fmt(cost)} 金币，转跳后解锁该途径序列 9，已解锁兵种保留。</div>
      </div>
      <div>
        <div class="mode-cards">
          <div class="mcard" data-act="toStory">
            <div class="mi">卷</div>
            <div class="mt">故事模式</div>
            <div class="ms">重走克莱恩的路。<br>十场改编自原著的战斗，胜则全赏，败也给该关十分之一。</div>
          </div>
          <div class="mcard" data-act="toRank">
            <div class="mi">阶</div>
            <div class="mt" style="color:#d9a35b">人机对抗</div>
            <div class="ms">从序列 9 一路打到序列 0。<br>十个段位，对手会使用与你相同的途径，逐级解锁更高序列。</div>
          </div>
          <div class="mcard" data-act="toDaily">
            <div class="mi">日</div>
            <div class="mt" style="color:#c9a86a">每日挑战</div>
            <div class="ms">${dailySpec().mod.n} · 序列 ${dailySpec().tier}<br>每天一套固定条件，通关拿 ${fmt(dailySpec().reward)} 金币。</div>
          </div>
          <div class="mcard" data-act="toEndless">
            <div class="mi">∞</div>
            <div class="mt" style="color:#b06fa8">无尽试炼</div>
            <div class="ms">推平一波，敌方基座就重建一次。<br>历史最高 ${(curSave().endlessBest||0) || '—'} 波，敌人强度随波次上探。</div>
          </div>
          <div class="mcard" data-act="toTrain">
            <div class="mi">演</div>
            <div class="mt" style="color:#7fa8bd">训练场</div>
            <div class="ms">无限金币、基座无敌、对手不出兵。<br>专用来试兵种组合与射程手感，不结算、不掉段。</div>
          </div>
          <div class="mcard" data-act="online">
            <div class="mi">联</div>
            <div class="mt" style="color:#8f7ae0">联机对战</div>
            <div class="ms">同一局域网内双人对线。<br>主机结算战场，客机同步画面，房间地址即 IP:端口。</div>
          </div>
          <div class="mcard" data-act="toTroops">
            <div class="mi">兵</div>
            <div class="mt" style="color:#7fbd8f">兵种解锁</div>
            <div class="ms">查看本途径十个序列，<br>花费金币解锁更强的兵种。</div>
          </div>
        </div>
      </div>
    </div>
    <div class="ladder">
      <div class="lad-h"><span>本 途 径 序 列</span><i></i><em>点击查看兵种详情</em></div>
      <div class="lad-row">${lads}</div>
    </div>
  </section>`;
}

const REPO_URL = 'https://github.com/HYGH-MAX/mystery-duel';

/* ---------- 自动更新：启动时静默检查，版本有更新再提示 ---------- */
const UPD_KEY = 'mystery_duel_upd_v1';
function openExt(url){
  if(window.duel && window.duel.openExternal) window.duel.openExternal(url);
  else { try{ window.open(url, '_blank'); }catch(e){} }
}
async function checkUpdate(silent){
  let r = null;
  try{
    if(window.duel && window.duel.checkUpdate) r = await window.duel.checkUpdate(APP_VER);
  }catch(e){}
  try{ localStorage.setItem(UPD_KEY, String(Date.now())); }catch(e){}
  if(!r || !r.ok){
    if(silent) return;
    toast('检查更新失败，已打开 Release 页');
    openExt(REPO_URL + '/releases/latest');
    return;
  }
  if(r.newer){
    openModal(`<h2 style="font-size:21px;color:#7fbd8f">发现新版本 v${r.latest}</h2>
      <div class="sub">当前 v${APP_VER}</div>
      <div style="font-size:12.5px;color:#a99f8a;line-height:1.9;text-align:center;margin-bottom:10px">
        新版已经发布，去 Release 页下载覆盖即可，存档不受影响。</div>
      ${r.notes ? '<div class="prologue" style="border-left-color:rgba(127,189,143,.4)"><p>'+String(r.notes).replace(/</g,'&lt;').replace(/\n/g,'<br>')+'</p></div>' : ''}
      <div class="acts">
        <button class="btn ghost" data-act="closeModal">稍 后</button>
        <button class="btn" data-act="uiOpenRelease">去 下 载</button>
      </div>`);
  } else if(!silent){
    toast('已是最新版本 v' + APP_VER);
  }
}
function autoUpdateCheck(){
  let last = 0;
  try{ last = +localStorage.getItem(UPD_KEY) || 0; }catch(e){}
  if(Date.now() - last < 24*3600*1000) return;
  setTimeout(function(){ checkUpdate(true); }, 2600);
}

/* ---------- 22 段序章 ---------- */
const PROLOGUE = {
  diviner:   '你第一次替人占卜，是在一座漏雨的阁楼里。铜币落下的声音像骨头。\n\n「愚者」的注视在那一刻极轻地擦过你的后颈——从那天起，你的每一次选择，都像是有人在牌桌对面已经看过。',
  apprentice:'门在你面前打开时，你听见的不是风声，而是所有未发生的事一起呼吸。\n\n学徒的第一步是学会走路，第二步是学会在走路时不被空间吞掉。你只走完了第一步。',
  thief:     '你偷过面包、怀表、一句告白，还有一次，你偷走了某个人的名字。\n\n「错误」从不惩罚偷窃，它只奖励偷得足够彻底的人。',
  spectator: '你在剧院最后一排坐了整整一夜，看空荡的舞台演出无人编写的剧。\n\n观众最危险的地方不在眼睛，而在他们总以为自己只是在看。',
  bard:      '你唱歌的时候，街灯会亮得比平时早一点。\n\n「太阳」的颂歌不是给人听的，是给那些躲在阴影里的东西听的——它们听完就会燃烧。',
  reader:    '白塔的书架没有尽头，每一本书都在等你写下最后一页。\n\n知识从来不是免费的，它收的学费是你原本确信的东西。',
  sailor:    '第一次出海，风暴把桅杆折断，也把你身上那层「普通人」的皮撕了下来。\n\n「暴君」喜欢听话的水手，更喜欢能在雷里站直的水手。',
  mystic:    '你在祭坛前割开手掌，血滴落在石面上，没有渗进去，而是被喝掉了。\n\n「倒吊人」的恩赐很公平：你给出多少痛，就换回多少力。',
  undertaker:'你替一个无名者合上眼睛，他却在棺里睁开眼看着你。\n\n「死神」的军队不需要号角，只需要有人替他们把门打开。',
  insomniac: '你已经七年没有真正睡着。夜里三点，所有声音都变得诚实。\n\n「黑暗」不吞噬清醒的人，它只是把他们留在原地，直到他们自己变成黑暗的一部分。',
  warrior:   '你的第一把剑是铁匠铺的废料，第一次胜利是咬着对手的耳朵换来的。\n\n「黄昏巨人」的教义很短：站着，或者倒下。',
  hunter:    '你在林子里追了那头鹿三天，最后发现它一直在等你。\n\n「红祭司」的火焰只为猎物流血的那一刻而燃。',
  assassin:  '你学会了怎么走路不发出声音，怎么笑让人放松，怎么在拥抱时找到第三根肋骨下面的缝隙。\n\n「魔女」说：欲望是最好的刀鞘。',
  farmer:    '你种下的东西长得太快，根须在夜里钻出地面，像手指一样摸索。\n\n「母亲」的土壤什么都收，也什么都还。',
  apothecary:'你配的第一副药救活了一个人，第二副药让另一个人安静地死了。\n\n「月亮」只关心变化是否彻底——它从不问你想要哪一种。',
  lawyer:    '你替一个明显有罪的人打赢了官司，走出法庭时，天空的颜色不太对。\n\n「黑皇帝」的规则只有一条：赢的人写规则。',
  arbiter:   '你敲下法槌的那一刻，整条街的钟同时停了一秒。\n\n「审判者」不审判罪，只审判秩序——而秩序从不宽恕。',
  criminal:  '你第一次杀人时手在抖，第三次时已经不抖了，第七次时你开始期待。\n\n「深渊」从不推人下去，它只是把台阶修得越来越短。',
  prisoner:  '锁链在你身上留下的不是伤痕，是形状。\n\n「被缚者」教会你：真正的自由，是让束缚长在自己身上。',
  seer:      '你看见了不该看的那一页，从此每一面镜子后面都多了一双眼睛。\n\n「隐者」的代价很明确：知道得越多，越不能说自己知道。',
  polymath:  '你拆开一只怀表，再装回去时它多走了一根指针。\n\n「完美者」的完美不在于没有缺陷，而在于缺陷也能工作。',
  monster:   '你掷出的骰子第一次停在棱上，第二次停在你没画的那一面。\n\n「命运之轮」不偏袒任何人，它只是觉得你的表情很有趣。'
};
function prologueOf(p){ return PROLOGUE[p.id] || (p.group + '的雾在这里最薄。\n\n' + p.desc); }
function openPrologue(id){
  const s = curSave();
  const p = PATH_BY_ID[id || (s && s.pathId) || 'diviner'];
  openModal(`<h2 style="font-size:21px;color:${p.color}">序章 · ${p.name}</h2>
    <div class="sub">${p.group} · ${p.god} · 序列 9「${p.seqs[9][0]}」</div>
    <div class="prologue">${prologueOf(p).split('\n').map(function(x){ return x ? '<p>'+x+'</p>' : ''; }).join('')}</div>
    <div class="acts"><button class="btn" data-act="closeModal">合 上</button></div>`);
}

function sponsorHtml(){
  return `<h2 style="font-size:22px;color:#d9a35b">赞 助 作 者</h2>
    <div class="sub">SPONSOR · 感谢每一份心意</div>
    <div class="qr-note">本作是免费的同人作品，没有内购，也没有广告。<br>如果它让你玩得开心，可以扫码请作者喝杯咖啡。</div>
    <img class="qr" src="sponsor.png" alt="微信赞助码" data-act="zoomQr">
    <div class="qr-tip">微信扫码 · 金额随意 · 全凭心意</div>
    <div class="qr-tip" style="color:#6f6879;margin-top:6px">源码开源：github.com/HYGH-MAX/mystery-duel</div>
    <div class="acts">
      <button class="btn ghost" data-act="closeModal">关 闭</button>
      <button class="btn" data-act="openRepo">前往 GitHub</button>
    </div>`;
}

function storyHtml(){
  const s = curSave();
  let rows='';
  STORY.forEach((st,i)=>{
    const unlocked = i <= s.story;
    const cleared = i < s.story;
    const st3 = ((s.stars && s.stars[i]) | 0);
    const p = PATH_BY_ID[st.enemy];
    rows += `<div class="lv ${unlocked?'':'lock'}" ${unlocked?'data-act="playStory" data-i="'+i+'"':''}>
      <div class="no">${String(st.n).padStart(2,'0')}</div>
      <div class="body">
        <div class="t">${st.title}<em>${st.sub}</em></div>
        <div class="d">${st.desc}</div>
      </div>
      <div class="lvstars" title="三星条件：剩余基座 ≥ 55%，且用时 ≤ ${100 + i*10} 秒">${starRow(st3)}</div>
      <div class="tag" style="color:${p.color};border-color:${p.color}55">${p.name}</div>
      <div class="tag ${cleared?'ok':''}">${cleared?'已通过':(unlocked?'可挑战':'未解锁')}</div>
      <div class="rw">${fmt(st.reward)}<small>金币</small></div>
    </div>`;
  });
  return `<section class="screen on" style="justify-content:flex-start;padding-top:30px">
    <div class="head"><div><h2>故事模式</h2><p>胜利获得全额金币 · 失败获得该关奖励的 1/10 · 当前 ${totalStars(s)} / 30 星</p></div>
      <div class="acts"><button class="btn small ghost" data-act="toHub">返回</button></div></div>
    <div class="levels scroll" style="max-height:72vh;overflow-y:auto">${rows}</div>
  </section>`;
}

function rankHtml(){
  const s = curSave();
  const idx = rankIndexOf(s);
  const r = RANKS[idx];
  const p = PATH_BY_ID[s.pathId];
  const need = RANK_NEED[idx];
  const pts = Math.min(s.rankPts||0, need||0);
  const nxt = idx < 9 ? RANKS[idx+1] : null;
  const stars = need ? Array.from({length:need},(_,i)=> i<pts ? '●' : '○').join(' ') : '—';
  const total = (s.wins||0) + (s.losses||0);
  const rate = total ? Math.round((s.wins||0)/total*100) : 0;
  // 赛季看板
  const sn = seasonNow();
  if(s.seasonId !== sn.id){ s.seasonId = sn.id; s.seasonPts = 0; }
  const spts = s.seasonPts || 0;
  const stier = seasonTierOf(spts);
  let snext = null;
  for(const x of SEASON_TIERS){ if(x.pts > spts){ snext = x; break; } }

  return `<section class="screen on" style="justify-content:center;padding-top:6px">
    <div class="head" style="width:min(1020px,94vw)"><div>
      <h2>人机对抗</h2>
      <p>没有关卡 · 对手强度跟着你的段位走 · 攒够胜场才升段</p></div>
      <div class="acts"><button class="btn small ghost" data-act="toHub">返回</button></div></div>

    <div style="width:min(1020px,94vw);display:flex;gap:16px;align-items:stretch">
      <div class="lv" style="flex:1;display:block;padding:20px 24px">
        <div style="font-size:10.5px;letter-spacing:.26em;color:#6d6678">当前段位</div>
        <div style="display:flex;align-items:flex-end;gap:14px;margin-top:8px">
          <div style="font-family:'Noto Serif SC',serif;font-size:52px;line-height:.9;color:#e9dfc6">${r.tier}</div>
          <div style="padding-bottom:4px">
            <div style="font-family:'Noto Serif SC',serif;font-size:19px;letter-spacing:.1em;color:${p.color}">${r.name} · ${r.title}</div>
            <div style="font-size:11.5px;color:#847d90;margin-top:5px">${r.note}</div>
          </div>
        </div>
        <div style="margin-top:20px;font-size:10.5px;letter-spacing:.2em;color:#6d6678">升段进度</div>
        <div style="font-size:15px;letter-spacing:.34em;color:#f0d79a;margin-top:7px">${stars}</div>
        <div style="font-size:11.5px;color:#847d90;margin-top:6px;line-height:1.6">
          ${need ? `本段位 ${pts}/${need} 星 · 再赢 <b style="color:#f0d79a;font-weight:400">${need-pts}</b> 局升到 ${nxt.name} · ${nxt.title}` : '已至最高段位，继续对战只为金币'}
        </div>
        <div style="font-size:11px;color:#6d6678;margin-top:10px">胜 +1 星，败 -1 星（最低 0 星，不降段）</div>
        <div style="margin-top:14px;padding-top:12px;border-top:1px dashed rgba(255,255,255,.1)">
          <div style="font-size:10.5px;letter-spacing:.22em;color:#6d6678">当前赛季</div>
          <div style="display:flex;align-items:baseline;gap:10px;margin-top:6px">
            <span style="font-family:'Noto Serif SC',serif;font-size:15px;color:#e8d3a0">${sn.name}</span>
            <span style="font-size:11.5px;color:#8b8494">${stier.n} · ${spts} 分</span>
          </div>
          <div style="font-size:11px;color:#6d6678;margin-top:5px">
            ${snext ? '距 ' + snext.n + ' 还差 ' + (snext.pts - spts) + ' 分' : '本赛季已达最高等级'} · 段位对决每胜一场 +3 分
          </div>
        </div>
      </div>

      <div class="lv" style="flex:0 0 336px;display:block;padding:20px 24px">
        <div style="font-size:10.5px;letter-spacing:.26em;color:#6d6678">本场对手</div>
        <div style="font-family:'Noto Serif SC',serif;font-size:16px;color:#ded4bc;margin-top:8px">镜像 · ${r.title}</div>
        <div style="font-size:11.5px;color:#847d90;line-height:1.9;margin-top:8px">
          同途径：${p.name}<br>
          敌方序列上限：序列 ${r.tier} 及以下<br>
          敌方收入：${r.income.toFixed(1)} / 秒<br>
          基地生命：${fmt(r.hp)}
        </div>
        <div style="font-size:11.5px;color:#847d90;line-height:1.9;margin-top:8px;padding-top:8px;border-top:1px dashed rgba(255,255,255,.1)">
          胜利奖励：<b style="color:#f0d79a;font-weight:400">${fmt(r.reward)}</b> 金币<br>
          失败奖励：<b style="color:#d9a35b;font-weight:400">${fmt(Math.round(r.reward*0.1))}</b> 金币
        </div>
        <div style="font-size:11px;color:#6d6678;margin-top:10px">战绩 ${s.wins||0} 胜 ${s.losses||0} 负 · 胜率 ${rate}%</div>
      </div>
    </div>

    <div style="width:min(1020px,94vw);display:flex;gap:5px;margin-top:14px">
      ${RANKS.map((x,i)=>{
        const on = i===idx, done = i<idx;
        return `<div style="flex:1;text-align:center;padding:7px 0 6px;border:1px solid ${on?'rgba(201,168,106,.55)':'rgba(255,255,255,.07)'};
          background:${on?'rgba(201,168,106,.10)':'rgba(255,255,255,.012)'}">
          <div style="font-family:'Noto Serif SC',serif;font-size:14px;line-height:1;color:${on?'#f0d79a':(done?'#8f8674':'#5b5466')}">${x.tier}</div>
          <div style="font-size:9.5px;margin-top:4px;letter-spacing:.04em;color:${on?'#b9a887':'#544e5d'}">${x.title}</div>
        </div>`;
      }).join('')}
    </div>

    <div style="display:flex;gap:10px;align-items:center;margin-top:16px">
      <button class="btn" data-act="playRank" style="min-width:210px">开 始 对 战</button>
      <button class="btn small ${OPTS.practice?'':'ghost'}" data-act="togglePractice" style="min-width:150px">练习模式 · ${OPTS.practice?'开':'关'}</button>
    </div>
    <div style="font-size:11px;color:#6d6678;margin-top:9px">${OPTS.practice?'练习模式：结算照常给金币，但不加星、不掉星、不计连胜':'打开练习模式可试兵种组合，不影响段位与连胜'}</div>
  </section>`;
}

function paintCodex(){
  const cvs = document.querySelectorAll('#app canvas.cprev');
  for(const cv of cvs){
    const pid = cv.dataset.p, seq = +cv.dataset.s;
    const st = unitStats(pid, seq);
    const u = {pathId:pid, seq:seq, side:'left', x:0, y:0, st:st, color:PATH_BY_ID[pid].color,
      bob:0, hp:1, maxHp:1, shield:0, stealth:false, noRing:true, noBadge:true,
      burnT:0, poiT:0, stunT:0, fearT:0, curseT:0, slowT:0, auraA:0, auraS:0, auraD:0};
    const c = cv.getContext('2d');
    c.setTransform(1,0,0,1,0,0);
    c.clearRect(0,0,cv.width,cv.height);
    const s = st.size;
    const k = Math.min(cv.width/(s*1.74), cv.height/(s*1.78));
    c.save();
    c.translate(cv.width/2, cv.height/2 + 0.42*s*k);
    c.scale(k,k);
    drawUnitNew(c, u, 0.3);
    c.restore();
  }
}

function codexHtml(){
  const sv = curSave();
  let list='';
  PATHS.forEach(p=>{
    const kn = (sv && sv.known && sv.known[p.id]) ? sv.known[p.id].length : 0;
    const hay = (p.name + ' ' + p.group + ' ' + p.god + ' ' + p.seqs.map(function(x){ return x[0]; }).join(' ')).toLowerCase();
    list += `<div class="${state.codexPath===p.id?'on':''}" data-act="codexPick" data-id="${p.id}" data-hay="${hay}">
      <span style="color:${state.codexPath===p.id?p.color:'inherit'}">${p.name}</span>
      <span style="float:right;font-size:10px;color:${kn>=10?'#7fbd8f':'#5e5769'}">${kn}/10</span></div>`;
  });
  const p = PATH_BY_ID[state.codexPath];
  const pk = (sv && sv.known && sv.known[p.id]) ? sv.known[p.id].length : 0;
  let rows='';
  p.seqs.forEach((sq,i)=>{
    const seq = 9-i;
    const st = unitStats(p.id, seq);
    const un = sv && sv.known && sv.known[p.id] && sv.known[p.id].indexOf(seq)>=0;
    rows += `<div class="crow">
      <canvas class="cprev" width="132" height="156" data-p="${p.id}" data-s="${seq}"></canvas>
      <div class="sq" style="color:${un?p.color:'#5b5466'};border-color:${un?p.color+'55':'#2a2733'}">${seq}</div>
      <div class="cn">${sq[0]}${un?'':'<span style="font-size:9px;color:#5f586d;margin-left:6px">未解锁</span>'}</div>
      <div class="cd2">${sq[3]}
        <div style="margin-top:3px;color:#5f586d;font-size:10px">${st.archLabel} · 生命 ${st.hp} · 攻击 ${st.atk.toFixed(0)} · 射程 ${st.range} · 费用 ${st.cost}</div>
      </div>
      <div class="cs">${un?'✓':''}</div>
    </div>`;
  });
  return `<section class="screen on" style="justify-content:flex-start;padding-top:30px">
    <div class="head"><div><h2>途径图鉴</h2><p>22 条神之途径 · 每条 10 个序列 · 共 220 个兵种 · 已解锁 ${knownCount(sv)} / 220</p></div>
      <div class="acts"><input id="codexQ" class="txtinp" style="width:190px;padding:7px 10px;font-size:12px" placeholder="搜索途径 / 兵种"><button class="btn small ghost" data-act="back">返回</button></div></div>
    <div class="codex">
      <div class="clist scroll" id="codexList">${list}</div>
      <div class="cbody scroll">
        <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:10px">
          <span style="font-family:'Noto Serif SC',serif;font-size:20px;color:${p.color}">${p.name}</span>
          <span style="font-size:11px;color:#7d7590">序列 0 · ${p.seqs[9][0]} · ${p.group} · 已解锁 ${pk}/10</span>
          <button class="btn small ghost" style="margin-left:auto;flex:0 0 auto" data-act="prologuePath" data-id="${p.id}">序 章</button>
        </div>
        <div style="font-size:11.5px;color:#8b8494;margin-bottom:12px">相邻途径：${neighbors(p.id).map(id=>'<span style="color:'+PATH_BY_ID[id].color+'">'+pathName(id)+'</span>').join('、')||'无（独系）'}</div>
        ${rows}
      </div>
    </div>
  </section>`;
}

/* =======================================================================
   兵种解锁弹窗
   ======================================================================= */
function openTroops(){
  const s = curSave();
  const p = PATH_BY_ID[s.pathId];
  let rows='';
  p.seqs.forEach((sq,i)=>{
    const seq = 9-i;
    const st = unitStats(p.id, seq);
    const un = isUnlocked(s, p.id, seq);
    const cost = unlockCost(seq);
    rows += `<div class="crow">
      <img src="assets/units/${p.id}_${seq}.webp" alt="" loading="lazy"
        style="flex:0 0 30px;width:30px;height:36px;object-fit:contain;margin:-5px 1px -5px 0;
        filter:drop-shadow(0 3px 6px rgba(0,0,0,.55))${un?'':';opacity:.6;filter:grayscale(.8) brightness(.85)'}">
      <div class="sq" style="color:${p.color};border-color:${p.color}55">${seq}</div>
      <div class="cn">${sq[0]}</div>
      <div class="cd2">${sq[3]}</div>
      <div style="flex:0 0 auto">
        ${un ? '<span style="font-size:10.5px;color:#7fbd8f">已解锁</span>'
             : (seq===9 ? '<span style="font-size:10.5px;color:#7fbd8f">初始</span>'
                        : '<button class="btn small" style="padding:4px 10px;font-size:11px;letter-spacing:0" data-act="unlock" data-seq="'+seq+'">'+fmt(cost)+'</button>')}
      </div>
    </div>`;
  });
  openModal(`<h2 style="font-size:20px;color:${p.color}">${p.name} · 兵种</h2>
    <div class="sub">当前金币 ${fmt(s.gold)}</div>
    <div style="max-height:58vh;overflow-y:auto">${rows}</div>
    <div class="acts"><button class="btn" data-act="closeModal">关 闭</button></div>`);
}

/* =======================================================================
   战斗界面
   ======================================================================= */
/* 分步新手引导：三步，每步只讲一件事 */
const TUT_STEPS = [
  { h:'第一步 · 造兵', b:'点底栏兵种卡，或按 <b>1-0</b> 直接造兵。金币不够时会置灰。', t:'金币每秒自动增长，造兵、击杀都会影响收支' },
  { h:'第二步 · 看战场', b:'拖动画布平移镜头，滚轮或 <b>+/-</b> 缩放，<b>C</b> 复位，<b>空格</b> 暂停。', t:'点战场上的任意单位可以查看它的属性与技能' },
  { h:'第三步 · 赢下来', b:'把兵推到最右端摧毁敌方基座即胜；自己的基座被推平则败。', t:'序列越高越强，但造价与冷却也越高' }
];
function tutHtml(){
  const i = Math.min(TUT_STEPS.length-1, Math.max(0, state.tutStep|0));
  const s = TUT_STEPS[i];
  const last = i === TUT_STEPS.length-1;
  const dots = TUT_STEPS.map(function(_,k){ return '<i class="'+(k===i?'on':'')+'"></i>'; }).join('');
  return `<div class="tut" id="tutBox">
      <h4>${s.h}<span class="dots">${dots}</span></h4>
      <ul><li>${s.b}</li></ul>
      <div class="mini-tip" style="margin:2px 0 10px;color:#7d7688">${s.t}</div>
      <div class="acts">
        <button class="btn ghost" data-act="${last?'uiTutClose':'uiTutNext'}">${last?'开始对战':'下一步'}</button>
        ${last?'':'<button class="btn ghost" style="opacity:.7" data-act="uiTutClose">跳过</button>'}
      </div>
    </div>`;
}
/* 战场指令：集火 / 坚守 / 撤退 */
function issueOrder(b, type){
  if(!b || b.over || b.paused) return;
  if(b.netRole === 'client'){ toast('战场指令由主机结算，客机暂不支持'); return; }
  const dur = type==='hold' ? 8 : (type==='retreat' ? 5 : 7);
  if(type==='focus'){
    let best = null;
    for(const u of b.units){
      if(u.dead || u.side!=='right') continue;
      if(!best || u.x < best.x) best = u;
    }
    if(!best){ toast('场上暂无敌方单位'); return; }
    for(const u of b.units){ if(!u.dead && u.side==='left') u.focusId = best.id; }
    b.killBanner = { text:'全 体 集 火', sub:best.name, t:1.2 };
  } else if(type==='hold'){
    b.killBanner = { text:'原 地 坚 守', sub:'8 秒内不再推进', t:1.2 };
  } else {
    b.killBanner = { text:'脱 离 交 战', sub:'后撤 5 秒', t:1.2 };
  }
  b.order = { type:type, t:dur, max:dur };
  SFX.click();
  orderUI(b);
}
function orderUI(b){
  const st = document.getElementById('ordState');
  const btns = document.querySelectorAll('.orders .ord');
  for(const el of btns){
    const k = el.dataset.k;
    el.classList.toggle('on', !!(b && b.order && b.order.type===k));
    el.classList.toggle('cool', !!(b && (!b.order || b.order.type!==k) && b.order));
  }
  if(st){
    const names = { focus:'集火', hold:'坚守', retreat:'撤退' };
    st.textContent = (b && b.order) ? (names[b.order.type] + ' ' + Math.max(0,b.order.t).toFixed(1) + 's') : '';
  }
}
window.onOrderEnd = function(){ const b = state.battle; orderUI(b); };

const AI_STYLE = {
  swarm:  { n:'群狼', d:'堆低序列铺量，靠数量压线' },
  rush:   { n:'速攻', d:'早早出高攻单位，抢第一波' },
  tech:   { n:'科技', d:'攒钱憋高序列，中期一波' },
  steady: { n:'稳健', d:'收支平衡，看局势补兵' }
};

function battleHtml(cfg){
  const pl = PATH_BY_ID[cfg.pathId], pe = PATH_BY_ID[cfg.enemyPath];
  const MODE_NAME = { story:'故事模式', rank:'段位对决', endless:'无尽试炼', train:'训练场', daily:'每日挑战', replay:'战斗回放', online:'局域网对战' };
  const modeName = MODE_NAME[cfg.mode] || '段位对决';
  const modeSub = cfg.mode==='story' ? ('第 '+(cfg.stage+1)+' 关')
    : (cfg.mode==='endless' ? '第 1 波'
    : (cfg.mode==='train' ? '自由试兵'
    : (cfg.mode==='daily' ? dayKey() : ('序列 '+(9-(cfg.stage||0))))));
  const tut = !hasSeenTut();
  return `<div class="hud">
    <div class="hside">
      <div class="hs-top">
        <span class="tag-you">你</span>
        <span class="pname" style="color:${pl.color}">${pl.name}</span>
        <span class="hptxt" id="hptxL"></span>
      </div>
      <div class="hpbar"><div class="hpfill hi" id="hpL" style="width:100%"></div></div>
      <div class="goldline">
        <span class="grow" id="goldL"><i></i><span>0</span></span>
        <span class="gl">金币</span>
        <span class="linkchip" id="linkL" style="display:none"></span>
      </div>
    </div>
    <div class="center-hud">
      <div class="clock" id="clock">00:00</div>
      <div class="clock-sub" id="clockSub">${modeName} · ${modeSub}</div>
      <div class="rush-chip" id="rushChip">开局行军 +20% · 60s</div>
    </div>
    <div class="hside r">
      <div class="hs-top">
        <span class="tag-you">敌</span>
        <span class="pname" style="color:${pe.color}">${pe.name}</span>
        ${(function(){ const s = AI_STYLE[cfg.aiStyle]; return s ? `<span class="aistyle" title="${s.d}">${s.n}</span>` : ''; })()}
        <span class="hptxt" id="hptxR"></span>
      </div>
      <div class="hpbar"><div class="hpfill" id="hpR" style="width:100%"></div></div>
      <div class="goldline">
        <span class="grow" id="goldR"><i></i><span>0</span></span>
        <span class="gl">金币</span>
        <span class="linkchip" id="linkR" style="display:none"></span>
      </div>
    </div>
    <div class="hud-btns">
      <div class="ibtn" data-act="uiPause" id="btnPause" title="暂停 / 继续（空格）">❚❚<em>暂停</em></div>
      <div class="ibtn" data-act="uiSpeed" id="btnSpeed" title="战斗倍速">1×<em>倍速</em></div>
      <div class="ibtn" data-act="uiSnd" id="btnSnd" title="音效开关">♪<em>音效</em></div>
      <div class="ibtn warn" data-act="uiQuit" title="退出本局">✕<em>退出</em></div>
    </div>
  </div>
  <div class="arena">
    <canvas id="cv"></canvas>
    <div class="warstrip"><div class="ws-track">
      <span class="ws-base l"></span><span class="ws-base r"></span>
      <b class="ws-me" id="wsMe" style="left:4.62%"></b>
      <b class="ws-en" id="wsEn" style="left:95.38%"></b>
    </div></div>
    <div class="camtools">
      <div class="ct" data-act="uiZoomOut" title="缩小（滚轮向下 / -）">−</div>
      <div class="ct" data-act="uiZoomIn" title="放大（滚轮向上 / +）">＋</div>
      <div class="ct wide on" data-act="uiCamFollow" title="回到自动跟随（C）">跟随</div>
    </div>
    <div class="camtip" id="camTip">拖动画面平移 · 滚轮缩放 · 双击回中</div>
    <div class="orders" id="orders">
      <div class="ord" data-act="order" data-k="focus" title="全体锁定最近的敌方单位">集 火<em>Q</em></div>
      <div class="ord" data-act="order" data-k="hold" title="原地待命 8 秒，只打进入射程的敌人">坚 守<em>W</em></div>
      <div class="ord" data-act="order" data-k="retreat" title="撤回基座 5 秒，脱离交战">撤 退<em>E</em></div>
      <div class="ord-state" id="ordState"></div>
    </div>
    <div id="pauseMask" class="pausemask">
      <div class="pause-card">
        <div class="pc-title">已 暂 停</div>
        <div class="pc-sub" id="pcSub">${modeName} · ${modeSub}</div>
        <div class="pc-stats">
          <div><b id="pcTime">00:00</b><span>用时</span></div>
          <div><b id="pcKill">0</b><span>击杀</span></div>
          <div><b id="pcGold">0</b><span>金币</span></div>
        </div>
        <div class="pc-acts">
          <button class="btn" data-act="uiResume">继 续 对 战</button>
          <button class="btn ghost" data-act="uiSettings">设 置</button>
          <button class="btn ghost" data-act="uiRetry">重 开 本 局</button>
          <button class="btn ghost danger" data-act="uiSurrender">投 降 退 出</button>
        </div>
        <div class="pc-tip">空格 继续 · ESC 暂停 · 1-0 造兵</div>
      </div>
    </div>
    ${tut ? tutHtml() : ''}
  </div>
  <div class="dock">
    <div class="dock-top">
      <span id="dockTabs"></span>
      <span class="sp"></span>
      <span class="mini-tip">点击造兵 · 未解锁序列可租借（费用 ×1.6）· 悬停查看详情</span>
    </div>
    <div class="ucards" id="ucards"></div>
  </div>`;
}

function startBattle(cfg, replay){
  state.view = 'battle';
  try{ history.replaceState(null,'','#battle'); }catch(e){}
  $('#app').style.display = 'none';
  const bEl = $('#battle');
  bEl.classList.add('on');
  bEl.innerHTML = battleHtml(cfg);
  state.tutStep = 0;
  closeModal();
  const b = new Battle(cfg);
  if(replay && Array.isArray(replay.rec)){
    b.replayMode = true;
    b.replayFrames = replay.rec;
    b.ri = 0; b.rt = 0; b.t = 0;
    b.units = [];
    b.rec = [];
    const dock = bEl.querySelector('.dock'); if(dock) dock.style.display = 'none';
    const ord = bEl.querySelector('.orders'); if(ord) ord.style.display = 'none';
    const tut = bEl.querySelector('.tut'); if(tut) tut.style.display = 'none';
    const sub = bEl.querySelector('#clockSub');
    if(sub) sub.textContent = '战斗回放 · ' + (replay.cfg && replay.cfg.title ? replay.cfg.title : '');
    state.replay = replay;
  } else {
    state.replay = null;
  }
  preloadSprites([cfg.pathId, cfg.enemyPath]);
  b.dockPath = cfg.pathId;
  state.battle = b;
  state.last = 0;
  fitCanvas();
  renderDock(b);
  bindCamera(b);
  camUI();
  window.addEventListener('resize', fitCanvas);
  cancelAnimationFrame(state.raf);
  state.raf = requestAnimationFrame(loop);
  SFX.click();
  try{ BGM.setMood('battle'); }catch(e){}
}

/* 回放：从存档文件里的快照序列重播一局 */
function startReplay(data){
  const cfg = Object.assign({}, data.cfg, { record:0, fast:1 });
  cfg.mode = 'replay';
  cfg.title = (data.cfg.title || '战斗回放');
  cfg.enemyName = data.cfg.enemyName;
  if(!cfg.pathId || !PATH_BY_ID[cfg.pathId]){ toast('回放里的途径不存在'); return; }
  if(!cfg.enemyPath || !PATH_BY_ID[cfg.enemyPath]) cfg.enemyPath = cfg.pathId;
  startBattle(cfg, data);
  toast('回放开始 · 可拖动镜头自由观看');
}
window.onReplayEnd = function(){ toast('回放结束 · 按 Esc 退出'); };

function saveReplayFile(){
  const rp = state.replay;
  if(!rp || !rp.rec || !rp.rec.length){ toast('本局没有可保存的回放'); return; }
  const pack = { app:'mystery-duel', kind:'replay', ver:APP_VER, at:new Date().toISOString(), cfg:rp.cfg, rec:rp.rec };
  const text = JSON.stringify(pack);
  const d = new Date();
  const stamp = d.getFullYear() + String(d.getMonth()+1).padStart(2,'0') + String(d.getDate()).padStart(2,'0')
    + '_' + String(d.getHours()).padStart(2,'0') + String(d.getMinutes()).padStart(2,'0');
  const fname = '诡秘对抗赛回放_' + stamp + '.json';
  if(window.duel && window.duel.saveFile){
    window.duel.saveFile(fname, text).then(function(r){
      toast(r && r.ok ? ('回放已保存到 ' + r.path) : '回放保存失败');
    }).catch(function(){ toast('回放保存失败'); });
  } else {
    const blob = new Blob([text], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = fname;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ try{ URL.revokeObjectURL(url); }catch(e){} }, 5000);
    toast('回放已导出到下载目录');
  }
}

function fitCanvas(){
  const cv = $('#cv'); if(!cv) return;
  const r = cv.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio||1);
  cv.width = Math.max(320, Math.floor(r.width*dpr));
  cv.height = Math.max(200, Math.floor(r.height*dpr));
  state.ctx = cv.getContext('2d');
  state.cw = r.width; state.ch = r.height; state.dpr = dpr;
}

/* ---------- 摄像机操控（拖拽 / 滚轮 / 双击 / 键盘 / 按钮） ---------- */
function camUI(){
  const b = state.battle; if(!b) return;
  const el = document.querySelector('.camtools [data-act="uiCamFollow"]');
  if(el) el.classList.toggle('on', !b.freeCam);
  const zi = document.querySelector('.camtools [data-act="uiZoomIn"]');
  const zo = document.querySelector('.camtools [data-act="uiZoomOut"]');
  if(zi) zi.style.opacity = b.zoom >= 2.2 ? '.38' : '';
  if(zo) zo.style.opacity = b.zoom <= 1 ? '.38' : '';
}

function bindCamera(b){
  const cv = $('#cv'); if(!cv) return;
  const pxScale = () => Math.min((state.cw||1)/VW, (state.ch||1)/H) * b.zoom;
  let dragging = false, sx = 0, sy = 0, cx0 = 0, cy0 = 0, moved = false;

  cv.addEventListener('pointerdown', e=>{
    if(e.button !== 0 || b.over) return;
    hideUnitInspect();
    dragging = true; moved = false;
    sx = e.clientX; sy = e.clientY; cx0 = b.camX; cy0 = b.camY;
    try{ cv.setPointerCapture(e.pointerId); }catch(err){}
    cv.classList.add('drag');
  });
  cv.addEventListener('pointermove', e=>{
    if(!dragging) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if(!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
    moved = true;
    b.freeCam = true; camUI();
    const s = pxScale();
    b.camX = cx0 - dx/s; b.camY = cy0 - dy/s; b.camClamp();
  });
  const up = e=>{
    if(!dragging) return;
    dragging = false; cv.classList.remove('drag');
    try{ cv.releasePointerCapture(e.pointerId); }catch(err){}
    if(!moved && e.button === 0) inspectAt(b, e.clientX, e.clientY);
  };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);

  cv.addEventListener('wheel', e=>{
    if(b.over) return;
    e.preventDefault();
    const r = cv.getBoundingClientRect();
    const s = pxScale();
    const wx = b.camX + (e.clientX - r.left)/s;
    const wy = b.camY + (e.clientY - r.top)/s;
    const z0 = b.zoom;
    b.setZoom(b.zoom * (e.deltaY < 0 ? 1.12 : 1/1.12));
    if(b.zoom !== z0){
      b.freeCam = true;
      const s2 = pxScale();
      b.camX = wx - (e.clientX - r.left)/s2;
      b.camY = wy - (e.clientY - r.top)/s2;
      b.camClamp(); camUI();
    }
  }, { passive:false });

  cv.addEventListener('dblclick', ()=>{ b.resetCam(); camUI(); });
}

/* ---------- 战场单位浮层：点单位看属性 ---------- */
const SKILL_LABEL = {
  crit:'暴击', dodge:'闪避', ls:'吸血', splash:'溅射', burn:'灼烧', poi:'中毒', slow:'减速',
  stun:'眩晕', fear:'恐惧', curse:'诅咒', mark:'标记', shield:'护盾', heal:'治疗',
  auraA:'攻击光环', auraS:'速度光环', auraD:'减伤光环', summon:'召唤', revive:'复活',
  boom:'死亡爆破', chain:'连锁', trueD:'真实伤害', exec:'斩杀', taunt:'嘲讽', stealth:'潜行',
  thorns:'反伤', regen:'再生', loot:'掠夺', pierce:'穿透', blink:'闪现', rage:'狂暴', first:'先手'
};
function SKILL_TXT(k){ return SKILL_LABEL[k] || ''; }
function hideUnitInspect(){ const el = document.getElementById('uinspect'); if(el) el.remove(); }
function inspectAt(b, clientX, clientY){
  if(!b || b.over) return;
  const cv = $('#cv'); if(!cv) return;
  const r = cv.getBoundingClientRect();
  const cw = r.width || state.cw, ch = r.height || state.ch;
  if(!cw || !ch) return;
  const boxW = Math.min(cw, ch*VW/H), boxH = boxW*H/VW;
  const ox = (cw - boxW)/2, oy = (ch - boxH)/2;
  const s = boxW / (VW/(b.zoom||1));
  const camX = Math.max(0, Math.min(Math.max(0, W - VW/(b.zoom||1)), b.camX));
  const camY = Math.max(0, Math.min(Math.max(0, H - (H/(b.zoom||1))), b.camY||0));
  const wx = (clientX - r.left - ox)/s + camX;
  const wy = (clientY - r.top - oy)/s + camY;
  let best = null, bd = 1e9;
  for(const u of b.units){
    if(u.dead) continue;
    const dx = u.x - wx, dy = u.y - wy;
    const d = Math.sqrt(dx*dx*0.35 + dy*dy);
    if(Math.abs(dx) < 46 && Math.abs(dy) < 96 && d < bd){ bd = d; best = u; }
  }
  hideUnitInspect();
  if(!best) return;
  showUnitInspect(best, clientX, clientY);
}
function showUnitInspect(u, cx, cy){
  const st = u.st, p = PATH_BY_ID[u.pathId] || {name:'', color:'#c9a86a'};
  const sk = (st.skills||[]).map(function(x){ return SKILL_TXT(x[0]); }).filter(Boolean).slice(0,4);
  const el = document.createElement('div');
  el.id = 'uinspect'; el.className = 'uinspect';
  const hpP = Math.max(0, Math.min(100, u.hp/Math.max(1,u.maxHp)*100));
  el.innerHTML = `<div class="ui-h" style="color:${p.color}">
      <b>${st.name}</b><em>${u.side==='left'?'我方':'敌方'}${u.minion?' · 召唤':''}</em>
    </div>
    <div class="ui-bar"><i style="width:${hpP}%;background:${u.side==='left'?'#c9a86a':'#c0504d'}"></i>
      <span>${Math.ceil(u.hp)} / ${u.maxHp}</span></div>
    <div class="ui-s">
      <span>攻击 <b>${u.atk.toFixed(0)}</b></span><span>射程 <b>${Math.round(u.range)}</b></span>
      <span>序列 <b>${u.seq}</b></span><span>移速 <b>${u.spd}</b></span>
    </div>
    ${sk.length ? '<div class="ui-k">'+sk.join(' · ')+'</div>' : ''}
    ${st.desc ? '<div class="ui-d">'+st.desc+'</div>' : ''}`;
  document.body.appendChild(el);
  const w = el.offsetWidth || 236, h = el.offsetHeight || 132;
  let left = cx - w/2, top = cy - h - 16;
  left = Math.max(8, Math.min(window.innerWidth - w - 8, left));
  if(top < 8) top = Math.min(window.innerHeight - h - 8, cy + 20);
  el.style.left = left+'px'; el.style.top = top+'px';
}

/* =======================================================================
   底栏兵种悬浮介绍
   ======================================================================= */
let TIP_EL = null;
const ARCH_TXT = {melee:'近战', tank:'重装', ranged:'远程', mage:'秘法', support:'辅助', assassin:'刺客', fly:'飞行'};

function tipNode(){
  if(!TIP_EL){
    TIP_EL = document.createElement('div');
    TIP_EL.id = 'utip';
    document.body.appendChild(TIP_EL);
  }
  return TIP_EL;
}

function tipHTML(pathId, seq, unlocked, cost){
  const st = unitStats(pathId, seq);
  const p = PATH_BY_ID[pathId];
  const lockTip = unlocked ? '' :
    `<div class="tl">未解锁 · 存档内花 ${fmt(unlockCost(seq))} 金币永久解锁；对局中可租用（${fmt(cost)}，造价 ×1.6）</div>`;
  return `<div class="tn" style="color:${p.color}">${st.name}<em>序列 ${seq}</em></div>
    <div class="tp">${p.name} · ${p.god} · ${ARCH_TXT[st.arch]||st.archLabel}</div>
    <div class="td">${st.desc}</div>
    <div class="ts">
      <span>生命 <b>${fmt(st.hp)}</b></span>
      <span>攻击 <b>${st.atk.toFixed(0)}</b></span>
      <span>射程 <b>${fmt(st.range)}</b></span>
      <span>造价 <b>${fmt(cost)}</b></span>
    </div>
    ${lockTip}`;
}

function placeTip(x, y){
  const tip = tipNode();
  const w = tip.offsetWidth || 268, h = tip.offsetHeight || 130;
  let left = x - w/2;
  left = Math.max(10, Math.min(window.innerWidth - w - 10, left));
  let top = y - h - 12;
  if(top < 10) top = Math.min(window.innerHeight - h - 10, y + 22);
  tip.style.left = left + 'px';
  tip.style.top = top + 'px';
}

function bindDockTips(b){
  const wrap = $('#ucards');
  if(!wrap) return;
  wrap.querySelectorAll('.ucard').forEach(card=>{
    const pid = card.dataset.path, seq = +card.dataset.seq;
    if(!pid || isNaN(seq)) return;
    card.addEventListener('mouseenter', ()=>{
      const unlocked = b ? b.cfg.isUnlocked(pid, seq) : true;
      const cost = b ? b.costOf('left', pid, seq) : 0;
      const tip = tipNode();
      tip.innerHTML = tipHTML(pid, seq, unlocked, cost);
      const r = card.getBoundingClientRect();
      placeTip(r.left + r.width/2, r.top);
      tip.classList.add('on');
    });
    card.addEventListener('mouseleave', ()=>{ if(TIP_EL) TIP_EL.classList.remove('on'); });
  });
  wrap.addEventListener('mouseleave', ()=>{ if(TIP_EL) TIP_EL.classList.remove('on'); });
}

function paintDock(){
  const cards = document.querySelectorAll('#ucards .ucard');
  for(const card of cards){
    const cv = card.querySelector('canvas.ucv');
    if(!cv) continue;
    const path = card.dataset.path, seq = +card.dataset.seq;
    if(!path || isNaN(seq)) continue;
    const st = unitStats(path, seq);
    const ctx = cv.getContext('2d');
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,cv.width,cv.height);
    const s = 34;
    const fake = { st:{size:s/1.12}, pathId:path, seq, color:st.color, side:'left',
      bob:0, hp:1, maxHp:1, noRing:true, noBadge:true, stealth:false, shield:0 };
    ctx.save();
    ctx.translate(cv.width/2, cv.height*0.68);
    drawUnitNew(ctx, fake, 0.7);
    ctx.restore();
  }
}

function renderDock(b){
  const paths = b.availPath.left;
  let tabs = '';
  if(paths.length>1){
    tabs = paths.map(id=>{
      const p = PATH_BY_ID[id];
      const on = id===b.dockPath;
      return `<span data-act="dockPath" data-id="${id}" style="cursor:pointer;padding:2px 8px;margin-right:4px;font-size:11px;
        border:1px solid ${on?p.color:'rgba(255,255,255,.12)'};color:${on?p.color:'#7d7590'};${on?'background:'+p.color+'14':''}">${p.name}</span>`;
    }).join('');
  } else {
    const p = PATH_BY_ID[b.dockPath];
    tabs = `<span style="color:${p.color};letter-spacing:.1em">${p.name}途径</span>`;
  }
  $('#dockTabs').innerHTML = tabs;

  const p = PATH_BY_ID[b.dockPath];
  const wrap = $('#ucards');
  wrap.innerHTML = '';
  b.cardEls = [];
  for(let seq=9; seq>=0; seq--){
    const st = unitStats(b.dockPath, seq);
    const un = b.cfg.isUnlocked(b.dockPath, seq);
    const cost = b.costOf(b.mySide || 'left', b.dockPath, seq);
    const div = el(`<div class="ucard ${un?'':'locked'}" data-act="build" data-path="${b.dockPath}" data-seq="${seq}" style="--c:${p.color}">
      <canvas class="ucv" width="120" height="116"></canvas>
      <b class="hk">${seq===0?'0':seq}</b>
      <div class="sn">序列 ${seq}</div>
      <div class="un">${st.name}</div>
      <div class="ug">${cost}${un?'':' <span style="font-size:9px">租</span>'}</div>
      <div class="alive"></div>
      <div class="cd" style="display:none"><i></i><span>0</span></div>
    </div>`);
    wrap.appendChild(div);
    b.cardEls.push({root:div, cdEl:div.querySelector('.cd'), cdBar:div.querySelector('.cd i'),
      cdTxt:div.querySelector('.cd span'), costEl:div.querySelector('.ug'), alive:div.querySelector('.alive'), seq});
  }

  paintDock();
  bindDockTips(b);
}


function tickDock(b){
  if(!b.cardEls) return;
  const my = b.mySide || 'left';
  for(const c of b.cardEls){
    const left = b.cdLeft(my, b.dockPath, c.seq);
    const cost = b.costOf(my, b.dockPath, c.seq);
    if(left>0){
      c.cdEl.style.display='flex';
      c.cdTxt.textContent = left.toFixed(1);
      const total = unitStats(b.dockPath, c.seq).cd;
      c.cdBar.style.height = Math.max(0, Math.min(100, (left/total)*100))+'%';
    } else {
      c.cdEl.style.display = 'none';
      c.cdBar.style.height = '0';
    }
    const n = b.aliveCount('left', b.dockPath, c.seq);
    c.alive.textContent = n>1 ? n : '';
    c.costEl.style.color = cost>b.gold.left ? '#8a5a56' : (b.cfg.isUnlocked(b.dockPath,c.seq)?'#f0d79a':'#d9a35b');
    if(c.root) c.root.classList.toggle('poor', cost > b.gold.left);
  }
}

function updateHud(b){
  const my = b.mySide || 'left';
  const op = my === 'left' ? 'right' : 'left';
  const pl = Math.max(0, b.hp[my]/b.hpMax[my]*100);
  const pr = Math.max(0, b.hp[op]/b.hpMax[op]*100);
  const hl = $('#hpL'), hr = $('#hpR');
  if(hl) hl.style.width = pl+'%';
  if(hr) hr.style.width = pr+'%';
  const tl = $('#hptxL'), tr = $('#hptxR');
  if(tl) tl.textContent = Math.ceil(b.hp[my])+' / '+b.hpMax[my];
  if(tr) tr.textContent = Math.ceil(b.hp[op])+' / '+b.hpMax[op];
  const gl = $('#goldL'), gr = $('#goldR');
  if(gl) gl.lastElementChild.textContent = Math.floor(b.gold[my]);
  if(gr) gr.lastElementChild.textContent = Math.floor(b.gold[op]);
  const wsM = $('#wsMe'), wsE = $('#wsEn');
  if(wsM && wsE && b.units){
    let mine = my==='left' ? LEFT_BASE : RIGHT_BASE;
    let foe = my==='left' ? RIGHT_BASE : LEFT_BASE;
    for(const u of b.units){
      if(u.dead) continue;
      if(u.side===my){ if(my==='left' ? u.x > mine : u.x < mine) mine = u.x; }
      else { if(my==='left' ? u.x < foe : u.x > foe) foe = u.x; }
    }
    wsM.style.left = (mine / W * 100).toFixed(2) + '%';
    wsE.style.left = (foe / W * 100).toFixed(2) + '%';
  }
  const ck = $('#clock');
  if(ck){
    const m = Math.floor(b.t/60), s = Math.floor(b.t%60);
    ck.textContent = String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  }
  // 无尽波次 / 指令状态
  const cs = $('#clockSub');
  if(cs && b.cfg.mode==='endless') cs.textContent = '无尽试炼 · 第 ' + (b.wave||1) + ' 波';
  const os = $('#ordState');
  if(os){
    const names = { focus:'集火', hold:'坚守', retreat:'撤退' };
    os.textContent = b.order ? (names[b.order.type] + ' ' + Math.max(0,b.order.t).toFixed(1) + 's') : '';
  }
  // 开局加速剩多少秒
  const rc = $('#rushChip');
  if(rc){
    if(b.t < 60){
      rc.style.display = '';
      rc.textContent = '开局行军 +20% · ' + Math.ceil(60 - b.t) + 's';
    } else {
      rc.style.display = 'none';
    }
  }
  // 序列联动
  const lkL = $('#linkL'), lkR = $('#linkR');
  const paintLink = (el, side) => {
    if(!el) return;
    const n = (b.linkN && b.linkN[side]) || 0;
    const bo = (b.link && b.link[side]) || 0;
    if(n >= 3){ el.style.display = ''; el.textContent = '联动 '+n+' 序列 +'+Math.round(bo*100)+'%'; }
    else { el.style.display = 'none'; }
  };
  paintLink(lkL, my);
  paintLink(lkR, op);
}

function loop(ts){
  const b = state.battle;
  if(!b) return;
  if(!state.last) state.last = ts;
  let dt = (ts-state.last)/1000;
  state.last = ts;
  dt = Math.min(0.06, Math.max(0, dt));
  if(!b.paused && !b.over){
    const steps = b.speed===2?2:1;
    for(let i=0;i<steps;i++) b.update(dt);
  } else {
    for(const f of b.fx){ f.life -= dt; if(f.vx!==undefined){ f.x+=f.vx*dt; f.y+=f.vy*dt; f.vy+=260*dt; } }
    b.fx = b.fx.filter(f=>f.life>0);
  }
  if(state.ctx) b.render(state.ctx, state.cw, state.ch, state.dpr);
  updateHud(b);
  tickDock(b);
  state.raf = requestAnimationFrame(loop);
}

function endBattle(){
  cancelAnimationFrame(state.raf);
  if(NET.role) netStop(true);
  state.battle = null;
  $('#battle').classList.remove('on');
  $('#battle').innerHTML = '';
  $('#app').style.display = 'block';
  window.removeEventListener('resize', fitCanvas);
  try{ BGM.setMood('menu'); }catch(e){}
}

/* =======================================================================
   战场场景系统：每个关卡一张地图（天空 / 天体 / 建筑层次 / 地面 / 天气）
   ======================================================================= */
const SCN_LIST = [
  { k:'tingen',
    name:'廷根 · 雨夜',
    sky:['#0a1220','#111c2c','#050810'], glow:'rgba(120,162,214,.17)',
    orb:{x:.50,y:158,r:186,c:'rgba(228,238,248,.14)',rings:1},
    star:.55, far:'house', mid:'house', blocks:'house',
    ground:['#1a2330','#0d131c','#05070b'], line:'rgba(158,188,226,.22)',
    floor:'stone', weather:'rain', fog:.55, lamp:'rgba(255,206,130,.50)' },

  { k:'fog',
    name:'贝克兰德 · 大雾霾',
    sky:['#171518','#221d1c','#0a0908'], glow:'rgba(226,196,140,.14)',
    orb:{x:.42,y:176,r:206,c:'rgba(240,222,180,.12)',rings:0},
    star:.12, far:'factory', mid:'factory', blocks:'factory',
    ground:['#1d1a18','#100e0d','#070606'], line:'rgba(220,196,150,.20)',
    floor:'stone', weather:'fog', fog:1.15, lamp:'rgba(255,196,110,.42)' },

  { k:'port',
    name:'班西港 · 风暴',
    sky:['#0a1524','#122638','#04070c'], glow:'rgba(110,170,220,.20)',
    orb:{x:.62,y:138,r:172,c:'rgba(200,226,250,.12)',rings:0},
    star:.30, far:'port', mid:'port', blocks:'port',
    ground:['#16202a','#0a1016','#040609'], line:'rgba(150,200,230,.24)',
    floor:'water', weather:'storm', fog:.75, lamp:'rgba(140,200,240,.45)' },

  { k:'dunes',
    name:'南大陆 · 黄沙陵寝',
    sky:['#241a16','#3a2a1e','#120c09'], glow:'rgba(240,180,110,.18)',
    orb:{x:.34,y:150,r:196,c:'rgba(255,214,150,.20)',rings:0},
    star:.18, far:'pyramid', mid:'pyramid', blocks:'pyramid',
    ground:['#33261a','#1d1610','#0b0806'], line:'rgba(238,200,140,.22)',
    floor:'sand', weather:'sand', fog:.35, lamp:'rgba(255,190,110,.42)' },

  { k:'raid',
    name:'贝克兰德 · 空袭',
    sky:['#1b1016','#2c1620','#0a0509'], glow:'rgba(240,120,90,.18)',
    orb:{x:.66,y:144,r:180,c:'rgba(255,150,110,.16)',rings:0},
    star:.20, far:'city', mid:'war', blocks:'war',
    ground:['#221a1e','#120d11','#060408'], line:'rgba(240,150,120,.22)',
    floor:'stone', weather:'ember', fog:.6, lamp:'rgba(255,150,100,.5)' },

  { k:'waste',
    name:'神弃之地 · 荒原',
    sky:['#0b0a16','#16122a','#05040a'], glow:'rgba(150,120,220,.16)',
    orb:{x:.5,y:168,r:210,c:'rgba(180,160,240,.10)',rings:1},
    star:.8, far:'waste', mid:'ruin', blocks:'ruin',
    ground:['#161424','#0b0a14','#040309'], line:'rgba(170,150,220,.20)',
    floor:'ash', weather:'ash', fog:.7, lamp:'rgba(180,150,230,.4)' },

  { k:'giant',
    name:'巨人王庭 · 黎明',
    sky:['#1a1b2c','#3a3140','#0b0a12'], glow:'rgba(255,214,150,.20)',
    orb:{x:.5,y:168,r:230,c:'rgba(255,232,190,.18)',rings:1},
    star:.25, far:'pillar', mid:'pillar', blocks:'pillar',
    ground:['#2a2734','#15141c','#07060b'], line:'rgba(255,224,170,.24)',
    floor:'snow', weather:'snow', fog:.5, lamp:'rgba(255,220,160,.55)' },

  { k:'utopia',
    name:'乌托邦 · 秘偶城镇',
    sky:['#1a1420','#2a1f30','#0a070d'], glow:'rgba(226,150,200,.16)',
    orb:{x:.5,y:164,r:196,c:'rgba(255,214,236,.14)',rings:1},
    star:.32, far:'town', mid:'town', blocks:'town',
    ground:['#241d2a','#131019','#06050a'], line:'rgba(240,180,220,.20)',
    floor:'brick', weather:'petal', fog:.55, lamp:'rgba(255,190,220,.5)' },

  { k:'war',
    name:'诸神混战 · 神国',
    sky:['#141026','#2a1a34','#080510'], glow:'rgba(230,170,120,.20)',
    orb:{x:.5,y:150,r:210,c:'rgba(255,220,170,.16)',rings:1},
    star:.62, far:'temple', mid:'temple', blocks:'temple',
    ground:['#221c30','#120f1c','#050408'], line:'rgba(240,200,150,.24)',
    floor:'stone', weather:'bolt', fog:.6, lamp:'rgba(255,200,140,.5)' },

  { k:'god',
    name:'源堡 · 愚者登神',
    sky:['#0a0818','#1a1030','#04020a'], glow:'rgba(180,150,255,.20)',
    orb:{x:.5,y:164,r:236,c:'rgba(240,230,255,.20)',rings:1},
    star:.9, far:'temple', mid:'pir', blocks:'temple',
    ground:['#181428','#0c0a16','#04030a'], line:'rgba(200,180,255,.24)',
    floor:'ash', weather:'star', fog:.7, lamp:'rgba(210,190,255,.5)' }
];

function SCN_OF(cfg){
  if(!cfg) return SCN_LIST[0];
  if(cfg.mode==='story') return SCN_LIST[Math.max(0, Math.min(9, cfg.stage|0))];
  if(cfg.mode==='rank'){
    const t = (cfg.enemyTier==null? 9 : cfg.enemyTier);
    return SCN_LIST[Math.max(0, Math.min(9, 9-t))];
  }
  return SCN_LIST[0];
}

function scnHash(i){
  const s = Math.sin(i*127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/* ---------- 建筑剪影 ---------- */
function scnBlocks(x, type, baseY, hMin, hMax, color, seed, winColor, wMin, wMax){
  wMin = wMin || 34; wMax = wMax || 82;
  let px = -30;
  let i = seed;
  const R = ()=> scnHash(i++);
  while(px < W + 60){
    const bw = wMin + R()*(wMax-wMin);
    const bh = hMin + R()*(hMax-hMin);
    x.fillStyle = color;
    if(type==='house'){
      const roof = bw*0.42;
      const rv = R();
      if(rv < 0.24){
        // 平顶 + 阁楼
        x.fillRect(px, baseY-bh, bw, bh);
        x.fillRect(px+bw*0.24, baseY-bh-roof*0.62, bw*0.5, roof*0.62);
        x.fillStyle = 'rgba(150,170,215,.07)';
        x.fillRect(px, baseY-bh, bw, 1.8);
        x.fillRect(px+bw*0.24, baseY-bh-roof*0.62, bw*0.5, 1.4);
        if(R()>.5){ // 天线
          x.fillStyle = color;
          x.fillRect(px+bw*0.7, baseY-bh-roof*1.5, 2, roof*0.9);
        }
      } else if(rv < 0.50){
        // 尖塔
        x.fillRect(px, baseY-bh*0.86, bw, bh*0.86);
        x.beginPath();
        x.moveTo(px+bw*0.5, baseY-bh*0.86-bw*0.72);
        x.lineTo(px+bw*0.5+bw*0.34, baseY-bh*0.86);
        x.lineTo(px+bw*0.5-bw*0.34, baseY-bh*0.86);
        x.closePath(); x.fill();
        x.fillStyle = 'rgba(150,170,215,.075)';
        x.beginPath();
        x.moveTo(px+bw*0.5, baseY-bh*0.86-bw*0.72);
        x.lineTo(px+bw*0.5-bw*0.34, baseY-bh*0.86);
        x.lineTo(px+bw*0.5-bw*0.08, baseY-bh*0.86);
        x.closePath(); x.fill();
      } else {
        x.beginPath();
        x.moveTo(px, baseY); x.lineTo(px, baseY-bh);
        x.lineTo(px+bw/2, baseY-bh-roof); x.lineTo(px+bw, baseY-bh);
        x.lineTo(px+bw, baseY); x.closePath(); x.fill();
        if(R()>.62){ x.fillRect(px+bw*0.68, baseY-bh-roof*0.5, 7, roof*0.7); }
        // 屋脊受光 + 檐口，给剪影一点体积
        x.fillStyle = 'rgba(150,170,215,.07)';
        x.beginPath();
        x.moveTo(px, baseY-bh); x.lineTo(px+bw/2, baseY-bh-roof); x.lineTo(px+bw/2, baseY-bh-roof*0.84);
        x.lineTo(px+bw*0.14, baseY-bh); x.closePath(); x.fill();
        x.fillStyle = 'rgba(150,170,215,.06)';
        x.fillRect(px, baseY-bh, bw, 1.6);
      }
      // 窗
      x.fillStyle = winColor;
      for(let wy=baseY-bh+14; wy<baseY-16; wy+=22){
        for(let wx=px+8; wx<px+bw-11; wx+=17){
          if(scnHash(i++)>.48) x.fillRect(wx, wy, 5, 8);
        }
      }
      x.fillStyle = color;
    } else if(type==='factory'){
      x.fillRect(px, baseY-bh*0.72, bw, bh*0.72);
      const chim = 1 + Math.floor(R()*2);
      for(let c=0;c<chim;c++){
        const cw = 9+R()*7, ch = bh*(0.9+R()*0.7);
        x.fillRect(px+bw*(0.18+c*0.4), baseY-ch, cw, ch);
      }
      x.fillStyle = winColor;
      for(let wy=baseY-bh*0.62; wy<baseY-14; wy+=18){
        for(let wx=px+8; wx<px+bw-8; wx+=18){ if(scnHash(i++)>.5) x.fillRect(wx, wy, 6, 6); }
      }
      x.fillStyle = color;
    } else if(type==='port'){
      x.fillRect(px, baseY-bh*0.5, bw, bh*0.5);
      // 桅杆
      const masts = 1 + Math.floor(R()*2);
      for(let m=0;m<masts;m++){
        const mx = px + bw*(0.25+m*0.45);
        x.fillRect(mx, baseY-bh*0.5-bh*0.85, 2.4, bh*0.85);
        x.fillRect(mx-14, baseY-bh*0.5-bh*0.6, 28, 1.8);
      }
      // 吊机
      if(R()>.6){
        x.fillRect(px+bw*0.1, baseY-bh*1.05, 3, bh*0.55);
        x.fillRect(px+bw*0.1, baseY-bh*1.05, 34, 3);
      }
      x.fillStyle = winColor;
      for(let wx=px+8; wx<px+bw-8; wx+=20){ if(scnHash(i++)>.55) x.fillRect(wx, baseY-bh*0.38, 5, 7); }
      x.fillStyle = color;
    } else if(type==='pyramid'){
      const ph = bh*0.92;
      x.beginPath();
      x.moveTo(px-6, baseY); x.lineTo(px+bw*0.5, baseY-ph); x.lineTo(px+bw+6, baseY);
      x.closePath(); x.fill();
      x.fillStyle = winColor;
      x.fillRect(px+bw*0.46, baseY-ph*0.42, 4, ph*0.42);
      x.fillStyle = color;
      if(R()>.55){ // 方尖碑
        const ox = px+bw+16;
        x.fillRect(ox, baseY-bh*0.85, 7, bh*0.85);
        x.beginPath(); x.moveTo(ox-2, baseY-bh*0.85); x.lineTo(ox+3.5, baseY-bh*0.98); x.lineTo(ox+9, baseY-bh*0.85); x.closePath(); x.fill();
      }
    } else if(type==='ruin'){
      const seg = 3 + Math.floor(R()*3);
      for(let s=0;s<seg;s++){
        const sw = bw/seg, sh = bh*(0.35+R()*0.65);
        x.fillRect(px+s*sw+1, baseY-sh, sw-3, sh);
      }
      // 断柱
      if(R()>.5) x.fillRect(px+bw*0.7, baseY-bh*1.1, 6, bh*1.1);
      x.fillStyle = winColor;
      x.fillRect(px+bw*0.2, baseY-bh*0.3, 3, 6);
      x.fillStyle = color;
    } else if(type==='pillar'){
      const cw = 22 + R()*8, ch = bh*0.94;
      // 柱础 + 柱身 + 柱头
      x.fillRect(px-5, baseY-9, cw+10, 9);
      x.fillRect(px, baseY-ch, cw, ch);
      x.fillRect(px-4, baseY-ch-9, cw+8, 9);
      x.fillStyle = 'rgba(150,170,215,.05)';
      x.fillRect(px, baseY-ch, cw, 1.6);
      x.fillStyle = color;
      // 邻柱之间的小拱
      if(R()>.45){
        x.strokeStyle = color; x.lineWidth = 4;
        x.beginPath(); x.arc(px+cw+13, baseY-ch*0.42, 13, Math.PI, 0); x.stroke();
      }
    } else if(type==='town'){
      const bw2 = 44 + R()*26, bh2 = bh*0.62;
      x.fillRect(px, baseY-bh2, bw2, bh2);
      x.beginPath();
      x.moveTo(px-4, baseY-bh2); x.lineTo(px+bw2/2, baseY-bh2-26); x.lineTo(px+bw2+4, baseY-bh2);
      x.closePath(); x.fill();
      x.fillStyle = winColor;
      x.fillRect(px+bw2*0.32, baseY-bh2+14, 8, 10);
      x.fillStyle = color;
      px += bw2 + 8;
      continue;
    } else if(type==='temple'){
      const cw = 24 + R()*12, ch = bh*0.92;
      x.fillRect(px, baseY-ch, cw, ch);
      // 檐部
      x.fillRect(px-8, baseY-ch-11, cw+16, 11);
      x.fillRect(px-5, baseY-ch-18, cw+10, 7);
      // 山花
      if(R()>.4){
        x.beginPath();
        x.moveTo(px-10, baseY-ch-18); x.lineTo(px+cw/2, baseY-ch-46); x.lineTo(px+cw+10, baseY-ch-18);
        x.closePath(); x.fill();
      }
    } else if(type==='pir'){
      // 源堡：细高塔 + 尖顶 + 光缝
      const cw = 12 + R()*6, ch = bh*0.88;
      x.fillRect(px-3, baseY-6, cw+6, 6);
      x.fillRect(px, baseY-ch, cw, ch);
      x.beginPath();
      x.moveTo(px-2, baseY-ch); x.lineTo(px+cw/2, baseY-ch-34); x.lineTo(px+cw+2, baseY-ch);
      x.closePath(); x.fill();
      x.fillStyle = winColor;
      x.fillRect(px+cw*0.42, baseY-ch*0.72, 2.2, ch*0.6);
      x.fillStyle = color;
    } else {
      x.fillRect(px, baseY-bh*0.5, bw, bh*0.5);
    }
    px += bw + 18 + R()*56;
  }
}

/* ---------- 地面 ---------- */
function scnLanes(x, sc){
  const LY = [324, 368, 412, 456, 500];
  const BH = 44;
  const road = sc.floor==='sand' ? 'rgba(212,176,120,' : sc.floor==='snow' ? 'rgba(198,212,240,' : 'rgba(196,206,236,';

  // 地平线：远处压暗 + 一线天光
  const hz = x.createLinearGradient(0, DECK-4, 0, DECK+40);
  hz.addColorStop(0,'rgba(5,6,12,.60)');
  hz.addColorStop(.34,'rgba(236,226,206,.055)');
  hz.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle = hz; x.fillRect(0, DECK-4, W, 46);
  x.strokeStyle = 'rgba(255,232,196,.20)'; x.lineWidth = 1.2;
  x.beginPath(); x.moveTo(0, DECK); x.lineTo(W, DECK); x.stroke();

  x.save();
  x.beginPath(); x.rect(0, DECK, W, H-DECK); x.clip();

  // 地面横纹（近疏远密的反向：越近越大）
  let yy = DECK + 7, step = 8, k2 = 0;
  while(yy < H + 40){
    x.strokeStyle = 'rgba(255,255,255,' + Math.max(0.012, 0.052 - k2*0.004).toFixed(3) + ')';
    x.lineWidth = 1;
    x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke();
    x.strokeStyle = 'rgba(0,0,0,.22)'; x.lineWidth = 1.6;
    x.beginPath(); x.moveTo(0, yy+1.6); x.lineTo(W, yy+1.6); x.stroke();
    yy += step; step *= 1.22; k2++;
  }
  // 竖向透视缝
  for(let xx=-260; xx<=W+260; xx+=72){
    const sx = W/2 + (xx - W/2) * 0.46;
    x.strokeStyle = 'rgba(255,255,255,.042)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(sx, DECK); x.lineTo(xx, H); x.stroke();
  }

  // 地面杂物：碎石、积水、裂纹，让"地"有实体感
  for(let i=0;i<160;i++){
    const px = scnHash(i*13+7)*W;
    const py = DECK + 12 + Math.pow(scnHash(i*29+3), 1.35) * (H-DECK-16);
    const rw = 2 + scnHash(i*17+11)*10;
    x.fillStyle = 'rgba(6,7,13,' + (0.24 + scnHash(i*5+2)*0.26).toFixed(2) + ')';
    x.beginPath(); x.ellipse(px, py, rw, rw*0.42, scnHash(i+3)*3.14, 0, 6.29); x.fill();
    if(scnHash(i*23+9) > 0.72){
      x.fillStyle = 'rgba(255,255,255,.05)';
      x.beginPath(); x.ellipse(px-rw*0.3, py-rw*0.16, rw*0.7, rw*0.2, 0, 0, 6.29); x.fill();
    }
  }
  // 湿痕反光（雨天/港口）
  if(sc.weather==='rain' || sc.weather==='storm' || sc.k==='tide'){
    for(let i=0;i<22;i++){
      const px = scnHash(i*41+5)*W;
      const py = 300 + scnHash(i*7+1)*(H-330);
      const rw = 46 + scnHash(i*3+8)*130;
      const rg = x.createLinearGradient(px, py-14, px, py+14);
      rg.addColorStop(0, road + '0)');
      rg.addColorStop(.5, road + (0.045 + scnHash(i+13)*0.045).toFixed(3) + ')');
      rg.addColorStop(1, road + '0)');
      x.fillStyle = rg;
      x.beginPath(); x.ellipse(px, py, rw, 11, 0, 0, 6.29); x.fill();
    }
  }

  // 5 条战道：交替明暗 + 台阶前缘（暗影+高光）
  LY.forEach((ly, i) => {
    const dark = i % 2 === 0;
    const g = x.createLinearGradient(0, ly-BH/2, 0, ly+BH/2);
    g.addColorStop(0, dark ? 'rgba(3,4,9,.40)' : 'rgba(255,255,255,.022)');
    g.addColorStop(.60, dark ? 'rgba(3,4,9,.18)' : 'rgba(255,255,255,.008)');
    g.addColorStop(1, dark ? 'rgba(3,4,9,.34)' : 'rgba(255,255,255,.016)');
    x.fillStyle = g; x.fillRect(0, ly-BH/2, W, BH);

    const eg = x.createLinearGradient(0, ly+BH/2-5, 0, ly+BH/2+11);
    eg.addColorStop(0,'rgba(2,3,7,0)');
    eg.addColorStop(.45,'rgba(2,3,7,.50)');
    eg.addColorStop(1,'rgba(2,3,7,0)');
    x.fillStyle = eg; x.fillRect(0, ly+BH/2-5, W, 16);
    x.strokeStyle = 'rgba(255,232,196,' + (sc.floor==='sand'||sc.floor==='snow' ? '.085' : '.11') + ')'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(0, ly+BH/2-1.4); x.lineTo(W, ly+BH/2-1.4); x.stroke();
    x.strokeStyle = 'rgba(0,0,0,.30)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(0, ly-BH/2); x.lineTo(W, ly-BH/2); x.stroke();
  });

  x.restore();

  // 近处压暗
  const front = x.createLinearGradient(0, 512, 0, H);
  front.addColorStop(0,'rgba(2,3,8,0)');
  front.addColorStop(1,'rgba(2,3,8,.55)');
  x.fillStyle = front; x.fillRect(0, 512, W, H-512);
}

function scnFloor(x, sc){
  const gy = DECK;
  const g = x.createLinearGradient(0, gy-14, 0, H);
  g.addColorStop(0, sc.ground[0]);
  g.addColorStop(.18, sc.ground[1]);
  g.addColorStop(1, sc.ground[2]);
  x.fillStyle = g; x.fillRect(0, gy-14, W, H-gy+14);

  x.save();
  x.beginPath(); x.rect(0, gy-14, W, H-gy+14); x.clip();
  if(sc.floor==='stone' || sc.floor==='brick'){
    x.strokeStyle = 'rgba(255,255,255,.055)'; x.lineWidth = 1;
    const cols = sc.floor==='brick'? 34 : 26;
    for(let i=0;i<=cols;i++){
      const xx = i*(W/cols);
      x.beginPath(); x.moveTo(xx, gy); x.lineTo(xx + (xx-W/2)*0.34, H); x.stroke();
    }
    for(let i=0;i<5;i++){
      const yy = gy + 6 + i*i*6.2;
      x.beginPath(); x.moveTo(0,yy); x.lineTo(W,yy); x.stroke();
    }
    // 湿痕反光
    if(sc.weather==='rain' || sc.weather==='storm'){
      for(let i=0;i<16;i++){
        const xx = scnHash(i+31)*W, ww = 40+scnHash(i+77)*120;
        const rg = x.createLinearGradient(xx, gy, xx, H);
        rg.addColorStop(0,'rgba(160,200,240,.055)');
        rg.addColorStop(1,'rgba(160,200,240,0)');
        x.fillStyle = rg; x.fillRect(xx-ww/2, gy, ww, 34);
      }
    }
  } else if(sc.floor==='sand'){
    x.strokeStyle = 'rgba(255,220,160,.055)'; x.lineWidth = 1.4;
    for(let i=0;i<9;i++){
      const yy = gy + 4 + i*9;
      x.beginPath(); x.moveTo(0,yy);
      for(let xx=0; xx<=W; xx+=40){
        x.lineTo(xx, yy + Math.sin((xx+i*70)/90)*2.6);
      }
      x.stroke();
    }
  } else if(sc.floor==='snow'){
    const sg = x.createLinearGradient(0, gy-6, 0, H);
    sg.addColorStop(0,'rgba(226,232,246,.30)');
    sg.addColorStop(.35,'rgba(190,200,224,.12)');
    sg.addColorStop(1,'rgba(120,130,168,.03)');
    x.fillStyle = sg; x.fillRect(0, gy-6, W, H-gy+6);
    x.strokeStyle = 'rgba(255,255,255,.06)';
    for(let i=0;i<7;i++){
      const yy = gy + 8 + i*11;
      x.beginPath(); x.moveTo(0,yy);
      for(let xx=0; xx<=W; xx+=60) x.lineTo(xx, yy+Math.sin(xx/120+i)*2);
      x.stroke();
    }
  } else if(sc.floor==='water'){
    const wg = x.createLinearGradient(0, gy-2, 0, H);
    wg.addColorStop(0,'rgba(70,120,160,.26)');
    wg.addColorStop(1,'rgba(10,18,28,.05)');
    x.fillStyle = wg; x.fillRect(0, gy-2, W, H-gy+2);
    x.strokeStyle = 'rgba(190,225,255,.10)';
    for(let i=0;i<12;i++){
      const yy = gy + 5 + i*7, ww = 60+scnHash(i+5)*160, xx = scnHash(i+9)*W;
      x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx+ww, yy); x.stroke();
    }
  } else if(sc.floor==='ash'){
    x.strokeStyle = 'rgba(200,180,240,.05)'; x.lineWidth = 1;
    for(let i=0;i<10;i++){
      const xx = scnHash(i+13)*W;
      x.beginPath(); x.moveTo(xx, gy); x.lineTo(xx+(scnHash(i+2)-.5)*90, H); x.stroke();
    }
    for(let i=0;i<40;i++){
      x.fillStyle = 'rgba(220,210,240,'+(0.02+scnHash(i+41)*0.05)+')';
      const xx = scnHash(i+61)*W, yy = gy+6+scnHash(i+91)*(H-gy-10);
      x.fillRect(xx, yy, 2, 2);
    }
  }
  x.restore();

  x.strokeStyle = sc.line; x.lineWidth = 1;
  x.beginPath(); x.moveTo(0, gy); x.lineTo(W, gy); x.stroke();
  const eg = x.createLinearGradient(0, gy-12, 0, gy+7);
  eg.addColorStop(0,'rgba(0,0,0,0)');
  eg.addColorStop(1,'rgba(255,240,210,.07)');
  x.fillStyle = eg; x.fillRect(0, gy-12, W, 19);
  // 地平线光晕
  const hg = x.createLinearGradient(0, gy-30, 0, gy+18);
  hg.addColorStop(0, 'rgba(0,0,0,0)');
  hg.addColorStop(.62, sc.lamp.replace(/[\d.]+\)$/, '.10)'));
  hg.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = hg; x.fillRect(0, gy-30, W, 50);
}

/* ---------- 整张地图 ---------- */
function SCN_BUILD(sc){
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');

  // 天空
  const sky = x.createLinearGradient(0,0,0,H);
  sky.addColorStop(0, sc.sky[0]);
  sky.addColorStop(.52, sc.sky[1]);
  sky.addColorStop(1, sc.sky[2]);
  x.fillStyle = sky; x.fillRect(0,0,W,H);

  // 天顶光
  const gl = x.createRadialGradient(W*.5, -60, 40, W*.5, 120, W*.7);
  gl.addColorStop(0, sc.glow);
  gl.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gl; x.fillRect(0,0,W,GROUND);

  // 星
  for(let i=0;i<Math.round(140*sc.star);i++){
    const sx = scnHash(i*3+1)*W, sy = scnHash(i*7+5)*GROUND*0.80;
    const a = 0.04 + scnHash(i*11+3)*0.20;
    x.fillStyle = 'rgba(234,228,214,'+a.toFixed(3)+')';
    x.fillRect(sx, sy, 1.4, 1.4);
  }

  // 天体：主天体 + 两侧远景天体，长图任意镜头都有天象
  if(sc.orb){
    const o = sc.orb;
    const spots = [
      { x:o.x, s:1.00, a:1.00, y:1.00 },
      { x:0.16, s:0.52, a:0.62, y:0.86 },
      { x:0.84, s:0.52, a:0.62, y:0.86 },
      { x:0.36, s:0.34, a:0.34, y:1.10 },
      { x:0.64, s:0.34, a:0.34, y:1.10 }
    ];
    for(const sp of spots){
      const mx = W*sp.x, my = o.y*sp.y, orbR = o.r*0.62*sp.s;
      x.save();
      x.globalAlpha = sp.a;
      const rg = x.createRadialGradient(mx,my,10,mx,my,orbR);
      rg.addColorStop(0, o.c);
      rg.addColorStop(.45, o.c.replace(/[\d.]+\)$/, '0.05)'));
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = rg; x.beginPath(); x.arc(mx,my,orbR,0,6.29); x.fill();
      x.fillStyle = o.c.replace(/[\d.]+\)$/, '0.22)');
      x.beginPath(); x.arc(mx,my,orbR*0.26,0,6.29); x.fill();
      if(o.rings && sp.s > 0.45){
        x.strokeStyle = o.c.replace(/[\d.]+\)$/, '0.11)');
        [0.56,0.80].forEach(k=>{
          x.lineWidth = 1;
          x.beginPath(); x.arc(mx,my,orbR*k,0,6.29); x.stroke();
        });
      }
      x.restore();
    }
  }

  // 云带（压住天空下缘，让天体穿云）
  for(let ci=0; ci<3; ci++){
    const cy = 104 + ci*58;
    const ch = 36 + ci*8;
    const cg = x.createLinearGradient(0, cy-ch, 0, cy+ch);
    cg.addColorStop(0, 'rgba(8,10,20,0)');
    cg.addColorStop(.45, 'rgba(8,10,20,'+(0.19-ci*0.05).toFixed(2)+')');
    cg.addColorStop(.64, 'rgba(32,36,56,'+(0.09-ci*0.02).toFixed(2)+')');
    cg.addColorStop(1, 'rgba(8,10,20,0)');
    x.fillStyle = cg;
    x.beginPath();
    x.moveTo(0, cy);
    for(let px=0; px<=W; px+=40){
      const yy = cy + Math.sin(px*0.0085 + ci*2.1)*9 + Math.sin(px*0.023 + ci)*4;
      x.lineTo(px, yy);
    }
    x.lineTo(W, cy+ch); x.lineTo(0, cy+ch); x.closePath();
    x.fill();
  }

  // 远景
  scnBlocks(x, sc.far, DECK-10, 96, 228, 'rgba(8,9,18,.54)', 11, 'rgba(255,214,150,.045)', 44, 116);
  // 中景
  scnBlocks(x, sc.mid, DECK-2, 32, 96, 'rgba(4,5,11,.90)', 77, sc.k==='fog'?'rgba(255,196,120,.07)':sc.k==='utopia'?'rgba(255,190,220,.09)':'rgba(255,214,150,.06)', 34, 78);

  // 背景压暗，托出前景
  const dgn = x.createLinearGradient(0, DECK-150, 0, DECK+40);
  dgn.addColorStop(0,'rgba(2,3,8,0)');
  dgn.addColorStop(.6,'rgba(2,3,8,.30)');
  dgn.addColorStop(1,'rgba(2,3,8,.58)');
  x.fillStyle = dgn; x.fillRect(0, DECK-150, W, 192);

  // 雾带
  for(let i=0;i<4;i++){
    const yy = DECK+4-i*22;
    const fg = x.createLinearGradient(0, yy-34, 0, yy+34);
    fg.addColorStop(0,'rgba(120,124,160,0)');
    fg.addColorStop(.5,'rgba(120,124,160,'+(0.05*sc.fog - i*0.008).toFixed(3)+')');
    fg.addColorStop(1,'rgba(120,124,160,0)');
    x.fillStyle = fg; x.fillRect(0, yy-34, W, 68);
  }

  // 地面
  scnFloor(x, sc);

  // 分道台面：让 5 条战道看得见，兵站在"地"上
  scnLanes(x, sc);

  // 煤气灯 / 街灯点缀
  if(sc.k==='tingen' || sc.k==='utopia'){
    for(let i=0;i<5;i++){
      const xx = 120 + i*236;
      x.strokeStyle = 'rgba(30,26,40,.9)'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(xx, GROUND); x.lineTo(xx, GROUND-46); x.stroke();
      const lg = x.createRadialGradient(xx, GROUND-52, 1, xx, GROUND-52, 26);
      lg.addColorStop(0, sc.lamp); lg.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = lg; x.beginPath(); x.arc(xx, GROUND-52, 26, 0, 6.29); x.fill();
    }
  }

  // 暗角
  const vg = x.createRadialGradient(W/2, H*0.50, H*0.48, W/2, H*0.50, H*1.12);
  vg.addColorStop(0,'rgba(0,0,0,0)');
  vg.addColorStop(1,'rgba(0,0,0,.48)');
  x.fillStyle = vg; x.fillRect(0,0,W,H);

  return c;
}

/* ---------- 动态天气 ---------- */
function scnWeather(ctx, t, sc){
  if(!sc || sc.weather==='none') return;
  const w = sc.weather;

  if(w==='rain' || w==='storm'){
    const n = Math.round((w==='storm'? 190 : 120) * (OPTS.lite ? 0.45 : 1));
    ctx.strokeStyle = 'rgba(178,206,240,.20)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for(let i=0;i<n;i++){
      const sp = 780 + scnHash(i*5+2)*620;
      const xx = scnHash(i*3+7)*W;
      const yy = (scnHash(i*9+4)*H + t*sp) % (H+60) - 30;
      const len = 10 + scnHash(i*7+1)*16;
      ctx.moveTo(xx, yy); ctx.lineTo(xx-3.2, yy+len);
    }
    ctx.stroke();
    if(w==='storm'){
      const ph = t % 7.5;
      if(ph < 0.30){
        ctx.fillStyle = 'rgba(220,232,255,'+(0.16*(1-ph/0.30)).toFixed(3)+')';
        ctx.fillRect(0,0,W,H);
        ctx.strokeStyle = 'rgba(235,245,255,'+(0.75*(1-ph/0.30)).toFixed(3)+')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        let bx = 200 + scnHash(Math.floor(t/7.5))*880, by = 0;
        ctx.moveTo(bx, by);
        for(let s=0;s<6;s++){
          bx += (scnHash(s+Math.floor(t/7.5)*13)-.5)*70;
          by += 40 + scnHash(s+3)*36;
          ctx.lineTo(bx, by);
        }
        ctx.stroke();
      }
    }
  } else if(w==='fog'){
    for(let i=0;i<7;i++){
      const dir = i%2? 1 : -1;
      const xx = ((scnHash(i*7+3)*W + t*(10+i*3)*dir) % (W+400) + W+400) % (W+400) - 200;
      const yy = GROUND - 30 - scnHash(i*3+8)*70;
      const r = 150 + scnHash(i*11+2)*180;
      const rg = ctx.createRadialGradient(xx, yy, 0, xx, yy, r);
      rg.addColorStop(0, 'rgba(196,190,176,.075)');
      rg.addColorStop(1, 'rgba(196,190,176,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(xx, yy, r, 0, 6.29); ctx.fill();
    }
  } else if(w==='ash' || w==='snow'){
    const n = w==='ash'? 90 : 80;
    for(let i=0;i<n;i++){
      const sp = w==='ash'? 16 : 26;
      const yy = (scnHash(i*5+1)*H + t*sp) % (H+20);
      const sway = Math.sin(t*0.7 + i)*14;
      const xx = (scnHash(i*9+6)*W + sway + W) % W;
      const r = w==='ash'? (0.8+scnHash(i+3)*1.4) : (1.0+scnHash(i+3)*2.0);
      ctx.fillStyle = w==='ash'? 'rgba(214,206,224,.20)' : 'rgba(238,244,255,.55)';
      ctx.beginPath(); ctx.arc(xx, yy, r, 0, 6.29); ctx.fill();
    }
  } else if(w==='sand'){
    const n = 120;
    ctx.strokeStyle = 'rgba(238,206,150,.16)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for(let i=0;i<n;i++){
      const sp = 260 + scnHash(i*3+2)*520;
      const xx = (scnHash(i*9+4)*W + t*sp) % (W+80) - 40;
      const yy = 240 + scnHash(i*7+1)*(H-250);
      const len = 8 + scnHash(i*5+3)*22;
      ctx.moveTo(xx, yy); ctx.lineTo(xx+len, yy+1.6);
    }
    ctx.stroke();
    const dg = ctx.createLinearGradient(0, 300, 0, H);
    dg.addColorStop(0,'rgba(200,150,90,0)');
    dg.addColorStop(1,'rgba(200,150,90,.07)');
    ctx.fillStyle = dg; ctx.fillRect(0,300,W,H-300);
  } else if(w==='ember'){
    for(let i=0;i<70;i++){
      const sp = 26 + scnHash(i*3+5)*54;
      const yy = H - ((scnHash(i*7+2)*H + t*sp) % (H+40));
      const xx = (scnHash(i*5+9)*W + Math.sin(t*0.9+i)*10 + W) % W;
      const r = 0.9 + scnHash(i+11)*1.6;
      const a = 0.18 + 0.30*Math.abs(Math.sin(t*1.4+i));
      ctx.fillStyle = 'rgba(255,166,96,'+a.toFixed(3)+')';
      ctx.beginPath(); ctx.arc(xx, yy, r, 0, 6.29); ctx.fill();
    }
  } else if(w==='petal'){
    for(let i=0;i<54;i++){
      const sp = 22 + scnHash(i*3+1)*34;
      const yy = (scnHash(i*7+4)*H + t*sp) % (H+30);
      const xx = (scnHash(i*9+2)*W + Math.sin(t*0.6+i*1.3)*36 + W) % W;
      ctx.save();
      ctx.translate(xx, yy);
      ctx.rotate(t*0.7 + i);
      ctx.fillStyle = 'rgba(246,196,222,.30)';
      ctx.beginPath(); ctx.ellipse(0,0,3.2,1.5,0,0,6.29); ctx.fill();
      ctx.restore();
    }
  } else if(w==='bolt'){
    const ph = t % 6.4;
    if(ph < 0.26){
      const k = 1 - ph/0.26;
      ctx.fillStyle = 'rgba(210,196,255,'+(0.13*k).toFixed(3)+')';
      ctx.fillRect(0,0,W,H);
      ctx.strokeStyle = 'rgba(240,232,255,'+(0.7*k).toFixed(3)+')';
      ctx.lineWidth = 2.2;
      const baseX = 160 + scnHash(Math.floor(t/6.4))*900;
      ctx.beginPath(); ctx.moveTo(baseX, 0);
      let bx = baseX, by = 0;
      for(let s=0;s<7;s++){
        bx += (scnHash(s+Math.floor(t/6.4)*17)-.5)*80;
        by += 38 + scnHash(s+5)*30;
        ctx.lineTo(bx, by);
      }
      ctx.stroke();
    }
    // 漂浮光尘
    for(let i=0;i<46;i++){
      const yy = (scnHash(i*5+2)*H + t*(8+scnHash(i)*14)) % H;
      const xx = (scnHash(i*7+3)*W + Math.sin(t*0.5+i)*16 + W) % W;
      ctx.fillStyle = 'rgba(255,226,170,'+(0.10+0.16*Math.abs(Math.sin(t*0.8+i))).toFixed(3)+')';
      ctx.fillRect(xx, yy, 2, 2);
    }
  } else if(w==='star'){
    for(let i=0;i<90;i++){
      const yy = (scnHash(i*5+1)*H + t*(4+scnHash(i)*10)) % H;
      const xx = (scnHash(i*9+6)*W + Math.sin(t*0.4+i)*10 + W) % W;
      const a = 0.08 + 0.26*Math.abs(Math.sin(t*0.9+i*1.7));
      ctx.fillStyle = 'rgba(214,204,255,'+a.toFixed(3)+')';
      ctx.beginPath(); ctx.arc(xx, yy, 1.2+scnHash(i+5)*1.1, 0, 6.29); ctx.fill();
    }
  }
}

/* 当前场景名（HUD 显示用） */
function scnName(sc){ return sc && sc.name ? sc.name : ''; }

/* ---------- 基地塔：哥特黑塔 + 血柱 + 顶部晶球 ---------- */
function scnDrawBase(ctx, b, side){
  const x = side === 'left' ? LEFT_BASE : RIGHT_BASE;
  const col = side === 'left' ? '#c9a86a' : '#c0504d';
  const glow = side === 'left' ? 'rgba(201,168,106,' : 'rgba(192,80,77,';
  const hp = Math.max(0, b.hp[side] / b.hpMax[side]);
  const pulse = 0.62 + 0.38 * Math.abs(Math.sin(b.t * 1.4));
  const topY = GROUND - 186;

  ctx.save();

  // 地面光池
  const pool = ctx.createRadialGradient(x, GROUND + 4, 4, x, GROUND + 4, 96);
  pool.addColorStop(0, glow + (0.16 * pulse).toFixed(3) + ')');
  pool.addColorStop(1, glow + '0)');
  ctx.fillStyle = pool;
  ctx.beginPath(); ctx.ellipse(x, GROUND + 4, 96, 26, 0, 0, 6.29); ctx.fill();

  // 光柱
  const beam = ctx.createLinearGradient(x, GROUND, x, topY - 90);
  beam.addColorStop(0, glow + '0.20)');
  beam.addColorStop(1, glow + '0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(x - 34, GROUND); ctx.lineTo(x - 14, topY - 90);
  ctx.lineTo(x + 14, topY - 90); ctx.lineTo(x + 34, GROUND);
  ctx.closePath(); ctx.fill();

  // 石台
  ctx.fillStyle = 'rgba(12,10,20,.98)';
  ctx.fillRect(x - 54, GROUND - 12, 108, 12);
  ctx.strokeStyle = 'rgba(255,255,255,.10)'; ctx.lineWidth = 1;
  ctx.strokeRect(x - 54, GROUND - 12, 108, 12);
  ctx.fillStyle = 'rgba(18,15,28,.98)';
  ctx.fillRect(x - 44, GROUND - 22, 88, 10);

  // 塔身：梯形
  ctx.beginPath();
  ctx.moveTo(x - 31, GROUND - 22);
  ctx.lineTo(x - 22, topY + 30);
  ctx.lineTo(x + 22, topY + 30);
  ctx.lineTo(x + 31, GROUND - 22);
  ctx.closePath();
  ctx.fillStyle = 'rgba(14,12,22,.99)';
  ctx.fill();
  ctx.strokeStyle = col; ctx.globalAlpha = .55; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.globalAlpha = 1;

  // 血柱（塔内竖条）
  const barH = 122, barY = GROUND - 26 - barH;
  ctx.fillStyle = 'rgba(0,0,0,.55)';
  ctx.fillRect(x - 5, barY, 10, barH);
  const fill = Math.max(0, Math.min(1, hp));
  const bg2 = ctx.createLinearGradient(0, barY + barH, 0, barY + barH * (1 - fill));
  bg2.addColorStop(0, glow + '0.22)');
  bg2.addColorStop(1, glow + '0.72)');
  ctx.fillStyle = bg2;
  ctx.fillRect(x - 5, barY + barH * (1 - fill), 10, barH * fill);
  ctx.strokeStyle = glow + '0.45)'; ctx.lineWidth = 1;
  ctx.strokeRect(x - 5, barY, 10, barH);

  // 窗（三格）
  for (let i = 0; i < 3; i++) {
    const wy = barY + 14 + i * 42;
    ctx.fillStyle = glow + (hp > (i + 1) * 0.33 ? (0.35 + 0.4 * pulse) : 0.10).toFixed(3) + ')';
    ctx.beginPath();
    ctx.moveTo(x - 15, wy + 10);
    ctx.lineTo(x - 15, wy);
    ctx.quadraticCurveTo(x - 15, wy - 8, x - 10, wy - 8);
    ctx.quadraticCurveTo(x - 5, wy - 8, x - 5, wy);
    ctx.lineTo(x - 5, wy + 10);
    ctx.closePath(); ctx.fill();
  }

  // 塔冠
  ctx.beginPath();
  ctx.moveTo(x - 24, topY + 32);
  ctx.lineTo(x, topY + 2);
  ctx.lineTo(x + 24, topY + 32);
  ctx.closePath();
  ctx.fillStyle = 'rgba(16,13,26,.99)'; ctx.fill();
  ctx.strokeStyle = col; ctx.globalAlpha = .75; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.globalAlpha = 1;

  // 顶部晶球
  const g = ctx.createRadialGradient(x, topY - 6, 1, x, topY - 6, 18);
  g.addColorStop(0, glow + '0.95)');
  g.addColorStop(.5, glow + (0.35 * pulse).toFixed(3) + ')');
  g.addColorStop(1, glow + '0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, topY - 6, 18, 0, 6.29); ctx.fill();
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(x, topY - 6, 3.4, 0, 6.29); ctx.fill();

  // 血环
  ctx.beginPath();
  ctx.arc(x, topY - 6, 25, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * hp);
  ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, topY - 6, 25, 0, 6.29);
  ctx.strokeStyle = 'rgba(255,255,255,.09)'; ctx.lineWidth = 2.6; ctx.stroke();

  // 旗
  const fx = x + (side === 'left' ? 26 : -26);
  ctx.strokeStyle = 'rgba(180,170,150,.45)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(fx, topY + 26); ctx.lineTo(fx, topY - 30); ctx.stroke();
  const wave = Math.sin(b.t * 2 + (side === 'left' ? 0 : 1.7)) * 4;
  ctx.beginPath();
  ctx.moveTo(fx, topY - 30);
  ctx.lineTo(fx + (side === 'left' ? 26 : -26), topY - 24 + wave);
  ctx.lineTo(fx + (side === 'left' ? 4 : -4), topY - 12 + wave * .5);
  ctx.closePath();
  ctx.fillStyle = glow + '0.60)'; ctx.fill();
  ctx.strokeStyle = col; ctx.globalAlpha = .8; ctx.lineWidth = 1; ctx.stroke();
  ctx.globalAlpha = 1;

  // 破损裂纹
  if (hp < 0.45) {
    ctx.strokeStyle = 'rgba(255,120,110,.30)'; ctx.lineWidth = 1;
    const k = (0.45 - hp) / 0.45;
    ctx.beginPath();
    ctx.moveTo(x - 18, GROUND - 40); ctx.lineTo(x - 6, GROUND - 78 + k * 6);
    ctx.lineTo(x + 4, GROUND - 62); ctx.lineTo(x + 16, GROUND - 96);
    ctx.stroke();
  }

  ctx.restore();
}

/* =======================================================================
   战斗配置
   ======================================================================= */
function baseCfg(){
  const s = curSave();
  const paths = Object.keys(s.known);
  return {
    pathId: s.pathId,
    playerPaths: paths,
    isUnlocked: (p, seq)=> isUnlocked(s, p, seq),
    enemyName: '', enemyPath: s.pathId, enemyTier: 9, enemyIncome: 8,
    baseHp: 3200, reward: 200, aiSmart: .6, aiPace: 1,
    mode:'story', stage:0, title:''
  };
}
/* ---------------- 单局三选一：开战前挑一个增益 ---------------- */
const BUFFS = [
  {id:'gold',  n:'贪婪之瞳', d:'本局金币收入 +25%',        i:'◈', gold:1.25},
  {id:'atk',   n:'锋锐',     d:'我方单位攻击 +12%',        i:'⚔', atk:1.12},
  {id:'spd',   n:'疾行',     d:'我方单位移速 +12%',        i:'➤', spd:1.12},
  {id:'cost',  n:'廉价征召', d:'造兵造价 -12%',            i:'◇', cost:0.88},
  {id:'hp',    n:'铁壁',     d:'我方基座生命 +20%',        i:'▣', hp:1.2},
  {id:'cd',    n:'急速冷却', d:'兵种冷却 -18%',            i:'⟳', cd:0.82},
  {id:'bounty',n:'赏金猎人', d:'击杀赏金 +30%',            i:'†', bounty:1.3},
  {id:'first', n:'先手',     d:'每个单位第一次攻击 +25%',  i:'✦', first:1.25},
  {id:'range', n:'远视',     d:'我方远程单位射程 +10%',    i:'◎', range:1.1},
  {id:'heal',  n:'余烬',     d:'我方基座每秒回复 4 点',    i:'✚', regen:4}
];
function buffById(id){ for(const b of BUFFS){ if(b.id===id) return b; } return null; }
function applyBuff(cfg, bf){
  if(!bf) return cfg;
  cfg.buff = bf;
  if(bf.hp) cfg.baseHp = Math.round(cfg.baseHp * bf.hp);
  return cfg;
}
function offerBuffs(cfg){
  const pool = BUFFS.slice().sort(function(){ return Math.random()-0.5; }).slice(0,3);
  state.pendingCfg = cfg; state.buffOffer = pool;
  openModal(`<h2 style="font-size:21px;color:#e8d3a0">开 战 前 · 三 选 一</h2>
    <div class="sub">挑一个本局增益，只在当前这一局生效</div>
    <div class="buffrow">
      ${pool.map(function(b,i){ return `<div class="buffc" data-act="pickBuff" data-i="${i}">
        <div class="bi">${b.i}</div><div class="bn">${b.n}</div><div class="bd">${b.d}</div></div>`; }).join('')}
    </div>
    <div class="acts">
      <button class="btn ghost" data-act="skipBuff">不选，直接开战</button>
    </div>`);
}

function startStory(idx){
  const st = STORY[idx];
  const c = baseCfg();
  c.mode='story'; c.stage=idx; c.title = st.title+' · '+st.sub;
  c.enemyPath = st.enemy; c.enemyTier = st.tier; c.enemyIncome = st.income;
  c.baseHp = st.hp; c.reward = st.reward;
  c.enemyName = PATH_BY_ID[st.enemy].name+' · 敌';
  c.aiSmart = 0.35 + idx*0.045;
  c.aiPace = 1.45 - idx*0.07;
  c.aiStyle = idx < 3 ? 'swarm' : (idx < 6 ? 'steady' : (idx < 9 ? 'rush' : 'tech'));
  if(idx === 9){ c.boss = true; c.title += ' · 首领战'; }
  offerBuffs(c);
}
function startRank(){
  const s = curSave();
  const idx = rankIndexOf(s);
  const r = RANKS[idx];
  const need = RANK_NEED[idx] || 1;
  const pts = Math.min(s.rankPts||0, need);
  const c = baseCfg();
  c.mode='rank'; c.stage=idx; c.title = r.name+' · '+r.title;
  c.enemyPath = c.pathId;
  c.enemyTier = r.tier;
  // 同段位内也随星数小幅增强：越接近升段，对手越硬
  c.enemyIncome = r.income + pts*0.45;
  c.baseHp = r.hp + pts*70;
  c.reward = r.reward + pts*40;
  c.enemyName = '镜像 · '+r.title;
  c.aiSmart = Math.min(0.92, 0.45 + (9-r.tier)*0.045 + pts*0.02);
  c.aiPace = Math.max(0.92, 1.30 - (9-r.tier)*0.06 + pts*0.02);
  c.aiStyle = ['swarm','swarm','steady','steady','steady','rush','rush','rush','tech','tech'][Math.min(9, idx)] || 'steady';
  c.practice = !!OPTS.practice;
  if(c.practice) c.title = r.name + ' · 练习模式';
  offerBuffs(c);
}

/* ---------------- 无尽试炼 ---------------- */
function startEndless(){
  const s = curSave();
  const idx = rankIndexOf(s);
  const r = RANKS[idx];
  const c = baseCfg();
  c.mode = 'endless';
  c.title = '无尽试炼 · 序列 ' + r.tier + ' 起';
  c.enemyPath = c.pathId;
  c.enemyTier = Math.max(0, r.tier - 2);
  c.enemyIncome = r.income * 0.85;
  c.baseHp = Math.round(r.hp * 0.8);
  c.reward = Math.max(120, Math.round(r.reward * 0.7));
  c.enemyName = '无尽 · 镜像';
  c.aiSmart = 0.6; c.aiPace = 1.15;
  c.aiStyle = ['swarm','steady','rush','tech'][Math.min(3, Math.floor(idx/3))];
  offerBuffs(c);
}

/* ---------------- 每日挑战 ---------------- */
function startDaily(){
  const d = dailySpec();
  const c = baseCfg();
  c.mode = 'daily'; c.stage = 0;
  c.title = '每日挑战 · ' + d.mod.n;
  c.enemyPath = d.pathId;
  c.enemyTier = Math.max(0, d.tier - (d.mod.elite ? 1 : 0));
  c.enemyIncome = 10.5;
  c.baseHp = Math.round(3400 * (d.mod.hp || 1));
  c.reward = d.reward;
  c.enemyName = '每日 · ' + PATH_BY_ID[d.pathId].name;
  c.aiSmart = 0.62;
  c.aiPace = 1.12 * (d.mod.pace || 1);
  c.aiStyle = 'steady';
  c.incomeMul = d.mod.income || 1;
  c.startGold = Math.round(300 * (d.mod.gold || 1));
  c.bountyMul = d.mod.bounty || 1;
  c.daily = d;
  offerBuffs(c);
}

/* ---------------- 局域网联机（实验）：主机权威 + 快照同步 ---------------- */
const NET = { role:null, timer:null, peer:false, room:'' };
function netSend(msg){
  try{ if(window.duel && window.duel.lanSend) window.duel.lanSend(msg); }catch(e){}
}
function netStop(silent){
  if(NET.timer){ clearInterval(NET.timer); NET.timer = null; }
  NET.role = null; NET.peer = false;
  try{ if(window.duel && window.duel.lanClose) window.duel.lanClose(); }catch(e){}
  if(!silent) toast('联机已断开');
}
function onlineLobby(){
  openModal(`<h2 style="font-size:21px;color:#8f7ae0">联机对战 · 局域网</h2>
    <div class="sub">同一局域网内，一台创建房间，另一台用房间地址加入</div>
    <div style="font-size:11.5px;color:#8b8494;line-height:1.9;text-align:center;margin:8px 0 14px">
      主机负责战场运算，客机同步画面与指令。<br>
      <span style="color:#5f586d">跨网络需要中继服务，当前版本先支持同一路由器下的直连。</span></div>
    <div class="acts" style="flex-direction:column;gap:10px;align-items:stretch">
      <button class="btn" data-act="netHost">创 建 房 间</button>
      <div style="display:flex;gap:8px">
        <input id="netAddr" class="txtinp" style="flex:1;font-size:13px;padding:9px 10px" placeholder="房间地址 192.168.1.5:41337">
        <button class="btn ghost" style="flex:0 0 auto" data-act="netJoin">加 入</button>
      </div>
      <button class="btn ghost" data-act="closeModal">取 消</button>
    </div>`);
  NET.role = null;
}
async function netHostStart(){
  if(!window.duel || !window.duel.lanHost){ toast('联机需要在桌面客户端里使用'); return; }
  const r = await window.duel.lanHost(41337);
  if(!r || !r.ok){ toast('创建房间失败：' + ((r && r.error) || '端口被占用')); return; }
  NET.role = 'host'; NET.room = r.code;
  NET.timer = setInterval(netTick, 80);
  openModal(`<h2 style="font-size:20px;color:#7fbd8f">房间已创建</h2>
    <div class="sub">把下面这行地址发给同一局域网的朋友</div>
    <div class="roomcode" data-act="copyRoom" title="点击复制">${r.code}</div>
    <div style="font-size:11px;color:#6d6678;text-align:center">若连不上，请检查防火墙是否放行了本程序</div>
    <div class="acts"><button class="btn ghost" data-act="netCancel">取 消 房 间</button></div>`);
}
async function netJoinStart(){
  const el = document.getElementById('netAddr');
  const raw = el ? String(el.value || '').trim() : '';
  const m = raw.match(/^([\d.]+):(\d{2,5})$/);
  if(!m){ toast('请填写 主机IP:端口，例如 192.168.1.5:41337'); return; }
  if(!window.duel || !window.duel.lanJoin){ toast('联机需要在桌面客户端里使用'); return; }
  toast('正在连接…');
  const r = await window.duel.lanJoin(m[1], +m[2]);
  if(!r || !r.ok){ toast('连接失败：' + ((r && r.error) || '对方未开房')); return; }
  NET.role = 'client'; NET.peer = true;
  NET.timer = setInterval(netTick, 80);
  openModal(`<h2 style="font-size:20px;color:#7fbd8f">已连接</h2>
    <div class="sub">等待主机开始对战</div>
    <div style="font-size:12px;color:#8b8494;text-align:center;padding:14px 0">同步战场中…</div>
    <div class="acts"><button class="btn ghost" data-act="netCancel">离 开</button></div>`);
}
function netTick(){
  if(!window.duel || !window.duel.lanPoll) return;
  window.duel.lanPoll().then(function(p){
    if(!p) return;
    if(p.peer === false && NET.peer && state.view==='battle'){ toast('对手已断开'); netStop(true); }
    for(const m of (p.msgs || [])) netOnMsg(m);
  }).catch(function(){});
}
function netOnMsg(m){
  if(!m || !m.t) return;
  const b = state.battle;
  if(m.t === 'peer'){
    NET.peer = !!m.on;
    if(m.on && NET.role === 'host' && !b){
      startOnlineHost();
    }
    return;
  }
  if(m.t === 'init' && NET.role === 'client'){
    startOnlineClient(m);
    return;
  }
  if(!b) return;
  if(m.t === 'build' && NET.role === 'host'){
    b.build('right', b.cfg.enemyPath, m.seq | 0);
    return;
  }
  if(m.t === 'snap' && NET.role === 'client'){
    b.applySnapshot(m);
    return;
  }
  if(m.t === 'end' && NET.role === 'client'){
    if(!b.over){ b.over = true; b.win = !!m.win; window.onBattleEnd(!!m.win, b); }
    return;
  }
}
function netBaseCfg(){
  const s = curSave();
  const p = PATH_BY_ID[s.pathId];
  return { pathId:s.pathId, playerPaths:Object.keys(s.known||{diviner:1}), isUnlocked:function(){ return true; },
    enemyPath:s.pathId, enemyTier:9, enemyIncome:11, baseHp:3600, reward:260,
    mode:'online', stage:0, title:'局域网对战' };
}
function startOnlineHost(){
  closeModal();
  const c = netBaseCfg();
  c.netRole = 'host';
  c.title = '局域网对战 · 主机';
  c.aiSmart = 0; c.aiPace = 999;
  netSend({ t:'init', pathId:c.pathId, tier:c.enemyTier, baseHp:c.baseHp, title:c.title });
  startBattle(c);
  toast('对手已加入，开始对战');
}
function startOnlineClient(m){
  closeModal();
  const c = netBaseCfg();
  c.netRole = 'client';
  c.enemyPath = m.pathId || c.pathId;
  c.enemyTier = m.tier || 9;
  c.baseHp = m.baseHp || 3600;
  c.enemyIncome = 0;
  c.title = '局域网对战 · 客机';
  c.aiSmart = 0; c.aiPace = 999;
  startBattle(c);
  toast('已进入战场');
}

/* ---------------- 训练场 ---------------- */
function startTrain(){
  const s = curSave();
  const c = baseCfg();
  c.mode = 'train';
  c.title = '训练场 · 自由试兵';
  c.enemyPath = s.pathId;
  c.enemyTier = 9; c.enemyIncome = 0;
  c.baseHp = 99999; c.reward = 0;
  c.aiSmart = 0; c.aiPace = 999;
  c.aiStyle = 'steady';
  c.isUnlocked = function(){ return true; };   // 训练场全兵种免费开放
  startBattle(c);
}

window.onBattleEnd = function(win, b){
  if(state.battle !== b) return;
  const cfg = b.cfg;
  const s = curSave();
  const stars = (cfg.mode==='story') ? rateBattle(cfg, b, win) : 0;
  const reward = cfg.mode==='endless'
    ? Math.round(cfg.reward * (0.5 + (b.wave||1) * 0.28))
    : (cfg.mode==='train' ? 0 : Math.round(cfg.reward * (win ? (1 + Math.max(0, stars-1)*0.1) : 0.1)));
  let first = false;
  let dailyFirst = false;
  let newAch = [];
  if(s){
    s.gold += reward;
    s.goldEarned = (s.goldEarned||0) + reward;
    s.kills = (s.kills||0) + (b.kills.left||0);
    s.bossKills = (s.bossKills||0) + (b.bossKilled||0);
    s.maxCombo = Math.max(s.maxCombo||0, b.maxStreak||0);
    if(cfg.mode==='train') s.trains = (s.trains||0) + 1;
    const practice = !!(cfg.practice);
    if(cfg.mode==='endless'){
      const w = b.wave || 1;
      if(!s.endlessBest || w > s.endlessBest){ s.endlessBest = w; first = true; }
      s.endlessRuns = (s.endlessRuns||0) + 1;
    }
    if(win){ if(!practice){ s.streak = (s.streak||0) + 1; s.best = Math.max(s.best||0, s.streak); } }
    else { if(!practice) s.streak = 0; }
    if(stars){ if(!s.stars) s.stars = {}; if(stars > (s.stars[cfg.stage]|0)) s.stars[cfg.stage] = stars; }
    if(win){
      if(cfg.mode==='story'){ if(cfg.stage+1 > s.story) { s.story = cfg.stage+1; first = true; } }
      if(cfg.mode==='rank' && !practice){
        const ri = rankIndexOf(s);
        const rn = RANK_NEED[ri];
        if(rn){
          s.rankPts = (s.rankPts||0) + 1;
          if(s.rankPts >= rn){ s.rank = Math.min(9, ri+1); s.rankPts = 0; first = true; }
        } else { s.rankPts = 0; }
        // 赛季积分：按自然月重置
        const sn = seasonNow();
        if(s.seasonId !== sn.id){ s.seasonId = sn.id; s.seasonPts = 0; }
        s.seasonPts = (s.seasonPts||0) + 3;
      }
      if(cfg.mode==='daily'){
        const key = (cfg.daily && cfg.daily.key) || dayKey();
        if(s.dailyDate !== key){
          s.dailyDate = key;
          s.dailyDone = (s.dailyDone||0) + 1;
          dailyFirst = true;
        }
      }
      s.wins++;
      if(b.hp.left / Math.max(1,b.hpMax.left) >= 0.9) s.perfectWin = true;
      if(cfg.mode==='rank' && !practice){
        s.rankAllWins = s.rankAllWins || {};
        s.rankAllWins[rankIndexOf(s)] = 1;
        if(Object.keys(s.rankAllWins).length >= 10) s.rankAll = true;
      }
    } else {
      s.losses++;
      if(cfg.mode==='rank' && !practice) s.rankPts = Math.max(0, (s.rankPts||0) - 1);
    }
    saveAll(state.slots);
    newAch = checkAch(s);
  }
  win ? SFX.win() : SFX.lose();
  let tipMsg = '';
  if(first){
    if(cfg.mode==='rank'){
      const nr = RANKS[rankIndexOf(s)];
      tipMsg = '<div class="mini-tip" style="text-align:center;margin-top:8px;color:#7fbd8f">晋升成功 · ' + nr.name + ' · ' + nr.title + '</div>';
    } else {
      tipMsg = '<div class="mini-tip" style="text-align:center;margin-top:8px;color:#7fbd8f">首次通关，后续关卡已解锁</div>';
    }
  }
  const mins = Math.floor(b.t/60), secs = Math.floor(b.t%60);
  state.replay = (b && b.rec && b.rec.length > 5) ? { cfg: cfg, rec: b.rec } : null;
  openModal(`<h2 class="${win?'win':'lose'}">${cfg.mode==='endless' ? ('第 ' + (b.wave||1) + ' 波') : (win?'胜  利':'失  败')}</h2>
    <div class="sub">${cfg.title}</div>
    ${cfg.mode==='endless' ? '<div class="statline"><span>历史最高</span><b>' + ((s && s.endlessBest)||1) + ' 波</b></div>' : ''}
    <div class="statline"><span>战斗时长</span><b>${mins}:${String(secs).padStart(2,'0')}</b></div>
    <div class="statline"><span>击杀</span><b>${b.kills.left} / ${b.kills.right}</b></div>
    <div class="statline"><span>造成伤害</span><b>${fmt(b.dealt.left)} / ${fmt(b.dealt.right)}</b></div>
    <div class="statline"><span>造兵</span><b>${(b.made&&b.made.left)||0} 名</b></div>
    <div class="statline"><span>战斗效率</span><b>${(b.t>4 ? (b.dealt.left/b.t).toFixed(0)+' 伤害/秒' : '—')}</b></div>
    <div class="statline"><span>剩余基地</span><b>${Math.ceil(b.hp.left)} / ${b.hpMax.left}</b></div>
    ${stars ? '<div class="statline"><span>关卡评价</span><b class="stars">'+('★★★'.slice(0,stars))+' / 3</b></div>' : ''}
    <div class="rew"><span>金币奖励${win?'':(cfg.mode==='rank'?'（失败：该段位奖励的 1/10）':(cfg.mode==='endless'?'（按波次结算）':(cfg.mode==='train'?'（训练场不结算）':'（失败：该关奖励的 1/10）')))}</span><b>+${fmt(reward)}</b></div>
    ${tipMsg}
    ${(b.series && b.series.length>2) ? '<div class="chart"><canvas id="resChart" width="600" height="168"></canvas><div class="chart-lg"><i class="c1">我方战线</i><i class="c2">敌方战线</i><i class="c3">兵力差</i></div></div>' : ''}
    ${(newAch && newAch.length) ? '<div class="ach-get">成就达成 · '+newAch.map(function(a){return a.n;}).join(' · ')+'</div>' : ''}
    <div class="acts">
      <button class="btn ghost" data-act="toHub">返 回</button>
      <button class="btn ghost" data-act="retry">再 战</button>
      ${state.replay ? '<button class="btn ghost" data-act="saveReplay">存 回 放</button>' : ''}
      ${(win && cfg.mode==='story' && cfg.stage<9) ? '<button class="btn" data-act="uiNext">下 一 关</button>' : ''}
    </div>`);
  state.resultCfg = cfg;
  drawResultChart(b);
};

/* 结算曲线：双战线位置 + 兵力差 */
function drawResultChart(b){
  const cv = document.getElementById('resChart'); if(!cv || !b || !b.series || b.series.length < 3) return;
  const ctx = cv.getContext('2d');
  const Wp = cv.width, Hp = cv.height;
  const padL = 26, padR = 8, padT = 10, padB = 16;
  const iw = Wp - padL - padR, ih = Hp - padT - padB;
  ctx.clearRect(0,0,Wp,Hp);
  const S = b.series, t0 = S[0].t, t1 = Math.max(S[S.length-1].t, t0+1);
  const X = t => padL + (t - t0) / Math.max(1, t1 - t0) * iw;
  const Y = v => padT + (1 - Math.max(0, Math.min(1, v))) * ih; // v: 0..1 自左至右
  // 网格
  ctx.strokeStyle = 'rgba(201,168,106,.13)'; ctx.lineWidth = 1;
  for(let i=0;i<=4;i++){
    const y = padT + ih*i/4;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(Wp-padR, y); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(padL + iw/2, padT); ctx.lineTo(padL + iw/2, padT+ih); ctx.stroke();
  // 兵力差（面积）
  let maxN = 1;
  for(const p of S) maxN = Math.max(maxN, p.nl + p.nr);
  ctx.beginPath();
  for(let i=0;i<S.length;i++){
    const p = S[i], x = X(p.t), y = padT + ih * (0.5 - (p.nl - p.nr) / (maxN*2) * 0.5);
    i ? ctx.lineTo(x,y) : ctx.moveTo(x,y);
  }
  ctx.strokeStyle = 'rgba(201,168,106,.34)'; ctx.lineWidth = 1.2; ctx.stroke();
  // 战线
  const line = (key, color) => {
    ctx.beginPath(); let started = false;
    for(const p of S){
      const v = p[key]; if(v < 0) continue;
      const x = X(p.t), y = Y(v / W);
      started ? ctx.lineTo(x,y) : (ctx.moveTo(x,y), started = true);
    }
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
  };
  line('fl', '#c9a86a');
  line('fr', '#c0504d');
  // 轴标
  ctx.fillStyle = 'rgba(150,142,160,.85)'; ctx.font = '10px "Noto Sans SC",sans-serif';
  ctx.textAlign = 'left'; ctx.fillText('0:00', padL, Hp-4);
  ctx.textAlign = 'right'; ctx.fillText(Math.floor(t1/60)+':'+String(t1%60).padStart(2,'0'), Wp-padR, Hp-4);
}

/* =======================================================================
   弹窗
   ======================================================================= */
function openModal(html){
  if(TIP_EL) TIP_EL.classList.remove('on');
  const m = $('#mask');
  m.innerHTML = `<div class="modal">${html}</div>`;
  m.classList.add('on');
}
function closeModal(){
  const m = $('#mask');
  m.classList.remove('on'); m.innerHTML='';
}

/* =======================================================================
   转跳
   ======================================================================= */
function openTransfer(){
  const s = curSave();
  const cost = transferCost(s);
  const ns = neighbors(s.pathId);
  const rows = ns.map(id=>{
    const p = PATH_BY_ID[id];
    const known = !!s.known[id];
    return `<div class="crow" data-act="doTransfer" data-id="${id}" style="cursor:pointer;align-items:center">
      <div class="sq" style="color:${p.color};border-color:${p.color}55">0</div>
      <div class="cn" style="color:${p.color}">${p.name}</div>
      <div class="cd2">序列 0 · ${p.seqs[9][0]}<br><span style="font-size:10px;color:#5f586d">${known?'已接触，保留原有解锁':'新途径，转跳后解锁序列 9'}</span></div>
      <div style="flex:0 0 auto;color:${s.gold>=cost?'#f0d79a':'#8a5a56'};font-size:12px">${fmt(cost)}</div>
    </div>`;
  }).join('');
  openModal(`<h2 style="font-size:20px">转跳相邻途径</h2>
    <div class="sub">源质 ${PATH_BY_ID[s.pathId].group}</div>
    <div style="font-size:11.5px;color:#8b8494;line-height:1.7;margin-bottom:12px">
      相邻途径共享同一源质，可相互转跳。转跳后主途径变更，已解锁的兵种全部保留，可在战斗前切换。</div>
    <div style="max-height:46vh;overflow-y:auto">${rows}</div>
    <div class="acts"><button class="btn" data-act="closeModal">关 闭</button></div>`);
}
function doTransfer(id){
  const s = curSave();
  const cost = transferCost(s);
  if(s.gold < cost){ toast('金币不足，需要 '+fmt(cost)); return; }
  s.gold -= cost;
  s.pathId = id;
  s.transitions++;
  if(!s.known[id]) s.known[id] = [9];
  saveAll(state.slots);
  closeModal(); render(); SFX.click();
  toast('已转跳至「'+pathName(id)+'」');
  checkAch(s);
  revealUnit(id, 9, '转 跳 成 功');
}

/* =======================================================================
   事件
   ======================================================================= */
function onAct(ev){
  const t = ev.target.closest('[data-act]');
  if(!t) return;
  const act = t.dataset.act;
  const b = state.battle;
  if(act==='toSaves'){ SFX.click(); go('saves'); }
  else if(act==='back'){ SFX.click(); history.length>1?go('menu'):go('menu'); }
  else if(act==='newSlot'){
    state.slotIdx = -1; state.selPath = null; SFX.click(); go('pathway');
  }
  else if(act==='pinSlot'){
    ev.stopPropagation();
    const sl = state.slots[+t.dataset.i]; if(!sl) return;
    sl.pin = !sl.pin;
    SFX.click();
    sortSlots((typeof OPTS !== 'undefined' && OPTS.sort) ? OPTS.sort : 'created');
    render();
    toast(sl.pin ? '已置顶' : '已取消置顶');
  }
  else if(act==='sortSlots'){
    SFX.click();
    if(typeof OPTS !== 'undefined'){ OPTS.sort = t.dataset.mode; try{ saveOpts(); }catch(e){} }
    sortSlots(t.dataset.mode);
    render();
  }
  else if(act==='uiRestore'){
    SFX.click();
    const arr = readBackups();
    if(!arr.length){ toast('还没有历史快照'); return; }
    const rows = arr.map(function(b, k){
      const d = new Date(b.at);
      let n = 0;
      try{ n = (JSON.parse(b.raw).slots || []).filter(Boolean).length; }catch(e){}
      const ts = (d.getMonth()+1)+'/'+d.getDate()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
      return `<button class="btn small ghost" data-act="doRestore" data-at="${b.at}" style="width:100%;margin-top:8px;justify-content:space-between">
        <span>${k===0?'最近快照':'快照 '+(k+1)} · ${ts}</span><span style="color:#6d6678">${n} 个存档</span></button>`;
    }).join('');
    openModal(`<h2 style="font-size:20px">历史快照</h2>
      <div class="sub">启动时自动留存，最多 3 份 · 恢复会覆盖当前存档</div>
      ${rows}
      <div class="acts"><button class="btn ghost" data-act="closeModal">取消</button></div>`);
  }
  else if(act==='doRestore'){
    const at = +t.dataset.at;
    if(restoreBackup(at)){
      toast('已恢复该快照，正在重载…');
      setTimeout(function(){ location.reload(); }, 600);
    } else toast('恢复失败');
  }
  else if(act==='openSlot'){
    const i = +t.dataset.i;
    state.slotIdx = i;
    const sl = state.slots[i];
    if(sl){ sl.lastPlay = Date.now(); saveAll(state.slots); }
    SFX.click(); go('hub');
  }
  else if(act==='renameSlot'){
    ev.stopPropagation();
    const i = +t.dataset.i, sl = state.slots[i]; if(!sl) return;
    const pv = PATH_BY_ID[sl.pathId] || PATHS[0];
    openModal(`<h2 style="font-size:20px">存档改名</h2>
      <div class="sub">${pv.name} · 序列 0 ${pv.seqs[9][0]}</div>
      <input class="txtinp" id="renameInput" maxlength="12" placeholder="例如：主线 · 占卜家" value="${sl.name?esc(sl.name):''}">
      <div style="font-size:11px;color:#6b6478;text-align:center;margin-top:10px;letter-spacing:.04em">最多 12 个字，留空则显示途径名</div>
      <div class="acts"><button class="btn ghost" data-act="closeModal">取消</button>
      <button class="btn" data-act="confirmRename" data-i="${i}">保 存</button></div>`);
    setTimeout(function(){
      const el = $('#renameInput'); if(!el) return;
      el.focus(); el.select();
      el.addEventListener('keydown', function(e){
        if(e.key === 'Enter'){ e.preventDefault(); const b = document.querySelector('[data-act="confirmRename"]'); if(b) b.click(); }
      });
    }, 60);
  }
  else if(act==='confirmRename'){
    const i = +t.dataset.i, sl = state.slots[i]; if(!sl) return;
    const el = $('#renameInput');
    sl.name = (el ? el.value : '').trim().slice(0, 12);
    saveAll(state.slots); closeModal(); render();
    toast(sl.name ? '已命名为「' + sl.name + '」' : '已恢复途径名');
  }
  else if(act==='delSlot'){
    ev.stopPropagation();
    const i = +t.dataset.i;
    const sl = state.slots[i]; if(!sl) return;
    const p = PATH_BY_ID[sl.pathId] || PATHS[0];
    openModal(`<h2 style="font-size:20px">删除存档</h2>
      <div class="sub">此操作不可撤销</div>
      <div style="font-size:12.5px;color:#a99f8a;line-height:1.8;text-align:center">确定删除「${p.name}」这条存档吗？<br>该存档的解锁进度、金币与段位将全部清空。</div>
      <div class="acts"><button class="btn ghost" data-act="closeModal">取消</button>
      <button class="btn" data-act="confirmDel" data-i="${i}">删除</button></div>`);
  }
  else if(act==='confirmDel'){
    const i = +t.dataset.i;
    state.slots.splice(i,1);
    if(state.slotIdx === i) state.slotIdx = -1;
    else if(state.slotIdx > i) state.slotIdx--;
    if(state.slotIdx >= state.slots.length) state.slotIdx = -1;
    saveAll(state.slots); closeModal(); render(); toast('存档已删除');
  }
  else if(act==='pickPath'){ state.selPath = t.dataset.id; SFX.click(); render(); }
  else if(act==='createSave'){
    if(!state.selPath) return;
    state.slots.push(newSave(state.selPath));
    state.slotIdx = state.slots.length - 1;
    saveAll(state.slots); SFX.click(); go('hub');
    toast('存档已创建 · 仅解锁序列 9');
  }
  else if(act==='toHub'){ closeModal(); endBattle(); go('hub'); }
  else if(act==='toStory'){ SFX.click(); go('story'); }
  else if(act==='toRank'){ SFX.click(); go('rank'); }
  else if(act==='toCodex'){ SFX.click(); state.codexPath = curSave()?curSave().pathId:'diviner'; go('codex'); }
  else if(act==='codexPick'){ state.codexPath = t.dataset.id; SFX.click(); render(); }
  else if(act==='toTroops'){ SFX.click(); openTroops(); }
  else if(act==='unlock'){
    ev.stopPropagation();
    const s = curSave(); const seq = +t.dataset.seq;
    const cost = unlockCost(seq);
    if(s.gold < cost){ toast('金币不足，需要 '+fmt(cost)); return; }
    s.gold -= cost;
    if(!s.known[s.pathId]) s.known[s.pathId]=[];
    if(s.known[s.pathId].indexOf(seq)<0) s.known[s.pathId].push(seq);
    s.known[s.pathId].sort((a,b)=>a-b);
    saveAll(state.slots); checkAch(s); openTroops(); toast('已解锁序列 '+seq);
    revealUnit(s.pathId, seq);
  }
  else if(act==='transfer'){ SFX.click(); openTransfer(); }
  else if(act==='doTransfer'){ doTransfer(t.dataset.id); }
  else if(act==='playStory'){ startStory(+t.dataset.i); }
  else if(act==='togglePractice'){
    SFX.click();
    OPTS.practice = OPTS.practice ? 0 : 1;
    try{ saveOpts(); }catch(e){}
    render();
    toast(OPTS.practice ? '练习模式已开启：不影响段位与连胜' : '练习模式已关闭');
  }
  else if(act==='playRank'){ startRank(); }
  else if(act==='openPrologue'){ SFX.click(); openPrologue(); }
  else if(act==='prologuePath'){ SFX.click(); openPrologue(t.dataset.id); }
  else if(act==='toDaily'){ SFX.click(); startDaily(); }
  else if(act==='toEndless'){ SFX.click(); startEndless(); }
  else if(act==='toTrain'){ SFX.click(); startTrain(); }
  else if(act==='order'){ issueOrder(state.battle, t.dataset.k); }
  else if(act==='pickBuff'){
    SFX.click();
    const bf = (state.buffOffer||[])[+t.dataset.i];
    const c = state.pendingCfg;
    closeModal();
    if(c){ applyBuff(c, bf); startBattle(c); }
  }
  else if(act==='skipBuff'){
    SFX.click();
    const c = state.pendingCfg;
    closeModal();
    if(c) startBattle(c);
  }
  else if(act==='sponsor'){ SFX.click(); openModal(sponsorHtml()); }
  else if(act==='openRepo'){ SFX.click(); try{ window.open(REPO_URL,'_blank'); }catch(e){} }
  else if(act==='zoomQr'){
    openModal(`<img class="qr" style="width:min(58vh,380px);cursor:default" src="sponsor.png" alt="微信赞助码">
      <div class="qr-tip">微信扫码 · 金额随意</div>
      <div class="acts"><button class="btn ghost" data-act="closeModal">关 闭</button></div>`);
  }
  else if(act==='online'){
    SFX.click();
    onlineLobby();
  }
  else if(act==='netHost'){ SFX.click(); netHostStart(); }
  else if(act==='netJoin'){ SFX.click(); netJoinStart(); }
  else if(act==='netCancel'){ netStop(true); closeModal(); toast('已退出联机'); }
  else if(act==='copyRoom'){
    const code = NET.room || '';
    if(code && navigator.clipboard){ navigator.clipboard.writeText(code).then(function(){ toast('房间地址已复制'); }, function(){ toast(code); }); }
    else toast(code);
  }
  else if(act==='closeModal'){ closeModal(); }
  else if(act==='retry'){ const c=state.resultCfg; closeModal(); endBattle(); if(c) startBattle(c); }
  else if(act==='pause'){
    if(!b) return;
    b.paused = !b.paused;
    const pm = $('#pauseMask');
    if(pm) pm.style.display = b.paused?'flex':'none';
    const pb = $('#btnPause'); if(pb) pb.textContent = b.paused?'▶':'❚❚';
  }
  else if(act==='speed'){
    if(!b) return;
    b.speed = b.speed===1?2:1;
    const sb = $('#btnSpeed'); if(sb) sb.textContent = b.speed+'×';
  }
  else if(act==='snd'){
    const on = SFX.toggle();
    const sb = $('#btnSnd'); if(sb) sb.textContent = on?'♪':'✕';
  }
  else if(act==='build'){
    if(!b) return;
    b.build(b.mySide || 'left', t.dataset.path, +t.dataset.seq);
  }
  else if(act==='dockPath'){
    if(!b) return;
    b.dockPath = t.dataset.id;
    renderDock(b);
  }
  else if(act==='quit'){
    openModal(`<h2 style="font-size:20px">退出战斗</h2>
      <div class="sub">本局进度不会保存</div>
      <div style="font-size:12.5px;color:#a99f8a;line-height:1.8;text-align:center">确定要放弃这场对抗吗？</div>
      <div class="acts"><button class="btn ghost" data-act="closeModal">继续战斗</button>
      <button class="btn" data-act="toHub">退出</button></div>`);
  }
}
document.addEventListener('click', onAct);
$('#mask').addEventListener('click', ev=>{
  if(ev.target.id==='mask') closeModal();
});

/* =====================================================================
   v1.6.0 · UI 层：设置 / 暂停 / 引导 / 顶栏动作
   ===================================================================== */
const APP_VER = '1.13.0';
/* 崩溃与异常日志：写进 %APPDATA%\mystery-duel\logs\renderer.log，出问题可直接取回 */
function duelLog(kind, detail){
  try{
    const line = '[' + kind + '] ' + detail + ' | v' + APP_VER + ' | ' + navigator.userAgent.slice(0, 80);
    if(window.duel && typeof window.duel.log === 'function') window.duel.log(line);
    else try{ console.warn('[duel]', line); }catch(e){}
  }catch(e){}
}
try{
  window.addEventListener('error', function(ev){
    const where = (ev.filename || '').split('/').pop() + ':' + (ev.lineno || 0);
    duelLog('ERROR', (ev.message || 'unknown') + ' @ ' + where);
  });
  window.addEventListener('unhandledrejection', function(ev){
    const r = ev && ev.reason;
    duelLog('REJECT', (r && (r.stack || r.message)) || String(r));
  });
}catch(e){}
const VOL_KEY = 'mystery_duel_vol_v1';
const TUT_KEY = 'mystery_duel_tut_v1';

function loadVol(){
  let v = 0.72;
  try{ const raw = localStorage.getItem(VOL_KEY); if(raw!==null) v = Math.max(0, Math.min(1, parseFloat(raw))); }catch(e){}
  if(isNaN(v)) v = 0.72;
  try{ SFX.setVol(v); }catch(e){}
  return v;
}
function hasSeenTut(){
  try{ return localStorage.getItem(TUT_KEY)==='1'; }catch(e){ return true; }
}
function markTut(){
  try{ localStorage.setItem(TUT_KEY,'1'); }catch(e){}
}

function uiPauseState(on){
  const b = state.battle; if(!b) return;
  b.paused = !!on;
  const pm = $('#pauseMask');
  if(pm) pm.classList.toggle('on', b.paused);
  const pb = $('#btnPause');
  if(pb){
    pb.innerHTML = b.paused ? '▶<em>继续</em>' : '❚❚<em>暂停</em>';
    pb.classList.toggle('off', b.paused);
  }
  if(b.paused){
    const t = Math.floor(b.t);
    const mm = String(Math.floor(t/60)).padStart(2,'0'), ss = String(t%60).padStart(2,'0');
    const a=$('#pcTime'), k=$('#pcKill'), g=$('#pcGold');
    if(a) a.textContent = mm+':'+ss;
    if(k) k.textContent = b.kills.left;
    if(g) g.textContent = Math.floor(b.gold.left);
  }
}

function openKeymap(){
  const rows = KEY_ACTS.map(function(a){
    const cur = (OPTS.keys && OPTS.keys[a[0]]) || DEF_KEYS[a[0]];
    const cap = keyCapture === a[0];
    return `<div class="set-row">
      <label>${a[1]}</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">当前：<b style="color:#e8d3a0;font-weight:400">${keyLabel(cur)}</b></span></div>
      <button class="btn small ghost" style="flex:0 0 auto${cap?';border-color:#c9a86a;color:#e8d3a0':''}" data-act="uiKeyBind" data-k="${a[0]}">${cap?'请按键…':'修 改'}</button>
    </div>`;
  }).join('');
  openModal(`<h2 style="font-size:20px">操作按键</h2>
    <div class="sub">点“修改”后按任意键完成绑定 · 造兵快捷键固定为 1-0</div>
    ${rows}
    <div class="acts">
      <button class="btn ghost" data-act="uiKeyReset">恢复默认</button>
      <button class="btn" data-act="uiSettings">返 回</button>
    </div>`);
}

function openSettings(){
  const vol = Math.round(loadVol()*100);
  const on = SFX.isOn();
  const bgmVol = Math.round(BGM.getVol()*100), bgmOn = BGM.isOn();
  openModal(`<h2 style="font-size:22px">设 置</h2>
    <div class="sub">SETTINGS</div>
    <div class="set-row">
      <label>音效音量</label>
      <div class="fill"><input class="rng" type="range" min="0" max="100" step="1" value="${vol}" data-set="vol"></div>
      <span class="val" id="volVal">${vol}%</span>
    </div>
    <div class="set-row">
      <label>音乐音量</label>
      <div class="fill"><input class="rng" type="range" min="0" max="100" step="1" value="${bgmVol}" data-set="bgm"></div>
      <span class="val" id="bgmVal">${bgmVol}%</span>
    </div>
    <div class="set-row">
      <label>环境音乐</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">程序生成的氛围乐，不占安装体积</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiBgmSet" id="setBgm">${bgmOn?'开 启':'关 闭'}</button>
    </div>
    <div class="set-row">
      <label>音效开关</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">关闭后所有打击与提示音静音</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiSndSet" id="setSnd">${on?'开 启':'关 闭'}</button>
    </div>
    <div class="set-row">
      <label>全屏显示</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">推荐全屏体验战场与图鉴</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiFull">切 换</button>
    </div>
    <div class="set-row">
      <label>屏幕震动</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">受击与爆破时的镜头抖动</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiShakeSet" id="setShake">${OPTS.shake?'开 启':'关 闭'}</button>
    </div>
    <div class="set-row">
      <label>伤害数字</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">关闭后画面更干净，只留血条</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiDmgSet" id="setDmg">${OPTS.dmg?'开 启':'关 闭'}</button>
    </div>
    <div class="set-row">
      <label>色盲 / 高对比</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">红蓝对抗色改为橙青，文字与描边加亮</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiHcSet" id="setHc">${OPTS.hc?'开 启':'关 闭'}</button>
    </div>
    <div class="set-row">
      <label>界面缩放</label>
      <div class="fill" style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap">
        ${[0.9,1,1.1,1.25].map(function(z){
          return '<button class="btn small '+(OPTS.uiScale===z?'':'ghost')+'" style="flex:0 0 auto" data-act="uiScaleSet" data-z="'+z+'">'+Math.round(z*100)+'%</button>';
        }).join('')}
      </div>
    </div>
    <div class="set-row">
      <label>操作按键</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">暂停、镜头复位、缩放与左右平移都可自定义</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiKeymap">改 键</button>
    </div>
    <div class="set-row">
      <label>低配模式</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">关闭震动与伤害数字、天气减半，老机器更稳</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiLiteSet" id="setLite">${OPTS.lite?'开 启':'关 闭'}</button>
    </div>
    <div class="set-row">
      <label>玩法说明</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">胜负条件、星级评价、段位规则</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiHelp">查 看</button>
    </div>
    <div class="set-row">
      <label>诊断日志</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">异常与报错自动记录，反馈问题时可直接发我</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiOpenLog">打 开</button>
      <button class="btn small ghost" style="flex:0 0 auto;margin-left:6px" data-act="uiDiag">一键打包</button>
    </div>
    <div class="set-row">
      <label>战斗回放</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">每局结束可存回放文件，加载后重看整场战线</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiReplay">观 看</button>
    </div>
    <div class="set-row">
      <label>存档备份</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">导出为 json 文件；换设备或清缓存前先备份</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiExport">导 出</button>
      <button class="btn small ghost" style="flex:0 0 auto;margin-left:6px" data-act="uiImport">导 入</button>
    </div>
    <div class="set-row">
      <label>历史快照</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">启动时自动留存最近 3 份，误删或写坏时可回滚</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiRestore">恢 复</button>
    </div>
    <div class="set-row">
      <label>版本更新</label>
      <div class="fill"><span style="font-size:11.5px;color:#6d6678">当前 v${APP_VER}，去 Release 页看看新版</span></div>
      <button class="btn small ghost" style="flex:0 0 auto" data-act="uiCheckUpdate">检 查</button>
    </div>
    <input type="file" id="impFile" accept=".json,application/json" style="display:none">
    <input type="file" id="repFile" accept=".json,application/json" style="display:none">
    <div class="about-box">
      <b>诡秘对抗赛 v${APP_VER}</b> · 单文件 HTML + Canvas<br>
      同人作品，背景与序列设定来自《诡秘之主》，非商业用途。<br>
      开源协议 MIT · <a data-act="openRepo">github.com/HYGH-MAX/mystery-duel</a><br>
      <span style="color:#6d6678;font-size:10.5px">Windows 首次运行若提示「未知发布者」，是本项目没有购买代码签名证书，不是病毒；可对照 Release 页的校验值，或用上面的「诊断」把日志发我。</span>
    </div>
    <div class="acts">
      <button class="btn ghost" data-act="uiResetAll">清除全部存档</button>
      <button class="btn" data-act="uiClose">完 成</button>
    </div>`);
}

function openQuitConfirm(){
  openModal(`<h2 style="font-size:20px">退出本局</h2>
    <div class="sub">本局进度不会保存</div>
    <div style="font-size:12.5px;color:#a99f8a;line-height:1.8;text-align:center">
      当前胜负不会计入段位与故事进度，金币也不会结算。</div>
    <div class="acts">
      <button class="btn ghost" data-act="uiClose">继续对战</button>
      <button class="btn" data-act="uiSurrenderNow">确认退出</button>
    </div>`);
}

function uiFull(){
  try{
    if(document.fullscreenElement){ document.exitFullscreen(); }
    else if(document.documentElement.requestFullscreen){ document.documentElement.requestFullscreen().catch(()=>{}); }
  }catch(e){ toast('当前环境不支持全屏'); }
}

/* --- 新增动作分发（与旧 onAct 并行，互不干扰） --- */
document.addEventListener('click', ev=>{
  const t = ev.target.closest('[data-act]');
  if(!t) return;
  const act = t.dataset.act;
  const b = state.battle;
  if(act==='uiContinue'){
    state.slotIdx = +t.dataset.i; SFX.click(); go('hub');
  }
  else if(act==='ladInfo'){ SFX.click(); openUnitInfo(t.dataset.path, +t.dataset.seq); }
  else if(act==='uiNext'){
    const c = state.resultCfg; closeModal(); endBattle();
    if(c) startStory(c.stage+1);
  }
  else if(act==='uiSettings'){ SFX.click(); openSettings(); }
  else if(act==='uiClose'){ closeModal(); }
  else if(act==='uiFull'){ SFX.click(); uiFull(); }
  else if(act==='uiSndSet'){
    const on = SFX.toggle();
    const el = $('#setSnd'); if(el) el.textContent = on?'开 启':'关 闭';
    const sb = $('#btnSnd'); if(sb){ sb.innerHTML = (on?'♪':'✕')+'<em>音效</em>'; sb.classList.toggle('off', !on); }
    if(on) SFX.click();
  }
  else if(act==='uiSnd'){
    const on = SFX.toggle();
    const sb = $('#btnSnd'); if(sb){ sb.innerHTML = (on?'♪':'✕')+'<em>音效</em>'; sb.classList.toggle('off', !on); }
    if(on) SFX.click();
  }
  else if(act==='uiPause'){ if(b) uiPauseState(!b.paused); }
  else if(act==='uiResume'){ if(b) uiPauseState(false); }
  else if(act==='uiSpeed'){
    if(!b) return;
    b.speed = b.speed===1 ? 1.5 : (b.speed===1.5 ? 2 : 1);
    const sb = $('#btnSpeed'); if(sb) sb.innerHTML = (b.speed===1?'1×':b.speed+'×')+'<em>倍速</em>';
    try{ OPTS.speed = b.speed; saveOpts(); }catch(e){}
  }
  else if(act==='uiZoomIn'){ if(!b) return; b.setZoom(b.zoom+0.2); b.freeCam = b.zoom>1; camUI(); }
  else if(act==='uiZoomOut'){ if(!b) return; b.setZoom(b.zoom-0.2); b.freeCam = b.zoom>1; camUI(); }
  else if(act==='uiCamFollow'){ if(!b) return; b.resetCam(); camUI(); SFX.click(); }
  else if(act==='uiQuit'){ SFX.click(); if(b && b.paused) uiPauseState(false); openQuitConfirm(); }
  else if(act==='uiSurrender' || act==='uiSurrenderNow'){ closeModal(); endBattle(); go('hub'); }
  else if(act==='uiRetry'){
    closeModal();
    const cfg = b ? b.cfg : null;
    endBattle();
    if(cfg) startBattle(cfg);
  }
  else if(act==='toAch'){ SFX.click(); go('ach'); }
  else if(act==='toHelp'){ SFX.click(); go('help'); }
  else if(act==='uiHelp'){ closeModal(); go('help'); }
  else if(act==='uiBgmSet'){
    const bon = BGM.toggle();
    const bel = $('#setBgm'); if(bel) bel.textContent = bon?'开 启':'关 闭';
    if(bon) BGM.kick();
  }
  else if(act==='uiShakeSet'){
    OPTS.shake = OPTS.shake ? 0 : 1; saveOpts();
    const sel2 = $('#setShake'); if(sel2) sel2.textContent = OPTS.shake?'开 启':'关 闭';
  }
  else if(act==='uiDmgSet'){
    OPTS.dmg = OPTS.dmg ? 0 : 1; saveOpts();
    const del2 = $('#setDmg'); if(del2) del2.textContent = OPTS.dmg?'开 启':'关 闭';
  }
  else if(act==='uiHcSet'){
    SFX.click();
    OPTS.hc = OPTS.hc ? 0 : 1; saveOpts();
    document.body.classList.toggle('hc', !!OPTS.hc);
    const h2 = $('#setHc'); if(h2) h2.textContent = OPTS.hc?'开 启':'关 闭';
    toast(OPTS.hc ? '高对比已开启：红蓝改为橙青' : '高对比已关闭');
  }
  else if(act==='uiLiteSet'){
    SFX.click();
    OPTS.lite = OPTS.lite ? 0 : 1;
    if(OPTS.lite){ OPTS.shake = 0; OPTS.dmg = 0; }
    else { OPTS.shake = 1; OPTS.dmg = 1; }
    saveOpts();
    const l2 = $('#setLite'); if(l2) l2.textContent = OPTS.lite?'开 启':'关 闭';
    const s3 = $('#setShake'); if(s3) s3.textContent = OPTS.shake?'开 启':'关 闭';
    const d3 = $('#setDmg'); if(d3) d3.textContent = OPTS.dmg?'开 启':'关 闭';
    if(state.battle){ state.battle.camShake = 0; }
    toast(OPTS.lite ? '低配模式已开启：震动与伤害数字关闭' : '低配模式已关闭');
  }
  else if(act==='uiScaleSet'){
    SFX.click();
    const z = parseFloat(t.dataset.z) || 1;
    OPTS.uiScale = z; saveOpts(); applyUiScale();
    toast('界面缩放 ' + Math.round(z*100) + '%');
    openSettings();
  }
  else if(act==='uiKeymap'){ SFX.click(); openKeymap(); }
  else if(act==='uiKeyBind'){
    SFX.click();
    keyCapture = t.dataset.k || null;
    openKeymap();
  }
  else if(act==='uiKeyReset'){
    SFX.click(); keyCapture = null;
    OPTS.keys = Object.assign({}, DEF_KEYS); saveOpts(); openKeymap(); toast('按键已恢复默认');
  }
  else if(act==='uiTutNext'){
    SFX.click();
    state.tutStep = Math.min(TUT_STEPS.length-1, (state.tutStep|0)+1);
    const el = $('#tutBox');
    if(el) el.outerHTML = tutHtml();
  }
  else if(act==='uiTutClose'){
    markTut();
    const el = $('#tutBox'); if(el) el.remove();
  }
  else if(act==='uiOpenLog'){
    SFX.click();
    if(window.duel && typeof window.duel.openLog === 'function'){
      window.duel.openLog().then(function(r){
        if(r && r.ok) toast('日志目录已打开');
        else toast('日志目录：' + ((r && r.path) || '打开失败'));
      }).catch(function(){ toast('日志打开失败'); });
    } else toast('浏览器版无本地日志，报错会打印在控制台');
  }
  else if(act==='uiDiag'){
    SFX.click();
    if(!window.duel || typeof window.duel.diagnostics !== 'function'){ toast('浏览器版没有本地日志，报错在控制台'); return; }
    var payload = { ver: APP_VER, zoom: OPTS.uiScale || 1 };
    try{
      payload.saves = Object.keys(localStorage).map(function(k){ return k + ' = ' + localStorage.getItem(k); }).join('\n');
    }catch(e){}
    window.duel.diagnostics(payload).then(function(r){
      if(r && r.ok) toast('诊断报告已生成，已定位到文件');
      else toast('诊断报告生成失败');
    }).catch(function(){ toast('诊断报告生成失败'); });
  }
  else if(act==='uiExport'){
    SFX.click();
    try{
      exportRaw(localStorage.getItem(SAVE_KEY) || '{}', '诡秘对抗赛存档_');
    }catch(e){ toast('导出失败：' + e.message); }
  }
  else if(act==='exportSlot'){
    ev.stopPropagation(); SFX.click();
    const sl = state.slots[+t.dataset.i];
    if(!sl) return;
    try{
      const raw = JSON.stringify({slots:[sl], slotIdx:0});
      const tag = (sl.name || (PATH_BY_ID[sl.pathId]||PATHS[0]).name).replace(/[\\/:*?"<>|\s]/g,'');
      exportRaw(raw, '诡秘对抗赛存档_' + tag + '_');
    }catch(e){ toast('导出失败：' + e.message); }
  }
  else if(act==='uiImport'){
    SFX.click();
    const inp = $('#impFile'); if(inp){ inp.value = ''; inp.click(); }
  }
  else if(act==='uiReplay'){
    SFX.click();
    const inp = $('#repFile'); if(inp){ inp.value = ''; inp.click(); }
    else toast('当前环境无法选择回放文件');
  }
  else if(act==='saveReplay'){
    SFX.click();
    saveReplayFile();
  }
  else if(act==='uiCheckUpdate'){
    SFX.click();
    toast('正在检查更新…');
    checkUpdate(false);
  }
  else if(act==='uiOpenRelease'){
    SFX.click(); openExt(REPO_URL + '/releases/latest'); closeModal();
  }
  else if(act==='uiResetAll'){    openModal(`<h2 style="font-size:20px;color:#c98a86">清除全部存档</h2>
      <div class="sub">此操作不可撤销</div>
      <div style="font-size:12.5px;color:#a99f8a;line-height:1.8;text-align:center">
        全部存档的途径、兵种解锁、金币、段位与故事进度将全部清空。</div>
      <div class="acts">
        <button class="btn ghost" data-act="uiClose">取消</button>
        <button class="btn" data-act="uiResetDo">确认清除</button>
      </div>`);
  }
  else if(act==='uiResetDo'){
    try{ localStorage.removeItem(SAVE_KEY); localStorage.removeItem(TUT_KEY); }catch(e){}
    location.reload();
  }
});

/* --- 音量滑杆（input 事件） --- */
document.addEventListener('input', ev=>{
  const t = ev.target;
  if(!t.dataset) return;
  const v = Math.max(0, Math.min(100, +t.value))/100;
  if(t.dataset.set==='vol'){
    try{ SFX.setVol(v); localStorage.setItem(VOL_KEY, String(v)); }catch(e){}
    const lab = $('#volVal'); if(lab) lab.textContent = Math.round(v*100)+'%';
  } else if(t.dataset.set==='bgm'){
    try{ BGM.setVol(v); BGM.kick(); }catch(e){}
    const lab = $('#bgmVal'); if(lab) lab.textContent = Math.round(v*100)+'%';
  }
});

/* --- 键盘：ESC 返回/暂停，空格暂停，1-0 造兵 --- */
document.addEventListener('keydown', ev=>{
  /* 改键捕获：按下任意键即绑定 */
  if(keyCapture){
    ev.preventDefault();
    if(ev.code !== 'Escape'){
      const act = keyCapture; keyCapture = null;
      for(const k in OPTS.keys){ if(OPTS.keys[k] === ev.code) OPTS.keys[k] = DEF_KEYS[k]; }
      OPTS.keys[act] = ev.code;
      saveOpts(); openKeymap(); toast('已改为 ' + keyLabel(ev.code));
    } else { keyCapture = null; openKeymap(); }
    return;
  }
  const mask = $('#mask');
  const modalOpen = mask && mask.classList.contains('on');
  if(ev.key==='Escape'){
    if(modalOpen){ closeModal(); return; }
    if(state.battle){ uiPauseState(!state.battle.paused); return; }
    if(state.view!=='menu'){ go('menu'); return; }
  }
  const b = state.battle;
  if(!b) return;
  const K = OPTS.keys || DEF_KEYS;
  if(ev.code===K.pause){
    ev.preventDefault();
    if(modalOpen) return;
    uiPauseState(!b.paused);
    return;
  }
  if(modalOpen || b.paused) return;
  if(ev.code===K.camReset){ b.resetCam(); camUI(); return; }
  if(ev.code===K.zoomIn){ b.setZoom(b.zoom+0.2); b.freeCam = b.zoom>1; camUI(); return; }
  if(ev.code===K.zoomOut){ b.setZoom(b.zoom-0.2); b.freeCam = b.zoom>1; camUI(); return; }
  if(ev.code===K.left || ev.code===K.right){
    ev.preventDefault();
    b.freeCam = true; camUI();
    b.moveCam(ev.code===K.left ? -110 : 110, 0);
    return;
  }
  if(ev.code==='KeyQ'){ issueOrder(b, 'focus'); return; }
  if(ev.code==='KeyW'){ issueOrder(b, 'hold'); return; }
  if(ev.code==='KeyE'){ issueOrder(b, 'retreat'); return; }
  if(ev.key>='0' && ev.key<='9'){
    const seq = ev.key==='0' ? 0 : +ev.key;
    b.build(b.mySide || 'left', b.dockPath, seq);
  }
});

/* --- 图鉴搜索 --- */
document.addEventListener('input', function(ev){
  const t = ev.target;
  if(!t || t.id !== 'codexQ') return;
  const q = String(t.value||'').trim().toLowerCase();
  const list = document.getElementById('codexList');
  if(!list) return;
  for(const row of list.children){
    const hay = row.dataset.hay || '';
    row.style.display = (!q || hay.indexOf(q) >= 0) ? '' : 'none';
  }
});

/* --- 存档导入（文件选择） --- */
document.addEventListener('change', ev=>{
  const t = ev.target;
  if(!t) return;
  if(t.id === 'repFile'){
    const f2 = t.files && t.files[0];
    if(!f2) return;
    const rd2 = new FileReader();
    rd2.onload = ()=>{
      try{
        const o = JSON.parse(String(rd2.result));
        if(!o || o.kind !== 'replay' || !o.cfg || !Array.isArray(o.rec)) throw new Error('不是回放文件');
        startReplay(o);
      }catch(e){ toast('回放文件读不出来：' + e.message); }
    };
    rd2.onerror = ()=>toast('读取回放失败');
    rd2.readAsText(f2, 'utf-8');
    t.value = '';
    return;
  }
  if(t.id !== 'impFile') return;
  const f = t.files && t.files[0];
  if(!f) return;
  const rd = new FileReader();
  rd.onload = ()=>{ applyImportText(rd.result); };
  rd.onerror = ()=>toast('读取文件失败');
  rd.readAsText(f, 'utf-8');
});

loadVol();

function openUnitInfo(pathId, seq){
  const st = unitStats(pathId, seq), p = PATH_BY_ID[pathId];
  const s = curSave();
  const un = !!(s && s.known[pathId] && s.known[pathId].indexOf(seq)>=0);
  const cost = unlockCost(seq);
  openModal(`<h2 style="font-size:22px;color:${p.color}">${st.name}</h2>
    <div class="sub">${p.name} · 序列 ${seq} · ${ARCH_TXT[st.arch]||st.archLabel}</div>
    <div class="uinfo">
      <img src="assets/units/${pathId}_${seq}.webp" alt="${st.name}" onerror="this.style.visibility='hidden'">
      <div class="uinfo-b">
        <div class="uinfo-skill">${st.desc||''}</div>
        <div class="uinfo-grid">
          <span>生命<b>${fmt(st.hp)}</b></span>
          <span>攻击<b>${st.atk.toFixed(0)}</b></span>
          <span>射程<b>${st.range}</b></span>
          <span>造价<b>${st.cost}</b></span>
          <span>冷却<b>${st.cd.toFixed(1)}s</b></span>
          <span>上限<b>${st.cap}</b></span>
        </div>
      </div>
    </div>
    <div class="uinfo-state">${un?'已解锁 · 可在战斗底栏直接征召':'未解锁 · 存档内花费 '+fmt(cost)+' 金币永久解锁；对局中可租用（造价 ×1.6）'}</div>
    <div class="acts"><button class="btn" data-act="uiClose">关 闭</button></div>`);
}

/* =====================================================================
   v1.7.0 · 成就 / 星级评价 / 新兵种揭示 / 玩法说明 / 环境音乐
   ===================================================================== */

/* ---------------- 显示选项（震动 / 伤害数字） ---------------- */
const OPT_KEY = 'mystery_duel_opts_v1';
/* 可改键动作（造兵 1-0 固定，不参与改键） */
const KEY_ACTS = [
  ['pause','暂停 / 继续'], ['camReset','镜头复位'], ['zoomIn','镜头放大'],
  ['zoomOut','镜头缩小'], ['left','镜头左移'], ['right','镜头右移']
];
const DEF_KEYS = { pause:'Space', camReset:'KeyC', zoomIn:'Equal', zoomOut:'Minus', left:'ArrowLeft', right:'ArrowRight' };
let keyCapture = null;
function keyLabel(code){
  if(!code) return '—';
  const m = { Space:'空格', KeyC:'C', Equal:'+', Minus:'-', ArrowLeft:'←', ArrowRight:'→', ArrowUp:'↑', ArrowDown:'↓',
    Escape:'Esc', ShiftLeft:'左Shift', ShiftRight:'右Shift', ControlLeft:'左Ctrl', Tab:'Tab', Enter:'Enter' };
  if(m[code]) return m[code];
  if(/^Key[A-Z]$/.test(code)) return code.slice(3);
  if(/^Digit\d$/.test(code)) return code.slice(5);
  if(/^Numpad\d$/.test(code)) return '小键盘' + code.slice(6);
  return code.replace(/^(Arrow|Numpad)/,'');
}
const OPTS = (function(){
  var o = { shake: 1, dmg: 1, speed: 1, sort: 'created', practice: 0, lite: 0, hc: 0, uiScale: 1, keys: Object.assign({}, DEF_KEYS) };
  try{
    var raw = localStorage.getItem(OPT_KEY);
    if(raw){
      var j = JSON.parse(raw);
      if(j && typeof j === 'object'){
        if(j.shake != null) o.shake = j.shake ? 1 : 0;
        if(j.dmg != null) o.dmg = j.dmg ? 1 : 0;
        if(j.speed === 1 || j.speed === 1.5 || j.speed === 2) o.speed = j.speed;
        if(j.sort === 'recent' || j.sort === 'created') o.sort = j.sort;
        if(j.practice != null) o.practice = j.practice ? 1 : 0;
        if(j.lite != null) o.lite = j.lite ? 1 : 0;
        if(j.hc != null) o.hc = j.hc ? 1 : 0;
        if([0.9,1,1.1,1.25].indexOf(j.uiScale) >= 0) o.uiScale = j.uiScale;
        if(j.keys && typeof j.keys === 'object'){
          for(var k in DEF_KEYS){
            if(typeof j.keys[k] === 'string' && /^[A-Za-z0-9]+$/.test(j.keys[k])) o.keys[k] = j.keys[k];
          }
        }
      }
    }
  }catch(e){}
  return o;
})();
try{ document.body.classList.toggle('hc', !!OPTS.hc); }catch(e){}
/* 界面缩放：桌面端走 webFrame 缩放，画布一起放大且保持清晰；浏览器里退回 CSS zoom */
function applyUiScale(){
  const z = OPTS.uiScale || 1;
  try{
    if(window.duel && window.duel.setZoom){ window.duel.setZoom(z); return; }
  }catch(e){}
  try{ document.documentElement.style.zoom = z === 1 ? '' : String(z); }catch(e){}
}
applyUiScale();
function saveOpts(){ try{ localStorage.setItem(OPT_KEY, JSON.stringify(OPTS)); }catch(e){} }

/* ---------------- 星级评价 ---------------- */
function starsOf(s){
  if(!s) return {};
  if(!s.stars || typeof s.stars !== 'object') s.stars = {};
  return s.stars;
}
function totalStars(s){
  var o = starsOf(s), n = 0;
  for(var k in o){ if(Object.prototype.hasOwnProperty.call(o,k)) n += (o[k] | 0); }
  return n;
}
function count3(s){
  var o = starsOf(s), n = 0;
  for(var i = 0; i < 10; i++){ if((o[i] | 0) >= 3) n++; }
  return n;
}
function starRow(n){
  var out = '';
  for(var i = 1; i <= 3; i++){ out += (i <= n ? '★' : '<i>★</i>'); }
  return '<span class="stars">' + out + '</span>';
}
/* 胜负 + 剩余基地 + 用时 决定 1~3 星 */
function rateBattle(cfg, b, win){
  if(!win) return 0;
  var n = 1;
  if(b.hpMax.left > 0 && b.hp.left / b.hpMax.left >= 0.55) n++;
  var par = 100 + (cfg.stage | 0) * 10;
  if(b.t <= par) n++;
  return n;
}

/* ---------------- 成就 ---------------- */
function knownCount(s){
  var k = (s && s.known) || {}, n = 0;
  for(var p in k){ if(Object.prototype.hasOwnProperty.call(k,p) && k[p]) n += k[p].length; }
  return n;
}
function pathCount(s){ return Object.keys((s && s.known) || {}).length; }

var ACH = [
  {id:'first',   n:'初入诡异', d:'赢下第一场对抗',           i:'✦', t:function(s){ return (s.wins||0) >= 1; }},
  {id:'rank7',   n:'序列七',   d:'人机对抗升至序列 7',        i:'✧', t:function(s){ return (s.rank||0) >= 2; }},
  {id:'rank3',   n:'半神之阶', d:'人机对抗升至序列 3',        i:'❖', t:function(s){ return (s.rank||0) >= 6; }},
  {id:'rank0',   n:'真神之位', d:'人机对抗升至序列 0',        i:'∞', t:function(s){ return (s.rank||0) >= 9; }},
  {id:'streak10',n:'十连胜',   d:'最高连胜达到 10 场',        i:'⚔', t:function(s){ return (s.best||0) >= 10; }},
  {id:'kill100', n:'百人斩',   d:'累计击杀 100 名单位',       i:'†', t:function(s){ return (s.kills||0) >= 100; }},
  {id:'kill1000',n:'千人斩',   d:'累计击杀 1000 名单位',      i:'☠', t:function(s){ return (s.kills||0) >= 1000; }},
  {id:'gold50k', n:'富甲一方', d:'累计获得 50,000 金币',      i:'◈', t:function(s){ return (s.goldEarned||0) >= 50000; }},
  {id:'hop1',    n:'初次转跳', d:'转跳到相邻途径',            i:'⇄', t:function(s){ return (s.transitions||0) >= 1; }},
  {id:'paths3',  n:'博采众长', d:'接触 3 条途径',             i:'❂', t:function(s){ return pathCount(s) >= 3; }},
  {id:'unlock30',n:'收藏家',   d:'累计解锁 30 个兵种',        i:'▣', t:function(s){ return knownCount(s) >= 30; }},
  {id:'story4',  n:'循迹者',   d:'故事推进到第 4 关',         i:'卷', t:function(s){ return (s.story||0) >= 3; }},
  {id:'story10', n:'见证愚者', d:'通关全部十个故事关卡',      i:'♛', t:function(s){ return (s.story||0) >= 10; }},
  {id:'star18',  n:'完美叙事', d:'故事累计获得 18 颗星',      i:'★', t:function(s){ return totalStars(s) >= 18; }},
  {id:'full3',   n:'三星通鉴', d:'故事十关全部三星',          i:'✪', t:function(s){ return count3(s) >= 10; }},
  /* v1.12 新增 */
  {id:'win10',   n:'十战之姿', d:'累计胜利 10 场',            i:'✧', t:function(s){ return (s.wins||0) >= 10; }},
  {id:'win50',   n:'常胜之姿', d:'累计胜利 50 场',            i:'❖', t:function(s){ return (s.wins||0) >= 50; }},
  {id:'win150',  n:'百战不殆', d:'累计胜利 150 场',           i:'♜', t:function(s){ return (s.wins||0) >= 150; }},
  {id:'loss20',  n:'屡败屡战', d:'累计失败 20 场仍不弃',      i:'☂', t:function(s){ return (s.losses||0) >= 20; }},
  {id:'streak25',n:'二十五连胜',d:'最高连胜达到 25 场',       i:'⚡', t:function(s){ return (s.best||0) >= 25; }},
  {id:'combo8',  n:'八连杀',   d:'单局内连续击杀 8 个单位',   i:'✹', t:function(s){ return (s.maxCombo||0) >= 8; }},
  {id:'combo16', n:'杀戮盛宴', d:'单局内连续击杀 16 个单位',  i:'☠', t:function(s){ return (s.maxCombo||0) >= 16; }},
  {id:'end5',    n:'第五波',   d:'无尽试炼推进到第 5 波',      i:'∞', t:function(s){ return (s.endlessBest||0) >= 5; }},
  {id:'end10',   n:'第十波',   d:'无尽试炼推进到第 10 波',     i:'∞', t:function(s){ return (s.endlessBest||0) >= 10; }},
  {id:'end20',   n:'深不见底', d:'无尽试炼推进到第 20 波',     i:'◎', t:function(s){ return (s.endlessBest||0) >= 20; }},
  {id:'boss1',   n:'弑首领',   d:'击败一名敌方首领',          i:'♛', t:function(s){ return (s.bossKills||0) >= 1; }},
  {id:'boss10',  n:'首领猎人', d:'累计击败 10 名首领',        i:'⚔', t:function(s){ return (s.bossKills||0) >= 10; }},
  {id:'daily1',  n:'今日份的雾',d:'完成一次每日挑战',         i:'日', t:function(s){ return (s.dailyDone||0) >= 1; }},
  {id:'daily7',  n:'七日不断', d:'累计完成 7 次每日挑战',      i:'曜', t:function(s){ return (s.dailyDone||0) >= 7; }},
  {id:'daily30', n:'灰雾常客', d:'累计完成 30 次每日挑战',     i:'⊛', t:function(s){ return (s.dailyDone||0) >= 30; }},
  {id:'season1', n:'执灯者',   d:'赛季积分达到 12',            i:'✦', t:function(s){ return (s.seasonPts||0) >= 12; }},
  {id:'season2', n:'守秘人',   d:'赛季积分达到 60',            i:'❂', t:function(s){ return (s.seasonPts||0) >= 60; }},
  {id:'season3', n:'神眷者',   d:'赛季积分达到 160',           i:'✵', t:function(s){ return (s.seasonPts||0) >= 160; }},
  {id:'paths6',  n:'六途并进', d:'接触 6 条途径',              i:'⌘', t:function(s){ return pathCount(s) >= 6; }},
  {id:'paths12', n:'十二途径', d:'接触 12 条途径',             i:'⌬', t:function(s){ return pathCount(s) >= 12; }},
  {id:'paths22', n:'全途通识', d:'接触全部 22 条途径',         i:'✺', t:function(s){ return pathCount(s) >= 22; }},
  {id:'unlock60',n:'半部图鉴', d:'累计解锁 60 个兵种',         i:'▤', t:function(s){ return knownCount(s) >= 60; }},
  {id:'unlock120',n:'图鉴大成',d:'累计解锁 120 个兵种',        i:'▦', t:function(s){ return knownCount(s) >= 120; }},
  {id:'gold200k',n:'金河',     d:'累计获得 200,000 金币',      i:'⛃', t:function(s){ return (s.goldEarned||0) >= 200000; }},
  {id:'train5',  n:'演武',     d:'在训练场试兵 5 次',          i:'演', t:function(s){ return (s.trains||0) >= 5; }},
  {id:'rankAll', n:'十段走遍', d:'在全部十个段位各取胜一场',   i:'⛨', t:function(s){ return !!s.rankAll; }},
  {id:'perfect', n:'毫发无伤', d:'以 90% 以上基地生命取胜',    i:'❉', t:function(s){ return !!s.perfectWin; }}
];
var ACH_INDEX = {};
ACH.forEach(function(a){ ACH_INDEX[a.id] = a; });

function achToast(a){
  var box = document.getElementById('achStack');
  if(!box){ box = document.createElement('div'); box.id = 'achStack'; document.body.appendChild(box); }
  var d = document.createElement('div');
  d.className = 'acht';
  d.innerHTML = '<div class="ai">' + a.i + '</div><div><div class="at">成 就 达 成</div>' +
                '<div class="an">' + a.n + '</div><div class="ad">' + a.d + '</div></div>';
  box.appendChild(d);
  while(box.children.length > 3){ box.removeChild(box.firstChild); }
  setTimeout(function(){
    d.classList.add('out');
    setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); }, 520);
  }, 3800);
}

function checkAch(s, silent){
  if(!s) return [];
  if(!Array.isArray(s.ach)) s.ach = [];
  var got = [];
  for(var i = 0; i < ACH.length; i++){
    var a = ACH[i];
    if(s.ach.indexOf(a.id) >= 0) continue;
    var ok = false;
    try{ ok = !!a.t(s); }catch(e){ ok = false; }
    if(ok){ s.ach.push(a.id); got.push(a); }
  }
  if(got.length && !silent){
    try{ saveAll(state.slots); }catch(e){}
    got.forEach(function(a, i){ setTimeout(function(){ achToast(a); }, i * 820); });
    try{ SFX.win(); }catch(e){}
  }
  return got;
}

function achHtml(){
  var s = curSave();
  if(!s) return savesHtml();
  var p = PATH_BY_ID[s.pathId];
  var got = Array.isArray(s.ach) ? s.ach : [];
  var total = (s.wins || 0) + (s.losses || 0);
  var rate = total ? Math.round((s.wins || 0) / total * 100) : 0;
  var cards = ACH.map(function(a){
    var on = got.indexOf(a.id) >= 0;
    return '<div class="ach-card ' + (on ? '' : 'lk') + '">' +
      '<div class="ac-i">' + a.i + '</div>' +
      '<div><div class="ac-n">' + a.n + (on ? '' : '<em>未达成</em>') + '</div>' +
      '<div class="ac-d">' + a.d + '</div></div>' +
      '<div class="ac-s">' + (on ? '✓' : '') + '</div></div>';
  }).join('');
  return '<section class="screen on" style="justify-content:flex-start;padding-top:26px">' +
    '<div class="head" style="width:min(1120px,95vw)"><div><h2>成就 · 档案</h2>' +
      '<p>生涯数据与成就记录，跨对局累计</p></div>' +
      '<div class="acts"><button class="btn small ghost" data-act="toHub">返回大厅</button></div></div>' +
    '<div class="ach-wrap">' +
      '<div class="lv ach-side">' +
        '<div class="as-h">已 达 成</div>' +
        '<div class="as-big">' + got.length + ' <small>/ ' + ACH.length + '</small></div>' +
        '<div style="height:14px"></div>' +
        '<div class="kv2"><span>主途径</span><b style="color:' + p.color + '">' + p.name + '</b></div>' +
        '<div class="kv2"><span>总场次</span><b>' + total + ' 场</b></div>' +
        '<div class="kv2"><span>胜率</span><b>' + rate + '%（' + (s.wins||0) + ' 胜 ' + (s.losses||0) + ' 负）</b></div>' +
        '<div class="kv2"><span>最长连胜</span><b>' + (s.best || 0) + ' 场</b></div>' +
        '<div class="kv2"><span>累计击杀</span><b>' + fmt(s.kills || 0) + '</b></div>' +
        '<div class="kv2"><span>累计金币</span><b>' + fmt(s.goldEarned || 0) + '</b></div>' +
        '<div class="kv2"><span>故事星数</span><b class="stars">' + totalStars(s) + ' / 30</b></div>' +
        '<div class="kv2" style="border:0"><span>解锁兵种</span><b>' + knownCount(s) + '</b></div>' +
        '<div class="mini-tip" style="margin-top:12px;line-height:1.7">成就达成时会在右上角弹出提示，并自动写入当前存档。</div>' +
      '</div>' +
      '<div class="ach-grid">' + cards + '</div>' +
    '</div></section>';
}

/* ---------------- 新兵种揭示 ---------------- */
function revealUnit(pathId, seq, tag){
  var st = unitStats(pathId, seq), p = PATH_BY_ID[pathId];
  closeModal();
  openModal('<div class="reveal"><div class="rv-glow"></div>' +
    '<div class="rv-tag">' + (tag || '新 兵 种 解 锁') + '</div>' +
    '<img class="rv-art" src="assets/units/' + pathId + '_' + seq + '.webp" alt="' + esc(st.name) + '">' +
    '<h2 style="font-size:25px;color:' + p.color + '">' + st.name + '</h2>' +
    '<div class="sub">' + p.name + ' · 序列 ' + seq + ' · ' + (ARCH_TXT[st.arch] || st.archLabel) + '</div>' +
    '<div class="rv-skill">' + (st.desc || '') + '</div>' +
    '<div class="rv-grid">' +
      '<span>生命<b>' + fmt(st.hp) + '</b></span>' +
      '<span>攻击<b>' + st.atk.toFixed(0) + '</b></span>' +
      '<span>射程<b>' + st.range + '</b></span>' +
      '<span>造价<b>' + st.cost + '</b></span>' +
      '<span>冷却<b>' + st.cd.toFixed(1) + 's</b></span>' +
      '<span>上限<b>' + st.cap + '</b></span>' +
    '</div>' +
    '<div class="acts" style="margin-top:14px">' +
      '<button class="btn ghost" data-act="uiClose">关 闭</button>' +
      '<button class="btn" data-act="uiClose">收 下</button>' +
    '</div></div>');
}

/* ---------------- 玩法说明 ---------------- */
function helpHtml(){
  var s = curSave();
  return '<section class="screen on" style="justify-content:flex-start;padding-top:26px">' +
    '<div class="head" style="width:min(1040px,94vw)"><div><h2>玩法说明</h2>' +
      '<p>横版造兵 · 推线拆塔 · 二十二条途径各十个序列</p></div>' +
      '<div class="acts">' + (s ? '<button class="btn small ghost" data-act="toHub">返回大厅</button>' : '') +
      '<button class="btn small ghost" data-act="back">返回</button></div></div>' +
    '<div class="help-wrap">' +
      '<div class="help-cols">' +
        '<div class="help-card"><h4>胜 负 条 件</h4>' +
          '<p>双方各有一座基座，把对面的基座血量打空即获胜。<br>' +
          '兵种会自动向前推进、遇敌交战，不会后退。</p></div>' +
        '<div class="help-card"><h4>金 币</h4>' +
          '<p>金币随时间自动增长，击杀敌方单位另有赏金。<br>' +
          '造兵消耗金币，每个序列有独立的冷却与同屏上限。</p></div>' +
        '<div class="help-card"><h4>兵 种 解 锁</h4>' +
          '<p>开局只解锁<b>序列 9</b>。在「兵种」里花金币逐级解锁序列 8 到 0，永久生效。<br>' +
          '对局中也能租用未解锁序列，造价为 1.6 倍。</p></div>' +
        '<div class="help-card"><h4>转 跳 途 径</h4>' +
          '<p>相邻途径共享同一源质，可花金币转跳。转跳后解锁目标途径的序列 9，原途径已解锁的兵种全部保留，战斗底栏可切换来源途径。</p></div>' +
        '<div class="help-card"><h4>故 事 模 式</h4>' +
          '<p>十场改编自原著的战斗，逐关解锁。胜利按<b>剩余基座</b>与<b>用时</b>评 1–3 星：<br>' +
          '1 星＝胜利；2 星＝剩余基座 ≥ 55%；3 星＝再满足限时。<br>' +
          '每多一星，本关金币 +10%。失败只拿该关奖励的 1/10。</p></div>' +
        '<div class="help-card"><h4>人 机 对 抗</h4>' +
          '<p>没有固定关卡，对手强度跟着你的段位走。<br>' +
          '十个段位对应序列 9 至序列 0，每个段位需累积若干胜场才升段：胜 +1 星，败 -1 星，不降段。</p></div>' +
        '<div class="help-card"><h4>镜 头</h4>' +
          '<p>战场可以自由看：<b>按住左键拖动</b>平移，<b>滚轮</b>以指针为中心缩放（1×–2.2×），<b>双击</b>或按 <span class="keycap">C</span> 回到自动跟随。<br>' +
          '手动动过镜头后自动跟随会暂停，避免和你的操作抢画面。</p></div>' +
      '</div>' +
      '<div class="help-card" style="margin-top:12px"><h4>操 作</h4>' +
        '<p><span class="keycap">1</span>–<span class="keycap">0</span> 造兵（0 对应序列 0）　' +
        '<span class="keycap">空格</span> 暂停 / 继续　' +
        '<span class="keycap">ESC</span> 暂停 或 返回　' +
        '<span class="keycap">F11</span> 全屏<br>' +
        '<span class="keycap">←</span><span class="keycap">→</span> 平移镜头　' +
        '<span class="keycap">+</span><span class="keycap">-</span> 缩放　' +
        '<span class="keycap">C</span> 镜头复位<br>' +
        '鼠标悬停兵种卡查看完整介绍，点击卡片直接造兵。</p></div>' +
    '</div></section>';
}

/* ---------------- 环境音乐（程序化） ---------------- */
const BGM_KEY = 'mystery_duel_bgm_v1';
const BGM = (function(){
  var c = null, master = null, on = true, vol = 0.42, mood = 'menu', timer = null, started = false;
  var tChord = 0, tBell = 0, tPulse = 0, ci = 0;
  var CH = [
    [110.00, 164.81, 220.00, 293.66],
    [98.00,  146.83, 196.00, 261.63],
    [87.31,  130.81, 174.61, 233.08],
    [82.41,  123.47, 164.81, 207.65]
  ];
  var PENTA = [440, 523.25, 587.33, 659.25, 783.99];

  try{
    var raw = localStorage.getItem(BGM_KEY);
    if(raw){
      var j = JSON.parse(raw);
      if(j && typeof j === 'object'){
        if(typeof j.v === 'number') vol = Math.max(0, Math.min(1, j.v));
        if(j.on != null) on = !!j.on;
      }
    }
  }catch(e){}

  function save(){
    try{ localStorage.setItem(BGM_KEY, JSON.stringify({ v: vol, on: on })); }catch(e){}
  }
  function ctx(){
    if(!c){
      try{
        c = new (window.AudioContext || window.webkitAudioContext)();
        master = c.createGain();
        master.gain.value = 0;
        master.connect(c.destination);
      }catch(e){ c = null; }
    }
    return c;
  }
  function applyGain(to){
    if(!c || !master) return;
    var g = on ? vol * 0.55 : 0;
    try{
      master.gain.cancelScheduledValues(c.currentTime);
      master.gain.setTargetAtTime(g, c.currentTime, 0.5);
    }catch(e){ master.gain.value = g; }
  }
  function pad(freqs, t0, dur){
    var lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 760; lp.Q.value = 0.5;
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.085, t0 + 2.4);
    g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    lp.connect(g); g.connect(master);
    for(var i = 0; i < freqs.length; i++){
      var o = c.createOscillator();
      o.type = (i % 2) ? 'triangle' : 'sine';
      o.frequency.value = freqs[i];
      o.detune.value = (i - 1.5) * 7;
      var og = c.createGain(); og.gain.value = (i === 0 ? 0.9 : 0.45);
      o.connect(og); og.connect(lp);
      o.start(t0); o.stop(t0 + dur + 0.3);
    }
  }
  function bell(t0){
    var f = PENTA[Math.floor(Math.random() * PENTA.length)];
    var o = c.createOscillator(), g = c.createGain();
    var d = c.createDelay(1.0), dg = c.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.055, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.6);
    d.delayTime.value = 0.34; dg.gain.value = 0.3;
    o.connect(g); g.connect(master); g.connect(d); d.connect(dg); dg.connect(master);
    o.start(t0); o.stop(t0 + 2.7);
  }
  function pulse(t0){
    var o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(64, t0);
    o.frequency.exponentialRampToValueAtTime(38, t0 + 0.22);
    g.gain.setValueAtTime(0.06, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.36);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + 0.4);
  }
  function tick(){
    if(!c || !started || !on) return;
    var t = c.currentTime;
    try{
      if(tChord < t + 0.3){
        if(tChord < t) tChord = t + 0.05;
        pad(CH[ci % CH.length], tChord, 9.6);
        ci++; tChord += 9;
      }
      if(tBell < t + 0.3){
        if(tBell < t) tBell = t + rand(2.5, 5);
        bell(tBell);
        tBell += 5.5 + Math.random() * 6;
      }
      if(mood === 'battle' && tPulse < t + 0.3){
        if(tPulse < t) tPulse = t + 0.2;
        pulse(tPulse);
        tPulse += 1.95;
      }
    }catch(e){}
  }
  function start(){
    if(started) return;
    if(!ctx()) return;
    try{ if(c.state === 'suspended') c.resume(); }catch(e){}
    started = true;
    var t = c.currentTime;
    tChord = t + 0.08; tBell = t + 2.2; tPulse = t + 1.2;
    applyGain();
    if(timer) clearInterval(timer);
    timer = setInterval(tick, 600);
    tick();
  }
  return {
    kick: function(){ start(); },
    setMood: function(m){ mood = (m === 'battle') ? 'battle' : 'menu'; },
    getMood: function(){ return mood; },
    setVol: function(v){ vol = Math.max(0, Math.min(1, v)); applyGain(); save(); },
    getVol: function(){ return vol; },
    toggle: function(){ on = !on; applyGain(); save(); if(on) start(); return on; },
    isOn: function(){ return on; },
    isStarted: function(){ return started; }
  };
})();

/* 首次交互后再起音乐，避免浏览器自动播放限制 */
(function(){
  function kick(){
    try{ BGM.kick(); }catch(e){}
  }
  ['pointerdown', 'keydown'].forEach(function(ev){
    window.addEventListener(ev, kick, { once: true });
  });
})();

/* 启动 */
(function boot(){
  const h = (location.hash||'').replace('#','');
  if(h==='saves') state.view='saves';
  render();
  autoUpdateCheck();
  if(h==='selftest') setTimeout(runSelfTest, 500);
})();

/* =======================================================================
   自检：只在 #selftest 下运行，用来在打包前回归核心逻辑
   ======================================================================= */
function runSelfTest(){
  const out = [];
  const ok = function(name, cond, extra){ out.push((cond?'PASS':'FAIL') + ' ' + name + (extra ? ' :: ' + extra : '')); };
  try{
    if(!state.slots.length){ state.slots.push(newSave('diviner')); state.slotIdx = 0; }
    if(state.slotIdx < 0) state.slotIdx = 0;
    const s = curSave();

    // 1) 各模式空跑 600 帧
    const cases = [
      ['story', {mode:'story', stage:0, enemyTier:9, enemyIncome:8, baseHp:3000, reward:200, aiPace:1.2, aiSmart:.4, aiStyle:'swarm'}],
      ['rank',  {mode:'rank',  stage:3, enemyTier:6, enemyIncome:10, baseHp:3400, reward:400, aiPace:1.1, aiSmart:.6, aiStyle:'rush'}],
      ['endless',{mode:'endless',stage:0, enemyTier:8, enemyIncome:9, baseHp:3000, reward:300, aiPace:1.1, aiSmart:.6, aiStyle:'steady'}],
      ['daily', {mode:'daily', stage:0, enemyTier:5, enemyIncome:10.5, baseHp:3400, reward:500, aiPace:1.1, aiSmart:.6, aiStyle:'steady', startGold:150, bountyMul:2}],
      ['train', {mode:'train', stage:0, enemyTier:9, enemyIncome:0, baseHp:99999, reward:0, aiPace:999, aiSmart:0, aiStyle:'steady'}]
    ];
    for(const c of cases){
      let err = '';
      try{
        const cfg = baseCfg();
        Object.assign(cfg, c[1]);
        cfg.title = c[0];
        const b = new Battle(cfg);
        for(let i=0;i<900;i++) b.update(1/60);
        for(let i=0;i<6;i++){ b.gold.left = 999; b.build('left', cfg.pathId, 9); }
        for(let i=0;i<1800;i++) b.update(1/60);
        ok('simulate ' + c[0], !b.over || b.win !== undefined, 'units=' + b.units.length + ' kills=' + b.kills.left);
      }catch(e){ err = e.message; ok('simulate ' + c[0], false, err); }
    }

    // 1b) 长盘对抗：确认双方真能接触、开杀、掉血（地图拉长后最容易坏的就是这段）
    for(const mode of ['story','rank']){
      try{
        const cfg = baseCfg();
        Object.assign(cfg, {mode:mode, enemyTier:7, enemyIncome:9, baseHp:3200, aiPace:1.0, aiSmart:.5, aiStyle:'swarm', title:'combat-' + mode});
        const b = new Battle(cfg);
        for(let i=0;i<900;i++) b.update(1/60);
        for(let i=0;i<8;i++){ b.gold.left = 999; b.build('left', cfg.pathId, 9); }
        for(let i=0;i<5400;i++) b.update(1/60);
        const kills = b.kills.left + b.kills.right;
        const dmg = (cfg.baseHp - b.hp.left) + (cfg.baseHp - b.hp.right);
        ok('combat ' + mode, kills > 0 || dmg > 0, 'kills=' + kills + ' dmg=' + Math.round(dmg) + ' units=' + b.units.length);
      }catch(e){ ok('combat ' + mode, false, e.message); }
    }

    // 2) 无尽推进
    try{
      const cfg = baseCfg();
      Object.assign(cfg, {mode:'endless', enemyTier:8, baseHp:1000, aiPace:1.1, aiSmart:.5, aiStyle:'swarm', title:'t'});
      const b = new Battle(cfg);
      b.hp.right = 0; b.update(1/60);
      ok('endless wave up', b.wave === 2 && b.hp.right > 0, 'wave=' + b.wave);
    }catch(e){ ok('endless wave up', false, e.message); }

    // 3) 首领空投
    try{
      const cfg = baseCfg();
      Object.assign(cfg, {mode:'story', boss:true, enemyTier:6, baseHp:3000, aiPace:1.2, aiSmart:.5, title:'boss'});
      const b = new Battle(cfg);
      b.bossTimer = 0; b.update(1/60);
      const boss = b.units.find(function(u){ return u.boss; });
      ok('boss spawn', !!boss, boss ? boss.name : 'none');
    }catch(e){ ok('boss spawn', false, e.message); }

    // 4) 三选一增益生效
    try{
      const cfg = baseCfg();
      Object.assign(cfg, {mode:'rank', enemyTier:7, baseHp:3000, aiPace:1.2, aiSmart:.5, title:'buff'});
      applyBuff(cfg, buffById('cost'));
      const b = new Battle(cfg);
      const base = unitStats(cfg.pathId, 9).cost;
      ok('buff cost', b.costOf('left', cfg.pathId, 9) <= base, 'cost=' + b.costOf('left', cfg.pathId, 9) + ' base=' + base);
      applyBuff(cfg, buffById('hp'));
      ok('buff hp', cfg.baseHp >= 3000, 'hp=' + cfg.baseHp);
    }catch(e){ ok('buff', false, e.message); }

    // 5) 快照同步
    try{
      const cfg = baseCfg();
      Object.assign(cfg, {mode:'online', enemyTier:6, baseHp:3000, aiPace:1.2, aiSmart:.5, title:'net'});
      const host = new Battle(cfg);
      for(let i=0;i<60;i++) host.update(1/60);
      const c2 = Object.assign({}, cfg, {netRole:'client'});
      const cli = new Battle(c2);
      const snap = { u:[{i:1,s:'left',p:cfg.pathId,q:9,x:600,y:400,h:100,m:120,sh:0,b:0,z:1,n:0}],
        hp:[3000,3000], hpM:[3000,3000], g:[100,100], k:[0,0], m:[1,1], d:[0,0], time:10, w:1 };
      cli.applySnapshot(snap);
      cli.interpTick(1/60);
      ok('snapshot apply', cli.units.length === 1 && cli.hp.left === 3000, 'units=' + cli.units.length);
    }catch(e){ ok('snapshot apply', false, e.message); }

    // 5b) v1.13：开局 60 秒行军加速 / 序列联动 / 撤退指令 / 回放录制
    try{
      const cfg = baseCfg();
      Object.assign(cfg, {mode:'rank', enemyTier:0, enemyIncome:0, baseHp:9000, aiPace:999, aiSmart:0, aiStyle:'steady', title:'rush'});
      const b = new Battle(cfg);
      b.gold.left = 999; b.build('left', cfg.pathId, 0);
      for(let i=0;i<60;i++) b.update(1/60);
      const u = b.units.find(function(x){ return x.side==='left' && !x.dead; });
      const x1 = u.x;
      for(let i=0;i<40;i++) b.update(1/60);
      const d1 = Math.abs(u.x - x1);
      b.t = 80;
      const x2 = u.x;
      for(let i=0;i<40;i++) b.update(1/60);
      const d2 = Math.abs(u.x - x2);
      ok('open rush', d2 > 0 ? d1 > d2*1.08 : d1 > 0, 'd1=' + d1.toFixed(1) + ' d2=' + d2.toFixed(1));
      // 序列联动：凑 3 个不同序列应给 +4%
      const b2 = new Battle(Object.assign({}, cfg, {title:'link'}));
      b2.gold.left = 9999;
      [0,1,2,3,4,5].forEach(function(q){ b2.build('left', cfg.pathId, q); });
      for(let i=0;i<10;i++) b2.update(1/60);
      ok('link bonus', (b2.linkN.left >= 3) && (b2.link.left > 0), 'n=' + b2.linkN.left + ' v=' + b2.link.left);
      // 撤退指令不抛错，且只作用于己方
      let rerr = '';
      try{
        const b3 = new Battle(Object.assign({}, cfg, {title:'retreat'}));
        b3.gold.left = 999; b3.gold.right = 999;
        b3.build('left', cfg.pathId, 0); b3.build('right', cfg.enemyPath, 0);
        b3.order = { type:'retreat', t:5 };
        for(let i=0;i<120;i++) b3.update(1/60);
      }catch(e){ rerr = e.message; }
      ok('retreat order', !rerr, rerr || 'ok');
      // 回放：录制后可重播
      const b4 = new Battle(Object.assign({}, cfg, {title:'rec', record:1}));
      b4.gold.left = 999; b4.build('left', cfg.pathId, 9);
      for(let i=0;i<600;i++) b4.update(1/60);
      const recN = (b4.rec || []).length;
      const b5 = new Battle(Object.assign({}, cfg, {title:'play'}));
      b5.replayMode = true; b5.replayFrames = b4.rec; b5.units = []; b5.ri = 0; b5.rt = 0;
      for(let i=0;i<60;i++) b5.update(1/60);
      ok('replay record/play', recN > 5 && b5.ri > 0 && b5.units.length > 0, 'rec=' + recN + ' ri=' + b5.ri + ' u=' + b5.units.length);
      // 快照字段 time（与消息类型 t 不撞键）
      const snap2 = b4.snapData();
      ok('snap field time', typeof snap2.time === 'number' && snap2.t === undefined, 'time=' + snap2.time);
    }catch(e){ ok('v1.13 batch', false, e.message); }

    // 6) 内容与配置完整性
    ok('paths 22', PATHS.length === 22, 'n=' + PATHS.length);
    ok('prologue 22', Object.keys(PROLOGUE).length === 22, 'n=' + Object.keys(PROLOGUE).length);
    ok('ach 40', ACH.length >= 40, 'n=' + ACH.length);
    ok('daily spec', !!dailySpec().mod && !!dailySpec().pathId);
    ok('season', !!seasonNow().name && SEASON_TIERS.length >= 5);
    ok('tut steps', TUT_STEPS.length === 3 && tutHtml().indexOf('tutBox') > 0);
    ok('keymap', !!OPTS.keys && !!DEF_KEYS.pause);
    ok('exports', typeof applyImportText === 'function' && typeof exportRaw === 'function' && typeof saveAll === 'function');
    ok('replay api', typeof startReplay === 'function' && typeof saveReplayFile === 'function' && typeof window.onReplayEnd === 'function');
    ok('ui scale', [0.9,1,1.1,1.25].indexOf(OPTS.uiScale) >= 0, 'z=' + OPTS.uiScale);

    // 7) 成就触发不炸
    try{
      const fake = Object.assign({}, s, {wins:200, losses:30, kills:2000, goldEarned:300000, best:30,
        maxCombo:20, endlessBest:22, bossKills:12, dailyDone:31, seasonPts:200, trains:6,
        rankAll:true, perfectWin:true, story:10, stars:{0:3,1:3,2:3,3:3,4:3,5:3,6:3,7:3,8:3,9:3}});
      fake.known = fake.known || {};
      PATHS.forEach(function(p){ fake.known[p.id] = [0,1,2,3,4,5,6,7,8,9]; });
      const got = checkAch(fake, true);
      ok('ach evaluate', Array.isArray(got), 'n=' + (got ? got.length : 0));
    }catch(e){ ok('ach evaluate', false, e.message); }

  }catch(e){ out.push('FAIL fatal :: ' + e.message); }

  const pass = out.filter(function(x){ return x.indexOf('PASS') === 0; }).length;
  const fail = out.length - pass;
  const summary = 'SELFTEST ' + (fail ? 'FAILED' : 'OK') + ' pass=' + pass + ' fail=' + fail;
  out.push(summary);
  const text = out.join('\n');
  try{ if(window.duel && window.duel.log) window.duel.log('SELFTEST\n' + text); }catch(e){}
  try{ console.log(text); }catch(e){}
  try{ document.title = summary; }catch(e){}
  const box = document.createElement('pre');
  box.id = 'selftestOut';
  box.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;background:#000;color:#0f0;font:12px monospace;padding:10px;max-height:100vh;overflow:auto';
  box.textContent = text;
  document.body.appendChild(box);
  return { pass:pass, fail:fail, lines:out };
}

