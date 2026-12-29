<script setup>
import { ref, computed } from 'vue'
const { n } = defineProps({ n: Number })
const [label, min, max, initial, unit] = ({
  0: ['',0,0,0,''],
  39: ['玻璃 → 空气 · 入射角', 0, 80, 35, '°'],
  40: ['凸透镜 · 物距', 5, 35, 25, ' cm'],
  41: ['双缝 · 缝距', 150, 600, 300, ' μm'],
  42: ['单缝 · 缝宽', 100, 400, 200, ' μm'],
  43: ['光栅 · 每毫米刻线数', 200, 1800, 600, ' 条'],
  44: ['两片透光轴夹角', 0, 90, 45, '°']
})[n]
const x = ref(initial)
const rad = Math.PI/180
const refr = computed(()=> Math.asin(1.5*Math.sin(x.value*rad)))
const i = computed(()=>10*x.value/(x.value-10))
const m = computed(()=>-i.value/x.value)
const scale = computed(()=>Math.min(8,260/Math.max(x.value, Math.abs(i.value)||0),85/Math.abs(3*m.value)))
const intensity = computed(()=>Math.cos(x.value*rad)**2/2)
const spacing = computed(()=>(n===41?1200:2000)/x.value)
const stripes = computed(()=>Array.from({length:600},(_,j)=>{
  const a = Math.PI*(j-300)/15/spacing.value
  return n===41 ? Math.cos(a)**2 : a ? (Math.sin(2*a)/(2*a))**2 : 1
}))
const orders = computed(()=>Array.from({length:21},(_,j)=>j-10).filter(k=>Math.abs(k*x.value)<=2000))
const colors = ['#ff726d','#ffa858','#ffdf65','#63ebae','#42d9fc','#729cff','#ba91ff']
</script>

<template>
<div class="lab">
  <svg v-if="!n" viewBox="0 0 640 166" aria-label="白光经过三棱镜分解为可见光谱" role="img">
    <defs>
      <linearGradient id="glass"><stop stop-color="#62e7ff" stop-opacity=".32"/><stop offset="1" stop-color="#a4ccff" stop-opacity=".08"/></linearGradient>
    </defs>
    <g stroke="#9ecfff" opacity=".1"><path v-for="k in 20" :key="k" :d="'M'+k*32+' 0v166'"/></g>
    <text x="26" y="49" fill="#75e9e2" style="font: 19px monospace;letter-spacing:3px">OPTICS / 06</text>
    <path d="M245 145L320 16L395 145Z" fill="url(#glass)" stroke="#bcf5ff" stroke-width="1.6"/>
    <path d="M0 137L286 74L354 75" fill="none" stroke="white" stroke-width="3"/>
    <path v-for="(c,k) in colors" :key="k" :d="'M354 75 L660 '+(84+13*k)+' L660 '+(97+13*k)+'Z'" :fill="c" opacity=".94"/>
  </svg>
  <template v-else>
    <label>{{ label }} <b>{{ x }}{{ unit }}</b>
      <input type="range" :min="min" :max="max" v-model.number="x" :step="n===43?50:n===41||n===42?10:1">
    </label>
    <svg viewBox="0 0 600 220" role="img" :aria-label="label+'示意图'">
      <g v-if="n===39" transform="translate(300 110)">
        <rect x="-300" width="600" height="110" fill="#1977b7" opacity=".45"/>
        <text x="-275" y="-70">空气 1.00</text><text x="-275" y="90">玻璃 1.50</text>
        <path d="M-300 0H300 M0 -110V110" stroke="#acdafa" stroke-dasharray="6 5"/>
        <path d="M0 0V110 M-6 60L0 47L6 60" :transform="'rotate('+x+')'" stroke="#ffd568"/>
        <path d="M0 0V110 M-6 47L0 60L6 47" :transform="'rotate('+-x+')'" stroke="#ffd568" :opacity="isNaN(refr)?1:0.45"/>
        <path v-if="!isNaN(refr)" d="M0 0V-110 M-6 -47L0 -60L6 -47" :transform="'rotate('+refr/rad+')'" stroke="#55efea"/>
      </g>
      <g v-if="n===40" transform="translate(300 110)">
        <path d="M-300 0H300" stroke="#8ba9c7"/>
        <path d="M0 -104Q-24 0 0 104Q24 0 0 -104" fill="#49ccff" opacity=".55"/>
        <g v-for="s in [-1,1]" :key="s" :transform="'translate('+s*10*(x===10?8:scale)+' 0)'">
          <circle r="4" fill="white"/><text y="25" x="-6">F</text>
        </g>
        <g :transform="'scale('+(x===10?8:scale)+')'">
          <path :d="'M'+(-x)+' -3 H0 L120 33 M'+(-x)+' -3 L120 '+360/x" stroke="#86c6ff"/>
          <path v-if="x<10" :d="'M0 -3 L'+i+' '+(-3*m)+' L0 0'" stroke="#86c6ff" stroke-dasharray="4 4"/>
          <path :d="'M'+(-x)+' 0 v-3 l-.45 .7 m.45 -.7 l.45 .7'" stroke="#ffd568" style="stroke-width:4"/>
          <path v-if="x!==10" :d="'M'+i+' 0 v'+(-3*m)+' l'+(-.45*Math.abs(m))+' '+(.7*m)+' m'+(.45*Math.abs(m))+' '+(-.7*m)+' l'+(.45*Math.abs(m))+' '+(.7*m)" stroke="#59efcd" style="stroke-width:4"/>
        </g>
      </g>
      <g v-if="n===41||n===42">
        <rect v-for="(v,k) in stripes" :key="k" :x="k" y="12" width="1.1" height="70" :fill="n===41?'#ff8f61':'#48ffbf'" :opacity="Math.sqrt(v)"/>
        <polyline :points="stripes.map((v,k)=>k+','+(181-85*v)).join(' ')" stroke="#73e6ff" fill="none" stroke-width="2"/>
        <g v-for="k in 9" :key="k" :transform="'translate('+((k-1)*75)+' 0)'">
          <path d="M0 180v8" stroke="white"/><text v-if="k>1&&k<9" y="211" text-anchor="middle">{{ (k-5)*5 }}</text>
        </g><text x="555" y="211">mm</text>
      </g>
      <g v-if="n===43" transform="translate(300 197)">
        <path d="M-56 0H56" stroke="#d0efff" style="stroke-width:6"/>
        <g v-for="k in orders" :key="k" :transform="'rotate('+Math.asin(k*x/2000)/rad+')'">
          <path d="M0 0V-164" stroke="#58ecbc"/>
          <text y="-173" text-anchor="middle" :transform="'rotate('+-Math.asin(k*x/2000)/rad+' 0 -180)'">{{ k }}</text>
        </g>
      </g>
      <g v-if="n===44">
        <g v-for="k in 3" :key="k" :transform="'translate('+(k*190-80)+' 96)'">
          <circle r="69" fill="#ffdb81" :opacity="[1,0.5,intensity][k-1]" />
          <circle r="70" stroke="#bbdfff" fill="none"/>
          <path v-if="k!==1" d="M0 -70V70" :transform="'rotate('+(k===2?0:x)+')'" stroke="white" stroke-dasharray="7 5"/>
          <text y="104" text-anchor="middle">{{ ['自然光','第一片','第二片'][k-1] }}</text>
        </g>
      </g>
    </svg>
    <div aria-live="polite">
      <template v-if="n===39">临界角 41.8°　{{ isNaN(refr)?'发生全反射':'折射角 '+(refr/rad).toFixed(1)+'°' }}</template>
      <template v-if="n===40">黄为物，绿为像 · f = 10 cm<br>{{ x===10?'光线平行':('i = '+i.toFixed(1)+' cm，'+(i>0?'倒立实像':'正立虚像')) }}</template>
      <template v-if="n===41||n===42">L = 2 m · {{ n===41?'600 nm，亮纹间距':'500 nm，中央全宽' }} {{ spacing.toFixed(2) }} mm</template>
      <template v-if="n===43">λ = 500 nm · 最高 {{ orders.at(-1) }} 级（含掠射）</template>
      <template v-if="n===44">最终透射强度为原来的 {{ (100*intensity).toFixed(1) }}%</template>
    </div>
  </template>
</div>
</template>

<style scoped>
.lab{background:radial-gradient(ellipse at 54% 70%,#133f67,#081c36);border-radius:18px;color:#e6f5ff;margin:22px 0;overflow:hidden}
svg{width:100%;display:block}
label{display:block;padding:18px 6% 0;font-size:15px}
b{color:#67efcf;float:right}
input{display:block;width:100%;accent-color:#56e0ca;margin:12px 0;cursor:pointer}
.lab div{text-align:center;padding:12px 10px 16px;color:#8ef5e1;font-size:14px}
text{fill:#ecfaff;font-size:20px}
path[stroke]{fill:none;stroke-width:2;vector-effect:non-scaling-stroke}
</style>
