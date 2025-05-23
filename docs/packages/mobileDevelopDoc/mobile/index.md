<component :is="comp" v-if="comp" />

<script setup>
  import { onMounted, ref, shallowRef } from 'vue';
  import { useData } from 'vitepress';

  const comps = {}
  const modules = import.meta.glob('./components/*.vue');

  let len = Object.keys(modules).length;
  let i = 0;

  for (const path in modules) {
    modules[path]().then((module) => {
      i++;
      const componentName = path.match(/\/([^/]+)\.vue$/)[1]
      comps[componentName] = module.default;
      if (i >= len) {
        if (comps[name.value]) {
          comp.value = comps[name.value];
        } else {
          comp.value = comps['index'];
        }
      }
    })
  }

  const comp = shallowRef(null);

  let urlParams = '';
  const name = ref('');

  onMounted(() => {
    urlParams = new URLSearchParams(window.location.search);
    name.value = urlParams.get('name');

    document.querySelector('.VPDocFooter').style.display = 'none';
    document.querySelector('.VPSidebar').style.display = 'none';
    document.querySelector('.VPLocalNav').style.display = 'none';
    document.querySelector('.VPNav').style.display = 'none';
    document.querySelector('.Layout').style.background = '#f6f6f7';
    document.querySelector('.VPDoc.has-sidebar').style.padding = '0';
  });
</script>
<style>
  .h2{
    color: #969799;
    margin: 0;
    padding: 16px;
    padding-left: 16px;
    font-size: 14px ;
    font-weight: 400;
    line-height: 16px;
  }
</style>

