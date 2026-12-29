<script>
import { reactive } from 'vue'
const record = reactive({})
const key = 'hrk-optics-v1'
const bank = {
  39: [
    ['真空中 540 nm 的光进入 n = 1.50 的玻璃。哪项正确？',['频率降低','波长为 360 nm','波长为 810 nm'],1,'波峰通过界面的频率不变。λ = λ₀/n = 540/1.50 = 360 nm。'],
    ['从玻璃（n = 1.50）射向空气，与界面成 40°。光怎样走？',['折射角约 75°','恰好沿界面走','全反射'],2,'先换成对法线的角 50°。临界角 arcsin(1/1.5) ≈ 41.8°，50° 已经超过它。'],
    ['星系在沿视线远离，原来 500 nm 的谱线可能移到哪里？',['510 nm','490 nm','仍为 500 nm'],0,'远离导致红移，频率下降，真空波长增大。']
  ],
  40: [
    ['凹面镜曲率半径 40 cm，实物距镜 30 cm。像在哪里？',['镜后 60 cm','镜前 60 cm','镜前 12 cm'],1,'凹面镜 f = 20 cm。i = 20×30/(30−20) = +60 cm。镜前实像，m = −2。'],
    ['发散透镜 f = −10 cm，o = 20 cm。像的性质？',['正立缩小虚像','倒立放大实像','正立放大虚像'],0,'i = −200/30 cm，m = +1/3。负像距判虚，正放大率判正立。'],
    ['两片透镜相距 15 cm，第一片单独会在其右方 20 cm 成像。第二片的物距？',['35 cm','5 cm','−5 cm'],2,'光向右走，到第二片时仍在会聚，属于虚物。o₂ = 15−20 = −5 cm。']
  ],
  41: [
    ['同相双缝两束等强光路程差为 1.5λ，此处强度为？',['最大','最大值的一半','零'],2,'多走一整圈再加半圈，相位差 3π，电场相消。'],
    ['空气中的肥皂膜 n = 1.40。正入射 560 nm，反射最强的最小厚度？',['100 nm','200 nm','400 nm'],0,'仅上表面翻相。亮纹要求 2nt = λ₀/2，得 t = 560/(4×1.4) nm。'],
    ['迈克耳孙干涉仪用 500 nm 光，镜子移动 25 μm。条纹移过几条？',['50','100','200'],1,'往返光程差变化 50 μm，除以 0.5 μm 得 100。']
  ],
  42: [
    ['波长、屏距固定，单缝宽减半，中央亮带全宽怎样变化？',['减半','加倍','不变'],1,'W ≈ 2Lλ/a，缝宽在分母。'],
    ['双缝中心距是缝宽的 3 倍，中央衍射包络中有几条干涉亮纹？',['5','6','7'],0,'第 ±3 级落在第一暗纹，只有 −2、−1、0、1、2。'],
    ['圆孔望远镜口径扩大为原来两倍，波长不变，最小可分辨角变为？',['2 倍','4 倍','一半'],2,'θ最小 = 1.22λ/D。角度越小，越能分辨靠近的两个点。']
  ],
  43: [
    ['每毫米 500 线的光栅，600 nm 正入射，最高级次为？',['2','3','4'],1,'d = 2000 nm。m ≤ 2000/600 ≈ 3.33，取整数 3。'],
    ['照亮 2000 条刻线，在二级观察 600 nm 附近谱线。刚能分开的波长差？',['0.15 nm','0.30 nm','0.60 nm'],0,'R = 2×2000 = 4000，Δλ最小 = 600/4000 nm。'],
    ['晶面间距 0.20 nm，一级布拉格峰对应光与晶面夹角 30°。波长？',['0.10 nm','0.40 nm','0.20 nm'],2,'λ = 2d sin 30° = 2×0.20×0.5 nm。']
  ],
  44: [
    ['自然光经过两片夹角 60° 的理想偏振片，剩下多少？',['1/4','1/8','1/2'],1,'第一片剩 1/2，第二片再乘 cos²60° = 1/4。'],
    ['空气射向 n = √3 的介质，反射光完全偏振时入射角为？',['60°','30°','45°'],0,'tan θB = √3，所以 θB = 60°。30° 是此时的折射角。'],
    ['线偏振光与理想四分之一波片快轴成 45°，出射光为？',['自然光','仍为线偏振','圆偏振'],2,'两正交分量等幅，波片引入 π/2 相位差，电场端点画圆。']
  ]
}
</script>
<script setup>
import { ref, computed, onMounted } from 'vue'
const props = defineProps({ n:Number })
const all = Object.keys(bank).flatMap(ch=>bank[ch].map((_,j)=>ch+'-'+j))
const pending = computed(()=>all.filter(id=>record[id]===false))
const score = computed(()=>all.filter(id=>record[id]===true).length)
const list = ref(props.n?all.filter(id=>id.startsWith(props.n+'-')):[])
const pos = ref(0)
const picked = ref(null)
const id = computed(()=>list.value[pos.value])
const q = computed(()=>id.value && bank[id.value.split('-')[0]][id.value.split('-')[1]])
const saved = ref(true)
onMounted(()=>{
  try{Object.assign(record,JSON.parse(localStorage.getItem(key)||'{}'))}catch{saved.value=false}
})
function choose(j){
  picked.value=j
  record[id.value]=j===q.value[2]
  try{localStorage.setItem(key,JSON.stringify(record))}catch{saved.value=false}
}
function start(ids){
  list.value=[...ids]
  pos.value=0
  picked.value=null
}
function mixed(){
  const ids=[...all]
  for(let k=ids.length-1;k>0;k--){
    const j=Math.floor(Math.random()*(k+1))
    ;[ids[j],ids[k]]=[ids[k],ids[j]]
  }
  start(ids)
}
</script>
<template>
<section class="test">
  <template v-if="!n">
    <strong>已答对 {{ score }}/18　待重练 {{ pending.length }} 题</strong>
    <small>{{ saved?'按每题最近一次作答统计，保存在当前浏览器。':'当前浏览器无法保存进度。' }}</small>
    <button @click="mixed">混合自测 · 18 题</button>
    <button :disabled="!pending.length" @click="start(pending)">只练错题</button>
  </template>
  <template v-if="q">
    <small>CH. {{ id.slice(0,2) }}　/　随堂自测　{{ pos+1 }} of {{ list.length }}</small>
    <strong>{{ q[0] }}</strong>
    <button v-for="(option,j) in q[1]" :key="j" :disabled="picked!==null"
      :class="{yes:picked!==null&&j===q[2],no:picked===j&&j!==q[2]}" @click="choose(j)">
      {{ 'ABC'[j] }}　{{ option }}
    </button>
    <div aria-live="polite" v-if="picked!==null">
      <p><b>{{ picked===q[2]?'答对了':'正确选项为 '+'ABC'[q[2]] }}</b>　{{ q[3] }}</p>
      <button class="go" @click="pos++;picked=null">{{ pos+1===list.length?'查看结果':'下一题 →' }}</button>
      <a :href="'#c'+id.slice(0,2)">回看本章</a>
    </div>
  </template>
  <div v-else-if="list.length">
    本组答对 {{ list.filter(k=>record[k]).length }} / {{ list.length }}　
    <button @click="start(list)">再练一次</button>
    <a v-if="n" href="#review">去错题区</a>
  </div>
</section>
</template>
<style scoped>
.test{margin:24px 0;padding:20px;border-radius:16px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft);line-height:1.7}
small,strong{display:block;margin:5px 0 12px}
small{color:var(--vp-c-brand-1);font-weight:600}
button{border:1px solid var(--vp-c-divider);border-radius:10px;background:var(--vp-c-bg);padding:9px 15px;margin:4px 8px 4px 0;font-size:15px;text-align:left}
button:enabled:hover{border-color:var(--vp-c-brand-1)}
button:disabled{cursor:default}
button.yes{background:var(--vp-c-green-soft);border-color:var(--vp-c-green-1)}
button.no{background:var(--vp-c-red-soft);border-color:var(--vp-c-red-1)}
button.go{background:var(--vp-c-brand-1);color:var(--vp-c-bg)}
a{font-size:14px}
</style>
