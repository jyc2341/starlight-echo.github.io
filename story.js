/* 星屑回响 — 剧情脚本（扩充版：一周共同线 + 三条加长角色线 + 11 结局） */

const S = {};

// ==================== 序章：相遇 ====================
S.prologue1 = { bg:'bg-title.png', chars:{}, speaker:'旁白',
  text:'九月的风还带着夏天的尾巴。\n我——转学到星汐学园的第一天，就迷路了。', next:'prologue2' };
S.prologue2 = { bg:'bg-rooftop.png', chars:{}, speaker:'林夏',
  text:'……这里就是天台？\n明明想找的是教务处，结果一路爬到了顶楼。', next:'prologue3' };
S.prologue3 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'？？？',
  text:'喂。这里是天台，不是你的教室。', next:'prologue4' };
S.prologue4 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'林夏',
  text:'啊、对不起！我是新来的转学生，请问教务处怎么走……', next:'prologue5' };
S.prologue5 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……下楼，左转，走廊尽头。\n不过教务处现在没人，全体老师都在社团楼。', next:'prologue6' };
S.prologue6 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'我是陆星野，天文社社长。\n如果没地方去，可以来社团楼三楼。', next:'prologue7' };
S.prologue7 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'林夏',
  text:'……谢、谢谢。\n（好冷淡的人……可是他看天空的眼神，好像在看着什么很重要的东西。）', next:'c1' };
S.c1 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'选择', text:'你要对陆星野说什么？', choices:[
  {text:'「你刚刚在看星星吗？」',to:'prologue8a',aff:{xingye:2}},
  {text:'「谢了！我这就去找老师！」',to:'prologue8b',aff:{}} ]};
S.prologue8a = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……嗯。今晚有英仙座流星雨。\n天文社会通宵观测。有兴趣的话——自己来。', next:'prologue9' };
S.prologue8b = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……嗯。\n（他转过身，又望向天空，好像我的存在已经消失了。）', next:'prologue9' };
S.prologue9 = { bg:'bg-classroom.png', chars:{}, speaker:'林夏',
  text:'（结果，我还是没找到教务处。\n是同班的江澈同学把我带过去的。）', next:'prologue10' };
S.prologue10 = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'林夏！好久不见——不对，我们第一次见吧！\n我叫江澈，是你的同桌。请多指教啦！', next:'prologue11' };
S.prologue11 = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'林夏',
  text:'（江澈……笑起来眼睛弯弯的，让人觉得安心。）', next:'prologue12' };
S.prologue12 = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'对了，你听说过吗？天文社最近在筹备流星观测祭。\n据说往年都会发生一些……不可思议的事。', next:'c2' };
S.c2 = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'选择', text:'「不可思议的事」是指？', choices:[
  {text:'「听起来好有趣！我也想参加！」',to:'prologue13a',aff:{jiangche:2}},
  {text:'「……不会是闹鬼吧？」',to:'prologue13b',aff:{}} ]};
S.prologue13a = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'哈哈，我就知道你会这么说！\n放学后我带你去社团楼吧，顺路熟悉一下校园。', next:'prologue14' };
S.prologue13b = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'诶——别说得那么吓人啦！\n总之，放学后我带你去社团楼看看吧。', next:'prologue14' };
S.prologue14 = { bg:'bg-library.png', chars:{}, speaker:'林夏',
  text:'（放学后，我按江澈说的去了社团楼。\n经过图书馆时——）', next:'prologue15' };
S.prologue15 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'？？？',
  text:'……站在那里的人，是在找什么吗？', next:'prologue16' };
S.prologue16 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'啊！抱歉，我在找天文社……\n（窗边坐着一位银紫色头发的少年，戴着耳机，膝上放着乐谱。）', next:'prologue17' };
S.prologue17 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'天文社在三楼。\n……不过今天社长不在，他在天台。', next:'prologue18' };
S.prologue18 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'你怎么知道？……啊，刚才我在天台见过他，原来如此。', next:'c3' };
S.c3 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'选择', text:'要问他的名字吗？', choices:[
  {text:'「你也是天文社的吗？我叫林夏。」',to:'prologue19a',aff:{shenyan:2}},
  {text:'「谢谢你，打扰了。」',to:'prologue19b',aff:{}} ]};
S.prologue19a = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……沈砚。不算社员，只是常来这里。\n（他重新戴上耳机，却又抬眼看了一下。）', next:'prologue20' };
S.prologue19b = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……不客气。\n（他的目光又回到了乐谱上。）', next:'prologue20' };
S.prologue20 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'江澈',
  text:'林夏——！这里这里！\n我跟你介绍，这位就是我说的社长，陆星野。', next:'prologue21' };
S.prologue21 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'陆星野',
  text:'……我们见过。\n（星野的视线扫过我，又移开了。）', next:'prologue22' };
S.prologue22 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'江澈',
  text:'所以，林夏要加入天文社吗？\n下个月就是流星观测祭，正好缺人手！', next:'c4' };
S.c4 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'选择', text:'你的回答是——', choices:[
  {text:'「我加入！请多指教！」',to:'day1_1',aff:{xingye:1,jiangche:1}},
  {text:'「让我先考虑一下……」',to:'day1_1',aff:{}} ]};

// ==================== 共同线：一周日常 ====================
S.day1_1 = { bg:'bg-classroom.png', chars:{}, speaker:'旁白',
  text:'【第一周 · 星期一】\n就这样，我成为了天文社的一员。', next:'day1_2' };
S.day1_2 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'陆星野',
  text:'社团规矩很简单：望远镜不许乱碰，观测记录当天交。\n……还有，别在观测时聊天。', next:'day1_3' };
S.day1_3 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'江澈',
  text:'星野你别吓人啦！\n（他悄悄凑到我耳边）他其实人很好的，就是嘴硬。', next:'day1_4' };
S.day1_4 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野', text:'……我听见了。', next:'day1_5' };
S.day1_5 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'林夏',
  text:'（两个人拌嘴的样子，意外地有意思。\n这就是我即将度过一年的地方吗……）', next:'c_d1' };
S.c_d1 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'选择', text:'第一项工作，你选哪个？', choices:[
  {text:'「我来帮星野整理观测记录。」',to:'day1_6a',aff:{xingye:3}},
  {text:'「我跟江澈去发观测祭传单。」',to:'day1_6b',aff:{jiangche:3}} ]};
S.day1_6a = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……这些是按日期排的，别弄乱。\n（他递给我一沓记录，指尖不经意碰到一起。）\n……小心点。', next:'day1_7' };
S.day1_6b = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'好——！我们一人一半，发完去吃冰棒！\n（他笑得灿烂，阳光落在他肩上。）', next:'day1_7' };
S.day1_7 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'（忙碌了一整天，我绕路去图书馆还书。\n沈砚还在那个靠窗的位置。）', next:'day1_8' };
S.day1_8 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……第一天就累成这样？\n（他摘下一只耳机，朝我这边推了推。）要听一会儿吗？', next:'c_d1b' };
S.c_d1b = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'选择', text:'要接过耳机吗？', choices:[
  {text:'「（接过耳机，坐在他身边）」',to:'day1_9a',aff:{shenyan:3}},
  {text:'「下次吧，我还要回家。」',to:'day1_9b',aff:{}} ]};
S.day1_9a = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'旁白',
  text:'（旋律流淌进耳朵。夕阳把图书馆染成蜜色。\n我们谁都没有说话，但这一刻并不尴尬。）', next:'day2_1' };
S.day1_9b = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……嗯。路上小心。\n（他的视线重新落回乐谱。）', next:'day2_1' };

S.day2_1 = { bg:'bg-classroom.png', chars:{}, speaker:'旁白',
  text:'【星期二】\n观测祭还有六天。今天的社团活动是调试望远镜。', next:'day2_2' };
S.day2_2 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'林夏，过来帮我扶一下镜筒。\n……对，那边。小心点，这台比全校的学费还贵。', next:'day2_3' };
S.day2_3 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'林夏',
  text:'（我靠近时，闻到他身上淡淡的薄荷味。\n他专注的样子，和平时判若两人。）', next:'c_d2' };
S.c_d2 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'选择', text:'要问他关于流星雨的事吗？', choices:[
  {text:'「流星雨……真的能看到吗？」',to:'day2_4a',aff:{xingye:3}},
  {text:'「我需要扶得更稳一点吗？」',to:'day2_4b',aff:{}} ]};
S.day2_4a = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'看天气。但如果能看到——\n我会指给你看最亮的那颗。', next:'day2_5' };
S.day2_4b = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……嗯，稳住就好。\n（他的声音很轻，像是怕惊扰了什么。）', next:'day2_5' };
S.day2_5 = { bg:'bg-rooftop.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'哇——望远镜好厉害！林夏，你看到了吗？\n（他凑过来，下巴几乎抵在我肩上。）', next:'day2_6' };
S.day2_6 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'陆星野',
  text:'……离远点，镜筒会晃。', next:'day2_7' };
S.day2_7 = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'辛苦啦！我请客，焦糖布丁要不要？\n（他从围裙口袋里掏出两张优惠券。）', next:'c_d2b' };
S.c_d2b = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'选择', text:'要答应江澈吗？', choices:[
  {text:'「当然！我要两份！」',to:'day2_8a',aff:{jiangche:3}},
  {text:'「今天就算了，下次吧。」',to:'day2_8b',aff:{}} ]};
S.day2_8a = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'哈哈，好！\n（他跑向柜台，背影轻快得像要飞起来。）', next:'day3_1' };
S.day2_8b = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'……好吧。\n（他把优惠券收回口袋，笑意淡了一点。）', next:'day3_1' };

S.day3_1 = { bg:'bg-classroom.png', chars:{}, speaker:'旁白',
  text:'【星期三】\n午休铃响，教室里一下子热闹起来。', next:'day3_2' };
S.day3_2 = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'林夏——！吃午饭吗？我带了双份的蛋包饭！\n（他献宝似的举起便当盒。）', next:'day3_3' };
S.day3_3 = { bg:'bg-classroom.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……社团活动前的半小时，别吃太撑。', next:'day3_4' };
S.day3_4 = { bg:'bg-classroom.png', chars:{c:'xingye',r:'jiangche'}, speaker:'江澈',
  text:'星野你别扫兴嘛！来，林夏，张嘴——', next:'c_d3' };
S.c_d3 = { bg:'bg-classroom.png', chars:{c:'xingye',r:'jiangche'}, speaker:'选择', text:'（江澈把勺子递到了我嘴边。）', choices:[
  {text:'「（自然地咬下那口蛋包饭）」',to:'day3_5a',aff:{jiangche:4}},
  {text:'「（红着脸拿过便当盒）我自己来……」',to:'day3_5b',aff:{jiangche:2}},
  {text:'「星野说得对，我等下再吃。」',to:'day3_5c',aff:{xingye:2}} ]};
S.day3_5a = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'……！\n（他愣了两秒，整张脸都红了。）好吃吗？好吃吧！', next:'day3_6' };
S.day3_5b = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'诶，你脸红了？\n（他笑得眼睛弯成月牙，没有再逼我。）', next:'day3_6' };
S.day3_5c = { bg:'bg-classroom.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……嗯。\n（他微微点头，视线却停留在我脸上多了一秒。）', next:'day3_6' };
S.day3_6 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'旁白',
  text:'（下午的自习课。我在图书馆找到了一份旧的观测资料。）', next:'day3_7' };
S.day3_7 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'那份资料……是十年前的。\n观测祭的第一届，就是那一年。', next:'day3_8' };
S.day3_8 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'（他翻到最后一页，上面画着一颗歪歪扭扭的星星。）\n……有人在上面写了字。', next:'c_d3b' };
S.c_d3b = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'选择', text:'要看那行字吗？', choices:[
  {text:'「「希望有人能一直看下去。」……好温柔。」',to:'day3_9a',aff:{shenyan:3}},
  {text:'「（安静地合上资料）」',to:'day3_9b',aff:{}} ]};
S.day3_9a = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……嗯。\n（他轻轻合上书，指尖停在封面。）\n你也会一直看下去吗？', next:'day4_1' };
S.day3_9b = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'旁白',
  text:'（沈砚没有再说话。\n窗外的光慢慢移过桌面，像时间的形状。）', next:'day4_1' };

S.day4_1 = { bg:'bg-classroom.png', chars:{}, speaker:'旁白',
  text:'【星期四】\n放学时，天空突然下起了倾盆大雨。', next:'day4_2' };
S.day4_2 = { bg:'bg-classroom.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'糟了，我没带伞——林夏，你呢？', next:'day4_3' };
S.day4_3 = { bg:'bg-classroom.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……我有一把。\n（他把伞柄递过来，却没有松手。）', next:'day4_4' };
S.day4_4 = { bg:'bg-classroom.png', chars:{c:'xingye',r:'jiangche'}, speaker:'林夏',
  text:'（两把伞，三个人。\n谁都没有先开口，雨声填满了沉默。）', next:'c_d4' };
S.c_d4 = { bg:'bg-classroom.png', chars:{c:'xingye',r:'jiangche'}, speaker:'选择', text:'你要怎么做？', choices:[
  {text:'「星野，我们一把伞吧。」',to:'day4_5a',aff:{xingye:4}},
  {text:'「江澈，一起走！」',to:'day4_5b',aff:{jiangche:4}} ]};
S.day4_5a = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'旁白',
  text:'（伞不大，我们肩膀紧贴着。\n雨水打湿了他的校服袖口，他却把伞往我这边倾了倾。）', next:'day4_6a' };
S.day4_6a = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'林夏', text:'……你淋湿了。', next:'day4_7a' };
S.day4_7a = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……没关系。\n（他的声音很低，雨声里几乎听不清。）\n别感冒了。', next:'day5_1' };
S.day4_5b = { bg:'bg-rooftop.png', chars:{r:'jiangche'}, speaker:'旁白',
  text:'（江澈的伞很新，他一路把伞往我这边歪，自己的后背全湿了。）', next:'day4_6b' };
S.day4_6b = { bg:'bg-rooftop.png', chars:{r:'jiangche'}, speaker:'林夏', text:'……你都湿透了！', next:'day4_7b' };
S.day4_7b = { bg:'bg-rooftop.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'没事！我身体好着呢！\n（他甩了甩头发，水珠溅到我的鼻尖上。）', next:'day5_1' };

S.day5_1 = { bg:'bg-classroom.png', chars:{}, speaker:'旁白',
  text:'【星期五】\n观测祭只剩两天。传单发完了，望远镜也调试完毕。', next:'day5_2' };
S.day5_2 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'（我拿着还书卡走到图书馆深处。\n沈砚今天没有戴耳机，面前摊着一份乐谱。）', next:'day5_3' };
S.day5_3 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……你来了。\n（他抬起头，眼神比平时柔和。）\n观测祭，我会去。', next:'day5_4' };
S.day5_4 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'真的吗？太好了——\n（我差点叫出声，赶紧捂住嘴。）', next:'day5_5' };
S.day5_5 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……因为有人在等我。\n（他说完这句话，就低头去整理乐谱了。）', next:'c_d5' };
S.c_d5 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'选择', text:'（心跳突然快了一拍。）', choices:[
  {text:'「……那个人，是我吗？」',to:'day5_6a',aff:{shenyan:4}},
  {text:'「（假装没听懂）那就太好了。」',to:'day5_6b',aff:{shenyan:1}} ]};
S.day5_6a = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……\n（他的耳尖红了，却没有否认。）\n你很快就会知道。', next:'day6_1' };
S.day5_6b = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……嗯。\n（他轻轻叹了口气，像是松了口气又像是失落。）', next:'day6_1' };

S.day6_1 = { bg:'bg-rooftop.png', chars:{}, speaker:'旁白',
  text:'【星期六 · 观测祭前夜】\n夕阳把天台染成橘红色。最后的准备工作在傍晚完成。', next:'day6_2' };
S.day6_2 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'江澈',
  text:'好——！全部就绪！\n明晚一定会是很棒的夜晚！', next:'day6_3' };
S.day6_3 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche'}, speaker:'陆星野',
  text:'……天气预测晴朗。\n（他难得地没有挑刺。）', next:'day6_4' };
S.day6_4 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche',l:'shenyan'}, speaker:'旁白',
  text:'（沈砚抱着小提琴来了，安静地站在角落。\n四个人并肩看着夕阳，谁都没有说话。）', next:'day6_5' };
S.day6_5 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche',l:'shenyan'}, speaker:'林夏',
  text:'（这一周发生的事，一幕幕从脑海里闪过。\n从迷路的天台，到现在的这里。）', next:'c_d6' };
S.c_d6 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche',l:'shenyan'}, speaker:'选择', text:'明天，你想和谁一起？', choices:[
  {text:'「星野，我想看你指给我看的那颗流星。」',to:'festival1',aff:{xingye:3}},
  {text:'「江澈，我想和你一起买饮料。」',to:'festival1',aff:{jiangche:3}},
  {text:'「沈砚，我会去听你的琴声。」',to:'festival1',aff:{shenyan:3}} ]};
S.festival1 = { bg:'bg-rooftop.png', chars:{}, speaker:'旁白',
  text:'【星期日 · 流星观测祭】\n天空清澈，星光璀璨。天台上挤满了人。', next:'festival2' };
S.festival2 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche',l:'shenyan'}, speaker:'江澈',
  text:'哇——好多人！林夏，要不要一起去买饮料？', next:'festival3' };
S.festival3 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche',l:'shenyan'}, speaker:'陆星野',
  text:'……人太多了。观测数据会受干扰。', next:'festival4' };
S.festival4 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche',l:'shenyan'}, speaker:'沈砚',
  text:'……我会找安静的角落。', next:'festival5' };
S.festival5 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche',l:'shenyan'}, speaker:'林夏',
  text:'（三个人的声音重叠在一起。\n这一刻，我知道——我必须做出选择。）', next:'pre_route' };
S.pre_route = { branch:true, branches:[
  {cond:s => (s.aff.xingye||0)+(s.aff.jiangche||0)+(s.aff.shenyan||0) === 0, to:'end_lonely'},
  {cond:() => true, to:'c_route'} ]};
S.c_route = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche',l:'shenyan'}, speaker:'选择', text:'观测祭开始了。你要去哪里？', choices:[
  {text:'「和星野一起守着望远镜。」',to:'xing1',aff:{xingye:3}},
  {text:'「和江澈去买饮料。」',to:'jiang1',aff:{jiangche:3}},
  {text:'「去找沈砚，听他拉琴。」',to:'shen1',aff:{shenyan:3}} ]};

// ==================== 陆星野线 ====================
S.xing1 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'你来了。帮我看着显示屏，有异常数据就叫我。', next:'xing2' };
S.xing2 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'林夏',
  text:'（我盯着屏幕，余光却总是飘向他。\n他调整镜头时，刘海垂落的样子……）', next:'xing3' };
S.xing3 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……数据稳了。\n（他忽然凑近，指着屏幕的一角。）这里有东西。', next:'xing4' };
S.xing4 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'林夏', text:'是……流星！好漂亮！', next:'xing5' };
S.xing5 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'嗯。许个愿吧。\n（他的声音意外地温柔。）', next:'c_x1' };
S.c_x1 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'选择', text:'（流星划过的瞬间——）', choices:[
  {text:'「希望……能一直和你一起看星星。」',to:'xing6a',aff:{xingye:4}},
  {text:'「希望观测祭成功。」',to:'xing6b',aff:{xingye:1}} ]};
S.xing6a = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……\n（他沉默了几秒，耳尖微微泛红。）\n那种愿望……太奢侈了。', next:'xing7' };
S.xing6b = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……嗯。已经成功了。\n（他淡淡地说，嘴角却有一丝笑意。）', next:'xing7' };
S.xing7 = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……跟我来。\n（他忽然拉住我的手腕，带我走向天台另一侧的小门。）', next:'xing8' };
S.xing8 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'林夏',
  text:'这里是……？\n（门后是一间小小的天文台，圆顶的玻璃窗外满天星辰。）', next:'xing9' };
S.xing9 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'我的秘密基地。\n只有我知道这里。', next:'xing10' };
S.xing10 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'林夏',
  text:'（他注视着我的眼睛，像是在确认什么。）', next:'c_x2' };
S.c_x2 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'选择', text:'（要问他为什么带我来这里吗？）', choices:[
  {text:'「为什么带我来？」',to:'xing11a',aff:{xingye:4}},
  {text:'「（安静地站在他身边）」',to:'xing11b',aff:{xingye:2}} ]};
S.xing11a = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……因为想让你看到。\n这个我最喜欢的地方。', next:'xing12' };
S.xing11b = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'旁白',
  text:'（他没有说话，只是肩膀轻轻碰到了我。\n那一刻，我听见了自己的心跳。）', next:'xing12' };
S.xing12 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……我小时候，父亲总带我来看星星。\n后来他不在了，星星就成了唯一不会消失的东西。', next:'xing13' };
S.xing13 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'林夏',
  text:'（他的声音很平静，却让我胸口发紧。）', next:'xing14' };
S.xing14 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……直到今天。\n（他低下头，看着我。）\n出现了比星星更亮的东西。', next:'c_x3' };
S.c_x3 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'选择', text:'（他说的是……我吗？）', choices:[
  {text:'「（轻轻握住他的手）」',to:'xing15a',aff:{xingye:5}},
  {text:'「……你说得太深奥了，我听不懂。」',to:'xing15b',aff:{xingye:1}} ]};
S.xing15a = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……！\n（他的手僵了一下，然后反握住了我的手，很紧。）\n别松手。', next:'xing16' };
S.xing15b = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……算了。\n（他松开视线，转身看向窗外。）', next:'xing16' };
S.xing16 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'旁白',
  text:'（不知过了多久，天台下的人群散去。\n天文台里只剩下我和他，还有满天的星星。）', next:'xing17' };
S.xing17 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……我有东西给你。\n（他从口袋里拿出一个小小的星形吊坠。）', next:'xing18' };
S.xing18 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'这是我第一颗看到的流星的纪念。\n……现在，我想把它交给你。', next:'c_x4' };
S.c_x4 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'选择', text:'（要收下吗？）', choices:[
  {text:'「（接过来，戴在脖子上）我会好好珍惜的。」',to:'xing19a',aff:{xingye:5}},
  {text:'「这么重要的东西……我收下可以吗？」',to:'xing19b',aff:{xingye:3}} ]};
S.xing19a = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……很适合你。\n（他伸出手，指尖轻轻抚过吊坠。）', next:'xing_final' };
S.xing19b = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……当然可以。\n（他把它放进我的掌心，手指微微蜷缩。）', next:'xing_final' };
S.xing_final = { bg:'bg-festival.png', chars:{}, speaker:'旁白',
  text:'（那个夜晚发生的一切，像星星一样刻在了心里。\n我们的故事，会走向哪个结局？）', next:'branch_xingye' };
S.branch_xingye = { branch:true, branches:[
  {cond:s => s.aff.xingye >= 24, to:'end_xing_true'},
  {cond:s => s.aff.xingye >= 17, to:'end_xingye_good'},
  {cond:s => s.aff.xingye >= 10, to:'end_xingye_normal'},
  {cond:() => true, to:'end_friend'} ]};
S.end_xing_true = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……林夏。\n（他第一次直呼我的名字，声音有些颤抖。）\n我喜欢你。不是作为社员，是作为——你。', next:'e_xt2' };
S.e_xt2 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'林夏',
  text:'（我踮起脚，轻轻抱住了他。\n他的心跳，和我的节奏渐渐重合。）', next:'e_xt3' };
S.e_xt3 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……明年的流星雨，也一起看吧。\n就我们两个。', end:'xingye_true' };
S.end_xingye_good = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'……谢谢你今晚来。\n（他顿了顿，握住了我的手。）\n下次，也想和你一起。', next:'e_xg2' };
S.e_xg2 = { bg:'bg-festival.png', chars:{c:'xingye'}, speaker:'林夏',
  text:'（我们并肩站在天文台的玻璃前。\n星星映在他的眼睛里，也映在我的眼睛里。）', end:'xingye_good' };
S.end_xingye_normal = { bg:'bg-rooftop.png', chars:{c:'xingye'}, speaker:'陆星野',
  text:'观测祭辛苦了。\n……以后也请多来天文社。\n（他微笑了一下——那是我第一次看见他的笑容。）', end:'xingye_normal' };

// ==================== 江澈线 ====================
S.jiang1 = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'林夏！饮料买好了，给你——焦糖拿铁，多加一份奶泡，对吧？', next:'jiang2' };
S.jiang2 = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'林夏',
  text:'诶？你怎么知道我的口味？\n（我接过杯子，指尖不经意碰到他的手。）', next:'jiang3' };
S.jiang3 = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'因为……我们小学是同学呀。\n你那时候总买这个。', next:'jiang4' };
S.jiang4 = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'林夏',
  text:'（小学……我完全不记得了。\n但他记得关于我的这么多事。）', next:'c_j1' };
S.c_j1 = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'选择', text:'要告诉他我的感受吗？', choices:[
  {text:'「谢谢你……一直记得我。」',to:'jiang5a',aff:{jiangche:4}},
  {text:'「哈哈，是吗？我都忘了。」',to:'jiang5b',aff:{jiangche:1}} ]};
S.jiang5a = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'……被你这么一说，我有点不好意思了。\n（他挠了挠头，笑得灿烂。）', next:'jiang6' };
S.jiang5b = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'嗯……没关系，重要的是现在嘛。\n（他的笑容稍稍停顿了一瞬。）', next:'jiang6' };
S.jiang6 = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'说起来……我家里人今天也在。\n要不要，去打个招呼？', next:'jiang7' };
S.jiang7 = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'林夏',
  text:'诶？！见家长？！\n（我吓得差点把咖啡洒出来。）', next:'jiang8' };
S.jiang8 = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'哈哈，开玩笑的！\n（他笑完之后，忽然认真起来。）\n……不是玩笑。', next:'c_j2' };
S.c_j2 = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'选择', text:'（他的眼神 unexpected 地认真。）', choices:[
  {text:'「……那我见。」',to:'jiang9a',aff:{jiangche:5}},
  {text:'「现在？太突然了吧……」',to:'jiang9b',aff:{jiangche:2}} ]};
S.jiang9a = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'……真的？\n（他的手握紧了杯子，指节发白。）\n好，那走吧。', next:'jiang10' };
S.jiang9b = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'……嗯，也是。\n（他笑了笑，把话咽了回去。）\n下次吧。', next:'jiang10' };
S.jiang10 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'旁白',
  text:'（夜幕降临。观测祭的高潮——流星雨开始了。）', next:'jiang11' };
S.jiang11 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'看！流星雨！\n（他拉起我的手，跑向天台边缘。）', next:'jiang12' };
S.jiang12 = { bg:'bg-festival.png', chars:{}, speaker:'旁白',
  text:'（一颗颗流星划过夜空。\n他的手心温热，让我心跳加速。）', next:'c_j3' };
S.c_j3 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'选择', text:'（要牵紧他的手吗？）', choices:[
  {text:'「（轻轻回握住他）」',to:'jiang13a',aff:{jiangche:5}},
  {text:'「（假装看星星，抽开手）」',to:'jiang13b',aff:{}} ]};
S.jiang13a = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'……\n（他愣了一下，然后握得更紧了些。）\n林夏，这次……别再消失了。', next:'jiang14' };
S.jiang13b = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'……嗯。\n（他松开了手，眼神有些落寞。）', next:'jiang14' };
S.jiang14 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'……其实，小学毕业那天，我追到你家楼下。\n你搬走之前，给了我一颗糖。', next:'jiang15' };
S.jiang15 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'那颗糖我一直留着。\n……直到高中入学典礼那天，看见你走进教室。', next:'jiang16' };
S.jiang16 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'林夏',
  text:'（我想起来了。\n那个夏天，那个哭着跑开的男孩。）', next:'c_j4' };
S.c_j4 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'选择', text:'（要告诉他我想起来了吗？）', choices:[
  {text:'「我想起来了。那个男孩……是你。」',to:'jiang17a',aff:{jiangche:5}},
  {text:'「……对不起，我还是想不起来。」',to:'jiang17b',aff:{jiangche:1}} ]};
S.jiang17a = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'……你真的想起来了？\n（他的眼眶微微发红，却笑得比星光还亮。）', next:'jiang18' };
S.jiang17b = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'……没关系。\n（他擦了擦眼角，转头看向夜空。）\n现在记得就够了。', next:'jiang18' };
S.jiang18 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'林夏。\n这次，换我追你了。', next:'jiang19' };
S.jiang19 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'林夏',
  text:'（流星划过。\n他的侧脸被星光勾勒出柔和的轮廓。）', next:'jiang_final' };
S.jiang_final = { bg:'bg-festival.png', chars:{}, speaker:'旁白',
  text:'（十年前的约定，在这个夜晚重新续上。\n这个故事，会走向哪个结局？）', next:'branch_jiangche' };
S.branch_jiangche = { branch:true, branches:[
  {cond:s => s.aff.jiangche >= 24, to:'end_jiang_true'},
  {cond:s => s.aff.jiangche >= 17, to:'end_jiangche_good'},
  {cond:s => s.aff.jiangche >= 10, to:'end_jiangche_normal'},
  {cond:() => true, to:'end_friend'} ]};
S.end_jiang_true = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'我喜欢你。从十年前那颗糖开始，一直到今天。\n（他握住我的手，放在胸口。）', next:'e_jt2' };
S.e_jt2 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'林夏',
  text:'（我抱住了他。\n他身上的温度，和记忆里的夏天一模一样。）', next:'e_jt3' };
S.e_jt3 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'以后每年的流星雨，我们都一起看。\n……说好了？', end:'jiangche_true' };
S.end_jiangche_good = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'林夏。\n其实我从很早以前就喜欢你了。\n这次，我不会再放开你的手。', next:'e_jg2' };
S.e_jg2 = { bg:'bg-festival.png', chars:{r:'jiangche'}, speaker:'林夏',
  text:'（月光下，他的笑容和记忆中重叠。\n我踮起脚，轻轻抱住了他。）', end:'jiangche_good' };
S.end_jiangche_normal = { bg:'bg-cafe.png', chars:{r:'jiangche'}, speaker:'江澈',
  text:'下次也一起去咖啡厅吧！\n我请客。\n（他笑得像个孩子。）', end:'jiangche_normal' };

// ==================== 沈砚线 ====================
S.shen1 = { bg:'bg-rooftop.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……你来了。\n（他坐在天台角落，膝上放着一把小提琴。）', next:'shen2' };
S.shen2 = { bg:'bg-rooftop.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'你真的把琴带来了……\n可以演奏吗？', next:'shen3' };
S.shen3 = { bg:'bg-rooftop.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……嗯。\n（琴声响起。是那首《月光》。\n在星空与琴声之间，我仿佛听到了某种频率。）', next:'shen4' };
S.shen4 = { bg:'bg-rooftop.png', chars:{}, speaker:'旁白',
  text:'（旋律像月光一样流淌。\n周围的喧闹远去，只剩下我和他。）', next:'c_s1' };
S.c_s1 = { bg:'bg-rooftop.png', chars:{l:'shenyan'}, speaker:'选择', text:'（一曲终了。你要说什么？）', choices:[
  {text:'「……真好听。我第一次听懂这首曲子。」',to:'shen5a',aff:{shenyan:4}},
  {text:'「你拉得真好。」',to:'shen5b',aff:{shenyan:1}} ]};
S.shen5a = { bg:'bg-rooftop.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……是吗。\n（他轻轻放下琴。）\n那这首曲子，从今天起也属于你了。', next:'shen6' };
S.shen5b = { bg:'bg-rooftop.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……谢谢。\n（他低下头，整理着琴弦。）', next:'shen6' };
S.shen6 = { bg:'bg-rooftop.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……要不要去音乐教室？\n（他站起身，提着琴盒。）我想给你看一样东西。', next:'shen7' };
S.shen7 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'（音乐教室里空无一人。\n他翻开琴盒，里面除了小提琴，还有一张泛黄的琴谱。）', next:'shen8' };
S.shen8 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'这是我母亲留下的。\n她是个钢琴家。', next:'shen9' };
S.shen9 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'我小时候学钢琴，后来……放弃了。\n（他的指尖抚过琴谱边缘。）\n因为弹得再好，也换不回她。', next:'shen10' };
S.shen10 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'（我第一次看见他露出这样的表情。\n像是很久很久都没有被人看见过。）', next:'c_s2' };
S.c_s2 = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'选择', text:'（要怎么做？）', choices:[
  {text:'「（轻轻握住他的手）不用换回来，弹给我听就好。」',to:'shen11a',aff:{shenyan:5}},
  {text:'「……你母亲一定会为你骄傲的。」',to:'shen11b',aff:{shenyan:3}} ]};
S.shen11a = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……\n（他的手微微颤抖，却没有抽开。）\n……你这个人，真是。', next:'shen12' };
S.shen11b = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……谢谢你。\n（他笑了，很浅，但确实在笑。）', next:'shen12' };
S.shen12 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'旁白',
  text:'（观测祭的尾声。我们沿着学校的围墙慢慢走着。）', next:'shen13' };
S.shen13 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……我要转学了。\n下周。', next:'shen14' };
S.shen14 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'诶……？\n（突然的消息让我一时说不出话。）', next:'shen15' };
S.shen15 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'母亲留下的琴谱……我想去完成她的心愿。\n去她曾经读书的城市。', next:'c_s3' };
S.c_s3 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'选择', text:'（要怎么做？）', choices:[
  {text:'「……我会记住你的琴声。」',to:'shen16a',aff:{shenyan:4}},
  {text:'「太可惜了……以后还能见面吗？」',to:'shen16b',aff:{shenyan:3}} ]};
S.shen16a = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……嗯。\n（他从口袋里拿出一个小小的音符吊坠。）\n这个，送给你。', next:'shen17' };
S.shen16b = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……也许吧。\n（他从口袋里拿出一个音符吊坠。）\n如果我们的频率还在的话。', next:'shen17' };
S.shen17 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'（我接过吊坠，指尖冰凉。\n他握住我的手，把它包在掌心里。）', next:'shen18' };
S.shen18 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……最后，再为你拉一次吧。\n（他举起小提琴。这一次，是为我一个人演奏。）', next:'shen19' };
S.shen19 = { bg:'bg-festival.png', chars:{}, speaker:'旁白',
  text:'（琴声在夜空中蔓延。\n这一次，我听懂了——那是对未来的期许，也是……告白。）', next:'c_s4' };
S.c_s4 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'选择', text:'（曲终。要说什么？）', choices:[
  {text:'「我会一直听着你的琴声。在哪里都会。」',to:'shen20a',aff:{shenyan:5}},
  {text:'「……路上小心。」',to:'shen20b',aff:{shenyan:2}} ]};
S.shen20a = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……\n（他轻轻放下琴，抱住了我。）\n那我们，一定还会再见。', next:'shen_final' };
S.shen20b = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……嗯。\n（他微笑着，退后了一步。）', next:'shen_final' };
S.shen_final = { bg:'bg-festival.png', chars:{}, speaker:'旁白',
  text:'（有些相遇注定短暂。\n但留下的回响，会持续很久很久。）', next:'branch_shenyan' };
S.branch_shenyan = { branch:true, branches:[
  {cond:s => s.aff.shenyan >= 24, to:'end_shen_true'},
  {cond:s => s.aff.shenyan >= 17, to:'end_shenyan_good'},
  {cond:s => s.aff.shenyan >= 10, to:'end_shenyan_normal'},
  {cond:() => true, to:'end_friend'} ]};
S.end_shen_true = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'我喜欢你。\n所以——请你等我。\n等我把母亲的曲子弹完，我会回来找你。', next:'e_st2' };
S.e_st2 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'（我点头，把吊坠握在手心。\n他的琴声，成了我心中永远不会消逝的频率。）', next:'e_st3' };
S.e_st3 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'一年后的今天，天台见。\n……说好了。', end:'shenyan_true' };
S.end_shenyan_good = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'如果……一年后的今天，我们还能在这里相遇。\n我会再为你拉一次这首曲子。', next:'e_sg2' };
S.e_sg2 = { bg:'bg-festival.png', chars:{l:'shenyan'}, speaker:'林夏',
  text:'（我紧紧握住吊坠。\n即使隔着遥远的距离，我们的频率依然相连。）', end:'shenyan_good' };
S.end_shenyan_normal = { bg:'bg-library.png', chars:{l:'shenyan'}, speaker:'沈砚',
  text:'……再见。\n（他轻轻挥手，消失在走廊尽头。）', end:'shenyan_normal' };

// ==================== 其他结局 ====================
S.end_friend = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche',l:'shenyan'}, speaker:'旁白',
  text:'（观测祭圆满结束。\n我们三个人，还有我——成为了最好的朋友。）', next:'e_f2' };
S.e_f2 = { bg:'bg-rooftop.png', chars:{c:'xingye',r:'jiangche',l:'shenyan'}, speaker:'江澈',
  text:'明年也要一起哦！说定了！', end:'friend' };
S.end_lonely = { bg:'bg-festival.png', chars:{}, speaker:'旁白',
  text:'（那晚的流星雨很美。\n但我独自一人看着它，心里有些空落落的。）', end:'lonely' };

// ==================== 结局信息 ====================
const ENDINGS = {
  xingye_true: { title:'星光的归处', char:'xingye', desc:'你成了他灰暗宇宙里，唯一的光。', color:'#5FC8F2' },
  xingye_good: { title:'与你共看的流星', char:'xingye', desc:'星空见证了我们彼此靠近的心。', color:'#5FC8F2' },
  xingye_normal: { title:'观测祭的约定', char:'xingye', desc:'一张照片，一句约定，一段开始的可能。', color:'#5FC8F2' },
  jiangche_true: { title:'十年前的糖，今天的你', char:'jiangche', desc:'跨越十年的喜欢，终于抵达。', color:'#F2B48A' },
  jiangche_good: { title:'夏日的温度', char:'jiangche', desc:'原来你一直都在，只是我才发现。', color:'#F2B48A' },
  jiangche_normal: { title:'焦糖拿铁的味道', char:'jiangche', desc:'有些温柔，藏在每一杯甜品里。', color:'#F2B48A' },
  shenyan_true: { title:'跨越距离的频率', char:'shenyan', desc:'即使分离，同一片星空下我们依然相连。', color:'#B8A0E8' },
  shenyan_good: { title:'月光下的约定', char:'shenyan', desc:'那首曲子，从此有了专属的听众。', color:'#B8A0E8' },
  shenyan_normal: { title:'月光下的告别', char:'shenyan', desc:'有些旋律，只适合留在回忆里。', color:'#B8A0E8' },
  friend: { title:'永远的天文社', char:null, desc:'比恋人更早到来的，是这三个珍贵的朋友。', color:'#F3C969' },
  lonely: { title:'一个人的观测', char:null, desc:'星星很美，但下次——要邀请谁呢？', color:'#9AA8B8' },
};

window.STORY = S;
window.ENDINGS = ENDINGS;
