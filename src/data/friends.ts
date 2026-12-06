/**
 * 友情链接。
 *
 * 每项：{ name: 站点名, url: 地址, desc: 一句话描述（可选） }
 * 加友链直接往数组里加一条即可。
 */
export type Friend = {
  name: string;
  url: string;
  desc?: string;
};

export const friends: Friend[] = [
  {
    name: 'Aeroria',
    url: 'https://symetro.net/',
    desc: "AeriFox's Meadow",
  },
  {
    name: 'XXXUAN的小窝',
    url: 'https://xxxuan-nxd.github.io/',
    desc: 'XXXUAN的赛博小窝！',
  },
  {
    name: 'TwinConnectMonai',
    url: 'https://sbu.monai.ccwu.cc/',
    desc: '一个好用的国模逆向',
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
