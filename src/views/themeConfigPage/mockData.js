/*
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-01 18:13:52
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-08 19:10:44
 * @Description:
 */
export default {
  themeList: [
    {
      name: '测试主题1',
      type: '通用',
      status: '1',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    },
    {
      name: '皮肤2',
      type: '通用',
      status: '2',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    },
    {
      name: '皮肤3',
      type: '通用',
      status: '1',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    },
    {
      name: '皮肤1',
      type: '通用',
      status: '1',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    },
    {
      name: '皮肤2',
      type: '通用',
      status: '2',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    },
    {
      name: '皮肤3',
      type: '通用',
      status: '1',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    },
    {
      name: '皮肤1',
      type: '通用',
      status: '1',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    },
    {
      name: '皮肤2',
      type: '通用',
      status: '2',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    },
    {
      name: '皮肤3',
      type: '通用',
      status: '1',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    },
    {
      name: '皮肤11111',
      type: '通用',
      status: '1',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    },
    {
      name: '皮肤222222',
      type: '通用',
      status: '1',
      timePeriod: ['2022-01-04  00:00:00', '2022-02-04  23:59:59'],
      createTime: '2022-01-04  00:00:00'
    }
  ],
  // 主题详情数据
  themeData: {
    name: '测试主题1',
    iconList: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/app-item1.png' }],
    timePeriodType: '1',
    timePeriod: ['2025-01-01 00:00:00', '2025-02-01 23:59:59'],
    themeType: '1',
    bottomIconList: {
      default: [
        {
          key: 'index-default',
          text: '首页',
          url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-index.png' }]
        },
        {
          key: 'student-default',
          text: '同学',
          url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-student.png' }]
        },
        {
          key: 'myCar-default',
          text: '爱车',
          url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-myCar.png' }]
        },
        {
          key: 'buyCar-default',
          text: '购车',
          url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-buyCar.png' }]
        },
        {
          key: 'mall-default',
          text: '商城',
          url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-mall.png' }]
        },
        {
          key: 'my-default',
          text: '我的',
          url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-my.png' }]
        }
      ],
      actived: [
        {
          key: 'index-actived',
          text: '首页',
          url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-index-actived.png' }]
        },
        {
          key: 'student-actived',
          text: '同学',
          url: [
            { url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-student-actived.png' }
          ]
        },
        {
          key: 'myCar-actived',
          text: '爱车',
          url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-myCar-actived.png' }]
        },
        {
          key: 'buyCar-actived',
          text: '购车',
          url: [
            { url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-buyCar-actived.png' }
          ]
        },
        {
          key: 'mall-actived',
          text: '商城',
          url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-mall-actived.png' }]
        },
        {
          key: 'my-actived',
          text: '我的',
          url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/icon-my-actived.png' }]
        }
      ]
    },
    indexTopBgImage: [
      {
        url: 'https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/春节顶部.png'
      }
    ],
    studentTopBgImage: [
      {
        url: 'https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/春节顶部.png'
      }
    ],
    mallTopBgImage: [
      {
        url: 'https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/春节顶部.png'
      }
    ],
    myTopBgImage: [
      {
        url: 'https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/春节顶部.png'
      }
    ],
    jinGangIconList: [
      {
        url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/jinGangIcon1.png' }]
      },
      {
        url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/jinGangIcon2.png' }]
      },
      {
        url: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/jinGangIcon3.png' }]
      }
    ],
    indexFirstCarousel: [{ url: 'http://fuse-skin-sit.oss-cn-hangzhou.aliyuncs.com/carousel.png' }]
  }
}
