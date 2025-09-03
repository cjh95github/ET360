import { ref, onUnmounted } from 'vue'

// 默认的 meta 描述
const DEFAULT_DESCRIPTION = 'Fuse平台为前端研发人员提供工具与组件，加速产品开发，提升效能。为运营设计师一站式提供素材，避免繁琐操作，提高效率。助力运营业务方整合功能、调配资源，高效开展活动。协助产品业务方轻松完成自定义换肤，降低技术门槛。致力于为不同角色提供高效赋能，解决工作痛点，推动业务提升。'

// 当前使用的描述
const currentDescription = ref(DEFAULT_DESCRIPTION)

// 获取或创建 meta description 元素
function getMetaDescriptionElement(): HTMLMetaElement | null {
  let metaElement = document.querySelector('meta[name="description"]') as HTMLMetaElement
  if (!metaElement) {
    metaElement = document.createElement('meta')
    metaElement.name = 'description'
    document.head.appendChild(metaElement)
  }
  return metaElement
}

/**
 * 动态管理页面 meta 信息的 composable
 */
export function useMeta() {
  // 设置自定义描述
  const setDescription = (description: string) => {
    const metaElement = getMetaDescriptionElement()
    if (metaElement) {
      metaElement.content = description
      currentDescription.value = description
    }
  }

  // 恢复默认描述
  const resetDescription = () => {
    const metaElement = getMetaDescriptionElement()
    if (metaElement) {
      metaElement.content = DEFAULT_DESCRIPTION
      currentDescription.value = DEFAULT_DESCRIPTION
    }
  }

  // 设置页面标题
  const setTitle = (title: string) => {
    document.title = title
  }

  // 恢复默认标题
  const resetTitle = () => {
    document.title = 'Fuse. - Design and Development Global Platform'
  }

  // 组件卸载时恢复默认值
  onUnmounted(() => {
    resetDescription()
    resetTitle()
  })

  return {
    setDescription,
    resetDescription,
    setTitle,
    resetTitle,
    currentDescription
  }
}
