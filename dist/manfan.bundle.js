var ze={战士:{线:"战斗",职能:["前卫"],技能:[["重武器",15],["盾防",10],["耐力",10]],副业:[]},剑客:{线:"战斗",职能:["前卫","输出"],技能:[["剑术",15],["格挡",10],["连击",10]],副业:[]},游侠:{线:"战斗",职能:["情报","前卫"],技能:[["魔物学",15],["追踪",10],["弓术",10]],副业:[]},陷阱师:{线:"战斗",职能:["开路","情报"],技能:[["陷阱拆除与设置",15],["潜行",10],["察觉",10]],副业:[]},忍者:{线:"战斗",职能:["输出","情报"],技能:[["潜行",15],["攀爬",10],["短兵",10]],副业:[]},魔法使:{线:"战斗",职能:["输出","治疗","控制"],技能:[["元素魔法",15],["古代语",10],["魔法理论",10]],副业:[]},咒术师:{线:"战斗",职能:["控制"],技能:[["咒术",15],["降灵",10],["解咒",10]],副业:[]},武僧:{线:"战斗",职能:["前卫"],技能:[["格斗",15],["耐力",10],["抗恐惧",10]],副业:[]},厨师:{线:"生活",职能:["后勤"],技能:[["料理",15],["解剖",10],["辨毒",10]],副业:[["料理",5],["解剖",5],["辨毒",5]]},矿工:{线:"生活",职能:["开路","导航","收益"],技能:[["采矿",15],["工程",10],["方向感",10]],副业:[["采矿",5],["工程",5],["方向感",5]]},医师:{线:"生活",职能:["治疗"],技能:[["急救",15],["药草学",10],["解剖",10]],副业:[["急救",5],["药草学",5],["解剖",5]]},商人:{线:"生活",职能:["交涉","收益"],技能:[["交涉",15],["估价",10],["察觉",10]],副业:[["交涉",5],["估价",5],["察觉",5]]},剥金人:{线:"生活",职能:["情报","收益"],技能:[["估价",15],["脱身",10],["攀爬",10]],副业:[["估价",5],["脱身",5],["攀爬",5]]},迷宫向导:{线:"生活",职能:["导航"],技能:[["地图学",15],["方向感",10],["古代语",10]],副业:[["地图学",5],["方向感",5],["古代语",5]]},尸体回收商:{线:"生活",职能:["后勤","交涉"],技能:[["搬运",15],["交涉",10],["估价",10]],副业:[["搬运",5],["交涉",5],["估价",5]]}};var D={说明:"四项：种族、战斗职业、六项属性、名字。生活职业可以不选。",声明:[{h:"免责声明",p:["本角色卡为<b>基于原作／原角色进行的非官方同人创作</b>，仅供个人兴趣、学习交流、评论赏析之用，不代表原作作者、版权方、出版方或任何官方机构的立场，亦与原作官方无关。本角色卡可能存在个人理解、改编，如与官方设定不一致，以官方作品为准。<b>请支持正版原作。</b>本声明不构成对任何未经授权使用行为的许可，也不替代相关授权。","本卡为虚构角色扮演工具，内容涵盖<b>进食魔物、角色死亡与复活</b>等题材，请自行判断是否适合。游玩中产生的文本由 AI 生成，作者不对生成内容负责；请不要把卡内设定当作现实建议。","本卡<b>不含任何原作漫画、动画或官方角色头像与图像</b>（默认内置图仅为非官方二创图或占位）。前端仅在玩家本地浏览器提供「自定义角色头像」显示入口，支持玩家自行配置图片链接或上传本地图像；<b>相关图像仅保存于玩家个人设备本地，不经作者收集、托管或审核，作者对玩家实际使用的图像内容完全不知情，亦不承担任何版权或合规责任</b>。请玩家自行确保所选图像来源合法、不侵犯第三方权益。"]},{h:"原作",p:["世界观、角色与料理出自九井谅子《迷宫饭》（ダンジョン飯／Delicious in Dungeon）。<b>版权归原作者与出版方所有。</b>","本卡不含原作漫画图像，所有文字为二创改写与补充。"]},{h:"二创范围",p:["原作未写明的部分（<b>魔物数值、经济、地理延伸、职业、部分区域名称、部分迷宫</b>）以及<b>各类规则</b>均属推定或原创。","图像由开源项目 <b>ComfyUI</b> 生成。"]},{h:"创作者与授权",p:["角色卡、世界书、前端脚本、正则：<b>zephyr</b>（@zephyr8010）。","骰子脚本原作者：<b>怀雪</b>（@huai_xue）。",'金手指（变量管理器）原作者：<b>络络</b>（@lolodesu_）， <a href="https://discord.com/channels/1134557553011998840/1436643812163453069" target="_blank" rel="noopener" class="lnk">原帖</a>。',"<b>禁止二传二改与商业化。</b>包括但不限于：转载整卡或拆分素材分发、二次修改后发布、上架售卖、以任何形式收费获取、改头换面后署他人名。"]}],起点:[{id:"1",标记:"A",名:"迷宫入口",描述:"遇见正要下石阶的莱欧斯、玛露希尔和齐尔查克。",键:"β-A",标签:"β-A 迷宫入口",swipeId:1},{id:"2",标记:"B",名:"第一层 · 旧墓室回廊",描述:"独自探索第一层，没有任何人同行。",键:"β-B",标签:"β-B 第一层",swipeId:2},{id:"3",标记:"C",名:"梅里尼酒馆",描述:"早晨在酒馆吃早饭，邻桌是娜玛莉、坦斯、雅恩、卡卡和琪琪。",键:"β-C",标签:"β-C 梅里尼酒馆",swipeId:3},{id:"4",标记:"D",名:"教会苏醒室",描述:"死过一次刚被复活，同屋是卡布尔、霍尔姆、铃夏、米克贝尔、小黑和戴阿。",键:"β-D",标签:"β-D 教会苏醒室",swipeId:4}],种族修正:{长身人:[0,0,0,0,0,0],半身人:[-12,8,-4,4,0,4],精灵:[-12,0,8,0,0,4],半精灵:[-4,4,4,0,0,-4],矮人:[12,-8,-8,0,8,-4],地精:[-8,-8,8,4,4,0],半兽人:[12,4,-8,0,0,-8],狗头人:[4,0,-4,8,0,-8],食人魔:[12,-8,-4,0,4,-4],兽人:[8,4,-4,4,0,-12]},选项组:[{槽:"race",标签:"种族",说明:"",选项:["长身人","半身人","精灵","矮人","地精","半兽人","狗头人","食人魔","兽人","半精灵"]},{槽:"job",标签:"战斗职业",说明:"核心技能 +15",选项:["战士","剑客","游侠","陷阱师","忍者","魔法使","咒术师","武僧"]},{槽:"life",标签:"生活职业",说明:"主职之一，可选",选项:["不选","厨师","矿工","医师","商人","剥金人","迷宫向导","尸体回收商"]},{槽:"side",标签:"副业",说明:"第二个生活职业 · 不选也行",选项:["不选","厨师","矿工","医师","商人","剥金人","迷宫向导","尸体回收商"]}],属性:{标签:"六项属性",键:["体魄","敏捷","学识","洞察","意志","魅力"],合计上限:300,单项:[30,70]},额外字段:[{标签:"欲念",说明:"最深的渴望 · 建议 20 字内 · 可留空",字段:"欲念",占位:"例：想亲眼看看活着的红龙",最大长度:99}]};D.选项组[0].选项=D.选项组[0].选项.map(e=>{let t=D.种族修正[e]||[],o=D.属性.键.map((n,i)=>t[i]?n+" "+(t[i]>0?"+":"−")+Math.abs(t[i]):null).filter(Boolean).join(" ");return[e,o||"无修正"]});D.技能包=ze;var Ve=D.属性.键,ge=99,mt=["玩家.身份.种族","玩家.身份.年龄","玩家.身份.战斗职业","玩家.身份.生活职业","玩家.身份.副业","玩家.属性.体魄","玩家.属性.敏捷","玩家.属性.学识","玩家.属性.洞察","玩家.属性.意志","玩家.属性.魅力","玩家.生命.当前HP","玩家.生命.最大HP","玩家.生命.当前MP","玩家.生命.最大MP","玩家.技能","玩家.装备.武器","玩家.装备.防具","玩家.装备.饰品","玩家.背包","玩家.欲念","玩家.金钱","_nextUid"],Q=(e,t)=>Number.isFinite(Number(e))?Number(e):t;function vt(e,t){let o=e.玩家||(e.玩家={}),n=o.属性||(o.属性={}),i=o.生命||(o.生命={}),r=!(t&&t.生命),c=!!(e.世界&&e.世界.里程碑&&e.世界.里程碑.M06===!0);c&&(o.金钱=6,e.饱食度=55),i.最大HP=Math.max(1,Math.round(20+Q(n.体魄,50)/2)),i.最大MP=Math.max(0,Math.round(Q(n.学识,50)/2+Q(n.意志,50)/4)),i.当前HP=r?c?Math.max(10,i.最大HP-6):i.最大HP:Math.min(Math.max(0,Q(i.当前HP,i.最大HP)),i.最大HP),i.当前MP=r?i.最大MP:Math.min(Math.max(0,Q(i.当前MP,i.最大MP)),i.最大MP);let u=Array.isArray(o.技能)?o.技能:o.技能=[];u.forEach((p,w)=>{p.uid||(p.uid="sk_"+(w+1))}),e._nextUid=u.length+1}function ht(e){let t=(o,n,i)=>{Object.entries(o||{}).forEach(([r,c])=>{let u=c?.[n];if(typeof u=="string"&&u.length>ge)throw new Error(`${i} ${r} 的${n} ${u.length} 字，超过 ${ge}`)})};for(let[o,n]of Object.entries(e.人物||{}))["身份","好感","关系","欲念","同行"].forEach(i=>{if(!(i in n))throw new Error(`人物 ${o} 缺 ${i}`)});for(let[o,n]of Object.entries(e.在场||{}))["此刻状态","心声"].forEach(i=>{if(!(i in n))throw new Error(`在场 ${o} 缺 ${i}`)});if(Object.keys(e.在场||{}).length>6)throw new Error("在场超过 6 条");if(Object.keys(e.委托||{}).length>5)throw new Error("委托超过 5 条");t(e.人物,"关系","人物"),t(e.人物,"欲念","人物"),t(e.在场,"此刻状态","在场"),t(e.在场,"心声","在场")}var xt={α:"六个人在迷宫第一层的新手广场收拾行装，讨伐队还没出发；{{user}} 在这个队里。","β-A":"在迷宫入口碰见莱欧斯、玛露希尔和齐尔查克，他们正要下石阶；{{user}} 还没入队。","β-B":"一个人下到第一层，谁都不认识。","β-C":"上午在梅里尼酒馆吃早饭，邻桌是正在核对契约的衣柜夫妻队（娜玛莉、坦斯、雅恩、卡卡、琪琪）；{{user}} 还没搭话。","β-D":"在教会共用的苏醒室刚复活醒来（已达成 M06），口袋只剩 6 G；同屋是正在核对账单的卡布尔队（卡布尔、霍尔姆、铃夏、米克贝尔、小黑、戴阿）。"},qe={"β-B":"这一档没有同伴，也不会遇见任何人。"};function yt(e,t,o){let n=t?.身份||{},i=t?.属性||{},r=t?.技能||[],c=t?.装备||{},u=[n.战斗职业?n.战斗职业+"（战斗）":null,n.生活职业?n.生活职业+"（生活）":null,n.副业?n.副业+"（副业）":null].filter(Boolean).join("　")||"（没有职业）";return["[主角档案]","",(e||"无名")+" · "+(n.种族||"长身人")+" · "+(n.年龄||20)+" 岁","职业："+u,"","六项："+Ve.map(p=>p+" "+(i[p]==null?50:i[p])).join(" / "),"技能："+(r.length?r.map(p=>p.name+" +"+p.value).join("、"):"（无）"),"装备："+([c.武器,c.防具,c.饰品].filter(Boolean).join("、")||"（空手）"),"","欲念："+(t?.欲念||"（还没想清楚）"),"开局："+(xt[o]||""),"","注：血量、位置、在场、好感以变量为准，本节只描述这个人是谁。"+(qe[o]?"　"+qe[o]:"")].join(`
`)}var wt={α:{时间:"514 年 2 月 23 日 09:00",所见:"我在迷宫第一层的广场上，六个人正在收拾行装。",约束:""},"β-A":{时间:"514 年 3 月 16 日 10:00",所见:"我在迷宫入口碰见了莱欧斯、玛露希尔和齐尔查克，三个人正要下石阶。",约束:""},"β-B":{时间:"514 年 3 月 16 日 10:00",所见:"我一个人下到第一层，回廊里只有我的灯。",约束:`（约束：这一档没有同伴。没有人同行，没有人组队，也不会遇见任何人。
　第一轮只写环境、陷阱、魔物。不写任何角色，不写有人靠近，不写远处传来人声。）`},"β-C":{时间:"514 年 3 月 16 日 09:00",所见:"我在梅里尼村的酒馆吃早饭，邻桌是正在核对契约的衣柜夫妻队（娜玛莉、坦斯、雅恩、卡卡、琪琪），我还没跟他们搭话。",约束:""},"β-D":{时间:"514 年 3 月 16 日 10:00",所见:"我在梅里尼村教会共用的苏醒室醒来，刚死过一次被复活（M06 已达成，身上只剩 6 G）；同屋是刚核对账单的卡布尔、霍尔姆、铃夏、米克贝尔、小黑和戴阿，卡布尔刚向我打招呼。",约束:"（约束：开局已达成里程碑 M06，死前记忆停在黑暗里；不要给 {{user}} 挂上体虚状态。）"}};function kt(e,t,o){let n=wt[o];if(!n)throw new Error("未知起点："+o);let i=t?.身份||{},r=t?.属性||{},c=t?.生命||{},u=t?.技能||[],p=(i.战斗职业||"")+(i.生活职业?" / "+i.生活职业:"")+(i.副业?"（副 "+i.副业+"）":""),w=["我是"+(e||"无名")+"，"+(i.种族||"长身人")+"，"+p+"。","（"+Ve.map(l=>l+" "+(r[l]==null?50:r[l])).join(" · ")+"）","（"+(u.length?u.map(l=>l.name+" +"+l.value).join(" · "):"（无）")+"　HP "+(c.当前HP||0)+"/"+(c.最大HP||0)+"　MP "+(c.当前MP||0)+"/"+(c.最大MP||0)+"　金钱 "+(t?.金钱!=null?t.金钱:0)+" G）","","（时间："+n.时间+"）","（所见："+n.所见+"）","（开局物品：按种族与职业，为我分配 1 到 3 件合适的装备与背包物品，写进变量。）"];return n.约束&&w.push(n.约束),w.join(`
`)}var me={卡名:"迷宫饭",向导:D,玩家段:{骨架:{身份:{年龄:20},装备:{武器:null,防具:null,饰品:null},背包:{},金钱:50},槽字段:{race:"身份.种族",job:"身份.战斗职业",life:"身份.生活职业",side:"身份.副业"},属性字段:"属性",技能字段:"技能"},文本上限:ge,锚点:["α","β-A","β-B","β-C","β-D"],initvar:{标记:"[initvar]",最小字节:500,白名单:mt,派生:vt,固定键:{节点:{前缀:"E",数量:23,合法:["未触及",!0,!1,"changed"],未触及:"未触及"},里程碑:{前缀:"M",数量:7}},额外验收:ht},主角档案:{条目名:"[主角档案]",位置:{constant:!0,position:0,order:9},正文:yt},消息:{正文:kt}};var ve="2026-12-28",De={α:{GM锐评:"一锅汤要三样东西：火、水，和一个不挑食的人，而这三样里最难找的永远是最后一样。",_nextUid:7,世界:{传闻:["听说岛主把讨伐红龙的委托贴出来了，定金付了一半，剥金团在替它找保人","港口的船又晚了，北方大陆来的货压了半个月，说海上出了事，谁知道真假","三层的交易点今早换了价，活捉的魔物比死的高两成，抓活的可不容易","东南那个渔村整村都空了，说夜里听见地底下有响动，人先跑了，地还在"],位置:{大区域:"岛",小区域:"迷宫第一层",小地点:"新手广场"},君主:"无",天气:"地上一层阴冷，地面在下雨",成长度:1,时刻:{年:514,日:23,时间:"09:00",月:2},深度:1,节点:{E01:{状态:!0,路径:"开局前既定：莱欧斯与法琳都做过剥金人"},E02:{状态:!0,路径:"开局前既定：莱欧斯已组起这支讨伐队"},E03:{状态:!0,路径:"开局前既定：玛露希尔随队同行"},E04:{状态:"未触及",路径:""},E05:{状态:"未触及",路径:""},E06:{状态:"未触及",路径:""},E07:{状态:"未触及",路径:""},E08:{状态:"未触及",路径:""},E09:{状态:"未触及",路径:""},E10:{状态:"未触及",路径:""},E11:{状态:"未触及",路径:""},E12:{状态:"未触及",路径:""},E13:{状态:"未触及",路径:""},E14:{状态:"未触及",路径:""},E15:{状态:"未触及",路径:""},E16:{状态:"未触及",路径:""},E17:{状态:"未触及",路径:""},E18:{状态:"未触及",路径:""},E19:{状态:"未触及",路径:""},E20:{状态:"未触及",路径:""},E21:{状态:"未触及",路径:""},E22:{状态:"未触及",路径:""},E23:{状态:"未触及",路径:""}},营地:"第一层·新手广场·旧营地",账本:{},迷宫之主:"无",里程碑:{M01:!1,M02:!1,M03:!1,M04:!1,M05:!1,M06:!1,M07:!1}},人物:{莱欧斯:{身份:"战士·队长",好感:25,关系:"队长，话比想得多，刚把队伍凑齐",欲念:"摆脱人的身份与社会的复杂",同行:!0},法琳:{身份:"魔法师·治疗",好感:30,关系:"同队，莱欧斯的妹妹，队里唯一的治疗",欲念:"想知道被人叫作怪物的东西，到底哪里可怕",同行:!0},玛露希尔:{身份:"魔法师",好感:20,关系:"同队，学院出身，客气但留着距离",欲念:"用永恒与禁忌战胜离别",同行:!0},齐尔查克:{身份:"陷阱师·锁匠",好感:30,关系:"同队，谈钱不伤感情",欲念:"在充满风险的世界享受当下",同行:!0},娜玛莉:{身份:"战士",好感:15,关系:"同队，话少，只认活干得漂不漂亮",欲念:"赚钱还债，恢复矮人族的信誉",同行:!0},半本俊朗:{身份:"忍者",好感:15,关系:"同队，跟娜玛莉搭档，信她的判断",欲念:"获得认可，实现自我价值",同行:!0}},在场:{莱欧斯:{此刻状态:"蹲在石阶口摊开地图，用手指压住被风吹起的角",心声:"这次下去，得看看红龙到底长什么样"},法琳:{此刻状态:"把药瓶一只只塞进腰包，塞完又重数一遍",心声:"绷带得多带两卷"},玛露希尔:{此刻状态:"靠在栏杆上检查法杖铜环",心声:"这趟回来，得把迷宫的构造记下来"},齐尔查克:{此刻状态:"把火把一支支往背包侧袋里插",心声:"六个人，火把不够"},娜玛莉:{此刻状态:"坐在石阶上磨斧刃",心声:"这趟的报酬，够还一截债"},半本俊朗:{此刻状态:"低头系护腕的带子，系完试了试手",心声:"做完这一趟，该回去了"}},士气:60,委托:{讨伐红龙:{委托人:"岛主",目标:"红龙",报酬:"定金已付，尾款看战果",期限:"514年3月上旬",状态:"进行中"}},料理:{图鉴:{原作:{},原创:{}}},玩家:{属性:{体魄:55,学识:45,意志:45,敏捷:60,洞察:50,魅力:45},技能:[{uid:"sk_1",name:"陷阱拆除与设置",value:15,source:"陷阱师·主职"},{uid:"sk_2",name:"潜行",value:10,source:"陷阱师·主职"},{uid:"sk_3",name:"察觉",value:10,source:"陷阱师·主职"},{uid:"sk_4",name:"估价",value:15,source:"剥金人·生活"},{uid:"sk_5",name:"脱身",value:10,source:"剥金人·生活"},{uid:"sk_6",name:"攀爬",value:10,source:"剥金人·生活"}],欲念:"想知道迷宫最深处有什么",状态:{体虚:!1,异常:{}},生命:{当前HP:48,当前MP:34,最大HP:48,最大MP:34},背包:{短剑:{type:"装备",qty:1,品质:"普通"},皮甲:{type:"装备",qty:1,品质:"普通"},开锁工具:{type:"工具",qty:1},火把:{type:"消耗品",qty:3},干粮:{type:"食材",qty:2}},装备:{武器:"短剑",防具:"皮甲",饰品:null},身份:{副业:null,年龄:24,战斗职业:"陷阱师",生活职业:"剥金人",种族:"半身人"},金钱:50},饱食度:80},"β-A":{GM锐评:"一锅汤要三样东西：火、水，和一个不挑食的人，而这三样里最难找的永远是最后一样。",_nextUid:4,世界:{传闻:["教会贴告示了，复活要按规矩来，钱得先付，遗体还得是全的","东北边的岛闹饥荒，粮价一个月涨了三成，往迷宫里跑的短工比往年多","海上风暴改了两条航线，运粮的船要晚十天，镇上粮价跟着涨","有人说夜里听见迷宫入口那边有动静，像是有人在敲石头，敲了半宿"],位置:{大区域:"岛",小区域:"梅里尼村",小地点:"迷宫入口"},君主:"无",天气:"晴，风从海上过来，石阶还湿着",成长度:3,时刻:{年:514,日:16,时间:"10:00",月:3},深度:0,节点:{E01:{状态:!0,路径:"开局前既定：莱欧斯与法琳都做过剥金人"},E02:{状态:!0,路径:"开局前既定：莱欧斯已组起这支讨伐队"},E03:{状态:!0,路径:"开局前既定：玛露希尔随队同行"},E04:{状态:!0,路径:"第一次讨伐，六人下到第五层"},E05:{状态:!0,路径:"红龙吞下法琳，队伍败退"},E06:{状态:!0,路径:"讨伐失败后因分歧离队"},E07:{状态:!0,路径:"讨伐失败后因分歧离队"},E08:{状态:"未触及",路径:""},E09:{状态:"未触及",路径:""},E10:{状态:"未触及",路径:""},E11:{状态:"未触及",路径:""},E12:{状态:"未触及",路径:""},E13:{状态:"未触及",路径:""},E14:{状态:"未触及",路径:""},E15:{状态:"未触及",路径:""},E16:{状态:"未触及",路径:""},E17:{状态:"未触及",路径:""},E18:{状态:"未触及",路径:""},E19:{状态:"未触及",路径:""},E20:{状态:"未触及",路径:""},E21:{状态:"未触及",路径:""},E22:{状态:"未触及",路径:""},E23:{状态:"未触及",路径:""}},营地:null,账本:{},迷宫之主:"无",里程碑:{M01:!1,M02:!1,M03:!1,M04:!1,M05:!1,M06:!1,M07:!1}},人物:{莱欧斯:{身份:"战士·队长",好感:5,关系:"刚在入口碰见，还不认识",欲念:"摆脱人的身份与社会的复杂",同行:!1},玛露希尔:{身份:"魔法师",好感:5,关系:"刚在入口碰见，还不认识",欲念:"用永恒与禁忌战胜离别",同行:!1},齐尔查克:{身份:"陷阱师·锁匠",好感:5,关系:"刚在入口碰见，还不认识",欲念:"在充满风险的世界享受当下",同行:!1}},在场:{莱欧斯:{此刻状态:"站在石阶最上面一级，刚说完「那就吃迷宫里的东西」，手还搭在剑柄上",心声:"有什么吃什么，刚好有魔物"},玛露希尔:{此刻状态:"把法杖横在臂弯里，脸偏向一边，耳朵尖泛红",心声:"他说得跟吃饭一样轻松"},齐尔查克:{此刻状态:"蹲着把铜币一枚枚排在石台上，排到一半停手",心声:"吃魔物？先把钱算清再说"}},士气:60,委托:{},料理:{图鉴:{原作:{},原创:{}}},玩家:{属性:{体魄:50,学识:50,意志:50,敏捷:50,洞察:50,魅力:50},技能:[{uid:"sk_1",name:"魔物学",value:15,source:"游侠·主职"},{uid:"sk_2",name:"追踪",value:10,source:"游侠·主职"},{uid:"sk_3",name:"弓术",value:10,source:"游侠·主职"}],欲念:"",状态:{体虚:!1,异常:{}},生命:{当前HP:45,当前MP:38,最大HP:45,最大MP:38},背包:{},装备:{武器:null,防具:null,饰品:null},身份:{副业:null,年龄:20,战斗职业:"游侠",生活职业:"",种族:"长身人"},金钱:50},饱食度:80},"β-B":{GM锐评:"一锅汤要三样东西：火、水，和一个不挑食的人，而这三样里最难找的永远是最后一样。",_nextUid:4,世界:{传闻:["教会贴告示了，复活要按规矩来，钱得先付，遗体还得是全的","东北边的岛闹饥荒，粮价一个月涨了三成，往迷宫里跑的短工比往年多","海上风暴改了两条航线，运粮的船要晚十天，镇上粮价跟着涨","有人说夜里听见迷宫入口那边有动静，像是有人在敲石头，敲了半宿"],位置:{大区域:"岛",小区域:"迷宫第一层",小地点:"旧墓室回廊"},君主:"无",天气:"地下阴冷，无风，只有水声",成长度:3,时刻:{年:514,日:16,时间:"10:00",月:3},深度:1,节点:{E01:{状态:!0,路径:"开局前既定：莱欧斯与法琳都做过剥金人"},E02:{状态:!0,路径:"开局前既定：莱欧斯已组起这支讨伐队"},E03:{状态:!0,路径:"开局前既定：玛露希尔随队同行"},E04:{状态:!0,路径:"第一次讨伐，六人下到第五层"},E05:{状态:!0,路径:"红龙吞下法琳，队伍败退"},E06:{状态:!0,路径:"讨伐失败后因分歧离队"},E07:{状态:!0,路径:"讨伐失败后因分歧离队"},E08:{状态:"未触及",路径:""},E09:{状态:"未触及",路径:""},E10:{状态:"未触及",路径:""},E11:{状态:"未触及",路径:""},E12:{状态:"未触及",路径:""},E13:{状态:"未触及",路径:""},E14:{状态:"未触及",路径:""},E15:{状态:"未触及",路径:""},E16:{状态:"未触及",路径:""},E17:{状态:"未触及",路径:""},E18:{状态:"未触及",路径:""},E19:{状态:"未触及",路径:""},E20:{状态:"未触及",路径:""},E21:{状态:"未触及",路径:""},E22:{状态:"未触及",路径:""},E23:{状态:"未触及",路径:""}},营地:"第一层·旧墓室",账本:{},迷宫之主:"无",里程碑:{M01:!1,M02:!1,M03:!1,M04:!1,M05:!1,M06:!1,M07:!1}},人物:{},在场:{},士气:60,委托:{},料理:{图鉴:{原作:{},原创:{}}},玩家:{属性:{体魄:50,学识:50,意志:50,敏捷:50,洞察:50,魅力:50},技能:[{uid:"sk_1",name:"魔物学",value:15,source:"游侠·主职"},{uid:"sk_2",name:"追踪",value:10,source:"游侠·主职"},{uid:"sk_3",name:"弓术",value:10,source:"游侠·主职"}],欲念:"",状态:{体虚:!1,异常:{}},生命:{当前HP:45,当前MP:38,最大HP:45,最大MP:38},背包:{},装备:{武器:null,防具:null,饰品:null},身份:{副业:null,年龄:20,战斗职业:"游侠",生活职业:"",种族:"长身人"},金钱:50},饱食度:80},"β-C":{GM锐评:"一锅汤要三样东西：火、水，和一个不挑食的人，而这三样里最难找的永远是最后一样。",_nextUid:4,世界:{传闻:["教会贴告示了，复活要按规矩来，钱得先付，遗体还得是全的","东北边的岛闹饥荒，粮价一个月涨了三成，往迷宫里跑的短工比往年多","海上风暴改了两条航线，运粮的船要晚十天，镇上粮价跟着涨","有人说夜里听见迷宫入口那边有动静，像是有人在敲石头，敲了半宿"],位置:{大区域:"岛",小区域:"梅里尼村",小地点:"梅里尼酒馆"},君主:"无",天气:"晴，清晨海风微凉，酒馆内暖和喧闹",成长度:3,时刻:{年:514,日:16,时间:"09:00",月:3},深度:0,节点:{E01:{状态:!0,路径:"开局前既定：莱欧斯与法琳都做过剥金人"},E02:{状态:!0,路径:"开局前既定：莱欧斯已组起这支讨伐队"},E03:{状态:!0,路径:"开局前既定：玛露希尔随队同行"},E04:{状态:!0,路径:"第一次讨伐，六人下到第五层"},E05:{状态:!0,路径:"红龙吞下法琳，队伍败退"},E06:{状态:!0,路径:"讨伐失败后因分歧离队"},E07:{状态:!0,路径:"讨伐失败后因分歧离队"},E08:{状态:"未触及",路径:""},E09:{状态:"未触及",路径:""},E10:{状态:"未触及",路径:""},E11:{状态:"未触及",路径:""},E12:{状态:"未触及",路径:""},E13:{状态:"未触及",路径:""},E14:{状态:"未触及",路径:""},E15:{状态:"未触及",路径:""},E16:{状态:"未触及",路径:""},E17:{状态:"未触及",路径:""},E18:{状态:"未触及",路径:""},E19:{状态:"未触及",路径:""},E20:{状态:"未触及",路径:""},E21:{状态:"未触及",路径:""},E22:{状态:"未触及",路径:""},E23:{状态:"未触及",路径:""}},营地:null,账本:{},迷宫之主:"无",里程碑:{M01:!1,M02:!1,M03:!1,M04:!1,M05:!1,M06:!1,M07:!1}},人物:{娜玛莉:{身份:"战士·前莱欧斯队成员",好感:0,关系:"在酒馆邻桌核对契约，还未搭话",欲念:"赚钱还债，恢复矮人族的信誉",同行:!1},坦斯:{身份:"咒术师·衣柜夫妻队",好感:0,关系:"在酒馆邻桌核对契约，还未搭话",欲念:"守住学者的尊严，不做无回报之事",同行:!1},雅恩:{身份:"咒术师·衣柜夫妻队",好感:0,关系:"在酒馆邻桌核对契约，还未搭话",欲念:"与丈夫安稳同行",同行:!1},卡卡:{身份:"战士·衣柜夫妻队",好感:0,关系:"在酒馆邻桌核对契约，还未搭话",欲念:"保护妹妹与衣柜夫妻",同行:!1},琪琪:{身份:"战士·衣柜夫妻队",好感:0,关系:"在酒馆邻桌核对契约，还未搭话",欲念:"和哥哥及衣柜夫妻稳妥完成委托",同行:!1}},在场:{娜玛莉:{此刻状态:"刚看完契约，背起战斧准备离开酒馆",心声:"少靠复活，多带绳子和油"},坦斯:{此刻状态:"收起羊皮契约起身招呼出发",心声:"够吃到下面就行，别耽误工夫"},雅恩:{此刻状态:"笑着把汤碗挪到坦斯手边",心声:"总算是定下来了"},卡卡:{此刻状态:"把油布包好的备用绳塞进背囊",心声:"干粮还缺一点"},琪琪:{此刻状态:"拎着两只水囊站在桌脚问哥哥",心声:"涨价了，干粮要不要现在补"}},士气:60,委托:{},料理:{图鉴:{原作:{},原创:{}}},玩家:{属性:{体魄:50,学识:50,意志:50,敏捷:50,洞察:50,魅力:50},技能:[{uid:"sk_1",name:"魔物学",value:15,source:"游侠·主职"},{uid:"sk_2",name:"追踪",value:10,source:"游侠·主职"},{uid:"sk_3",name:"弓术",value:10,source:"游侠·主职"}],欲念:"",状态:{体虚:!1,异常:{}},生命:{当前HP:45,当前MP:38,最大HP:45,最大MP:38},背包:{},装备:{武器:null,防具:null,饰品:null},身份:{副业:null,年龄:20,战斗职业:"游侠",生活职业:"",种族:"长身人"},金钱:50},饱食度:80},"β-D":{GM锐评:"一锅汤要三样东西：火、水，和一个不挑食的人，而这三样里最难找的永远是最后一样。",_nextUid:4,世界:{传闻:["教会贴告示了，复活要按规矩来，钱得先付，遗体还得是全的","东北边的岛闹饥荒，粮价一个月涨了三成，往迷宫里跑的短工比往年多","海上风暴改了两条航线，运粮的船要晚十天，镇上粮价跟着涨","有人说夜里听见迷宫入口那边有动静，像是有人在敲石头，敲了半宿"],位置:{大区域:"岛",小区域:"梅里尼村",小地点:"教会复活室"},君主:"无",天气:"晴，石厅内微凉，窗外有海风",成长度:3,时刻:{年:514,日:16,时间:"10:00",月:3},深度:0,节点:{E01:{状态:!0,路径:"开局前既定：莱欧斯与法琳都做过剥金人"},E02:{状态:!0,路径:"开局前既定：莱欧斯已组起这支讨伐队"},E03:{状态:!0,路径:"开局前既定：玛露希尔随队同行"},E04:{状态:!0,路径:"第一次讨伐，六人下到第五层"},E05:{状态:!0,路径:"红龙吞下法琳，队伍败退"},E06:{状态:!0,路径:"讨伐失败后因分歧离队"},E07:{状态:!0,路径:"讨伐失败后因分歧离队"},E08:{状态:"未触及",路径:""},E09:{状态:"未触及",路径:""},E10:{状态:"未触及",路径:""},E11:{状态:"未触及",路径:""},E12:{状态:"未触及",路径:""},E13:{状态:"未触及",路径:""},E14:{状态:"未触及",路径:""},E15:{状态:"未触及",路径:""},E16:{状态:"未触及",路径:""},E17:{状态:"未触及",路径:""},E18:{状态:"未触及",路径:""},E19:{状态:"未触及",路径:""},E20:{状态:"未触及",路径:""},E21:{状态:"未触及",路径:""},E22:{状态:"未触及",路径:""},E23:{状态:"未触及",路径:""}},营地:null,账本:{},迷宫之主:"无",里程碑:{M01:!1,M02:!1,M03:!1,M04:!1,M05:!1,M06:!0,M07:!1}},人物:{卡布尔:{身份:"剑客·卡布尔队队长",好感:5,关系:"同在共用苏醒室，刚打过招呼",欲念:"解除迷宫诅咒，根除魔物",同行:!1},霍尔姆:{身份:"魔法使·卡布尔队",好感:0,关系:"同在苏醒室核对账单，还未搭话",欲念:"安稳做研究并照看同伴",同行:!1},铃夏:{身份:"魔法使·卡布尔队",好感:0,关系:"同在苏醒室核对账单，还未搭话",欲念:"护住卡布尔与队伍",同行:!1},米克贝尔:{身份:"陷阱师·锁匠",好感:0,关系:"同在苏醒室核对账单，还未搭话",欲念:"攒够钱和小黑开一家自己的店",同行:!1},小黑:{身份:"剑客·卡布尔队",好感:0,关系:"同在苏醒室核对账单，还未搭话",欲念:"和米克贝尔一起去不同国家旅行",同行:!1},戴阿:{身份:"战士·卡布尔队",好感:0,关系:"同在苏醒室核对账单，还未搭话",欲念:"弄清自己一族守护的究竟是什么",同行:!1}},在场:{卡布尔:{此刻状态:"站在床边温和地提醒刚醒来的陌生人先喝水",心声:"这间屋子里又多了一个倒霉的冒险者"},霍尔姆:{此刻状态:"捏着长账单和半颗干果发愣",心声:"刚才报数太快了"},铃夏:{此刻状态:"抽走账单皱眉核对开销",心声:"得想下一趟怎么赚回来"},米克贝尔:{此刻状态:"压低嗓子向卡布尔确认公账",心声:"别算在我头上就行"},小黑:{此刻状态:"守在米克贝尔腿边警惕地嗅向新醒来的人",心声:"不是坏人，再看看"},戴阿:{此刻状态:"坐在矮凳上系紧剩下的行囊绑带",心声:"武器都保住了，算万幸"}},士气:60,委托:{},料理:{图鉴:{原作:{},原创:{}}},玩家:{属性:{体魄:50,学识:50,意志:50,敏捷:50,洞察:50,魅力:50},技能:[{uid:"sk_1",name:"魔物学",value:15,source:"游侠·主职"},{uid:"sk_2",name:"追踪",value:10,source:"游侠·主职"},{uid:"sk_3",name:"弓术",value:10,source:"游侠·主职"}],欲念:"",状态:{体虚:!1,异常:{}},生命:{当前HP:39,当前MP:38,最大HP:45,最大MP:38},背包:{},装备:{武器:null,防具:null,饰品:null},身份:{副业:null,年龄:20,战斗职业:"游侠",生活职业:"",种族:"长身人"},金钱:6},饱食度:55}};function Ue(e){let o=["卡名","initvar","主角档案","消息","锚点"].filter(i=>e?.[i]==null);if(o.length)throw new Error("建档配置缺字段："+o.join("、"));let n=e.initvar;if(["白名单","固定键"].forEach(i=>{if(n[i]==null)throw new Error("建档配置缺 initvar."+i)}),["节点","里程碑"].forEach(i=>{if(n.固定键[i]==null)throw new Error("建档配置缺 initvar.固定键."+i)}),["条目名","位置","正文"].forEach(i=>{if(e.主角档案[i]==null)throw new Error("建档配置缺 主角档案."+i)}),typeof e.消息.正文!="function")throw new Error("建档配置 消息.正文 必须是函数");if(!Array.isArray(e.锚点)||!e.锚点.length)throw new Error("建档配置 锚点 必须是非空数组");return e}async function he(){let e=[];try{((await getLorebookSettings())?.selected_global_lorebooks||[]).forEach(o=>e.push(o))}catch{}try{let t=await getCharLorebooks();t?.primary&&e.push(t.primary),t?.additional&&e.push(...t.additional)}catch(t){throw new Error("读不到角色绑定的世界书："+(t?.message||t))}return[...new Set(e.filter(Boolean))]}async function z(e){let t=await he(),o=[];for(let n of t){let i=[];try{i=await getLorebookEntries(n)}catch{continue}for(let r of i||[]){let c=String(r?.comment??r?.name??"");e(c,r)&&o.push({书:n,条目:r,名:c})}}return{书们:t,命中:o}}async function J(e,t){await deleteWorldbookEntries(e,o=>String(o?.comment??o?.name??"")===t)}async function Be(e,t,o){if(typeof setLorebookEntries!="function")return!1;try{return await setLorebookEntries(e,[{uid:Number(t),comment:o}]),!0}catch(n){return console.warn("[建档] 改条目名失败",n),!1}}var Et=["comment","name","key","keys","keysecondary","constant","type","strategy","enabled","selective","selectiveLogic","order","position","depth","role","probability","useProbability","disable","recursion","excludeRecursion","preventRecursion","delayUntilRecursion","group","groupOverride","groupWeight","scanDepth","caseSensitive","matchWholeWords","useGroupScoring","sticky","cooldown","delay"],Mt={0:"before_character_definition",1:"after_character_definition",2:"before_example_messages",3:"after_example_messages",4:"at_depth",5:"before_author_note",6:"after_author_note"},_t={0:"system",1:"user",2:"assistant"},St={0:"and_any",1:"not_all",2:"not_any",3:"and_all"};function Ct(e,t,o,n,i){let r={};Et.forEach(k=>{e&&e[k]!==void 0&&(r[k]=e[k])}),Object.keys(t||{}).forEach(k=>{r[k]===void 0&&(r[k]=t[k])}),Object.assign(r,o||{});let c=e?.comment??e?.name??t?.comment??i,u=r.enabled!==void 0?!!r.enabled:r.disable!==void 0?!r.disable:!0,p;if(r.position&&typeof r.position=="object")p={...r.position},p.order===void 0&&r.order!==void 0&&(p.order=Number(r.order));else{let k=typeof r.position=="string"?r.position:Mt[Number(r.position)]||"before_character_definition";p={type:k,order:r.order!==void 0?Number(r.order):100},k==="at_depth"&&(p.depth=r.depth!==void 0?Number(r.depth):4,p.role=typeof r.role=="string"?r.role:_t[Number(r.role)]||"system")}let w=o&&(o.constant===!0||o.type==="constant"||o.strategy?.type==="constant"),l=o&&(o.constant===!1||o.type==="selective"||o.strategy?.type==="selective"),g;if(r.strategy&&typeof r.strategy=="object"&&!w&&!l)g={...r.strategy};else{let k=Array.isArray(r.key)?r.key:Array.isArray(r.keys)?r.keys:Array.isArray(r.strategy?.keys)?r.strategy.keys:[],C=Array.isArray(r.keysecondary)?r.keysecondary:Array.isArray(r.strategy?.keys_secondary?.keys)?r.strategy.keys_secondary.keys:[];g={type:(w?!0:l?!1:r.constant===!0||r.type==="constant"||r.strategy?.type==="constant")?"constant":r.type==="vectorized"?"vectorized":"selective",keys:k,keys_secondary:{logic:typeof r.selectiveLogic=="string"?r.selectiveLogic:St[Number(r.selectiveLogic)]||r.strategy?.keys_secondary?.logic||"and_any",keys:C},scan_depth:r.scanDepth===null||r.scanDepth===void 0?r.strategy?.scan_depth??"same_as_global":Number(r.scanDepth)}}let E=r.excludeRecursion??r.exclude_recursion??r.recursion?.prevent_incoming??!0,S=r.preventRecursion??r.prevent_recursion??r.recursion?.prevent_outgoing??!0,M=r.delayUntilRecursion??r.delay_until_recursion??r.recursion?.delay_until??!1;return{name:c,enabled:u,content:n,strategy:g,position:p,probability:r.probability!==void 0?Number(r.probability):100,recursion:{prevent_incoming:!!E,prevent_outgoing:!!S,delay_until:M?M===!0?1:Number(M):null}}}async function $e(e,t,o,n={},i="",r={}){let c=Ct(t,n,r,o,i);return await createWorldbookEntries(e,[c],{render:"immediate"}),c.name}async function oe({书:e,旧条目:t,名:o,正文:n,缺省:i,强制:r={}}){let c=t?"旧备份-"+Date.now()+"-"+Math.floor(Math.random()*1e3):null,u=t?await Be(e,t.uid,c):!1;try{t&&!u&&await J(e,o),await $e(e,t,n,i,o,r)}catch(p){try{await J(e,o)}catch{}try{u?await Be(e,t.uid,o):t&&await $e(e,t,t.content||"",i,o,r)}catch{}throw new Error("写入「"+o+"」失败："+(p?.message||p))}if(u)try{await J(e,c)}catch{console.warn("[建档] 旧条目清理失败，可手动删除："+c)}return{书:e,条目名:o,字节数:n.length}}var jt=e=>e+"_initvar备份";function At(e){return JSON.parse(JSON.stringify(e))}function ye(e,t){return t.split(".").reduce((o,n)=>o?.[n],e)}function Lt(e,t,o){let n=t.split("."),i=e;for(let r=0;r<n.length-1;r++)(i[n[r]]==null||typeof i[n[r]]!="object")&&(i[n[r]]={}),i=i[n[r]];i[n[n.length-1]]=o}function N(e,t){if(!e)throw new Error(t)}function Nt(e,t,o){let n={},i=(r,c)=>{if(r!=null){if(Array.isArray(r)||typeof r!="object"){n[c]=r;return}Object.keys(r).forEach(u=>i(r[u],c?c+"."+u:u))}};i(t,"玩家"),t&&t._nextUid!==void 0&&(n._nextUid=t._nextUid);for(let[r,c]of Object.entries(n))N(o.includes(r),"越权写入："+r),N(ye(e,r)!==void 0,"模板里没有这个路径："+r),Lt(e,r,c)}function Pt(e,t){let o=t.initvar.固定键.节点,n=ye(e,o.路径||"世界.节点")||{},i=Array.from({length:o.数量},(w,l)=>o.前缀+String(l+1).padStart(2,"0")),r=Object.keys(n).sort();N(r.length===o.数量&&r.every((w,l)=>w===i[l]),`节点键不符：多 ${r.filter(w=>!i.includes(w)).join(",")||"无"}；缺 ${i.filter(w=>!r.includes(w)).join(",")||"无"}`);for(let[w,l]of Object.entries(n)){let g=l?.状态;N(o.合法.includes(g),`${w} 状态非法：${JSON.stringify(g)}`),o.未触及!==void 0&&g===o.未触及&&N(!l.路径,`${w} 未触及但路径非空`)}let c=t.initvar.固定键.里程碑,u=ye(e,c.路径||"世界.里程碑")||{},p=Array.from({length:c.数量},(w,l)=>c.前缀+String(l+1).padStart(2,"0"));N(p.every(w=>w in u)&&Object.keys(u).length===c.数量,`里程碑键不符，应有 ${c.数量} 个`),Object.entries(u).forEach(([w,l])=>N(typeof l=="boolean",`里程碑 ${w} 不是布尔`))}function ie(e){return e===null||typeof e!="object"}function R(e){return e==null?"null":typeof e=="number"?Number.isFinite(e)?String(e):"null":typeof e=="boolean"?e?"true":"false":'"'+String(e).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n")+'"'}function xe(e){let t=String(e);return/[:#\n"'\[\]{},&*!|>@`]|^-|^\s|\s$/.test(t)?R(t):t}function X(e,t=0){let o="  ".repeat(t);if(Array.isArray(e))return e.length?e.map(function(n){if(n&&typeof n=="object"&&!Array.isArray(n)){let i=Object.keys(n);if(!i.length)return o+"- {}";let r=o+"- "+xe(i[0])+": "+(ie(n[i[0]])?R(n[i[0]]):`
`+X(n[i[0]],t+2));for(let c=1;c<i.length;c++){let u=i[c];r+=`
`+o+"  "+xe(u)+": "+(ie(n[u])?R(n[u]):`
`+X(n[u],t+2))}return r}return o+"- "+(ie(n)?R(n):`
`+X(n,t+1))}).join(`
`):o+"[]";if(e&&typeof e=="object"){let n=Object.keys(e);return n.length?n.map(function(i){return o+xe(i)+": "+(ie(e[i])?R(e[i]):`
`+X(e[i],t+1))}).join(`
`):o+"{}"}return o+R(e)}async function It(e=5e3){let t=()=>{try{if(typeof Mvu<"u"&&Mvu&&typeof Mvu.reloadInitVar=="function")return Mvu;if(typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.Mvu&&typeof window.parent.Mvu.reloadInitVar=="function")return window.parent.Mvu}catch{}return null},o=t();if(o)return o;try{if(typeof waitGlobalInitialized=="function"){await Promise.race([waitGlobalInitialized("Mvu"),new Promise(r=>setTimeout(r,e))]);let i=t();if(i)return i}}catch{}let n=Date.now();for(;Date.now()-n<e;){let i=t();if(i)return i;await new Promise(r=>setTimeout(r,200))}return null}async function Tt(e){let t=await It(5e3);if(!t)return{跳过:!0,原因:"等了 5 秒仍未检测到 MVU（请检查脚本「迷宫饭·MVU」是否启用或网络是否可达 jsdelivr）"};let o=typeof getLastMessageId=="function"?getLastMessageId():-1,n=o>=0?o:typeof getCurrentMessageId=="function"?getCurrentMessageId():"latest",i=typeof getVariables=="function"?getVariables({type:"message",message_id:n})||{}:{},r=JSON.parse(JSON.stringify(i));if(r.stat_data={},r.display_data={},r.delta_data={},delete r.initialized_lorebooks,delete r.schema,await t.reloadInitVar(r)===!1)return{写入:!0,一致:!1,原因:"Mvu.reloadInitVar 返回 false",实:[],期:e&&e.人物?Object.keys(e.人物).sort():[],楼层:n};if(r.display_data=JSON.parse(JSON.stringify(r.stat_data||{})),typeof replaceVariables=="function"){await replaceVariables(r,{type:"message",message_id:n});try{let g=typeof getVariables=="function"?getVariables({type:"chat"})||{}:{};g&&g.stat_data!==void 0&&await replaceVariables(Object.assign({},g,{stat_data:r.stat_data,display_data:r.display_data,delta_data:r.delta_data,initialized_lorebooks:r.initialized_lorebooks}),{type:"chat"})}catch(g){console.warn("[建档] 同步 chat 变量失败：",g&&g.message)}}try{typeof setChatMessage=="function"&&typeof n=="number"&&n>=0&&await setChatMessage({},n)}catch{}let u=typeof getVariables=="function"?getVariables({type:"message",message_id:n})||{}:{},p=u&&u.stat_data&&u.stat_data.人物?Object.keys(u.stat_data.人物).sort():[],w=e&&e.人物?Object.keys(e.人物).sort():[];return{写入:!0,一致:p.length===w.length&&p.every(function(g,E){return g===w[E]}),实:p,期:w,楼层:n}}async function Je({模板:e,玩家:t,配置:o}){N(e&&typeof e=="object","没拿到模板");let n=o.initvar,i=(n.标记||"[initvar]").toLowerCase(),{命中:r}=await z(j=>j.toLowerCase().includes(i));N(r.length===1,`世界书里应只有 1 条 initvar，实际 ${r.length} 条：`+r.map(j=>`${j.书}/${j.名}`).join("；"));let{书:c,条目:u,名:p}=r[0],w={书:c,名:p,content:u.content??"",entry:(()=>{let j={...u};return delete j.uid,delete j.id,j})(),时间:Date.now()},l=!1;try{typeof insertOrAssignVariables=="function"&&(await insertOrAssignVariables({[jt(o.卡名)]:w},{type:"chat"}),l=!0)}catch{console.warn("[建档] 备份写入失败，回滚能力不可用")}let g=At(e);Nt(g,t||{},n.白名单),typeof n.派生=="function"&&n.派生(g,t||{}),Pt(g,o),typeof n.额外验收=="function"&&n.额外验收(g);let E=`<initvar>
`+X(g)+`
</initvar>`;N(E.includes("<initvar>")&&E.includes("</initvar>"),"序列化失败"),N(E.length>(n.最小字节??80),"内容过短，疑似模板损坏"),await oe({书:c,旧条目:u,名:p,正文:E,强制:{disable:!0,enabled:!1,constant:!0,type:"constant"}});let S=await z(j=>j.toLowerCase().includes(i));N(S.命中.length===1,"写入后 initvar 条目数异常："+S.命中.length);let M=S.命中[0].条目;N(String(M.comment||"").toLowerCase().includes(i),"写入后条目缺少 comment（MVU 只读 comment，不读 name）");let k=String(M.content||"");N(k.includes("<initvar>"),"写进去的内容不完整：读回里没有 <initvar>");let C;try{C=await Tt(g)}catch(j){throw new Error("initvar 已写入，但重载失败："+(j?.message||j))}if(C&&C.跳过)throw console.warn("[%s] 没有重载初始变量：%s",o.卡名,C.原因||""),new Error("initvar 已写入，但 MVU 未就绪："+(C.原因||""));if(C&&C.写入&&C.一致===!1)throw new Error("重载后变量与模板不一致：模板人物 "+((C.期||[]).join("、")||"（空）")+"，实际 "+((C.实||[]).join("、")||"（空）"));return console.log("[%s] initvar 已写入 %s（%d 字节）",o.卡名,p,E.length),{书:c,条目名:p,字节数:E.length,已备份:l,树:g,重载:C}}function Ht(e){return typeof e!="string"?e:e.replace(/\s*<UpdateVariable>\s*<initvar>[\s\S]*?<\/initvar>\s*<\/UpdateVariable>\s*/gi,`

`).replace(/\s*<!--\s*开局变量初始化提示[\s\S]*?-->\s*/g,`

`).replace(/\n{3,}/g,`

`).trim()}async function Ot(e){try{if(typeof SillyTavern<"u"&&SillyTavern.getContext){let t=SillyTavern.getContext();if(t&&Array.isArray(t.chat)&&t.chat[0]&&Array.isArray(t.chat[0].swipes)&&typeof t.chat[0].swipes[e]=="string")return t.chat[0].swipes[e]}}catch{}try{if(typeof getChatMessages=="function"){let t=await getChatMessages(0,{include_swipes:!0}),o=Array.isArray(t)?t[0]:null;if(o&&Array.isArray(o.swipes)&&typeof o.swipes[e]=="string")return o.swipes[e]}}catch{}return null}async function Re({swipeId:e}){let t=Number(e);N(Number.isInteger(t)&&t>=1,"无效的预制开场 swipeId："+e);let o=await Ot(t),n=o!==null?Ht(o):null,i=o!==null&&n!==o,r=!1;try{if(typeof setChatMessages=="function"){let c={message_id:0,swipe_id:t};n!==null&&(c.message=n),await setChatMessages([c],{refresh:"affected"}),r=!0}}catch(c){console.warn("[建档] setChatMessages 切 swipe 失败，尝试回退：",c&&c.message)}if(!r)try{if(typeof SillyTavern<"u"&&SillyTavern.getContext){let c=SillyTavern.getContext();c&&Array.isArray(c.chat)&&c.chat[0]&&Array.isArray(c.chat[0].swipes)&&c.chat[0].swipes[t]!=null&&(c.chat[0].swipe_id=t,n!==null?(c.chat[0].swipes[t]=n,c.chat[0].mes=n):c.chat[0].mes=c.chat[0].swipes[t],typeof c.saveChat=="function"&&await c.saveChat(),typeof c.updateMessageBlock=="function"&&c.updateMessageBlock(0,c.chat[0]),r=!0)}}catch(c){console.warn("[建档] ST 上下文切 swipe 失败：",c&&c.message)}return N(r,"无法自动切换首楼到第 "+t+" 条预制开场，请在首楼向右滑动手动切换"),{已切:!0,已剥初始化块:i,swipeId:t}}async function Ge({配置:e}){let t=(e.initvar.标记||"[initvar]").toLowerCase(),{命中:o}=await z(r=>r.toLowerCase().includes(t));if(o.length!==1)return{数量:o.length};let n=String(o[0].条目.content||"").match(/<initvar>([\s\S]*?)<\/initvar>/);if(!n)return{数量:1,错误:"条目里没有 <initvar> 块"};let i=n[1].trim();try{return{数量:1,书:o[0].书,数据:JSON.parse(i)}}catch(r){if(typeof YAML<"u"&&typeof YAML.parse=="function")try{return{数量:1,书:o[0].书,数据:YAML.parse(i)}}catch{}return{数量:1,书:o[0].书,错误:"内容解析失败："+(r?.message||r),原文:i}}}async function zt(){try{if(typeof getCharLorebooks=="function"){let t=await getCharLorebooks();if(t&&t.primary)return t.primary;if(t&&t.additional&&t.additional.length)return t.additional[0]}}catch{}let e=await he();try{let t=typeof getLorebookSettings=="function"?await getLorebookSettings():null,o=t&&t.selected_global_lorebooks||[],n=e.filter(function(i){return o.indexOf(i)<0});if(n.length)return n[0]}catch{}return e[0]}async function We({正文:e,配置:t}){if(!e)throw new Error("档案内容为空");let o=t.主角档案,n=o.条目名,{命中:i}=await z(g=>g===n);if(i.length>1){for(let g of i.slice(1))try{await J(g.书,g.名)}catch{}console.warn("[建档] 发现 %d 条同名主角档案，已清理多余 %d 条",i.length,i.length-1)}let r=i[0],c=await zt(),u=c||(r?r.书:"");if(!u)throw new Error("没有可写世界书：请先导入角色卡世界书");let p=!!(r&&c&&r.书!==c),w=await oe({书:u,旧条目:r?r.条目:null,名:n,正文:e,缺省:{comment:n,constant:o.位置?.constant??!0,position:o.位置?.position??0,order:o.位置?.order??9,key:[],probability:100}}),l=await z(g=>g===n);if(l.命中.length!==1)throw new Error("写入后主角档案条目数异常："+l.命中.length);if(p)try{await J(r.书,r.名)}catch(g){console.warn("[建档] 旧的全局档案没删掉：",g&&g.message)}return console.log("[%s] 主角档案已写入 %s（%d 字节）",t.卡名,u,e.length),w}async function Fe({配置:e}){let t=e.主角档案.条目名,{命中:o}=await z(n=>n===t);return o.length!==1?{数量:o.length}:{数量:1,书:o[0].书,正文:String(o[0].条目.content||"")}}async function Ke(e){if(!e)throw new Error("消息为空");if(typeof createChatMessages=="function")return await createChatMessages([{role:"user",message:e}]),typeof triggerSlash=="function"&&await triggerSlash("/trigger"),{方式:"create"};let t=document.getElementById("send_textarea");if(t)return t.value=e,t.focus(),t.dispatchEvent(new Event("input",{bubbles:!0})),{方式:"input"};throw new Error("拿不到发送通道：既没有 createChatMessages，也没有输入框")}var Ye=e=>e+"_已发建档消息";function Qe(e){try{return!!((typeof getVariables=="function"?getVariables({type:"chat"}):{})||{})[Ye(e)]}catch{return!1}}async function we(e){try{typeof insertOrAssignVariables=="function"&&await insertOrAssignVariables({[Ye(e)]:Date.now()},{type:"chat"})}catch{}}function Xe({配置:e,模板:t,模板版本:o="",远程源:n=[]}){if(Ue(e),!t||typeof t!="object")throw new Error("没给模板");let i=null;async function r(p=3e3){for(let w of n)try{let l=new AbortController,g=setTimeout(()=>l.abort(),p),E=await fetch(w+"?t="+Date.now(),{signal:l.signal,cache:"no-store"});if(clearTimeout(g),!E.ok)continue;let S=await E.text(),M=S.match(/export const 模板 = (\{[\s\S]*?\});\s*$/m);if(!M)continue;return{版本:(S.match(/export const 模板版本 = "([^"]+)"/)||[])[1]||"",模板:JSON.parse(M[1])}}catch{}return null}async function c(){let p=await r();p&&(p.版本&&p.版本<=o||(i=p.模板,console.log("[%s] 模板已更新到 %s",e.卡名,p.版本||"（无版本号）")))}async function u(p){if(!p||!p.玩家段)throw new Error("没有玩家段");if(!e.锚点.includes(p.起点))throw new Error("未知起点："+p.起点);let l=(i||t)[p.起点];if(!l)throw new Error("模板里没有这个起点："+p.起点);let g=await Je({模板:l,玩家:p.玩家段,配置:e}),E=g.树?.玩家||p.玩家段,S=null;try{S=await We({正文:e.主角档案.正文(p.名字,E,p.起点),配置:e})}catch(k){console.warn("[%s] 主角档案写入失败：",e.卡名,k),S={错误:k?.message||String(k)}}if(p.模式==="preset"&&Number.isInteger(Number(p.swipeId))&&Number(p.swipeId)>=1){await we(e.卡名);let k=await Re({swipeId:Number(p.swipeId)});return{...g,模式:"preset",swipeId:Number(p.swipeId),玩家:E,档案:S,切:k,发送:"preset"}}let M="skipped";if(!Qe(e.卡名)){let k=e.消息.正文(p.名字,E,p.起点);M=(await Ke(k)).方式,M!=="input"&&await we(e.卡名)}return{...g,玩家:E,档案:S,发送:M}}return{写入:u,读Initvar:()=>Ge({配置:e}),读主角档案:()=>Fe({配置:e}),尝试更新:c}}var qt=String.raw`
  :host,:root{
    --paper-base:#f3e8d2; --paper-raised:#f9f1df; --paper-sunken:#e8d9bd; --paper-deep:#dcc9a5;
    --p300:#d8be79; --p400:#ba8e4a; --p500:#8c5a2b; --p700:#743e1d; --p900:#5c250f;
    --n300:#c8c3b1; --n400:#aca391; --n500:#8f8270; --n600:#796a5c; --n700:#625349; --n800:#4c3c35; --n900:#352722;
    --ink3:#756342; --jade:#4a6b3a; --jade-bg:#f8feeb; --jade-line:#abbd8a;
    --danger:#a33a2a; --danger-bg:#fff4eb; --danger-line:#ca754a;
    --mono:ui-monospace,Menlo,Consolas,monospace;
    --serif:"Noto Serif SC","Source Han Serif SC","Songti SC",SimSun,serif;
    --sans:-apple-system,"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;
  }
  :host([data-theme="dark"]),#root[data-theme="dark"]{
    --paper-base:#172128; --paper-raised:#131b21; --paper-sunken:#0f161b; --paper-deep:#26343e;
    --p300:#9e7726; --p400:#e2a832; --p500:#d6285a; --p700:#a81c45; --p900:#f2ede1;
    --n300:rgba(242,237,225,.24); --n400:#7c8e97; --n500:#90a0a7; --n600:#a9b4b8; --n700:#c7cac4; --n800:#e4dfd3; --n900:#f2ede1;
    --ink3:#9eb0b8; --jade:#62ba83; --jade-bg:rgba(98,186,131,.14); --jade-line:rgba(98,186,131,.45);
    --danger:#ff7b9d; --danger-bg:rgba(214,40,90,.16); --danger-line:rgba(255,123,157,.5);
  }
  :host{display:block;width:100%;font-family:var(--sans);color:var(--n900)}
  *{box-sizing:border-box;margin:0;padding:0}
  body{margin:0;background:#e6dcc8;padding:14px;font-family:var(--sans);color:var(--n900);display:block}
  #root{width:100%;margin:0 auto;font-family:var(--sans);color:var(--n900)}

  /* 预览条（真机不存在） */
  .demo{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:14px;font:14px var(--mono);color:#7a6a54}
  .demo button{font:14px var(--sans);padding:3px 9px;background:#f3e8d2;border:1px solid #c8c3b1;border-radius:2px;color:#5c4a38;cursor:pointer}
  .demo button[aria-current="true"]{background:#8c5a2b;border-color:#743e1d;color:#f9f1df}

  .card{width:100%!important;background:var(--paper-raised);border:1px solid var(--n300);border-radius:3px;overflow:hidden;
        box-shadow:0 1px 0 rgba(53,39,34,.05),0 14px 30px -20px rgba(53,39,34,.4)}

  /* 顶部 */
  .hd{padding:18px 22px 14px;background:var(--paper-base);border-bottom:1px solid var(--paper-deep);position:relative}
  .hd::after{content:"";position:absolute;left:22px;right:22px;bottom:3px;border-bottom:1px solid rgba(186,142,74,.32)}
  .hd-row{display:flex;align-items:baseline;justify-content:space-between;font:13.5px var(--mono);letter-spacing:.16em;color:var(--ink3)}
  .hd-title{margin-top:8px;font:600 19px/1.3 var(--serif);letter-spacing:.14em;color:var(--p900)}
  .steps{display:flex;gap:0;margin-top:13px}
  .step{flex:1;padding-top:7px;border-top:2px solid var(--paper-deep);font:13.5px var(--sans);letter-spacing:.06em;color:var(--n400);transition:.18s}
  .step[data-on="1"]{border-top-color:var(--p500);color:var(--p700)}
  .step[data-done="1"]{border-top-color:var(--p300);color:var(--n600)}

  /* 页面 */
  .pg{display:none;width:100%;padding:20px 22px 22px}
  @media (max-width:600px){
    body{padding:8px}
    .pg{padding:16px 14px 18px}
  }
  .pg[data-on="1"]{display:block}
  .pg-h{font:600 14px/1.4 var(--serif);letter-spacing:.08em;color:var(--n900);margin-bottom:4px}
  .pg-s{font-size:13.5px;line-height:1.75;color:var(--ink3);margin-bottom:16px}

  /* 声明块 */
  .decl{border:1px solid var(--paper-deep);border-radius:2px;background:var(--paper-base);padding:13px 15px;margin-bottom:10px}
  .decl h4{font:600 12.5px/1.4 var(--sans);letter-spacing:.06em;color:var(--p700);margin-bottom:6px}
  .decl p{font-size:13.5px;line-height:1.85;color:var(--n700)}
  .decl p+p{margin-top:5px}
  .decl b{font-weight:600;color:var(--n900)}
  .gate{display:flex;align-items:flex-start;gap:9px;margin-top:14px;padding:11px 13px;border:1px dashed var(--p300);border-radius:2px;background:var(--paper-sunken);cursor:pointer}
  .gate input{margin-top:2px;accent-color:var(--p500);flex:0 0 auto}
  .gate span{font-size:13.5px;line-height:1.7;color:var(--n800)}

  /* 自检行 */
  .chk{display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px dashed var(--paper-deep)}
  .chk:last-of-type{border-bottom:0}
  .mk{flex:0 0 18px;height:18px;border-radius:2px;display:flex;align-items:center;justify-content:center;font:14px/1 var(--mono);margin-top:1px}
  .mk[data-s="ok"]{background:var(--jade-bg);border:1px solid var(--jade-line);color:var(--jade)}
  .mk[data-s="no"]{background:var(--danger-bg);border:1px solid var(--danger-line);color:var(--danger)}
  .mk[data-s="wait"]{background:var(--paper-sunken);border:1px solid var(--n300);color:var(--n500)}
  .chk-t{flex:1;min-width:0}
  .chk-n{font-size:15px;font-weight:600;color:var(--n900)}
  .chk-d{font-size:14.5px;line-height:1.7;color:var(--ink3);margin-top:2px}
  .chk-d code{font:14px var(--mono);background:var(--paper-sunken);padding:0 4px;border-radius:2px}

  /* 档案 */
  .file{border:1px solid var(--n300);border-radius:2px;background:var(--paper-base);padding:14px 16px;margin-bottom:10px}
  .file[data-empty="1"]{border-style:dashed}
  .file-n{font-size:14.5px;font-weight:600;color:var(--n900)}
  .file-d{font-size:14.5px;line-height:1.75;color:var(--ink3);margin-top:4px}
  .file-b{display:flex;gap:8px;margin-top:11px;flex-wrap:wrap}

  /* 按钮 */
  .btn{font:14px var(--sans);padding:8px 16px;border-radius:2px;cursor:pointer;letter-spacing:.05em;
       background:var(--paper-base);border:1px solid var(--n300);color:var(--n800);transition:.15s}
  .btn:hover{border-color:var(--p400);color:var(--p700)}
  .btn[data-v="main"]{background:var(--p500);border-color:var(--p700);color:var(--paper-raised);font-weight:600}
  .btn[data-v="main"]:hover{background:var(--p700);color:#fff}
  :host([data-theme="dark"]) .btn[data-v="main"]{color:#fff8f5}
  :host([data-theme="dark"]) .started-line{color:#a8e5be;background:rgba(98,186,131,.14);border-color:rgba(98,186,131,.45)}
  :host([data-theme="dark"]) .started-line .dot{background:#62ba83}
  :host([data-theme="dark"]) .lnk{color:#e2a832;border-bottom-color:#9e7726}
  :host([data-theme="dark"]) .lnk:hover{color:#ffd575}
  :host([data-theme="dark"]) .ar .adj{color:#e2a832}

  /* ===== 沉浸模式轻量换肤（仅 data-embed="1"，原生 #0 保持原羊皮纸样式） ===== */
  #root[data-embed="1"]{
    --display:"Crimson Pro","Georgia","Palatino Linotype","Noto Serif SC","Source Han Serif SC",serif;
    --paper-base:rgba(244,243,239,0.92); --paper-raised:rgba(248,247,244,0.88);
    --paper-sunken:rgba(232,231,226,0.90); --paper-deep:rgba(29,32,36,0.14);
    --p300:#a26e1c; --p400:#24697d; --p500:#bd1f46; --p700:#931436; --p900:#1d2024;
    --n300:rgba(29,32,36,0.20); --n400:#7a8086; --n500:#5c6166; --n600:#4c5157;
    --n700:#3d4146; --n800:#292d31; --n900:#1d2024;
    --ink3:#5c6166; --jade:#2e6d48; --jade-bg:rgba(46,109,72,.10); --jade-line:rgba(46,109,72,.42);
    --danger:#bd1f46; --danger-bg:rgba(189,31,70,.09); --danger-line:rgba(189,31,70,.42);
    --chip-on-bg:rgba(189,31,70,.09);
    --bar-grad:linear-gradient(90deg,#24697d,#bd1f46);
    --card-sh:0 8px 24px -14px rgba(24,26,28,.22),0 1px 2px rgba(24,26,28,.06);
  }
  #root[data-embed="1"][data-theme="dark"]{
    --paper-base:rgba(20,27,33,0.88); --paper-raised:rgba(15,21,26,0.84);
    --paper-sunken:rgba(12,17,22,0.88); --paper-deep:rgba(242,237,225,0.14);
    --p300:#e2a832; --p400:#35bdf2; --p500:#d6285a; --p700:#a81c45; --p900:#f2ede1;
    --n300:rgba(242,237,225,0.22); --n400:#7c8e97; --n500:#90a0a7; --n600:#a9b4b8;
    --n700:#c7cac4; --n800:#e4dfd3; --n900:#f2ede1;
    --ink3:#9eb0b8; --jade:#62ba83; --jade-bg:rgba(98,186,131,.14); --jade-line:rgba(98,186,131,.45);
    --danger:#ff7b9d; --danger-bg:rgba(214,40,90,.16); --danger-line:rgba(255,123,157,.50);
    --chip-on-bg:rgba(214,40,90,.20);
    --bar-grad:linear-gradient(90deg,#35bdf2,#d6285a);
    --card-sh:0 16px 36px -18px rgba(0,0,0,.72),0 2px 6px rgba(0,0,0,.35);
  }
  #root[data-embed="1"].card{border-radius:0;border-top:2px solid var(--p500);box-shadow:var(--card-sh)}
  #root[data-embed="1"] .hd::after{left:22px;right:22px;bottom:0;border-bottom:1.5px solid transparent;
    background:linear-gradient(90deg,var(--p500) 0%,var(--p300) 32%,transparent 78%) left bottom/100% 1.5px no-repeat}
  #root[data-embed="1"] .hd-row{font-family:var(--display);font-weight:700;letter-spacing:.18em}
  #root[data-embed="1"] .hd-row span:first-child::before{content:"";display:inline-block;width:6px;height:6px;
    background:var(--p500);transform:rotate(45deg);margin-right:8px;vertical-align:1px}
  #root[data-embed="1"] .hd-title{font:900 italic 21px/1.25 var(--display);letter-spacing:.08em}
  #root[data-embed="1"] .step[data-on="1"]{border-top-width:3px;font-weight:700;color:var(--p500)}
  #root[data-embed="1"] .step[data-done="1"]{border-top-color:var(--p400)}
  #root[data-embed="1"] .decl,#root[data-embed="1"] .file,#root[data-embed="1"] .arch,
  #root[data-embed="1"] .opt,#root[data-embed="1"] .attrs,#root[data-embed="1"] .gate,
  #root[data-embed="1"] .txt,#root[data-embed="1"] .chip,#root[data-embed="1"] .btn{border-radius:0}
  #root[data-embed="1"] .decl{border-left:2.5px solid var(--p400)}
  #root[data-embed="1"] .decl h4{color:var(--p400);font-family:var(--display);letter-spacing:.1em}
  #root[data-embed="1"] .chip[aria-pressed="true"]{background:var(--chip-on-bg);border-color:var(--p500);color:var(--p900);font-weight:700}
  #root[data-embed="1"] .bar i{background:var(--bar-grad)}
  #root[data-embed="1"] .opt{border-left:3px solid var(--p500)}
  #root[data-embed="1"] .btn[data-v="main"]{
    border:0;background:var(--p500);color:#fff8f5;padding:9px 20px;font-weight:700;
    clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);
  }
  #root[data-embed="1"] .btn[data-v="main"]:hover{background:var(--p700);color:#fff}
  #root[data-embed="1"] .btn[data-v="main"]:disabled{clip-path:none}
  #root[data-embed="1"] .lnk{color:var(--p400);border-bottom-color:var(--p400)}
  #root[data-embed="1"] .ar .adj{color:var(--p300)}
  #root[data-embed="1"] .who{border-radius:0;border-left:3px solid var(--jade)}
  #root[data-embed="1"] .pg-h{font:800 15px/1.35 var(--display);letter-spacing:.1em}
  .btn[data-v="danger"]{border-color:var(--danger-line);color:var(--danger);background:var(--danger-bg)}
  .btn:disabled{opacity:.42;cursor:not-allowed}
  .btn:disabled:hover{border-color:var(--n300);color:var(--n800)}
  .foot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:18px;padding-top:14px;border-top:1px solid var(--paper-deep)}
  .foot .tip{font-size:15px;color:var(--n500)}

  /* 建档 */
  .field{margin-bottom:16px}
  .lb{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px}
  .lb b{font:600 12.5px var(--sans);letter-spacing:.06em;color:var(--n900)}
  .lb i{font:14px var(--mono);font-style:normal;color:var(--n500)}
  .races{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px}
  .race{font:14.5px var(--sans);padding:7px 4px;text-align:center;border:1px solid var(--n300);border-radius:2px;
        background:var(--paper-base);color:var(--n700);cursor:pointer;transition:.14s}
  .race:hover{border-color:var(--p400);color:var(--p700)}
  .race[aria-pressed="true"]{background:var(--paper-sunken);border-color:var(--p500);color:var(--p900);font-weight:600}
  .attrs{border:1px solid var(--paper-deep);border-radius:2px;overflow:hidden}
  .ar{display:grid;grid-template-columns:52px 1fr auto;align-items:center;gap:8px;padding:7px 11px;border-bottom:1px solid var(--paper-deep);background:var(--paper-base)}
  .ar:last-child{border-bottom:0}
  .ar .adj{font-style:normal;font-size:12.5px;color:#8a6a44;margin-left:2px}
  .ar .fin{font-style:normal;font-size:12.5px;color:var(--p700);margin:0 2px}
  .ar span{font-size:13.5px;color:var(--n700)}
  .bar{height:3px;background:var(--paper-deep);border-radius:2px;overflow:hidden}
  .bar i{display:block;height:100%;background:var(--p400)}
  .num{display:flex;align-items:center;gap:6px;font:13.5px var(--mono);color:var(--n900)}
  .num button{width:20px;height:20px;line-height:1;border:1px solid var(--n300);background:var(--paper-raised);border-radius:2px;cursor:pointer;color:var(--n700);font:13.5px var(--mono)}
  .num button:hover{border-color:var(--p400);color:var(--p700)}
  .pts{margin-top:8px;font:14.5px var(--mono);color:var(--ink3)}
  .pts b{color:var(--p700)}
  .txt{width:100%;padding:8px 10px;border:1px solid var(--n300);border-radius:2px;background:var(--paper-base);font:14.5px var(--serif);color:var(--n900)}
  .txt:focus{outline:2px solid var(--p300);outline-offset:1px}

  .mode-sw{display:flex;gap:6px;margin:0 0 12px;flex-wrap:wrap}
  .mode-sw button{flex:1 1 140px;padding:7px 10px;border:1px solid var(--n300);border-radius:2px;background:var(--paper-base);color:var(--n700);font:13px/1.4 var(--sans);cursor:pointer;text-align:left}
  .mode-sw button b{display:block;font-weight:600;color:var(--n900)}
  .mode-sw button span{display:block;font-size:12px;color:var(--ink3);margin-top:2px}
  .mode-sw button[aria-pressed="true"]{border-color:var(--p500);background:var(--paper-sunken)}
  .mode-sw button[aria-pressed="true"] b{color:var(--p700)}
  /* 开场 */
  .arc{margin-bottom:18px}
  .arc-h{display:flex;align-items:baseline;gap:9px;margin-bottom:3px}
  .arc-k{font:600 13px var(--serif);letter-spacing:.1em;color:var(--p900)}
  .arc-t{font:14px var(--mono);color:var(--n500);letter-spacing:.04em}
  .arc-s{font-size:14.5px;line-height:1.7;color:var(--ink3);margin-bottom:9px}
  .arc[data-lock="1"] .arc-k{color:var(--n500)}
  .locked{display:flex;align-items:center;gap:8px;padding:11px 14px;border:1px dashed var(--n300);border-radius:2px;
          background:var(--paper-sunken);color:var(--n500);font-size:13.5px;letter-spacing:.03em}

  .opt{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:13px 15px;margin-bottom:8px;
       background:var(--paper-base);border:1px solid var(--n300);border-left:2px solid var(--p300);border-radius:2px;
       font-family:inherit;color:inherit;cursor:pointer;transition:.16s}
  .opt:hover{background:var(--paper-raised);border-color:var(--p400);border-left-color:var(--p500)}
  .opt:active{transform:translateY(1px)}
  .opt-m{flex:0 0 26px;font:600 17px var(--serif);color:var(--p400);text-align:center;border-right:1px solid var(--paper-deep);height:30px;line-height:30px}
  .opt:hover .opt-m{color:var(--p500)}
  .opt-t{flex:1;min-width:0}
  .opt-n{font:600 14px var(--serif);letter-spacing:.06em;color:var(--n900)}
  .opt-d{font-size:14.5px;line-height:1.6;color:var(--ink3);margin-top:2px}
  .opt-a{font:14px var(--mono);color:var(--n400)}
  .opt:hover .opt-a{color:var(--p500)}

  .note{font-size:15px;line-height:1.7;color:var(--n400);margin-top:10px}
  .lnk{color:#8c5a2b;text-decoration:none;border-bottom:1px solid #d8be79;margin-left:6px;font-size:15px}
  .lnk:hover{color:#743e1d}
  .opt:disabled{opacity:.5;cursor:not-allowed;filter:grayscale(.4)}
  .btn:disabled{opacity:.45;cursor:not-allowed}
  .started-line{display:flex;align-items:center;gap:7px;margin-top:14px;padding:8px 12px;
    border:1px solid #abbd8a;border-radius:2px;background:#f8feeb;font-size:14.5px;color:#3a5a2e}
  .started-line b{font-weight:600}
  .started-line .dot{width:5px;height:5px;border-radius:1px;background:#4a6b3a}
  .toast-wrap{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);
    display:flex;flex-direction:column;align-items:center;gap:8px;
    z-index:99999;pointer-events:none}
  .toast{background:#3a5a2e;color:#f4f8ee;font:14.5px/1.6 var(--sans);padding:10px 18px;border-radius:4px;
    box-shadow:0 14px 40px -18px rgba(0,0,0,.75);opacity:0;transform:translateY(8px) scale(.98);
    transition:opacity .2s ease,transform .2s ease;max-width:none;white-space:nowrap;letter-spacing:.02em}
  .toast[data-in="1"]{opacity:.97;transform:none}
  .toast[data-err="1"]{background:#8a2f22}
  .note b{color:var(--n600);font-weight:600}

  .arch{border:1px solid var(--n300);border-radius:2px;background:var(--paper-base);padding:11px 13px;margin-bottom:9px;display:flex;align-items:center;gap:11px}
  .arch-m{flex:0 0 32px;height:32px;border:1px solid var(--p300);border-radius:2px;background:var(--paper-sunken);
          display:flex;align-items:center;justify-content:center;font:600 14px var(--serif);color:var(--p700)}
  .arch-t{flex:1;min-width:0}
  .arch-n{display:block;font-size:15px;font-weight:600;color:var(--n900)}
  .arch-d{display:block;font-size:15px;line-height:1.6;color:var(--ink3);margin-top:2px}
  .arch-b{display:flex;gap:6px;flex:0 0 auto}
  .mini{font:14px var(--sans);padding:4px 9px;border:1px solid var(--n300);border-radius:2px;background:var(--paper-raised);color:var(--n700);cursor:pointer}
  .mini:hover{border-color:var(--p400);color:var(--p700)}
  .mini[data-v="danger"]{border-color:var(--danger-line);color:var(--danger);background:var(--danger-bg)}
  .empty{border:1px dashed var(--n300);border-radius:2px;background:var(--paper-sunken);padding:16px 14px;text-align:center;font-size:13.5px;color:var(--n500);margin-bottom:9px}
  .chips{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px}
  .chip{font:14.5px var(--sans);padding:7px 4px;text-align:center;border:1px solid var(--n300);border-radius:2px;
        background:var(--paper-base);color:var(--n700);cursor:pointer;transition:.14s}
  .chip:hover{border-color:var(--p400);color:var(--p700)}
  .chip[aria-pressed="true"]{background:var(--paper-sunken);border-color:var(--p500);color:var(--p900);font-weight:600}
  .who{display:flex;align-items:center;gap:6px;margin-bottom:14px;padding:8px 12px;border:1px solid var(--jade-line);
       border-radius:2px;background:var(--jade-bg);font-size:14.5px;color:var(--jade)}
  .who b{font-weight:600}
  .pts[data-over="1"] b{color:var(--danger)}
  .pts[data-over="1"] span:last-child{color:var(--danger)}
  @media (max-width:400px){
    body{padding:4px}
    .hd{padding:14px 12px 11px}
    .hd::after{left:12px;right:12px}
    .hd-row{font-size:12px;letter-spacing:.08em}
    .hd-title{font-size:17px}
    .step{font-size:10px;letter-spacing:0}
    .pg{padding:14px 12px 16px}
    .opt{padding:11px 12px;gap:10px}
    .opt-n{font-size:14.5px}
  }`,Vt=String.raw`

  <div class="demo" data-demo="1">
    预览：
    <button data-go="0" aria-current="true">01 声明</button>
    <button data-go="1">02 环境</button>
    <button data-go="2">03 档案</button>
    <button data-go="3">04 建档</button>
    <button data-go="4">05 开场</button>
  </div>

  <div class="card" id="root" data-step="0">

    <div class="hd">
      <div class="hd-row"><span>冒险者登记</span><span>No. 0007</span></div>
      <div class="hd-title" data-fill="卡名"></div>
      <div class="steps">
        <div class="step" data-i="0" data-on="1">声明</div>
        <div class="step" data-i="1">环境</div>
        <div class="step" data-i="2">档案</div>
        <div class="step" data-i="3">建档</div>
        <div class="step" data-i="4">开场</div>
      </div>
    </div>

    <!-- 01 声明 -->
    <section class="pg" data-i="0" data-on="1">
      <div class="pg-h">开始之前</div>

      <div id="decl-box"></div>


      <label class="gate">
        <input type="checkbox" id="agree">
        <span>我已读过上面四段，知道这是二创、知道内容包含死亡与猎奇题材。</span>
      </label>

      <div class="foot">
        <span class="tip">下一步检查运行环境</span>
        <button class="btn" data-v="main" id="btn-next-0" disabled>继续 →</button>
      </div>
    </section>

    <!-- 02 环境 -->
    <section class="pg" data-i="1">
      <div class="pg-h">运行环境</div>

      <div class="chk" data-chk="tavern">
        <span class="mk" data-s="wait">…</span>
        <div class="chk-t">
          <div class="chk-n">酒馆助手（JS-Slash-Runner）
            <a class="lnk" href="https://discord.com/channels/1134557553011998840/1296494001406345318" target="_blank" rel="noopener">原帖</a></div>
        </div>
      </div>

      <div class="chk" data-chk="prompt">
        <span class="mk" data-s="wait">…</span>
        <div class="chk-t">
          <div class="chk-n">提示词模板（ST-Prompt-Template）
            <a class="lnk" href="https://discord.com/channels/1134557553011998840/1336648321963524127" target="_blank" rel="noopener">原帖</a></div>
        </div>
      </div>

      <div class="chk" data-chk="mvu">
        <span class="mk" data-s="wait">…</span>
        <div class="chk-t">
          <div class="chk-n">MVU 变量系统</div>
          <div class="chk-d">卡里自带。如果你装过全局 MVU 脚本，<b>先关掉它</b>，否则两边抢同一个变量表。</div>
        </div>
      </div>

      <div class="chk" data-chk="extra">
        <span class="mk" data-s="wait">…</span>
        <div class="chk-t">
          <div class="chk-n">额外模型解析</div>
        </div>
      </div>

      <div class="chk" data-chk="wb">
        <span class="mk" data-s="wait">…</span>
        <div class="chk-t">
          <div class="chk-n">世界书已导入</div>
        </div>
      </div>


      <div class="foot">
        <button class="btn" data-back="0">← 上一步</button>
        <button class="btn" data-v="main" data-go="2">知道了，继续 →</button>
      </div>
    </section>

    <!-- 03 档案（多份） -->
    <section class="pg" data-i="2">
      <div class="pg-h">角色档案</div>
      <p class="pg-s">也可以不建，那就用默认人设。</p>

      <div id="arch-list"></div>

      <div class="foot">
        <button class="btn" data-back="1">← 上一步</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn" id="btn-default">用默认人设开始</button>
          <button class="btn" data-v="main" id="btn-new">＋ 新建档案</button>
        </div>
      </div>
    </section>

    <!-- 04 建档 -->
    <section class="pg" data-i="3">
      <div class="pg-h" id="edit-h">新建档案</div>
      <p class="pg-s" id="form-note"></p>
      <p class="pg-s" style="margin-top:2px;color:#8f8270">起点在下一步选。它不影响你的角色，只决定你从哪儿开始。</p>

      <div class="field">
        <div class="lb" id="lb-race"><b></b><i id="race-note"></i></div>
        <div class="chips" id="races"></div>
      </div>

      <div class="field">
        <div class="lb" id="lb-job"><b></b><i></i></div>
        <div class="chips" id="jobs"></div>
      </div>

      <div class="field">
        <div class="lb" id="lb-life"><b></b><i></i></div>
        <div class="chips" id="lives"></div>
      </div>

      <div class="field">
        <div class="lb" id="lb-side"><b>副业</b><i></i></div>
        <div class="chips" id="lives2"></div>
        <div class="pg-s" style="margin-top:4px;color:#8f8270;font-size:15px">
          选了只给这三项技能各 +5，加成有限；职能和主职重复时不会生效。
        </div>
      </div>

      <div class="field">
        <div class="lb" id="lb-attr"><b>属性</b><i></i></div>
        <div class="attrs" id="attrs"></div>
        <div class="pts" id="pts"><span>已分配 <b>0</b> / 300</span><span id="pts-warn"></span></div>
      </div>

      <div class="field">
        <div class="lb"><b>名字</b><i id="name-note">可留空 · 建档后不可改名</i></div>
        <input class="txt" id="name" placeholder="留空的话，队友会先问你叫什么">
      </div>

      <div class="field" id="field-extra" hidden>
        <div class="lb" id="lb-extra"><b></b><i></i></div>
        <input class="txt" id="desire" placeholder="">
      </div>

      <div class="foot">
        <button class="btn" data-back="2">← 上一步</button>
        <button class="btn" data-v="main" id="btn-save">存下档案 →</button>
      </div>
    </section>

    <!-- 05 开场 -->
    <section class="pg" data-i="4">
      <div class="pg-h">选择开场</div>
      <p class="pg-s">两个锚点。α 还没写完，先只开 β。</p>

      <div class="who">当前档案：<b id="who-t">默认人设</b></div>

      <div class="arc" data-lock="1">
        <div class="arc-h"><span class="arc-k">α · 讨伐红龙前</span><span class="arc-t">514 年 2 月 23 日</span></div>
        <p class="arc-s">队伍没散，法琳没被吞。</p>
        <div class="locked"><span>尚未开放</span><span style="opacity:.6">·</span><span>后续版本开放</span></div>
      </div>

      <div class="arc">
        <div class="arc-h"><span class="arc-k">β · 正篇开始</span><span class="arc-t">514 年 3 月 16 日</span></div>
        <p class="arc-s">莱欧斯、玛露希尔和齐尔查克再次进入迷宫，营救法琳。</p>

        <div id="mode-box"></div>
        <div id="opt-box"></div>
      </div>


      <div class="foot">
        <button class="btn" data-back="2">← 改档案</button>
        <span class="tip" id="pick-tip">选定后进入正文</span>
      </div>

      <div id="started-box" hidden></div>
    </section>

  </div>`;function Ze(e,t={}){let o=t.配置||{},n=o.向导||{},i=t.写入||null,r=n.技能包||{},u=!!(t.影子根&&typeof e.attachShadow=="function")?e.shadowRoot||e.attachShadow({mode:"open"}):e,p=t.文档||e.ownerDocument||document,w=!!t.内嵌,l=a=>u.querySelector("#"+a),g={};(n.选项组||[]).forEach(a=>{g[a.槽]=a});let E=a=>g[a]&&g[a].选项||[],S=a=>E(a).map(s=>Array.isArray(s)?s:[s,""]),M=n.属性||{},k=M.标签||"属性",C=M.合计上限==null?300:M.合计上限,j=n.种族修正||{};function Z(){return j[m.race]||[0,0,0,0,0,0]}let ee=M.单项||[30,70],A=(n.额外字段||[])[0]||null;if(u.innerHTML="",!u.querySelector("#mf-setup-style")){let a=p.createElement("style");a.id="mf-setup-style",a.textContent=qt,u.appendChild(a)}let se=p.createElement("div");se.className="mf-setup-body",se.innerHTML=Vt,u.appendChild(se);function Ee(a){let s=a==="dark"?"dark":"light";try{e.setAttribute("data-theme",s)}catch{}let d=l("root");d&&d.setAttribute("data-theme",s)}if(t.主题&&Ee(t.主题),w){try{e.setAttribute("data-embed","1")}catch{}let a=l("root");a&&a.setAttribute("data-embed","1")}u.querySelectorAll("[data-fill]").forEach(a=>{let s=a.getAttribute("data-fill");a.textContent=(s==="卡名"?o.卡名:n[s])||""}),t.预览||u.querySelectorAll("[data-demo]").forEach(a=>{a.style.display="none"}),n.说明&&(l("form-note").textContent=n.说明),["race","job","life","side"].forEach(a=>{let s=g[a],d=l("lb-"+a);if(!s||!d)return;d.querySelector("b").textContent=s.标签||"";let v=d.querySelector("i");v&&(v.textContent=s.说明||"")});{let a=l("lb-attr");if(a){a.querySelector("b").textContent=k;let s=a.querySelector("i");s&&(s.textContent=M.说明||"购点合计 ≤"+C+" · 单项 "+ee[0]+"–"+ee[1]+"（种族修正另算，不计入合计）")}}A&&(l("field-extra").hidden=!1,l("lb-extra").querySelector("b").textContent=A.标签||"",l("lb-extra").querySelector("i").textContent=A.说明||"",l("desire").setAttribute("placeholder",A.占位||""),A.最大长度&&l("desire").setAttribute("maxlength",A.最大长度));let G="free",it=(n.起点||[]).some(a=>Number.isInteger(a.swipeId)&&a.swipeId>=1),ce=u.querySelector("#mode-box");ce&&it&&(ce.className="mode-sw",ce.innerHTML='<button type="button" data-mode="free" aria-pressed="true"><b>AI 自由开局（推荐自定义）</b><span>脚本拼接玩家档与模板写入世界书 [initvar]，由 AI 现写第一段</span></button><button type="button" data-mode="preset" aria-pressed="false"><b>预制开场直开（alternate_greetings）</b><span>写入世界书 [initvar] 与主角档案 → 切到对应开场白（不发首句）</span></button>');let Me=u.querySelector("#opt-box");Me&&(Me.innerHTML=(n.起点||[]).map(a=>{let s=a.禁用?' data-off="1"':"";return'<button class="opt" data-opt="'+a.id+'"'+s+(a.禁用?" disabled":"")+'><span class="opt-m">'+(a.标记||"")+'</span><span class="opt-t"><span class="opt-n">'+(a.名||"")+'</span><span class="opt-d">'+(a.禁用?a.原因||"暂不可选":a.描述||"")+'</span></span><span class="opt-a">'+(a.禁用?"—":"进入 →")+"</span></button>"}).join(""));async function st(){let a=(b,x,y)=>{let L=u.querySelector('[data-chk="'+b+'"]');if(!L)return;let _=L.querySelector(".mk");if(_&&(_.setAttribute("data-s",x),_.textContent=x==="ok"?"√":x==="no"?"×":"…"),y){let T=L.querySelector(".chk-d");T||(T=p.createElement("div"),T.className="chk-d",L.querySelector(".chk-t").appendChild(T)),T.textContent=y}},s=b=>{try{return typeof window[b]<"u"}catch{return!1}};a("tavern",s("TavernHelper")||s("eventOn")||s("getVariables")?"ok":"no",s("TavernHelper")||s("getVariables")?"":"没探到酒馆助手：界面、状态条、向导都靠它挂载。");let d=!1;try{d=typeof getvar=="function"||typeof getChatMessages=="function"}catch{d=!1}a("prompt",d?"ok":"no",d?"":"没探到提示词模板（ST-Prompt-Template）：世界书里的 EJS 控制器不会渲染。");let v=()=>{try{if(typeof window.Mvu<"u"&&window.Mvu)return window.Mvu;if(window.parent&&window.parent!==window&&typeof window.parent.Mvu<"u"&&window.parent.Mvu)return window.parent.Mvu}catch{}return null};v()?a("mvu","ok",""):(a("mvu","…","正在等待 MVU 初始化；若一直未勾上，检查脚本「迷宫饭·MVU」或先关掉全局 MVU 脚本。"),(async()=>{try{typeof waitGlobalInitialized=="function"&&await Promise.race([waitGlobalInitialized("Mvu"),new Promise(b=>setTimeout(b,8e3))])}catch{}for(let b=0;b<20;b++){if(v()){a("mvu","ok","已就绪。");return}await new Promise(x=>setTimeout(x,400))}})().catch(()=>{}));let h=!1,f=[];try{if(typeof getCharLorebooks=="function"){let b=await getCharLorebooks();b&&b.primary&&f.push(b.primary),b&&Array.isArray(b.additional)&&f.push.apply(f,b.additional)}}catch{}if(!f.length)try{typeof getLorebookNames=="function"&&(f=await getLorebookNames()||[])}catch{f=[]}if(!f.length)try{let b=typeof SillyTavern<"u"&&SillyTavern.getContext?SillyTavern.getContext():null,x=b&&b.chatMetadata&&b.chatMetadata.world_info;x&&f.push(x)}catch{}h=f.length>0,a("wb",h?"ok":"…",h?"读到："+f.slice(0,3).join("、"):"没读到角色卡绑定的世界书，在酒馆的角色世界书面板确认一下。"),a("extra","…","这一项脚本探不到：请自行确认「额外模型解析」已开。")}let _e=u.querySelector("#decl-box");_e&&(_e.innerHTML=(n.声明||[]).map(a=>'<div class="decl"><h4>'+a.h+"</h4>"+a.p.map(s=>"<p>"+s+"</p>").join("")+"</div>").join("")),Promise.resolve(st()).catch(function(){});function de(){try{if(window.parent&&window.parent!==window)return window.parent.document}catch{}return document}let W=a=>a&&a.clientWidth||0;function ct(){try{if(window.parent&&window.parent!==window)return window.parent}catch{}return window}function Se(a){if(!a||!a.clientWidth)return 0;try{let s=ct().getComputedStyle(a),d=(parseFloat(s.paddingLeft)||0)+(parseFloat(s.paddingRight)||0);return Math.max(0,a.clientWidth-d)}catch{return a.clientWidth}}function dt(){let a=de();try{let f=window.frameElement,b=f&&f.closest?f.closest(".mes_text"):null,x=Se(b);if(x>0)return x}catch{}let s=a.querySelector("#chat .mes_text")||a.querySelector(".mes_text"),d=Se(s);if(d>0)return d;let v=a.querySelector("#chat .mes")||a.querySelector(".mes");if(v){let f=v.querySelector(".avatar"),b=W(v)-(f?W(f)+8:0);if(b>0)return b}let h=W(a.querySelector("#chat"));if(h>0)return h-32;try{let f=window.frameElement;if(f&&f.getBoundingClientRect){let b=f.getBoundingClientRect().width;if(b>0)return b}}catch{}return W(e.parentElement)||window.innerWidth}function q(){let a=e.querySelector("#root");if(!a)return;let s=de(),d=getComputedStyle(document.body),v=(parseFloat(d.paddingLeft)||0)+(parseFloat(d.paddingRight)||0),h=dt(),f=s.querySelector("#chat"),b=0;f&&(h=Math.min(h,W(f)-8),b=Math.max(0,(f.offsetWidth||0)-(f.clientWidth||0)));let x=h<=360?6:16,y=Math.max(180,Math.min(2e3,Math.floor(h-v-b-x)));a.dataset.w!==String(y)&&(a.dataset.w=String(y),a.style.setProperty("width",y+"px","important"),a.style.setProperty("max-width",y+"px","important"))}let le=[],U=0,F=null,pe=!1;if(!w){le=[0,120,500,1200].map(a=>setTimeout(q,a)),window.addEventListener("resize",q);try{window.parent.addEventListener("resize",q)}catch{}try{let a=de();"ResizeObserver"in window&&(F=new ResizeObserver(q),["#chat","#chat .mes_text",".mes"].forEach(s=>{let d=a.querySelector(s);d&&F.observe(d)}))}catch{}U=setInterval(()=>{if(pe||!p.body||!p.body.contains(e)){clearInterval(U),U=0;return}q()},400)}var I=null,K=M.键||[],m={race:"长身人",job:"游侠",life:"不选",side:"不选",name:"",desire:"",attrs:[50,50,50,50,50,50],editing:-1};function lt(a){var s={},d=[];function v(_,T){(_||[]).forEach(function(He){var be=He[0],Oe=He[1];(!s[be]||Oe>s[be].value)&&(s[be]={value:Oe,source:T})})}var h=a.job?r[a.job]:null,f=a.life?r[a.life]:null,b=a.side?r[a.side]:null;if(h&&v(h.技能,a.job+"·主职"),f&&v(f.技能,a.life+(h?"·生活":"·主职")),b){var x=[].concat(h?h.职能:[],f?f.职能:[]),y=(b.职能||[]).filter(function(_){return x.indexOf(_)>=0});y.length?d.push("副业「"+a.side+"」与主职职能重复（"+y.join("、")+"），已忽略副业技能"):v(b.副业,a.side+"·副业")}!h&&!f&&!b&&d.push("没有选中任何带技能包的槽位：技能为空");var L=Object.keys(s);return{技能:L.map(function(_,T){return{uid:"sk_"+(T+1),name:_,value:s[_].value,source:s[_].source}}),警告:d}}function ue(){let a=o.玩家段||{};return{骨架:a.骨架||{},槽字段:a.槽字段||{},属性字段:a.属性字段||"属性",技能字段:a.技能字段||"技能"}}function te(a,s,d){if(s){for(var v=s.split("."),h=a,f=0;f<v.length-1;f++)(h[v[f]]==null||typeof h[v[f]]!="object")&&(h[v[f]]={}),h=h[v[f]];h[v[v.length-1]]=d}}function P(a,s){if(s)return s.split(".").reduce(function(d,v){return d?.[v]},a)}function Ce(a){var s=ue(),d=JSON.parse(JSON.stringify(s.骨架)),v={race:m.race,job:m.job,life:m.life,side:m.side};Object.keys(s.槽字段).forEach(function(x){var y=v[x];y==="不选"&&(y=""),te(d,s.槽字段[x],y)});var h={},f=Z();K.forEach(function(x,y){h[x]=Math.max(5,Math.min(95,m.attrs[y]+(f[y]||0)))}),te(d,s.属性字段,h);var b=lt(v);return b.警告.length&&console.warn("[建档] 技能生成警告：",b.警告),te(d,s.技能字段,b.技能),A&&A.字段&&te(d,A.字段,a||""),d}function pt(a,s){var d=ue();m.race=P(a,d.槽字段.race)||"",m.job=P(a,d.槽字段.job)||"",m.life=P(a,d.槽字段.life)||"不选",m.side=P(a,d.槽字段.side)||"不选";var v=P(a,d.属性字段)||{},h=Z();m.attrs=K.map(function(f,b){if(Array.isArray(s)&&s.length===K.length)return s[b];var x=v[f]==null?50:v[f];return Math.max(30,Math.min(70,x-(h[b]||0)))}),m.desire=A&&A.字段&&P(a,A.字段)||""}var O=l("root"),ut=u.querySelectorAll(".pg"),ft=u.querySelectorAll(".step"),bt=u.querySelectorAll(".demo button");function ae(a,s,d,v){a.innerHTML="",s.forEach(function(h){var f=Array.isArray(h)?h[0]:h,b=p.createElement("button");b.type="button",b.className="chip",b.textContent=f,b.setAttribute("aria-pressed",f===d?"true":"false"),b.onclick=function(){v(f)},a.appendChild(b)})}function je(a){var s=S("race").filter(function(d){return d[0]===a})[0];l("race-note").textContent=a+" · "+(s?s[1]:"")}function re(){ae(l("races"),S("race"),m.race,function(a){m.race=a,m.dirty=1,je(a),re()}),je(m.race)}function B(){ae(l("jobs"),S("job"),m.job,function(a){m.job=a,m.dirty=1,B()}),ae(l("lives"),S("life"),m.life,function(a){m.life=a,m.dirty=1,B()}),(function(){var a=S("life").map(function(s){return Array.isArray(s)?s[0]:s}).filter(function(s){return s!=="不选"&&s!==m.life});a.unshift("不选"),m.side!=="不选"&&a.indexOf(m.side)<0&&(m.side="不选"),ae(l("lives2"),a,m.side,function(s){m.side=s,m.dirty=1,B()})})()}function Ae(){return m.attrs.reduce(function(a,s){return a+s},0)}function ne(){var a=l("attrs");a.innerHTML="",m.attrs.forEach(function(h,f){var b=p.createElement("div");b.className="ar";var x=Z()[f]||0,y=Math.max(5,Math.min(95,h+x));b.innerHTML="<span>"+K[f]+'</span><span class="bar"><i style="width:'+y+'%"></i></span><span class="num"><button type="button" data-a="'+f+'" data-d="-1">−</button><b>'+h+"</b>"+(x?'<em class="adj" title="种族修正">'+(x>0?"+":"")+x+'</em><i class="fin">→'+y+"</i>":"")+'<button type="button" data-a="'+f+'" data-d="1">+</button></span>',a.appendChild(b)});var s=Ae(),d=s>C,v=l("pts");v.querySelector("b").textContent=s,v.setAttribute("data-over",d?"1":"0"),l("pts-warn").textContent=d?"超出 "+(s-C)+" 点":"",l("btn-save").disabled=d}function V(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Le(){var a=l("arch-list");if(a.innerHTML="",!I){a.innerHTML='<div class="empty">还没有档案。建一份，或者直接用默认人设开始。</div>';return}var s=ue(),d=I.玩家段,v=Object.keys(s.槽字段).map(function(L){return P(d,s.槽字段[L])||""}).filter(Boolean).join(" · "),h=P(d,s.属性字段)||{},f=K.map(function(L){return h[L]}).join(" / "),b=P(d,s.技能字段)||[],x=A&&P(d,A.字段)||"",y=p.createElement("div");y.className="arch",y.innerHTML='<span class="arch-m">'+V(I.name.charAt(0))+'</span><span class="arch-t"><span class="arch-n">'+V(I.name)+'</span><span class="arch-d">'+V(v+" · "+f)+'</span><span class="arch-d">技能 '+b.length+" 项"+(x?"　「"+V(x)+"」":"")+'</span></span><span class="arch-b"><button class="mini" data-edit="1">改</button></span>',a.appendChild(y)}function $(a){a=Math.max(0,Math.min(4,a)),O.setAttribute("data-step",a),ut.forEach(function(s){s.setAttribute("data-on",+s.dataset.i===a?"1":"0")}),ft.forEach(function(s){var d=+s.dataset.i;s.setAttribute("data-on",d===a?"1":"0"),s.setAttribute("data-done",d<a?"1":"0")}),bt.forEach(function(s){s.setAttribute("aria-current",+s.dataset.go===a?"true":"false")}),a===2&&Le()}function Ne(a){l("who-t").textContent=a||"默认人设"}var Y=null;function H(a,s){Y||(Y=p.createElement("div"),Y.className="toast-wrap",u.appendChild(Y));var d=p.createElement("div");d.className="toast",s==="err"&&d.setAttribute("data-err","1"),d.textContent=a,Y.appendChild(d),requestAnimationFrame(function(){d.setAttribute("data-in","1")}),setTimeout(function(){d.removeAttribute("data-in"),setTimeout(function(){d.remove()},200)},2600)}async function gt(a){if(!(O.dataset.started==="1"||O.dataset.busy==="1")){O.dataset.busy="1";var s=(l("who-t").textContent||"").trim()||"默认人设",d=(n.起点||[]).filter(function(_){return String(_.id)===String(a)})[0]||{},v=d.标签||d.名||"",h=I&&!m.dirty?JSON.parse(JSON.stringify(I.玩家段)):Ce((l("desire").value||"").trim()),f={名字:s,玩家段:h,起点:d.键||a,模式:G};G==="preset"&&Number.isInteger(d.swipeId)&&d.swipeId>=1&&(f.swipeId=d.swipeId),e.dispatchEvent(new CustomEvent("setup:payload",{detail:f,bubbles:!0})),console.log("[迷宫饭] 载荷",f);var b=Array.prototype.slice.call(O.querySelectorAll("button, input, select, .chip"));b.forEach(function(_){_.disabled=!0});var x=l("pick-tip");x.textContent="正在写入…";try{var y=null;typeof i=="function"&&(y=await i(f)),O.dataset.started="1",x.textContent="已开始";var L=l("started-box");L.hidden=!1,L.className="started-line",L.innerHTML='<span class="dot"></span>已开始 · <b>'+V(s)+"</b> · "+V(v)+(y&&y.书?'<span style="margin-left:8px;opacity:.6">'+V(y.书)+"</span>":"")+(y?"":'<span style="margin-left:auto;opacity:.6">演示态</span>'),y?y.模式==="preset"?H("迷宫饭 · 已写入主角档案并切到预制开场 #"+y.swipeId):(H("迷宫饭 · 变量已写入（"+y.字节数+" 字节）"),setTimeout(function(){H("迷宫饭 · 条目："+y.条目名)},240),setTimeout(function(){y.发送==="input"?H("迷宫饭 · 已填入输入框，请按发送"):y.发送==="skipped"?H("迷宫饭 · 建档消息之前已发过，跳过"):H("迷宫饭 · 建档消息已发送，等第一段")},480)):(H("迷宫饭 · 模拟写入：变量已就位"),setTimeout(function(){H("迷宫饭 · 模拟写入：条目已替换")},240),setTimeout(function(){H("迷宫饭 · 模拟写入：消息已发送")},480))}catch(_){console.error("[迷宫饭] 写入失败",_),x.textContent="写入失败，可重试",H("迷宫饭 · 写入失败："+(_&&_.message||_),"err"),O.dataset.started="",b.forEach(function(T){T.disabled=!1})}finally{O.dataset.busy="0"}}}function Pe(a){var s;if(s=a.target.closest("[data-go]")){$(+s.dataset.go);return}if(s=a.target.closest("[data-back]")){$(+s.dataset.back);return}if(s=a.target.closest("[data-mode]")){G=s.dataset.mode==="preset"?"preset":"free",Array.prototype.forEach.call(O.querySelectorAll("[data-mode]"),function(L){L.setAttribute("aria-pressed",L.dataset.mode===G?"true":"false")});var d=l("pick-tip");d&&(d.textContent=G==="preset"?"选定后切换至对应预制开场并重载变量":"选定后写入世界书 [initvar] 并生成首段");return}if(s=a.target.closest("[data-a]")){var v=+s.dataset.a,h=+s.dataset.d,f=m.attrs[v]+h;if(f<ee[0]||f>ee[1])return;var b=Ae()+h;if(b>C)return;m.attrs[v]=f,m.dirty=1,ne();return}if(s=a.target.closest("[data-edit]")){var x=I;if(!x)return;pt(x.玩家段,x.底值),m.name=x.name,m.desire=A&&P(x.玩家段,A.字段)||"",m.editing=1;var y=l("name");y.value=x.name,y.disabled=!0,l("desire").value=P(x.玩家段,A.字段)||"",l("name-note").textContent="建档后不可改名",l("edit-h").textContent="修改档案 · "+x.name,re(),B(),ne(),$(3);return}(s=a.target.closest(".opt"))&&gt(s.dataset.opt)}u.addEventListener("click",Pe);var fe=l("agree"),Ie=l("btn-next-0");fe.addEventListener("change",function(){Ie.disabled=!fe.checked,Ie.setAttribute("data-go",fe.checked?"1":"")}),l("btn-new").onclick=function(){m={race:"长身人",job:"游侠",life:"不选",side:"不选",name:"",desire:"",attrs:[50,50,50,50,50,50],editing:-1};var a=l("name");a.value="",a.disabled=!1,l("desire").value="",l("name-note").textContent="可留空 · 建档后不可改名",m.editing=-1,l("edit-h").textContent="新建档案",re(),B(),ne(),$(3)},l("btn-default").onclick=function(){I=null,Ne("默认人设"),m.editing=-1,$(4)},l("btn-save").onclick=function(){var a=(l("desire").value||"").trim(),s=m.editing>=0&&I?I.name:"",d={name:s||(l("name").value||"").trim()||"无名",底值:m.attrs.slice(0),玩家段:Ce(a)};I=d,m.dirty=0,m.editing=-1,Ne(d.name),$(4)};function Te(a){a.target&&a.target.id==="name"&&(m.name=a.target.value)}return u.addEventListener("input",Te),re(),B(),ne(),Le(),{设定主题:Ee,销毁(){if(!pe){if(pe=!0,le.forEach(a=>clearTimeout(a)),le=[],U&&(clearInterval(U),U=0),F){try{F.disconnect()}catch{}F=null}if(!w){try{window.removeEventListener("resize",q)}catch{}try{window.parent.removeEventListener("resize",q)}catch{}}try{u.removeEventListener("click",Pe)}catch{}try{u.removeEventListener("input",Te)}catch{}u.innerHTML=""}}}}var at="mf-setup";function rt(){return document.getElementById(at)}function ke(){try{if(window.parent&&window.parent!==window&&window.parent.document)return window.parent}catch{}return window}function Dt(e){e.addEventListener("setup:done",function(){try{if(e.querySelector(".mf-mode-pick"))return;let t=document.createElement("div");t.className="mf-mode-pick",t.style.cssText='margin:10px 0 0;padding:10px 12px;border:1px solid #c9b998;background:#f7f1e3;color:#2f261e;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font:13px/1.5 -apple-system,"PingFang SC","Noto Sans SC",sans-serif';let o=document.createElement("span");o.textContent="建档已完成，选择接下来的阅读界面：",t.appendChild(o);let n=document.createElement("span");n.style.cssText="display:inline-flex;gap:8px;flex-wrap:wrap";let i=document.createElement("button");i.type="button",i.textContent="继续原生界面",i.style.cssText="padding:5px 11px;border:1px solid #9f8d6f;background:transparent;color:#3d3227;font:600 12.5px/1.2 sans-serif;cursor:pointer",i.addEventListener("click",function(){t.parentNode&&t.parentNode.removeChild(t)});let r=document.createElement("button");r.type="button",r.textContent="进入沉浸模式 →",r.style.cssText="padding:5px 12px;border:0;background:#bd1f46;color:#fff8f5;font:700 12.5px/1.2 sans-serif;cursor:pointer",r.addEventListener("click",function(){let c=ke();try{c.localStorage.setItem("dmk:mode","immersion")}catch{}try{if(c.__DMK_SHELL__&&typeof c.__DMK_SHELL__.进入沉浸=="function"){c.__DMK_SHELL__.进入沉浸();return}}catch{}o.textContent="已记住沉浸模式偏好；若未自动切换，请点右侧面板顶部的「沉浸」。"}),n.appendChild(i),n.appendChild(r),t.appendChild(n),e.appendChild(t)}catch(t){console.warn("[迷宫饭·向导] 挂载模式衔接条失败",t&&t.message)}})}function Ut(e){try{if(!e||e.querySelector(".mf-im-tip"))return;let t=document.createElement("div");t.className="mf-im-tip",t.style.cssText='margin:0 0 10px;padding:9px 12px;border:1px solid #d8be79;background:#f9f1df;color:#352722;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font:13px/1.5 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;border-radius:3px';let o=document.createElement("span");o.style.cssText="flex:1 1 220px;min-width:0",o.textContent="本卡支持全屏沉浸模式（随时可点屏幕右侧悬浮锅图标 → 顶部「沉浸」切换）",t.appendChild(o);let n=document.createElement("span");n.style.cssText="display:inline-flex;align-items:center;gap:6px;flex:0 0 auto";let i=document.createElement("button");i.type="button",i.className="mf-im-tip-go",i.textContent="切到沉浸模式 →",i.style.cssText="padding:5px 12px;border:0;background:#bd1f46;color:#fff8f5;font:700 12.5px/1.2 sans-serif;cursor:pointer;white-space:nowrap;border-radius:2px",i.addEventListener("click",function(){let c=ke();try{c.localStorage.setItem("dmk:mode","immersion")}catch{}try{if(c.__DMK_SHELL__&&typeof c.__DMK_SHELL__.进入沉浸=="function"){c.__DMK_SHELL__.进入沉浸();return}}catch{}o.textContent="已记住沉浸模式偏好；若未自动切换，请点右侧悬浮锅图标 → 顶部「沉浸」。"});let r=document.createElement("button");r.type="button",r.setAttribute("aria-label","关闭提示"),r.textContent="×",r.style.cssText="width:26px;height:26px;padding:0;border:1px solid #c8c3b1;background:transparent;color:#625349;font:15px/1 sans-serif;cursor:pointer;border-radius:2px",r.addEventListener("click",function(){t.parentNode&&t.parentNode.removeChild(t)}),n.appendChild(i),n.appendChild(r),t.appendChild(n),e.insertBefore(t,e.firstChild||null)}catch(t){console.warn("[迷宫饭·向导] 挂载顶部沉浸提示条失败",t&&t.message)}}function nt(e,t={}){if(!e)return null;t.内嵌||Dt(e);let o=Xe({配置:me,模板:De,模板版本:ve}),n=Ze(e,{配置:me,影子根:!!t.影子根,内嵌:!!t.内嵌,主题:t.主题||"",文档:t.文档||e.ownerDocument||document,预览:!!t.预览,写入:async i=>{let r=await o.写入(i);return e.dispatchEvent(new CustomEvent("setup:done",{detail:r,bubbles:!0})),r}});return t.内嵌||Ut(e),n}function ot(){try{let e=ke();e.__DMK_SETUP_LOADER__={版本:ve,挂载:nt};try{e.dispatchEvent(new(e.Event||Event)("dmk-setup-ready"))}catch{}}catch{}}function et(e){ot(),nt(e,{内嵌:!1})}ot();var tt=rt();if(tt)et(tt);else{let e=0,t=setInterval(()=>{e+=1;let o=rt();o?(clearInterval(t),et(o)):e>40&&(clearInterval(t),console.warn("[迷宫饭·向导] 首楼没有 #"+at+"，检查首楼正则是否生效"))},250)}export{nt as 挂载迷宫饭向导};
