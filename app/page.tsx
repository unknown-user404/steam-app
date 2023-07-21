'use client';

import Image from 'next/image'
import Footer from '../components/Footer.tsx'
import Main from '../components/Main.tsx'
import AjaxTest from '../components/ajax.tsx'

export default function Home() {

  var steam = {
    "game_count": 38,
    "games": [
      {
        "appid": 4540,
        "name": "Titan Quest",
        "playtime_forever": 4,
        "img_icon_url": "d59f857aed0d38c69960a9d80e3d23e0863f4e01",
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1312009200,
        "playtime_disconnected": 0
      },
      {
        "appid": 4550,
        "name": "Titan Quest: Immortal Throne",
        "playtime_forever": 5358,
        "img_icon_url": "e06510f40941e9ac62688d34a57c293594049274",
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1336460400,
        "playtime_disconnected": 0
      },
      {
        "appid": 475150,
        "name": "Titan Quest Anniversary Edition",
        "playtime_forever": 0,
        "img_icon_url": "be3384e7936f548303c77ee2abc4c9026285f554",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 0,
        "playtime_disconnected": 0
      },
      {
        "appid": 7670,
        "name": "BioShock",
        "playtime_forever": 127,
        "img_icon_url": "9a7c9f640a76e6a32592277dbbc36a0f6da05372",
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 86400,
        "playtime_disconnected": 0
      },
      {
        "appid": 409710,
        "name": "BioShock Remastered",
        "playtime_forever": 0,
        "img_icon_url": "eb72262cd3ccc3219dd76392be3b60a4b6cbfd38",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 0,
        "playtime_disconnected": 0
      },
      {
        "appid": 4500,
        "name": "S.T.A.L.K.E.R.: Shadow of Chernobyl",
        "playtime_forever": 24,
        "img_icon_url": "c57f5fdde74464aed0a09c2e5dd41f8973cbee8d",
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1326009600,
        "playtime_disconnected": 0
      },
      {
        "appid": 7940,
        "name": "Call of Duty 4: Modern Warfare (2007)",
        "playtime_forever": 1679,
        "img_icon_url": "b40c43b0b14b7e124553e0220581a1b9ef8e38bf",
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1365836400,
        "playtime_disconnected": 0
      },
      {
        "appid": 500,
        "name": "Left 4 Dead",
        "playtime_forever": 288,
        "img_icon_url": "428df26bc35b09319e31b1ffb712487b20b3245c",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 86400,
        "content_descriptorids": [
          2,
          5
        ],
        "playtime_disconnected": 0
      },
      {
        "appid": 22370,
        "name": "Fallout 3 - Game of the Year Edition",
        "playtime_forever": 1,
        "img_icon_url": "21d7090bdea8f6685ca730850b7b55acfdb92732",
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1413170314,
        "playtime_disconnected": 1
      },
      {
        "appid": 8980,
        "name": "Borderlands GOTY",
        "playtime_forever": 6458,
        "img_icon_url": "eb45fb32b7f4e75564a30a52aa3c35a191253ea0",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1342076400,
        "playtime_disconnected": 0
      },
      {
        "appid": 729040,
        "name": "Borderlands GOTY Enhanced",
        "playtime_forever": 0,
        "img_icon_url": "aba56aae141ef1495cef3534163beb1664b417c0",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 0,
        "content_descriptorids": [
          1,
          2,
          5
        ],
        "playtime_disconnected": 0
      },
      {
        "appid": 45760,
        "name": "Ultra Street Fighter IV",
        "playtime_forever": 24826,
        "img_icon_url": "473fcea2eb516528608dff7f9e3e61009d76a282",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1455682581,
        "playtime_disconnected": 24826
      },
      {
        "appid": 19680,
        "name": "Alice: Madness Returns",
        "playtime_forever": 321,
        "img_icon_url": "a9dc16a5a8293cea1c1d934bdbc08721708b1399",
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1338793200,
        "playtime_disconnected": 0
      },
      {
        "appid": 28050,
        "name": "Deus Ex: Human Revolution",
        "playtime_forever": 274,
        "img_icon_url": "6c7ccd62c124ae63820e06ed9b24d4559c5b0b1f",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1374202558,
        "playtime_disconnected": 274
      },
      {
        "appid": 72850,
        "name": "The Elder Scrolls V: Skyrim",
        "playtime_forever": 3193,
        "img_icon_url": "b9aca8a189abd8d6aaf09047dbb0f57582683e1c",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1432456806,
        "content_descriptorids": [
          5
        ],
        "playtime_disconnected": 942
      },
      {
        "appid": 110800,
        "name": "L.A. Noire",
        "playtime_forever": 1703,
        "img_icon_url": "ee09d4d2552e52c78d139a3b6dbe60173079d9f8",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1404490296,
        "playtime_disconnected": 36
      },
      {
        "appid": 210990,
        "name": "Pro Cycling Manager 2012",
        "playtime_forever": 173,
        "img_icon_url": "4482b44d701fb43972387acc10067cec7ad4a4d1",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1365058800,
        "playtime_disconnected": 0
      },
      {
        "appid": 108710,
        "name": "Alan Wake",
        "playtime_forever": 633,
        "img_icon_url": "ec7953511aaaf5a2c2093b872b5b43c6cab56462",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1343631600,
        "playtime_disconnected": 0
      },
      {
        "appid": 202750,
        "name": "Alan Wake's American Nightmare",
        "playtime_forever": 0,
        "img_icon_url": "313aabf37ed0b521ad969d3fe21768d31300f1ca",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 0,
        "has_leaderboards": true,
        "playtime_disconnected": 0
      },
      {
        "appid": 49520,
        "name": "Borderlands 2",
        "playtime_forever": 7702,
        "img_icon_url": "a3f4945226e69b6196074df4c776e342d3e5a3be",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1546749650,
        "playtime_disconnected": 3601
      },
      {
        "appid": 238960,
        "name": "Path of Exile",
        "playtime_forever": 18282,
        "img_icon_url": "1110764aac57ac28d7ffd8c43071c75d5482a9c9",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 13256,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1685586274,
        "content_descriptorids": [
          1,
          2,
          5
        ],
        "playtime_disconnected": 18282
      },
      {
        "appid": 203160,
        "name": "Tomb Raider",
        "playtime_forever": 908,
        "img_icon_url": "3ee640a8aba6992678e36f4e40cba9c71c02348b",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1413471929,
        "playtime_disconnected": 99
      },
      {
        "appid": 208610,
        "name": "Skullgirls ∞Endless Beta∞",
        "playtime_forever": 118,
        "img_icon_url": "7bf859db736b8825045b0cc79acc4bb7be8cd7b9",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1466004598,
        "playtime_disconnected": 118
      },
      {
        "appid": 245170,
        "name": "Skullgirls 2nd Encore",
        "playtime_forever": 657,
        "img_icon_url": "7bf859db736b8825045b0cc79acc4bb7be8cd7b9",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1463241107,
        "playtime_disconnected": 657
      },
      {
        "appid": 224460,
        "name": "Contrast",
        "playtime_forever": 88,
        "img_icon_url": "7b0631a6110c7e8c648d88054de904a8d11cd62c",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1413560884,
        "playtime_disconnected": 88
      },
      {
        "appid": 219990,
        "name": "Grim Dawn",
        "playtime_forever": 24422,
        "img_icon_url": "762057f2b14463ae1cbf0701a4cdb25cf94e8a0c",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 6690,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1577781818,
        "content_descriptorids": [
          2,
          5
        ],
        "playtime_disconnected": 24422
      },
      {
        "appid": 236430,
        "name": "DARK SOULS™ II",
        "playtime_forever": 1160,
        "img_icon_url": "8d5b3da903efb047d4efb670c08714a4d1071e83",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1454426218,
        "playtime_disconnected": 1160
      },
      {
        "appid": 319630,
        "name": "Life is Strange™",
        "playtime_forever": 1123,
        "img_icon_url": "e54b13da0710a35e7088664a77632e79157d8332",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1460894997,
        "playtime_disconnected": 1123
      },
      {
        "appid": 255710,
        "name": "Cities: Skylines",
        "playtime_forever": 781,
        "img_icon_url": "6cf7b10dd29db28448ef79698ed2118a03617d63",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 63,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1612010800,
        "playtime_disconnected": 781
      },
      {
        "appid": 292030,
        "name": "The Witcher 3: Wild Hunt",
        "playtime_forever": 8346,
        "img_icon_url": "6e43cb881e60712c3cccdd7f871baa56acf15328",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 1585,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1676389982,
        "content_descriptorids": [
          1,
          5
        ],
        "playtime_disconnected": 8346
      },
      {
        "appid": 310950,
        "name": "Street Fighter V",
        "playtime_forever": 9405,
        "img_icon_url": "ea0db9dc61e606b544fa30d21d31354998ca1f95",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 569,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1639300698,
        "playtime_disconnected": 9405
      },
      {
        "appid": 1091500,
        "name": "Cyberpunk 2077",
        "playtime_forever": 12043,
        "img_icon_url": "15ba5f5437473a1b4d628b3b87223e84f4cfdf38",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 12043,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1677256467,
        "content_descriptorids": [
          1,
          2,
          5
        ],
        "playtime_disconnected": 12043
      },
      {
        "appid": 1092790,
        "name": "Inscryption",
        "playtime_forever": 361,
        "img_icon_url": "25c02dcbabe97febe787797195099325a4d47935",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 361,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1674741647,
        "playtime_disconnected": 361
      },
      {
        "appid": 1175830,
        "name": "Legend of Mana",
        "playtime_forever": 424,
        "img_icon_url": "45c9603c38e45b4c7d26042ea5c8f3891a329a4a",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 424,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1627048268,
        "playtime_disconnected": 424
      },
      {
        "appid": 1245620,
        "name": "ELDEN RING",
        "playtime_forever": 8985,
        "img_icon_url": "b6e290dd5a92ce98f89089a207733c70c41a1871",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 8985,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1677514675,
        "content_descriptorids": [
          2,
          5
        ],
        "playtime_disconnected": 8985
      },
      {
        "appid": 1341820,
        "name": "As Dusk Falls",
        "playtime_forever": 0,
        "img_icon_url": "76446eb03951a52cf709456148a7a57851966039",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 0,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 0,
        "content_descriptorids": [
          1,
          2,
          5
        ],
        "playtime_disconnected": 0
      },
      {
        "appid": 1364780,
        "name": "Street Fighter™ 6",
        "playtime_2weeks": 2386,
        "playtime_forever": 5795,
        "img_icon_url": "5e1421a150aaded0c7c175bc6f6843eab9a4d27d",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 5795,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1689782999,
        "playtime_disconnected": 5795
      },
      {
        "appid": 861650,
        "name": "Session: Skate Sim",
        "playtime_forever": 28,
        "img_icon_url": "e59c2798923eb4f7d536dca328499a8a30ccd97f",
        "has_community_visible_stats": true,
        "playtime_windows_forever": 28,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "rtime_last_played": 1670418927,
        "playtime_disconnected": 28
      }
    ]
  }

  var api_test = "ahoaho"

  fetch('https://api.open-meteo.com/v1/forecast?latitude=35.6785&longitude=139.6823')
   .then( response => response.json() )
   .then( data => api_test = data );

  const myArray =  [
    {
      "appid": 4540,
      "name": "Titan Quest",
      "playtime_forever": 4,
      "img_icon_url": "d59f857aed0d38c69960a9d80e3d23e0863f4e01",
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1312009200,
      "playtime_disconnected": 0
    },
    {
      "appid": 4550,
      "name": "Titan Quest: Immortal Throne",
      "playtime_forever": 5358,
      "img_icon_url": "e06510f40941e9ac62688d34a57c293594049274",
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1336460400,
      "playtime_disconnected": 0
    },
    {
      "appid": 475150,
      "name": "Titan Quest Anniversary Edition",
      "playtime_forever": 0,
      "img_icon_url": "be3384e7936f548303c77ee2abc4c9026285f554",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 0,
      "playtime_disconnected": 0
    },
    {
      "appid": 7670,
      "name": "BioShock",
      "playtime_forever": 127,
      "img_icon_url": "9a7c9f640a76e6a32592277dbbc36a0f6da05372",
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 86400,
      "playtime_disconnected": 0
    },
    {
      "appid": 409710,
      "name": "BioShock Remastered",
      "playtime_forever": 0,
      "img_icon_url": "eb72262cd3ccc3219dd76392be3b60a4b6cbfd38",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 0,
      "playtime_disconnected": 0
    },
    {
      "appid": 4500,
      "name": "S.T.A.L.K.E.R.: Shadow of Chernobyl",
      "playtime_forever": 24,
      "img_icon_url": "c57f5fdde74464aed0a09c2e5dd41f8973cbee8d",
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1326009600,
      "playtime_disconnected": 0
    },
    {
      "appid": 7940,
      "name": "Call of Duty 4: Modern Warfare (2007)",
      "playtime_forever": 1679,
      "img_icon_url": "b40c43b0b14b7e124553e0220581a1b9ef8e38bf",
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1365836400,
      "playtime_disconnected": 0
    },
    {
      "appid": 500,
      "name": "Left 4 Dead",
      "playtime_forever": 288,
      "img_icon_url": "428df26bc35b09319e31b1ffb712487b20b3245c",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 86400,
      "content_descriptorids": [
        2,
        5
      ],
      "playtime_disconnected": 0
    },
    {
      "appid": 22370,
      "name": "Fallout 3 - Game of the Year Edition",
      "playtime_forever": 1,
      "img_icon_url": "21d7090bdea8f6685ca730850b7b55acfdb92732",
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1413170314,
      "playtime_disconnected": 1
    },
    {
      "appid": 8980,
      "name": "Borderlands GOTY",
      "playtime_forever": 6458,
      "img_icon_url": "eb45fb32b7f4e75564a30a52aa3c35a191253ea0",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1342076400,
      "playtime_disconnected": 0
    },
    {
      "appid": 729040,
      "name": "Borderlands GOTY Enhanced",
      "playtime_forever": 0,
      "img_icon_url": "aba56aae141ef1495cef3534163beb1664b417c0",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 0,
      "content_descriptorids": [
        1,
        2,
        5
      ],
      "playtime_disconnected": 0
    },
    {
      "appid": 45760,
      "name": "Ultra Street Fighter IV",
      "playtime_forever": 24826,
      "img_icon_url": "473fcea2eb516528608dff7f9e3e61009d76a282",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1455682581,
      "playtime_disconnected": 24826
    },
    {
      "appid": 19680,
      "name": "Alice: Madness Returns",
      "playtime_forever": 321,
      "img_icon_url": "a9dc16a5a8293cea1c1d934bdbc08721708b1399",
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1338793200,
      "playtime_disconnected": 0
    },
    {
      "appid": 28050,
      "name": "Deus Ex: Human Revolution",
      "playtime_forever": 274,
      "img_icon_url": "6c7ccd62c124ae63820e06ed9b24d4559c5b0b1f",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1374202558,
      "playtime_disconnected": 274
    },
    {
      "appid": 72850,
      "name": "The Elder Scrolls V: Skyrim",
      "playtime_forever": 3193,
      "img_icon_url": "b9aca8a189abd8d6aaf09047dbb0f57582683e1c",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1432456806,
      "content_descriptorids": [
        5
      ],
      "playtime_disconnected": 942
    },
    {
      "appid": 110800,
      "name": "L.A. Noire",
      "playtime_forever": 1703,
      "img_icon_url": "ee09d4d2552e52c78d139a3b6dbe60173079d9f8",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1404490296,
      "playtime_disconnected": 36
    },
    {
      "appid": 210990,
      "name": "Pro Cycling Manager 2012",
      "playtime_forever": 173,
      "img_icon_url": "4482b44d701fb43972387acc10067cec7ad4a4d1",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1365058800,
      "playtime_disconnected": 0
    },
    {
      "appid": 108710,
      "name": "Alan Wake",
      "playtime_forever": 633,
      "img_icon_url": "ec7953511aaaf5a2c2093b872b5b43c6cab56462",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1343631600,
      "playtime_disconnected": 0
    },
    {
      "appid": 202750,
      "name": "Alan Wake's American Nightmare",
      "playtime_forever": 0,
      "img_icon_url": "313aabf37ed0b521ad969d3fe21768d31300f1ca",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 0,
      "has_leaderboards": true,
      "playtime_disconnected": 0
    },
    {
      "appid": 49520,
      "name": "Borderlands 2",
      "playtime_forever": 7702,
      "img_icon_url": "a3f4945226e69b6196074df4c776e342d3e5a3be",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1546749650,
      "playtime_disconnected": 3601
    },
    {
      "appid": 238960,
      "name": "Path of Exile",
      "playtime_forever": 18282,
      "img_icon_url": "1110764aac57ac28d7ffd8c43071c75d5482a9c9",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 13256,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1685586274,
      "content_descriptorids": [
        1,
        2,
        5
      ],
      "playtime_disconnected": 18282
    },
    {
      "appid": 203160,
      "name": "Tomb Raider",
      "playtime_forever": 908,
      "img_icon_url": "3ee640a8aba6992678e36f4e40cba9c71c02348b",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1413471929,
      "playtime_disconnected": 99
    },
    {
      "appid": 208610,
      "name": "Skullgirls ∞Endless Beta∞",
      "playtime_forever": 118,
      "img_icon_url": "7bf859db736b8825045b0cc79acc4bb7be8cd7b9",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1466004598,
      "playtime_disconnected": 118
    },
    {
      "appid": 245170,
      "name": "Skullgirls 2nd Encore",
      "playtime_forever": 657,
      "img_icon_url": "7bf859db736b8825045b0cc79acc4bb7be8cd7b9",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1463241107,
      "playtime_disconnected": 657
    },
    {
      "appid": 224460,
      "name": "Contrast",
      "playtime_forever": 88,
      "img_icon_url": "7b0631a6110c7e8c648d88054de904a8d11cd62c",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1413560884,
      "playtime_disconnected": 88
    },
    {
      "appid": 219990,
      "name": "Grim Dawn",
      "playtime_forever": 24422,
      "img_icon_url": "762057f2b14463ae1cbf0701a4cdb25cf94e8a0c",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 6690,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1577781818,
      "content_descriptorids": [
        2,
        5
      ],
      "playtime_disconnected": 24422
    },
    {
      "appid": 236430,
      "name": "DARK SOULS™ II",
      "playtime_forever": 1160,
      "img_icon_url": "8d5b3da903efb047d4efb670c08714a4d1071e83",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1454426218,
      "playtime_disconnected": 1160
    },
    {
      "appid": 319630,
      "name": "Life is Strange™",
      "playtime_forever": 1123,
      "img_icon_url": "e54b13da0710a35e7088664a77632e79157d8332",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1460894997,
      "playtime_disconnected": 1123
    },
    {
      "appid": 255710,
      "name": "Cities: Skylines",
      "playtime_forever": 781,
      "img_icon_url": "6cf7b10dd29db28448ef79698ed2118a03617d63",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 63,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1612010800,
      "playtime_disconnected": 781
    },
    {
      "appid": 292030,
      "name": "The Witcher 3: Wild Hunt",
      "playtime_forever": 8346,
      "img_icon_url": "6e43cb881e60712c3cccdd7f871baa56acf15328",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 1585,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1676389982,
      "content_descriptorids": [
        1,
        5
      ],
      "playtime_disconnected": 8346
    },
    {
      "appid": 310950,
      "name": "Street Fighter V",
      "playtime_forever": 9405,
      "img_icon_url": "ea0db9dc61e606b544fa30d21d31354998ca1f95",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 569,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1639300698,
      "playtime_disconnected": 9405
    },
    {
      "appid": 1091500,
      "name": "Cyberpunk 2077",
      "playtime_forever": 12043,
      "img_icon_url": "15ba5f5437473a1b4d628b3b87223e84f4cfdf38",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 12043,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1677256467,
      "content_descriptorids": [
        1,
        2,
        5
      ],
      "playtime_disconnected": 12043
    },
    {
      "appid": 1092790,
      "name": "Inscryption",
      "playtime_forever": 361,
      "img_icon_url": "25c02dcbabe97febe787797195099325a4d47935",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 361,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1674741647,
      "playtime_disconnected": 361
    },
    {
      "appid": 1175830,
      "name": "Legend of Mana",
      "playtime_forever": 424,
      "img_icon_url": "45c9603c38e45b4c7d26042ea5c8f3891a329a4a",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 424,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1627048268,
      "playtime_disconnected": 424
    },
    {
      "appid": 1245620,
      "name": "ELDEN RING",
      "playtime_forever": 8985,
      "img_icon_url": "b6e290dd5a92ce98f89089a207733c70c41a1871",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 8985,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1677514675,
      "content_descriptorids": [
        2,
        5
      ],
      "playtime_disconnected": 8985
    },
    {
      "appid": 1341820,
      "name": "As Dusk Falls",
      "playtime_forever": 0,
      "img_icon_url": "76446eb03951a52cf709456148a7a57851966039",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 0,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 0,
      "content_descriptorids": [
        1,
        2,
        5
      ],
      "playtime_disconnected": 0
    },
    {
      "appid": 1364780,
      "name": "Street Fighter™ 6",
      "playtime_2weeks": 2386,
      "playtime_forever": 5795,
      "img_icon_url": "5e1421a150aaded0c7c175bc6f6843eab9a4d27d",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 5795,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1689782999,
      "playtime_disconnected": 5795
    },
    {
      "appid": 861650,
      "name": "Session: Skate Sim",
      "playtime_forever": 28,
      "img_icon_url": "e59c2798923eb4f7d536dca328499a8a30ccd97f",
      "has_community_visible_stats": true,
      "playtime_windows_forever": 28,
      "playtime_mac_forever": 0,
      "playtime_linux_forever": 0,
      "rtime_last_played": 1670418927,
      "playtime_disconnected": 28
    }
  ];

  var arr = steam.games
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Get started by editing&nbsp;
          <code className="font-mono font-bold">app/page.tsx</code>

        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <a
            className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
            href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            By{' '}
            <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              className="dark:invert"
              width={100}
              height={24}
              priority
            />
          </a>
        </div>
      </div>

      <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px] z-[-1]">
      <h2 className={`text-3xl font-semibold`}>HELLO next HELLO</h2>
      </div>
<AjaxTest />

      <ul className="mt-10">
      {myArray.map((item, index) => (
        <li key={index} className="mt-3">
        <div><h3 className="text-xl font-semibold">{item.name}</h3></div>
        <div>
        <img src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${item.appid}/header.jpg?t=1665775722`} alt="Game" />
        </div>
        </li>
      ))}
      </ul>

      <Main />

      <Footer description="ですくりぷしょんだお"/>
    </main>
  )
}
