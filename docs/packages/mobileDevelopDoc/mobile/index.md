<component :is="comp" v-if="comp" />

<script setup>
  import { onMounted, ref, shallowRef } from 'vue';
  import { useData } from 'vitepress';
  import Button from './components/button.vue';
  import ActionSheet from './components/actionSheet.vue';
  import Barrage from './components/barrage.vue';

  const comp = shallowRef(null);

  let urlParams = '';
  const name = ref('');

  const comps = {
    button: Button,
    actionSheet: ActionSheet,
    barrage: Barrage
  }

  onMounted(() => {
    urlParams = new URLSearchParams(window.location.search);
    name.value = urlParams.get('name');
    comp.value = comps[name.value];

    document.querySelector('.VPDocFooter').style.display = 'none';
    document.querySelector('.VPSidebar').style.display = 'none';
    document.querySelector('.VPLocalNav').style.display = 'none';
    document.querySelector('.VPNav').style.display = 'none';
    document.querySelector('.Layout').style.background = '#f7f8fa';
    document.querySelector('.VPDoc.has-sidebar').style.padding = '0';
    document.querySelector('.VPContent.has-sidebar').style.padding = '10px';
  });
</script>
<style>
  .h2{
    color: #969799;
    margin: 0;
    padding: 16px;
    padding-left: 5px;
    font-size: 14px ;
    font-weight: 400;
    line-height: 16px;
  }
</style>

