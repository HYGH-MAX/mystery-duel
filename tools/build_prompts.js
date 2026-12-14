const fs = require('fs');
const P = 'C:\\Users\\M\\AppData\\Local\\Temp\\duel_build\\check_inline.js';
const s = fs.readFileSync(P, 'utf8');

const st = s.indexOf('const LOOKS = {');
const en = s.indexOf('\n};', st);
const body = s.slice(st + 'const LOOKS = '.length, en + 3).replace(/;\s*$/, '');
const LOOKS = new Function('return ' + body)();

const ps = s.indexOf('const PATHS');
const pe = s.indexOf('const PATH_BY_ID');
const code = s.slice(ps, pe);
const PATHS = [];
function P2(id, name, god, color, group, desc, seqs) { PATHS.push({ id, name, god, color, group, desc, seqs }); }
new Function('P', 'PATHS', code.replace('const PATHS = [];', ''))(P2, PATHS);

const K = {
  robe: '长袍', suit: '西装', coat: '风衣', winged: '生翼的高阶形态', armor: '甲胄', trash: '破旧褴褛衣衫',
  dress: '裙装', priest: '圣袍', monk: '僧袍', giant: '巨人般魁梧的身躯', beast: '兽化躯体', mech: '机械义体',
  ghost: '半透明的幽影之躯', clown: '小丑戏服', soldier: '军装', doctor: '医师外套', lady: '贵妇长裙',
  king: '王者华服', god: '神性法相'
};
const H = {
  cap: '鸭舌帽', jester: '小丑尖帽', tophat: '高礼帽', mask: '面具', hat: '宽檐帽', hood: '兜帽',
  lens: '单片眼镜', tiara: '冠冕', halo: '光环', crown: '王冠', helm: '头盔', horn: '犄角',
  veil: '面纱', wig: '假发', feather: '羽饰帽', goggles: '护目镜', brain: '露出的大脑',
  halo2: '双层光轮', none: '不戴帽子'
};
const W = {
  orb: '捧着水晶球', dagger: '握匕首', cards: '指尖夹着纸牌', chain: '拖着锁链', staff: '持法杖',
  book: '捧书', lantern: '提灯', scepter: '持权杖', sword: '持长剑', bow: '持弓', axe: '持巨斧',
  claw: '手化为利爪', bell: '摇铃', gun: '持手枪', sickle: '持镰刀', shield: '持盾', spear: '持长枪',
  vial: '握药剂瓶', wing: '翼刃', whip: '持鞭', eye: '掌心睁开一只眼', none: '双手自然垂放'
};
const X = {
  stars: '周身星尘', fog: '脚边灰雾', runes: '符文环绕', petals: '花瓣飘落', none: '',
  fire: '火星缭绕', ice: '寒气', bolt: '电弧', gear: '齿轮虚影', tendril: '触须', snow: '细雪',
  ash: '灰烬', shadow: '暗影缭绕', eye: '虚空中窥视的眼'
};

const STYLE = '《诡秘之主》同人角色立绘，暗黑奇幻厚涂油画质感，维多利亚时代蒸汽与神秘学混搭风格，金色边缘光，戏剧性侧逆光，高细节，氛围压抑神秘';
const FRAME = '全身站立，略侧身，纯黑背景，无文字，无边框，无阴影底板，角色完整居中';

const units = [];
PATHS.forEach((p, pi) => {
  p.seqs.forEach((q, ti) => {
    const tier = 9 - ti;
    const lk = LOOKS[p.id][ti];
    const parts = [K[lk.k] || '长袍', H[lk.h] || '', W[lk.w] || '', X[lk.x] || ''].filter(Boolean).join('，');
    units.push({
      i: pi, id: p.id, path: p.name, god: p.god, color: p.color, tier, name: q[0], role: q[1],
      k: lk.k, h: lk.h, w: lk.w, x: lk.x, a: lk.a,
      look: parts
    });
  });
});
fs.writeFileSync('units.json', JSON.stringify(units, null, 1), 'utf8');

// 每途径一张 2x5 设定表提示词
const sheets = PATHS.map((p, pi) => {
  const list = units.filter(u => u.id === p.id).map(u => `序列${u.tier}「${u.name}」：${u.look}`).join('\n');
  const prompt = `一张《诡秘之主》同人角色设定表，${p.name}途径（${p.god}）的十个序列角色。` +
    `画面为 5 列 2 行的整齐网格，共 10 个角色，每格一个，互不重叠、不越界，格间留出明显空隙。` +
    `上排从左到右为序列9到序列5，下排从左到右为序列4到序列0。` +
    `所有角色统一主色调 ${p.color}，暗黑奇幻厚涂油画质感，维多利亚神秘学风格，金色边缘光，纯黑背景，无文字无标签无边框。\n` +
    list;
  return { id: p.id, name: p.name, prompt };
});
fs.writeFileSync('sheet_prompts.json', JSON.stringify(sheets, null, 1), 'utf8');
console.log('units', units.length, 'sheets', sheets.length);
console.log(sheets[0].prompt);
