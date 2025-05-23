/*
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-05-14 08:57:26
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-05-20 09:17:17
 * @Description: 
 */
import { getAssetsFile } from '@/utils/util.js'

export const appIds = [
  {
    label: 'iCAR汽车APP',
    key: 'icar',
    icon: getAssetsFile('svg/icar.svg')
  },
  {
    label: '奇瑞汽车APP',
    key: 'chery',
    icon: getAssetsFile('svg/chery.svg')
  },
  {
    label: 'nextAI',
    key: 'nextAI',
    icon: getAssetsFile('svg/nextai.svg')
  }
  // {
  //   label: '星图',
  //   key: 'exeed',
  //   icon: getAssetsFile('svg/exeed.svg')
  // },
  // {
  //   label: '捷途',
  //   key: 'jetour',
  //   icon: getAssetsFile('svg/jetour.svg')
  // }
]
