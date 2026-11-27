/* 星屑回响 — 剧情脚本
 * 节点格式：{ bg, chars:{c,l,r}, speaker, text, next, aff, choices, branch, end }
 */

const S = {};

// ============ 序章 ============
S.prologue1 = {
  bg: 'bg-title.png', chars: {}, speaker: '旁白',
  text: '九月的风还带着夏天的尾巴。\n我——转学到星汐学园的第一天，就迷路了。',
  next: 'prologue2'
};
S.prologue2 = {
  bg: 'bg-rooftop.png', chars: {}, speaker: '林夏',
  text: '……这里就是天台？\n明明想找的是教务处，结果一路爬到了顶楼。',
  next: 'prologue3'
};
S.prologue3 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '？？？',
  text: '喂。这里是天台，不是你的教室。',
  next: 'prologue4'
};
S.prologue4 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '林夏',
  text: '啊、对不起！我、我是新来的转学生，请问教务处怎么走……',
  next: 'prologue5'
};
S.prologue5 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '……下楼，左转，走廊尽头。\n不过——教务处现在没人。全体老师都在社团楼。',
  next: 'prologue6'
};
S.prologue6 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '我是陆星野，天文社社长。\n如果没地方去，可以来社团楼三楼。',
  next: 'prologue7'
};
S.prologue7 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '林夏',
  text: '……谢、谢谢。\n（好冷淡的人……但是，为什么感觉他在看星星？）',
  next: 'c1'
};
S.c1 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '选择',
  text: '你要对陆星野说什么？',
  choices: [
    { text: '「啊……你刚刚在看星星吗？」', to: 'prologue8a', aff: { xingye: 2 } },
    { text: '「谢了！我这就去找他们！」', to: 'prologue8b', aff: {} },
  ]
};
S.prologue8a = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '……嗯。今晚有英仙座流星雨。\n天文社会通宵观测。有兴趣的话——自己来。',
  next: 'prologue9'
};
S.prologue8b = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '……嗯。\n（他转过身，又望向了天空。）',
  next: 'prologue9'
};
S.prologue9 = {
  bg: 'bg-classroom.png', chars: {}, speaker: '林夏',
  text: '（结果，我还是没找到教务处。\n是同班的江澈同学把我带过去的。）',
  next: 'prologue10'
};
S.prologue10 = {
  bg: 'bg-classroom.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '林夏！好久不见——不对，我们第一次见吧！\n我叫江澈，是你的同桌。请多指教啦！',
  next: 'prologue11'
};
S.prologue11 = {
  bg: 'bg-classroom.png', chars: { r: 'jiangche' }, speaker: '林夏',
  text: '（江澈……好阳光的人。\n笑容让人觉得安心。）',
  next: 'prologue12'
};
S.prologue12 = {
  bg: 'bg-classroom.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '对了，你听说过吗？天文社最近在筹备流星观测祭。\n据说往年都会发生一些……不可思议的事。',
  next: 'c2'
};
S.c2 = {
  bg: 'bg-classroom.png', chars: { r: 'jiangche' }, speaker: '选择',
  text: '「不可思议的事」是指？',
  choices: [
    { text: '「听起来好有趣！我也想参加！」', to: 'prologue13a', aff: { jiangche: 2 } },
    { text: '「……不会是闹鬼吧？」', to: 'prologue13b', aff: {} },
  ]
};
S.prologue13a = {
  bg: 'bg-classroom.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '哈哈，我就知道你会这么说！\n那放学后我带你去社团楼吧，顺路熟悉一下校园。',
  next: 'prologue14'
};
S.prologue13b = {
  bg: 'bg-classroom.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '诶——别说得那么吓人啦！\n总之，放学后我带你去社团楼看看吧。',
  next: 'prologue14'
};
S.prologue14 = {
  bg: 'bg-library.png', chars: {}, speaker: '林夏',
  text: '（放学后，我按江澈说的去了社团楼。\n经过图书馆时——）',
  next: 'prologue15'
};
S.prologue15 = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '？？？',
  text: '……站在那里的人，是在找什么吗？',
  next: 'prologue16'
};
S.prologue16 = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '林夏',
  text: '啊！抱歉，我在找天文社……\n（窗边坐着一位银紫色头发的少年，他戴着耳机，膝上放着一本乐谱。）',
  next: 'prologue17'
};
S.prologue17 = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '天文社在三楼。\n……不过，今天社长不在。他在天台。',
  next: 'prologue18'
};
S.prologue18 = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '林夏',
  text: '你怎么知道？\n……啊，刚才我在天台见过他，原来如此。',
  next: 'c3'
};
S.c3 = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '选择',
  text: '要问他的名字吗？',
  choices: [
    { text: '「你也是天文社的吗？我叫林夏。」', to: 'prologue19a', aff: { shenyan: 2 } },
    { text: '「谢谢你，打扰了。」', to: 'prologue19b', aff: {} },
  ]
};
S.prologue19a = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……沈砚。不算社员，只是常来这里。\n（他重新戴上耳机，却又抬眼看了一下。）',
  next: 'prologue20'
};
S.prologue19b = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……不客气。\n（他的目光又回到了乐谱上。）',
  next: 'prologue20'
};
S.prologue20 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye', r: 'jiangche' }, speaker: '江澈',
  text: '林夏——！这里这里！\n我跟你介绍，这位就是我说的社长，陆星野。',
  next: 'prologue21'
};
S.prologue21 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye', r: 'jiangche' }, speaker: '陆星野',
  text: '……我们见过。\n（星野的视线扫过我，又移开了。）',
  next: 'prologue22'
};
S.prologue22 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye', r: 'jiangche' }, speaker: '江澈',
  text: '所以，林夏要加入天文社吗？\n下个月就是流星观测祭，正好缺人手！',
  next: 'c4'
};
S.c4 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye', r: 'jiangche' }, speaker: '选择',
  text: '你的回答是——',
  choices: [
    { text: '「我加入！请多指教！」', to: 'common1', aff: { xingye: 1, jiangche: 1 } },
    { text: '「让我先考虑一下……」', to: 'common1', aff: {} },
  ]
};

// ============ 共同线 ============
S.common1 = {
  bg: 'bg-classroom.png', chars: {}, speaker: '旁白',
  text: '就这样，我成为了天文社的一员。\n流星观测祭的筹备，正式开始了。',
  next: 'common2'
};
S.common2 = {
  bg: 'bg-classroom.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '林夏，观测祭的传单拜托你啦！\n我去借投影仪，星野负责调试望远镜。',
  next: 'common3'
};
S.common3 = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '对了，忙完之后一起去咖啡厅吧？\n我知道一家很棒的店，他们的焦糖布丁一绝。',
  next: 'c5'
};
S.c5 = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '选择',
  text: '要答应江澈的邀请吗？',
  choices: [
    { text: '「当然！我很期待。」', to: 'common4a', aff: { jiangche: 3 } },
    { text: '「等忙完再说吧。」', to: 'common4b', aff: {} },
  ]
};
S.common4a = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '太好了！那说定了哦。\n（他的眼睛亮了起来。）',
  next: 'common5'
};
S.common4b = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '嗯……那我先去准备啦。\n（他稍微低下头，但还是笑着。）',
  next: 'common5'
};
S.common5 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '林夏。过来帮我扶一下望远镜。\n……对，那边。小心点。',
  next: 'common6'
};
S.common6 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '林夏',
  text: '（我靠近时，闻到他身上淡淡的薄荷味。\n他专注的样子，和平时不太一样。）',
  next: 'c6'
};
S.c6 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '选择',
  text: '要问他关于流星雨的事吗？',
  choices: [
    { text: '「流星雨……真的能看到吗？」', to: 'common6a', aff: { xingye: 3 } },
    { text: '「我需要扶稳一点吗？」', to: 'common6b', aff: {} },
  ]
};
S.common6a = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '看天气。但如果能看到——\n我会指给你看最亮的那颗。',
  next: 'common7'
};
S.common6b = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '……嗯。稳住就好。\n（他的声音很轻，像怕惊扰了什么。）',
  next: 'common7'
};
S.common7 = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '林夏',
  text: '（第二天，我去图书馆还书。\n又看到了沈砚。）',
  next: 'common8'
};
S.common8 = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……你又在找路？\n（他摘下一只耳机，看向窗外。）',
  next: 'common9'
};
S.common9 = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '林夏',
  text: '才没有！这次我是来还书的。\n（我在他旁边坐下。）',
  next: 'c7'
};
S.c7 = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '选择',
  text: '要问他在听什么音乐吗？',
  choices: [
    { text: '「你在听什么曲子？听起来很熟悉。」', to: 'common9a', aff: { shenyan: 3 } },
    { text: '「（安静地坐下，不打扰他）」', to: 'common9b', aff: {} },
  ]
};
S.common9a = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……德彪西的《月光》。\n（他顿了顿。）你想听吗？可以分你一只耳机。',
  next: 'common10'
};
S.common9b = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '旁白',
  text: '（我们没有说话。\n只有旋律在两人之间缓缓流淌。）',
  next: 'common10'
};
S.common10 = {
  bg: 'bg-classroom.png', chars: {}, speaker: '旁白',
  text: '观测祭前一周。\n我和三位少年，都在为那个夜晚做准备。',
  next: 'common11'
};
S.common11 = {
  bg: 'bg-classroom.png', chars: { c: 'xingye', r: 'jiangche', l: 'shenyan' }, speaker: '江澈',
  text: '好——！所有准备都就绪了！\n观测祭那天，大家都要来哦！',
  next: 'common12'
};
S.common12 = {
  bg: 'bg-classroom.png', chars: { c: 'xingye', r: 'jiangche', l: 'shenyan' }, speaker: '陆星野',
  text: '……别太吵。望远镜很精密。',
  next: 'common13'
};
S.common13 = {
  bg: 'bg-classroom.png', chars: { c: 'xingye', r: 'jiangche', l: 'shenyan' }, speaker: '沈砚',
  text: '我会带琴来。\n……如果有人想听的话。',
  next: 'common14'
};
S.common14 = {
  bg: 'bg-rooftop.png', chars: {}, speaker: '林夏',
  text: '（夜晚。观测祭终于开始了。\n天空清澈，星光璀璨。）',
  next: 'common15'
};
S.common15 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye', r: 'jiangche', l: 'shenyan' }, speaker: '江澈',
  text: '哇——好多人！林夏，要不要一起去买饮料？',
  next: 'pre_c8'
};
S.pre_c8 = {
  branch: true,
  branches: [
    { cond: s => (s.aff.xingye || 0) + (s.aff.jiangche || 0) + (s.aff.shenyan || 0) === 0, to: 'end_lonely' },
    { cond: () => true, to: 'c8' },
  ]
};
S.c8 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye', r: 'jiangche', l: 'shenyan' }, speaker: '选择',
  text: '观测祭开始了。你要去哪里？',
  choices: [
    { text: '「和星野一起调试望远镜。」', to: 'route_xingye_1', aff: { xingye: 3 } },
    { text: '「和江澈去买饮料。」', to: 'route_jiangche_1', aff: { jiangche: 3 } },
    { text: '「去找沈砚，听他拉琴。」', to: 'route_shenyan_1', aff: { shenyan: 3 } },
  ]
};

// ============ 陆星野线 ============
S.route_xingye_1 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '你来了。帮我看着显示屏，有异常数据就叫我。',
  next: 'route_xingye_2'
};
S.route_xingye_2 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '林夏',
  text: '（我盯着屏幕，余光却总是飘向他。\n他调整镜头时，刘海垂落的样子……）',
  next: 'route_xingye_3'
};
S.route_xingye_3 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '……数据稳了。\n（他忽然凑近，指着屏幕的一角。）这里有东西。',
  next: 'route_xingye_4'
};
S.route_xingye_4 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '林夏',
  text: '是……流星！好漂亮！',
  next: 'route_xingye_5'
};
S.route_xingye_5 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '嗯。许个愿吧。\n（他的声音意外地温柔。）',
  next: 'c_x1'
};
S.c_x1 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '选择',
  text: '（流星划过的瞬间——）',
  choices: [
    { text: '「希望……能一直和你一起看星星。」', to: 'route_xingye_6a', aff: { xingye: 4 } },
    { text: '「希望观测祭成功。」', to: 'route_xingye_6b', aff: { xingye: 1 } },
  ]
};
S.route_xingye_6a = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '……\n（他沉默了几秒，耳尖微微泛红。）\n那种愿望……太奢侈了。',
  next: 'route_xingye_7'
};
S.route_xingye_6b = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '……嗯。已经成功了。\n（他淡淡地说，嘴角却有一丝笑意。）',
  next: 'route_xingye_7'
};
S.route_xingye_7 = {
  bg: 'bg-festival.png', chars: { c: 'xingye' }, speaker: '旁白',
  text: '观测祭的尾声。人群渐渐散去，天台上只剩下我们两个。',
  next: 'c_x2'
};
S.c_x2 = {
  bg: 'bg-festival.png', chars: { c: 'xingye' }, speaker: '选择',
  text: '星野说：「我有话想对你说。」',
  choices: [
    { text: '「……我在听。」', to: 'route_xingye_8a', aff: { xingye: 3 } },
    { text: '「先不说这个，今晚辛苦了。」', to: 'route_xingye_8b', aff: {} },
  ]
};
S.route_xingye_8a = {
  bg: 'bg-festival.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '……我很少对人说起这些。\n但和你一起看星星的时候，总觉得……天空变近了。',
  next: 'route_xingye_final'
};
S.route_xingye_8b = {
  bg: 'bg-festival.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '……也是。\n（他把话咽了回去，转身收拾器材。）',
  next: 'route_xingye_final'
};
S.route_xingye_final = {
  bg: 'bg-festival.png', chars: {}, speaker: '旁白',
  text: '（一个月的相处，如同流星般短暂而绚烂。\n这个故事，会走向哪个结局呢？）',
  next: 'branch_xingye'
};
S.branch_xingye = {
  branch: true,
  branches: [
    { cond: s => s.aff.xingye >= 13, to: 'end_xingye_good' },
    { cond: s => s.aff.xingye >= 8, to: 'end_xingye_normal' },
    { cond: () => true, to: 'end_friend' },
  ]
};
S.end_xingye_good = {
  bg: 'bg-festival.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '……林夏。\n（他第一次叫我的名字。）\n明年的流星雨，也一起看吧。就我们两个。',
  next: 'e_xg2'
};
S.e_xg2 = {
  bg: 'bg-festival.png', chars: { c: 'xingye' }, speaker: '林夏',
  text: '（我用力点头。\n夜空中的星星，好像比刚才更亮了。）',
  end: 'xingye_good'
};
S.end_xingye_normal = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye' }, speaker: '陆星野',
  text: '观测祭辛苦了。\n……以后也请多来天文社。\n（他微笑了一下——那是我第一次看见他的笑容。）',
  end: 'xingye_normal'
};

// ============ 江澈线 ============
S.route_jiangche_1 = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '林夏！饮料买好了，给你——焦糖拿铁，多加一份奶泡，对吧？',
  next: 'route_jiangche_2'
};
S.route_jiangche_2 = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '林夏',
  text: '诶？你怎么知道我的口味？\n（我接过杯子，指尖不经意碰到他的手。）',
  next: 'route_jiangche_3'
};
S.route_jiangche_3 = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '因为……我们小学是同学呀。\n你那时候总买这个。',
  next: 'route_jiangche_4'
};
S.route_jiangche_4 = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '林夏',
  text: '（小学……我完全不记得了。\n但他记得关于我的这么多事。）',
  next: 'c_j1'
};
S.c_j1 = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '选择',
  text: '要告诉他我的感受吗？',
  choices: [
    { text: '「谢谢你……一直记得我。」', to: 'route_jiangche_5a', aff: { jiangche: 4 } },
    { text: '「哈哈，是吗？我都忘了。」', to: 'route_jiangche_5b', aff: { jiangche: 1 } },
  ]
};
S.route_jiangche_5a = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '……被你这么一说，我有点不好意思了。\n（他挠了挠头，笑得灿烂。）',
  next: 'route_jiangche_6'
};
S.route_jiangche_5b = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '嗯……没关系，重要的是现在嘛。\n（他的笑容稍稍停顿了一瞬。）',
  next: 'route_jiangche_6'
};
S.route_jiangche_6 = {
  bg: 'bg-festival.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '看！流星雨要开始了！\n（他拉起我的手，跑向天台边缘。）',
  next: 'route_jiangche_7'
};
S.route_jiangche_7 = {
  bg: 'bg-festival.png', chars: { r: 'jiangche' }, speaker: '旁白',
  text: '（一颗颗流星划过夜空。\n他的手心温热，让我心跳加速。）',
  next: 'c_j2'
};
S.c_j2 = {
  bg: 'bg-festival.png', chars: { r: 'jiangche' }, speaker: '选择',
  text: '（要牵紧他的手吗？）',
  choices: [
    { text: '「（轻轻回握住他）」', to: 'route_jiangche_8a', aff: { jiangche: 4 } },
    { text: '「（假装看星星，抽开手）」', to: 'route_jiangche_8b', aff: {} },
  ]
};
S.route_jiangche_8a = {
  bg: 'bg-festival.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '……\n（他愣了一下，然后握得更紧了些。）\n林夏，这次……别再消失了。',
  next: 'route_jiangche_final'
};
S.route_jiangche_8b = {
  bg: 'bg-festival.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '……嗯。\n（他松开了手，眼神有些落寞。）',
  next: 'route_jiangche_final'
};
S.route_jiangche_final = {
  bg: 'bg-festival.png', chars: {}, speaker: '旁白',
  text: '（童年记忆的碎片，在这个夜晚重新拼合。\n这个故事的结局是——）',
  next: 'branch_jiangche'
};
S.branch_jiangche = {
  branch: true,
  branches: [
    { cond: s => s.aff.jiangche >= 13, to: 'end_jiangche_good' },
    { cond: s => s.aff.jiangche >= 8, to: 'end_jiangche_normal' },
    { cond: () => true, to: 'end_friend' },
  ]
};
S.end_jiangche_good = {
  bg: 'bg-festival.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '林夏。\n其实我从很早以前就喜欢你了。\n这次，我不会再放开你的手。',
  next: 'e_jg2'
};
S.e_jg2 = {
  bg: 'bg-festival.png', chars: { r: 'jiangche' }, speaker: '林夏',
  text: '（月光下，他的笑容和记忆中重叠。\n我踮起脚，轻轻抱住了他。）',
  end: 'jiangche_good'
};
S.end_jiangche_normal = {
  bg: 'bg-cafe.png', chars: { r: 'jiangche' }, speaker: '江澈',
  text: '下次也一起去咖啡厅吧！\n我请客。\n（他笑得像个孩子。）',
  end: 'jiangche_normal'
};

// ============ 沈砚线 ============
S.route_shenyan_1 = {
  bg: 'bg-rooftop.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……你来了。\n（他坐在天台角落，膝上放着一把小提琴。）',
  next: 'route_shenyan_2'
};
S.route_shenyan_2 = {
  bg: 'bg-rooftop.png', chars: { l: 'shenyan' }, speaker: '林夏',
  text: '你真的把琴带来了……\n可以演奏吗？',
  next: 'route_shenyan_3'
};
S.route_shenyan_3 = {
  bg: 'bg-rooftop.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……嗯。\n（琴声响起。是那首《月光》。\n在星空与琴声之间，我仿佛听到了某种频率。）',
  next: 'route_shenyan_4'
};
S.route_shenyan_4 = {
  bg: 'bg-rooftop.png', chars: {}, speaker: '旁白',
  text: '（旋律像月光一样流淌。\n周围的喧闹远去，只剩下我和他。）',
  next: 'c_s1'
};
S.c_s1 = {
  bg: 'bg-rooftop.png', chars: { l: 'shenyan' }, speaker: '选择',
  text: '（一曲终了。你要说什么？）',
  choices: [
    { text: '「……真好听。我第一次听懂这首曲子。」', to: 'route_shenyan_5a', aff: { shenyan: 4 } },
    { text: '「你拉得真好。」', to: 'route_shenyan_5b', aff: { shenyan: 1 } },
  ]
};
S.route_shenyan_5a = {
  bg: 'bg-rooftop.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……是吗。\n（他轻轻放下琴。）\n那这首曲子，从今天起也属于你了。',
  next: 'route_shenyan_6'
};
S.route_shenyan_5b = {
  bg: 'bg-rooftop.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……谢谢。\n（他低下头，整理着琴弦。）',
  next: 'route_shenyan_6'
};
S.route_shenyan_6 = {
  bg: 'bg-festival.png', chars: { l: 'shenyan' }, speaker: '旁白',
  text: '（观测祭接近尾声。\n沈砚收好琴，望向夜空。）',
  next: 'route_shenyan_7'
};
S.route_shenyan_7 = {
  bg: 'bg-festival.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……我要转学了。\n下周。',
  next: 'route_shenyan_8'
};
S.route_shenyan_8 = {
  bg: 'bg-festival.png', chars: { l: 'shenyan' }, speaker: '林夏',
  text: '诶……？\n（突然的消息让我一时说不出话。）',
  next: 'c_s2'
};
S.c_s2 = {
  bg: 'bg-festival.png', chars: { l: 'shenyan' }, speaker: '选择',
  text: '（要怎么做？）',
  choices: [
    { text: '「……我会记住你的琴声。」', to: 'route_shenyan_9a', aff: { shenyan: 4 } },
    { text: '「太可惜了……以后还能见面吗？」', to: 'route_shenyan_9b', aff: { shenyan: 2 } },
  ]
};
S.route_shenyan_9a = {
  bg: 'bg-festival.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……嗯。\n（他从口袋里拿出一个小小的音符吊坠。）\n这个，送给你。',
  next: 'route_shenyan_final'
};
S.route_shenyan_9b = {
  bg: 'bg-festival.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……也许吧。\n（他望向远方，没有回答。）',
  next: 'route_shenyan_final'
};
S.route_shenyan_final = {
  bg: 'bg-festival.png', chars: {}, speaker: '旁白',
  text: '（有些相遇注定短暂。\n但留下的回响，会持续很久很久。）',
  next: 'branch_shenyan'
};
S.branch_shenyan = {
  branch: true,
  branches: [
    { cond: s => s.aff.shenyan >= 13, to: 'end_shenyan_good' },
    { cond: s => s.aff.shenyan >= 8, to: 'end_shenyan_normal' },
    { cond: () => true, to: 'end_friend' },
  ]
};
S.end_shenyan_good = {
  bg: 'bg-festival.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '如果……一年后的今天，我们还能在这里相遇。\n我会再为你拉一次这首曲子。',
  next: 'e_sg2'
};
S.e_sg2 = {
  bg: 'bg-festival.png', chars: { l: 'shenyan' }, speaker: '林夏',
  text: '（我紧紧握住吊坠。\n即使隔着遥远的距离，我们的频率依然相连。）',
  end: 'shenyan_good'
};
S.end_shenyan_normal = {
  bg: 'bg-library.png', chars: { l: 'shenyan' }, speaker: '沈砚',
  text: '……再见。\n（他轻轻挥手，消失在走廊尽头。）',
  end: 'shenyan_normal'
};

// ============ 其他结局 ============
S.end_friend = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye', r: 'jiangche', l: 'shenyan' }, speaker: '旁白',
  text: '（观测祭圆满结束。\n我们三个人，还有我——成为了最好的朋友。）',
  next: 'e_f2'
};
S.e_f2 = {
  bg: 'bg-rooftop.png', chars: { c: 'xingye', r: 'jiangche', l: 'shenyan' }, speaker: '江澈',
  text: '明年也要一起哦！说定了！',
  end: 'friend'
};
S.end_lonely = {
  bg: 'bg-festival.png', chars: {}, speaker: '旁白',
  text: '（那晚的流星雨很美。\n但我独自一人看着它，心里有些空落落的。）',
  end: 'lonely'
};

// ============ 结局信息 ============
const ENDINGS = {
  xingye_good: { title: '与你共看的流星', char: 'xingye', desc: '星空见证了我们彼此靠近的心。', color: '#5FC8F2' },
  xingye_normal: { title: '观测祭的约定', char: 'xingye', desc: '一张照片，一句约定，一段开始的可能。', color: '#5FC8F2' },
  jiangche_good: { title: '夏日的温度', char: 'jiangche', desc: '原来你一直都在，只是我才发现。', color: '#F2B48A' },
  jiangche_normal: { title: '焦糖拿铁的味道', char: 'jiangche', desc: '有些温柔，藏在每一杯甜品里。', color: '#F2B48A' },
  shenyan_good: { title: '跨越距离的频率', char: 'shenyan', desc: '即使分离，同一片星空下我们依然相连。', color: '#B8A0E8' },
  shenyan_normal: { title: '月光下的告别', char: 'shenyan', desc: '有些旋律，只适合留在回忆里。', color: '#B8A0E8' },
  friend: { title: '永远的天文社', char: null, desc: '比恋人更早到来的，是这三个珍贵的朋友。', color: '#F3C969' },
  lonely: { title: '一个人的观测', char: null, desc: '星星很美，但下次——要邀请谁呢？', color: '#9AA8B8' },
};

window.STORY = S;
window.ENDINGS = ENDINGS;
