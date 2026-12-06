/**
 * 友情链接。
 *
 * 每项：{ name: 站点名, nameEn: 英文名（可选）, url: 地址,
 *        desc: 一句话描述（可选）, descEn: 英文描述（可选） }
 * 加友链直接往数组里加一条即可。英文站优先用 nameEn / descEn。
 */
export type Friend = {
  name: string;
  nameEn?: string;
  url: string;
  desc?: string;
  descEn?: string;
};

export const friends: Friend[] = [
  {
    name: 'Aeroria',
    nameEn: 'Aeroria',
    url: 'https://symetro.net/',
    desc: "AeriFox's Meadow",
    descEn: "AeriFox's Meadow",
  },
  {
    name: 'XXXUAN的小窝',
    nameEn: "XXXUAN's Nest",
    url: 'https://xxxuan-nxd.github.io/',
    desc: 'XXXUAN的赛博小窝！',
    descEn: "XXXUAN's cyber den!",
  },
  {
    name: 'TwinConnectMonai',
    url: 'https://sbu.monai.ccwu.cc/',
    desc: '一个好用的国模逆向',
    descEn: 'A handy domestic LLM reverse-engineering service',
  },
  {
    name: 'lsfdc的小窝',
    url: 'https://www.lsfstudio.top/',
    desc: '本网站由张子安07和张子安δ赞助播出，你可以搁里边注册账号发文章，我忘宣传了。',
  },
  {
    name: 'MukdenCraft',
    url: 'https://mukdencraft.top/mc/',
    desc: '处取意奉天旧城的Minecraft工坊，供生存、营造与闲游。',
  },
  {
    name: 'NB-TTS Studio',
    url: 'https://api.lsfstudio.top:65535/nbtts/webui',
    desc: '牛逼的中文语音合成。由张子安δ主导，张子安δ和07搭建。彭罗斯阶梯和一代目的力作。',
  },
];
