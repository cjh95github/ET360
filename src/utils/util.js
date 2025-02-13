import md5 from 'crypto-js/md5'

const getAssetsFile = (url) => {
  return new URL(`../assets/${url}`, import.meta.url).href
}

/**
 * 获取 odin主题接口的 header 配置
 * @param { string } url 接口相对路径
 * @param { string } keys 参数keys 逗号隔开
 * @param { string } values 参数值 数组字符串
 * @returns
 */
const getHeaderParams = (url, keys, values) => {
  const salt = import.meta.env.VITE_ODIN_SALT
  const nonce = Math.random().toString()
  const timestamp = new Date().valueOf().toString()
  const tenantId = '100001'
  console.log('values...', values)
  const signature = md5(salt + nonce + url + timestamp + values).toString()
  return {
    signature,
    nonce,
    timestamp,
    url,
    keys,
    'Tenant-Id': tenantId
  }
}

export { getAssetsFile, getHeaderParams }
