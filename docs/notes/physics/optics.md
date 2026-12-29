---
title: 普通物理二 · 光学
---
<script setup>
import Lab from './Lab.vue'
import Test from './Test.vue'
</script>

# 普通物理二 · 光学 {#start}

<div class="course-meta">物理　 /　普通物理二　 ·　 90 分钟复习安排　 ·　 Chapter 39–44</div>

<Lab :n="0" />

::: info 课程信息
- **教材**　Halliday、Resnick、Krane《Physics》，第 39–44 章，印刷页 883–1013。
- **练习**　每章有一个互动演示、三道原创选择题。正文例题按章末题型改编，另有 18 道教材英文原题、关键词提示、中文翻译与分步解析。页末有[速查表与错题重练](#review)。
:::

[公式与 18 道题对照](#formulas)　[直接选教材课后题 →](#exercises)

第一次学，先把光想成三样东西。**光线**告诉你光往哪走、像在哪；**波峰和波谷**相遇决定哪里亮；**电场振动方向**决定光能不能穿过偏振片。

::: tip 今晚的 90 分钟
前 25 分钟学 [39 光波](#c39) 和 [40 成像](#c40)，动手画线。接着 35 分钟对比 [41 干涉](#c41)、[42 衍射](#c42)、[43 光栅](#c43)，每次先写清是求亮还是暗。用 15 分钟学 [44 偏振](#c44)。最后 15 分钟合上讲义，[做混合题、重练错题](#review)。
:::

**先认单位**　1 nm = 10⁻⁹ m，1 μm = 10⁻⁶ m，1 mm = 10⁻³ m。角度标 ° 时用 DEG；小角近似 sin θ ≈ tan θ ≈ θ 中，θ 必须用弧度。

## 教材课后题导航 {#exercises}

**先练一道**　打开 [第 39 章第 30 题](#e39-30)，把已知量和要求的量各写一行。先试着写出第一个等式，再展开解析。遇到卡住的地方，只看下一步，然后自己继续算。

以下均选自本书各章末尾的 **Exercises** 栏，按原题号和印刷页码定位。英文原题中，<mark class="hrk-key">高亮短语</mark>提示题型、已知条件或所求量。先读英文，试着写出第一行等式，再对照选公式线索和中文翻译。解析为本页编写。计算中保留中间位数，最后再取近似值。

| 章 | 第一题 | 第二题 | 第三题 |
|---|---|---|---|
| 39 | [30 波长](#e39-30) | [33 临界角](#e39-33) | [35 出射圆](#e39-35) |
| 40 | [13 剃须镜](#e40-13) | [21 虚像图](#e40-21) | [24 平凸镜](#e40-24) |
| 41 | [12 双缝](#e41-12) | [21 增透膜](#e41-21) | [34 牛顿环](#e41-34) |
| 42 | [3 缝宽](#e42-3) | [15 车灯](#e42-15) | [26 缺级](#e42-26) |
| 43 | [1 主极大](#e43-1) | [16 分辨率](#e43-16) | [24 晶面](#e43-24) |
| 44 | [4 夹角](#e44-4) | [8 光强](#e44-8) | [10 偏振角](#e44-10) |

## 公式与教材题对照 {#formulas}

先看英文线索，试着写出第一行等式，再对照公式。点击题号可读英文原题、翻译和完整解法。**公式里的字母跟着题型变**，例如成像题的 $m$ 表示放大率，干涉题的 $m$ 表示级次。

<div class="formula-controls"><label class="formula-toggle"><input type="checkbox"> 遮住公式，自己选一次</label></div>

<div class="formula-map">

**39　光波**　先看光从哪里射向哪里。

| 原题与英文线索 | 先写哪条公式 |
|---|---|
| [39-30　波长](#e39-30)<br>frequency · in glass | $\nu\approx c/\lambda_{\rm air}$，$\lambda_g\approx\lambda_{\rm air}/n$。入玻璃时频率不变，速度用 $v=\nu\lambda_g$。 |
| [39-33　全反射](#e39-33)<br>critical angle | $\sin\theta_c=n_2/n_1$。先确认 $n_1>n_2$，角从法线量。 |
| [39-35　出射圆](#e39-35)<br>largest circle · diameter | $D=2h\tan\theta_c$。先算水到空气的临界角，水深 $h$ 是邻边。 |

**40　镜与透镜**　先定焦距的符号，再代物距 $o$，求像距 $i$。

| 原题与英文线索 | 先写哪条公式 |
|---|---|
| [40-13　剃须镜](#e40-13)<br>concave · times the size | $f=R/2$，$m=-i/o$。用 $i=-mo$ 代回成像式，得 $o=f(1-1/m)$。正立时 $m>0$。 |
| [40-21　发散透镜](#e40-21)<br>diverging lens | $1/i=1/f-1/o$。焦距取负，算完记得取倒数。若 $i<0$，画反向延长线找虚像。 |
| [40-24　平凸透镜](#e40-24)<br>flat · convex | $1/f=(n-1)/R$。空气中平凸薄透镜的平面曲率为零，$R$ 取凸面半径大小。若 $o=f$，像在无穷远。 |

**41　干涉**　先分清条纹间距、膜厚和环直径。

| 原题与英文线索 | 先写哪条公式 |
|---|---|
| [41-12　双缝](#e41-12)<br>fringe separation · focal plane | $\Delta y\approx f\lambda/d$。屏在焦平面，用焦距 $f$。$d$ 是两缝中心距。 |
| [41-21　增透膜](#e41-21)<br>not reflected · minimum thickness | $2nt=\lambda_0/2$。本题正入射，两束反射光都翻相，所以最薄时 $t=\lambda_0/(4n)$。 |
| [41-34　牛顿环](#e41-34)<br>tenth bright ring · diameter | $n_1D_1^2=n_2D_2^2$。同装置、同波长、同级亮环，翻相条件不变。直径比要平方。 |

**42　衍射**　找单缝暗纹、分辨两个点、判断缺级各用不同条件。

| 原题与英文线索 | 先写哪条公式 |
|---|---|
| [42-3　单缝宽度](#e42-3)<br>second minimum | $\tan\theta=y/L$，再写 $a\sin\theta=2\lambda$。第二暗纹取 2，$y$ 从中心量。 |
| [42-15　分辨车灯](#e42-15)<br>resolve · pupil diameter | $\theta_{\min}\approx1.22\lambda/D$，$L_{\max}\approx s/\theta_{\min}$。$D$ 是瞳孔直径，$s$ 是灯距，角用弧度。 |
| [42-26　缺级](#e42-26)<br>fourth fringe · missing | $d\sin\theta=4\lambda$，$a\sin\theta=\lambda$。让第四亮纹遇到第一暗纹，两式相除得 $d/a=4$。 |

**43　光栅与光谱**　每毫米刻线数记为 $\rho$，照亮宽度记为 $W$。间距 $d=1/\rho$，总条数 $N=\rho W$。

| 原题与英文线索 | 先写哪条公式 |
|---|---|
| [43-1　主极大](#e43-1)<br>rulings · maximum-intensity beams | $d=W/N$，正入射用 $d\sin\theta=m\lambda$。最高级取 $d/\lambda$ 的整数部分，再列左右两侧和零级。 |
| [43-16　谱线分辨](#e43-16)<br>smallest wavelength interval | $\Delta\lambda_{\min}=\lambda/(3N)$。本题是第三级。问 higher orders 时，另查 $d/\lambda$ 能否达到 4。 |
| [43-24　晶面间距](#e43-24)<br>Bragg angle · second order | $2d\sin\theta=m\lambda$。角从晶面量，二级取 $m=2$。左边的 2 来自入射、出射两段路。 |

**44　偏振**　先读入射光的状态，再看每片透光轴的方向。

| 原题与英文线索 | 先写哪条公式 |
|---|---|
| [44-4　自然光](#e44-4)<br>unpolarized light | $I_1=I_0/2$，$I_2=I_1\cos^2\theta$。题给 one-third，相对于最初的 $I_0$。 |
| [44-8　线偏振光](#e44-8)<br>linearly polarized | $I_1=I_0\cos^2 58.8^\circ$，$I_2=I_1\cos^2 31.2^\circ$。第一片不减半，第二次用两轴夹角。 |
| [44-10　反射偏振](#e44-10)<br>reflected light completely linearly polarized | $\tan\theta_B=n_2/n_1$。从水射向玻璃，玻璃折射率放分子，水放分母。 |

</div>

[开始第一题 →](#e39-30)　[回到选题表](#exercises)　[混合自测](#review)

## 39　光波 {#c39}

Light Waves · pp. 883–911　｜　回书练习 pp. 906–908

### 折射率 · 一束光进入玻璃，什么变了？ {#speed}

想象每秒有固定数量的波峰经过界面。另一边的波峰通过得一样频繁，却跑得更慢，所以相邻波峰挨得更近。**频率 ν 不变，速度 v 和波长 λ 同比例减小。**

- $v=\nu\lambda,\quad n=c/v,\quad\lambda=\lambda_0/n$。n 是折射率，λ₀ 是真空波长，c ≈ 3.00 × 10⁸ m/s。例：600 nm 的光在 n = 1.50 的玻璃里变为 400 nm，频率仍为 5.00 × 10¹⁴ Hz。
- 走过长度 L 用时 nL/c。**光程 nL** 是真空中光在相同时间走的距离，后面比较两束光时要用它。

### 折射定律 · 全反射 · 碰到界面，先画垂线 {#snell}

垂直界面的线叫法线。入射、反射、折射角都从法线量起。题给光与水面成 20°，代入的角就是 70°。反射角等于入射角。折射遵守 $n_1\sin\theta_1=n_2\sin\theta_2$，进入折射率更大的介质时向法线偏折。

<Lab :n="39" />

**例 · 潜水员能看见多宽的天空？** 光路可逆，倒过来看水里射向空气的光。

1. 让折射光恰好沿水面走，θ₂ = 90°。于是临界角 θc = arcsin(n₂/n₁)。
2. 水的 n₁ = 1.33，空气 n₂ ≈ 1，算得 θc ≈ 48.8°。
3. 左右各 48.8°，整个视锥顶角约 **97.5°**（用未舍入值计算）。只有从高 n 到低 n 且 θ₁ **大于** θc 才全反射。

::: details 光谱、光源、测速与多普勒效应 · §§39-1–3、39-6
按频率从低到高排，无线电波（含微波）→ 红外 → 可见光（红到紫）→ 紫外 → X 射线 → γ 射线。真空中它们等速。白炽灯靠高温辐射，气体放电可发出特定谱线，荧光受激后很快消失，磷光可持续更久。通常玻璃对紫光的折射率比红光大，所以棱镜能分色。

往返测速要用总路程 2L。若有 N 个齿和 N 个等宽空隙，齿轮每秒转 F 圈，光第一次被相邻齿挡住时，2L/c = 1/(2NF)。

沿视线远离时，令 β = 相对速率/c，接收频率 ν′ = ν√[(1−β)/(1+β)]，波长变长，称红移。接近时分子分母互换。低速时 |Δλ|/λ ≈ β。
:::

### 教材课后题 · 光波 {#ex39}

#### 第 30 题 · 从空气进入玻璃 {#e39-30}

<div class="hrk-question" lang="en">
<span>EXERCISE 39-30</span>
The wavelength of yellow sodium light <mark>in air</mark> is 589 nm. (a) What is its <mark>frequency</mark>? (b) What is its <mark>wavelength in glass</mark> whose <mark>index of refraction</mark> is 1.53? (c) From the results of (a) and (b), find its speed in this glass.
</div>

**选公式线索**　**in air** 指给的是空气中的波长。**frequency** 是频率，先用 $\nu\approx c/\lambda_{\rm air}$。**index of refraction** 是折射率 $n$，进玻璃后频率不变，用 $\lambda_g\approx\lambda_{\rm air}/n$。

**p. 907 · 题目翻译**　钠黄光在空气中的波长为 589 nm。(a) 它的频率是多少？(b) 在折射率为 1.53 的玻璃中，波长是多少？(c) 用前两问的结果求它在玻璃中的速度。

::: details 展开解答 · 先找跨过界面仍然不变的量
**① 先在空气里算频率。** 空气的折射率近似取 1，因此先用空气中的光速和空气中的波长。频率就是每秒通过多少个波长，除以前先把 nm 换成 m。

$$
\nu=\frac{c}{\lambda_{\rm air}}
=\frac{3.00\times10^8}{589\times10^{-9}}
=5.09\times10^{14}\ \mathrm{Hz}
$$

**② 再看玻璃。** 光源每秒发出的波峰数没有变，速度却降为原来的 $1/1.53$，相邻波峰的距离也按这个比例缩短。

$$
\lambda_g=\frac{589}{1.53}\ \mathrm{nm}=385\ \mathrm{nm}
$$

**③ 用同一种介质里的量相乘，$v_g=\nu\lambda_g$。** 频率沿用 (a)，波长换成 (b) 的值。

$$
v_g\approx(5.09\times10^{14})(385\times10^{-9})
$$

$$
v_g\approx1.96\times10^8\ \mathrm{m/s}
$$

**验算**　用 $c/v_g$ 算回去约为 1.53。若你得到 $3.00\times10^8$，检查最后一步有没有又用回 589 nm。
:::

#### 第 33 题 · 哪个方向能全反射？ {#e39-33}

<div class="hrk-question" lang="en">
<span>EXERCISE 39-33</span>
Two materials, A and B, have indices of refraction of 1.667 and 1.586, <mark>respectively</mark>. (a) Find the <mark>critical angle</mark> for <mark>total internal reflection</mark> at an interface between the two materials. (b) In which <mark>direction</mark> must an incident ray be propagating if it is to be totally reflected?
</div>

**选公式线索**　**respectively** 表示按顺序一一对应。**total internal reflection** 是全反射，先判断传播方向必须从高折射率到低折射率。**critical angle** 是临界角，令折射角为 $90^\circ$。

**p. 907 · 题目翻译**　材料 A 和 B 的折射率分别为 1.667 和 1.586。(a) 求两种材料界面上发生全反射的临界角。(b) 要使入射光发生全反射，光必须沿哪个方向传播？

::: details 展开解答 · 先答方向，再算角度
**① 先做 (b)。** 光从高折射率介质进入低折射率介质才可能发生全反射。这里 A 的折射率大，所以光必须从 **A 射向 B**。

**② 把“临界”翻译成角度。** 临界时折射光恰好贴着界面走，它与法线成 $90^\circ$。代入折射定律：

$$
n_A\sin\theta_c=n_B\sin90^\circ=n_B
$$

**③ 求 (a)。** 计算器调到 DEG，用反正弦键求角度。

$$
\theta_c=\arcsin\frac{1.586}{1.667}\approx72.1^\circ
$$

**验算**　两个折射率很接近，临界角应靠近直角。若计算器报错，先看比值是否超过了 1。入射角要超过这个临界角才全反射。
:::

#### 第 35 题 · 水下光源照亮多大的圆？ {#e39-35}

<div class="hrk-question" lang="en">
<span>EXERCISE 39-35</span>
A <mark>point source</mark> of light is 82.0 cm <mark>below the surface</mark> of a body of water. Find the <mark>diameter</mark> of the <mark>largest circle</mark> at the surface through which light can emerge from the water.
</div>

**选公式线索**　**below the surface** 给出水深 $h$。**largest circle** 提示用临界角找边缘，$r=h\tan\theta_c$。**diameter** 问直径，还要把半径乘 2。

**p. 907 · 题目翻译**　点光源位于水面下 82.0 cm 处。光能从水中射出的最大圆形区域位于水面上，求这个圆的直径。

::: details 展开解答 · 先用折射找边界，再用直角三角形算尺寸
**① 找到圆的边缘。** 从光源向上画竖直线，它与水面交于圆心。再画一条斜光线到圆边缘。越远离圆心，光线对竖直方向的夹角越大。边缘对应临界角，超过它的光都被反射回水里。

**② 求角度。** 取水的折射率 1.33，空气为 1.00。

$$
\theta_c=\arcsin(1/1.33)\approx48.75^\circ
$$

**③ 把角度换成长度。** 水深 $h$ 是邻边，半径 $r$ 是对边，所以用正切。题目问直径，最后要乘 2。

$$
r=h\tan\theta_c=0.820\tan48.75^\circ\approx0.935\ \mathrm m
$$

$$
D=2r\approx\boxed{1.87\ \mathrm m}
$$

**验算**　角度大于 $45^\circ$，半径应略大于水深。若得到 0.935 m，你刚算到半径。
:::


[返回选题表 ↑](#exercises)　[对照公式](#formulas)

<Test :n="39" />

## 40　镜与透镜 {#c40}

Mirrors and Lenses · pp. 913–939　｜　回书填表 pp. 934–936，尤其表 40-2、40-3

### 薄透镜 · 球面镜 · 先看光有没有真的相交 {#image}

光线实际会聚的点能用屏接住，叫**实像**。光线发散，沿反方向延长才相交，叫**虚像**。平面镜的像就在镜后等距离处，正立、等大。对透镜，实像在出射侧；对镜子，实像在镜前。

**近轴成像三步**（光线靠近主轴、与主轴夹角小）

1. 实物的物距 o 取正。会聚元件（凹面镜、空气中普通凸透镜）焦距 f 为正，发散元件为负。球面镜 f = r/2，凹面镜 r 取正。
2. $\frac{1}{o}+\frac{1}{i}=\frac{1}{f}$，所以像距 $i=\frac{fo}{o-f}$。i 正为实，负为虚。o = f 时出射光平行，像在无穷远。
3. 横向放大率 **m = 像高/物高 = −i/o**。负号表示倒立，|m| 大于 1 才表示放大。

<Lab :n="40" />

**例 · 用放大镜看字，为什么要靠近纸？** f = 10 cm，字距透镜 6 cm。代入 i = 60/(6−10) = −15 cm，m = −(−15)/6 = +2.5。在字这一侧看到正立、放大 2.5 倍的虚像。把字移到 30 cm 处，则 i = 15 cm，m = −0.5，屏上得到倒立缩小的实像。

**画图验算**　从物顶画两条线。穿过薄透镜中心的一条直行，平行主轴的一条经会聚透镜后穿过远焦点。看交点或反向延长线交点。对凹面镜，平行光反射过焦点，射向曲率中心的光原路返回。

::: details 球面折射、透镜组合与光学仪器 · §§40-4–6
**单个折射面**用 n₁/o + n₂/i = (n₂−n₁)/r。球心在出射侧时 r 为正。平面取 1/r = 0，从空气近乎垂直看 1.33 m 深的水，i = −1.00 m，水底看起来变浅。

**空气中薄透镜**用 1/f = (n−1)(1/r₁−1/r₂)，每面按球心在光行进方向一侧为正。双凸透镜从左向右，r₁ 正、r₂ 负。

**两片相距 L**，先算 i₁，再以 o₂ = L−i₁ 代第二片，总放大率 m₁m₂。若第一片本要在第二片后方成像，o₂ 为负。紧贴时 1/f = 1/f₁ + 1/f₂。

眼睛放松时，放大镜角放大率约为 25 cm/f；显微镜用物镜先成放大实像，再由目镜当放大镜；开普勒望远镜看远物时两镜间距为 f物 + f目，角放大率为 −f物/f目。
:::

### 教材课后题 · 镜与透镜 {#ex40}

#### 第 13 题 · 剃须镜 · 从放大倍数反推物距 {#e40-13}

<div class="hrk-question" lang="en">
<span>EXERCISE 40-13</span>
A <mark>concave</mark> shaving mirror has a <mark>radius of curvature</mark> of 35 cm. It is positioned so that the image of a man’s face is <mark>2.7 times the size</mark> of his face. <mark>How far</mark> is the mirror from the man’s face?
</div>

**选公式线索**　**concave** 是凹面，**radius of curvature** 是曲率半径，先算 $f=R/2$。**times the size** 给的是放大率的绝对值，配合 $m=-i/o$ 求物距。留意是否另有 upright（正立）或 inverted（倒立）。

**p. 934 · 题目翻译**　一面凹面剃须镜的曲率半径为 35 cm。调整镜子的位置，使脸的像是脸的 2.7 倍。镜子离脸多远？

::: details 展开解答 · 为什么同一个倍数会对应两个距离？
**① 写已知量。** 凹面镜会聚，所以 $f=+R/2=17.5\ \mathrm{cm}$。问镜子到脸的距离，就是求物距 $o$。题面给的是大小比 $|m|=2.7$。

**② 先算照镜子常用的正立像。** 正立取 $m=+2.7$。由 $m=-i/o$，像距为 $i=-2.7o$。现在成像公式只剩一个未知数：

$$
\frac1{17.5}=\frac1o+\frac1{-2.7o}
=\frac{1-1/2.7}{o}
$$

$$
o=17.5(1-1/2.7)\approx\boxed{11\ \mathrm{cm}}
$$

**③ 检查题目是否限定方向。** 原题没有明说正立。若允许倒立实像，$m=-2.7$，此时 $i=+2.7o$，同样代入得

$$
o=17.5(1+1/2.7)\approx\boxed{24\ \mathrm{cm}}
$$

**验算**　11 cm 在焦点内，成正立放大的虚像，符合日常剃须需求。24 cm 在焦点与曲率中心之间，成倒立放大的实像。答题时写明所取的像的方向。
:::

#### 第 21 题 · 发散透镜的像画在哪一侧？ {#e40-21}

<div class="hrk-question" lang="en">
<span>EXERCISE 40-21</span>
An object is 20 cm to the left of a <mark>thin diverging lens</mark> having a <mark>focal length of −30 cm</mark>. <mark>Where is the image formed</mark>? Obtain the image position <mark>both</mark> by calculation and also from a <mark>ray diagram</mark>.
</div>

**选公式线索**　**diverging lens** 是发散透镜，焦距取负。**Where is the image formed** 问像距，用 $1/i=1/f-1/o$。**both** 提醒有两项要求，算完还要画 **ray diagram**（光路图）。

**p. 935 · 题目翻译**　一个物体位于薄发散透镜左边 20 cm 处，透镜焦距为 −30 cm。像在哪里？分别用计算和光路图确定像的位置。

::: details 展开解答 · 把负像距和图中的虚线交点对起来
**① 定符号。** 物体在左，光从左往右走。实物 $o=+20\ \mathrm{cm}$，发散透镜 $f=-30\ \mathrm{cm}$。先移项，再代入带符号的数值：

$$
\frac1i=\frac1f-\frac1o
=-\frac1{30}-\frac1{20}=-\frac1{12}\ \mathrm{cm}^{-1}
$$

**② 取倒数。** $i=-12\ \mathrm{cm}$，即像在**透镜左侧 12 cm**。放大率 $m=-(-12)/20=+0.60$，所以像正立、缩小。

**③ 自己画两条线。** 黄箭头顶端发出的平行光，经透镜后向上偏折，把它向左反延长，经过左焦点 F。另一条光穿过光心 O 直行。虚线和过光心的光线相交在绿箭头顶端。

<svg viewBox="0 0 540 245" role="img" aria-label="发散透镜光路，像在物与透镜之间，距透镜十二厘米" style="display:block;width:100%;background:#0c2540;border-radius:12px">
<path d="M15 138H525" stroke="#b6cedd"/>
<path d="M312 18Q342 138 312 222H348Q318 138 348 18Z" fill="#48bfff" opacity=".5"/>
<path d="M130 68H330L516 24.6M130 68L510 201" fill="none" stroke="#8cd9ff" stroke-width="2"/>
<path d="M30 138L330 68" fill="none" stroke-dasharray="6 5" stroke="#8cd9ff" stroke-width="2"/>
<path d="M130 138V68l-6 10m6-10 6 10" stroke="#ffce60" stroke-width="4" fill="none"/>
<path d="M210 138V96l-6 10m6-10 6 10" stroke="#5cf4bf" stroke-width="4" fill="none"/>
<g fill="#fff" font-size="17" text-anchor="middle"><text x="30" y="163">F</text><text x="130" y="53">物</text><text x="210" y="54">虚像</text><text x="130" y="165">−20 cm</text><text x="210" y="165">−12 cm</text><text x="330" y="165">O</text></g>
</svg>

**验算**　图中焦点在 −30 cm，物在 −20 cm，像在 −12 cm。透镜右侧两条出射光越来越分开，不能在右侧用屏接到像。
:::

#### 第 24 题 · 平凸透镜，物体刚好在焦点 {#e40-24}

<div class="hrk-question" lang="en">
<span>EXERCISE 40-24</span>
A lens is made of glass having an <mark>index of refraction</mark> of 1.5. One side of the lens is <mark>flat</mark> and the other <mark>convex</mark> with a radius of curvature of 20 cm. (a) Find the <mark>focal length</mark> of this lens. (b) If an object is placed 40 cm to the left of this lens, <mark>where will the image be located</mark>?
</div>

**选公式线索**　**flat** 表示平面，制镜公式里该面的 $1/r=0$。**convex** 是凸面。先由折射率和两面曲率求 **focal length**（焦距），再用薄透镜公式求像距。

**p. 935 · 题目翻译**　玻璃透镜折射率为 1.5，一面是平面，另一面是曲率半径为 20 cm 的凸面。(a) 求焦距。(b) 若物体位于透镜左边 40 cm 处，像在哪里？

::: details 展开解答 · 为什么算出零还不能停笔？
**① 看给的量。** 题目给折射率和曲率半径，先用空气中薄透镜的制镜公式。设光先遇凸面，球心在右，$r_1=+20\ \mathrm{cm}$。平面相当于半径无穷大，故 $1/r_2=0$。

$$
\frac1f=(1.5-1)\left(\frac1{20}-0\right)
=\frac1{40}\ \mathrm{cm}^{-1}
$$

得 **$f=+40\ \mathrm{cm}$**。平凸透镜是会聚透镜，正号合理。

**② 再代物距。** $o=40\ \mathrm{cm}$，所以

$$
\frac1i=\frac1{40}-\frac1{40}=0
$$

**③ 解释零的含义。** 等于零的是像距的倒数。物体位于前焦平面，每个物点发出的光经透镜后成为一束平行光，**像在无穷远**，有限距离处的屏无法接到清晰像。
:::


[返回选题表 ↑](#exercises)　[对照公式](#formulas)

<Test :n="40" />

## 41　干涉 {#c41}

Interference · pp. 941–961　｜　回书练习 pp. 958–961

### 双缝干涉 · 从路程差到明暗 {#paths}

两列波的电场先相加，再由振幅的平方决定强度。波峰遇波峰加强，遇波谷减弱。要让条纹稳定，两束同频光的相位差得保持稳定，这就是相干。普通独立灯泡的相位差乱变，长时间看不到稳定条纹。

**同相双缝**间距 d，观察方向与中央轴夹角 θ。远处两条光线近似平行，在两缝连线上作投影，得到路程差 $\Delta=d\sin\theta$。每多走一个波长就多转一整圈，相位差 $\varphi=2\pi\Delta/\lambda$。

- 亮纹：Δ = mλ。中央 m = 0，两旁依次 1、2……
- 暗纹：|Δ| = (m + ½)λ，第一条暗纹用 m = 0。
- 屏距 L，条纹离中心 y。精确几何 y = L tan θ，小角时相邻亮纹间距 $\Delta y\approx\lambda L/d$。

<Lab :n="41" />

**例 · 第三条亮纹在哪里？** λ = 600 nm，L = 2 m，d = 0.30 mm。先算间距 6 × 10⁻⁷ × 2 ÷ (3 × 10⁻⁴) = 0.004 m。中央向上第三级亮纹在 **12 mm**，第一暗纹在 **2 mm**。若浸入水中，先把波长除以水的折射率。

### 薄膜干涉 · 先数反射翻相次数 {#film}

光从低 n 射向高 n，反射电场相位多 π，相当于半个周期；反过来不翻相。比较上下两束**反射光**，正入射时膜内往返光程为 2nt，以下用真空波长 λ₀。

| 两次反射中翻相的次数 | 反射亮 | 反射暗 |
|---|---|---|
| 一次 | 2nt = (m+½)λ₀ | 2nt = mλ₀ |
| 零次或两次 | 2nt = mλ₀ | 2nt = (m+½)λ₀ |

**例 · 增透膜**　空气 → 1.25 的膜 → 1.50 的玻璃，两次都翻相，相对抵消。让 550 nm 反射最弱，取最小厚度 t = λ₀/(4n) = **110 nm**。若换成空气中的肥皂膜，仅一次翻相，同样厚度反而反射增强。相消时两束振幅相等才会全暗。

::: details 强度、插片、牛顿环与迈克耳孙干涉仪
同偏振相干光 I = I₁ + I₂ + 2√(I₁I₂) cos φ。等强时 I = 4I₀ cos²(φ/2)，I₀ 是单缝贡献。相位差为 π/2 时，强度是峰值一半。

给一缝加厚 t 的透明片，代替空气增加光程 (n−1)t，中央亮纹向加片侧移动，移动格数为 (n−1)t/λ₀。

牛顿环是透镜和玻璃板之间空气膜的等厚条纹。反射有一次翻相，接触处暗。由 t ≈ r²/(2R)，第 m 级暗环半径满足 r² = mλ₀R，R 为透镜曲率半径。

迈克耳孙干涉仪里光往返一次。镜子移动 x，光程改变 2x，经过 N 条纹则 2x = Nλ（空气中）。移动 0.15 mm、数出 500 条，λ = 600 nm。
:::

### 教材课后题 · 干涉 {#ex41}

#### 第 12 题 · 双缝后加一片透镜 {#e41-12}

<div class="hrk-question" lang="en">
<span>EXERCISE 41-12</span>
Sodium light (λ = 589 nm) falls on a <mark>double slit</mark> of separation d = 0.180 mm. A thin lens (f = 1.13 m) is placed near the slit as in Fig. 41-6. What is the <mark>linear fringe separation</mark> on a screen placed in the <mark>focal plane</mark> of the lens?
</div>

**选公式线索**　**double slit** 是双缝。第一处 separation 指缝距 $d$，**linear fringe separation** 问屏上相邻条纹的距离。**focal plane** 表示屏在焦平面，小角下用 $\Delta y\approx f\lambda/d$。

**p. 958 · 题目翻译**　波长 589 nm 的钠光照射间距 0.180 mm 的双缝。在双缝附近放一片焦距 1.13 m 的薄透镜，如图 41-6。屏幕放在透镜的焦平面上，求相邻条纹的线间距。

::: details 展开解答 · 题里没有给屏距，怎么办？
**① 看屏的位置。** 从两条缝沿同一方向出射的平行光，经过透镜会聚到后焦平面上的同一点。方向角是 $\theta$，该点到中心的距离就是 $y=f\tan\theta$。这解释了为什么这里用焦距 $f$。

**② 用双缝找亮纹方向。** 第 $m$ 级亮纹满足 $d\sin\theta_m=m\lambda$。中央附近角度很小，用 $\tan\theta_m\approx\sin\theta_m$ 得

$$
y_m\approx f\frac{m\lambda}{d}
$$

**③ “间距”就是相邻两位置相减。** 两个级数相差 1，$m$ 会消掉。把 $0.180\ \mathrm{mm}$ 换成 $1.80\times10^{-4}\ \mathrm m$。

$$
\Delta y=y_{m+1}-y_m\approx\frac{f\lambda}{d}
$$

$$
\Delta y=\frac{1.13(589\times10^{-9})}{1.80\times10^{-4}}
\approx\boxed{3.70\ \mathrm{mm}}
$$

**验算**　$\lambda/d\approx0.00327$，一级角度确实很小。相邻两亮纹之间只有半程处是暗纹，若问亮到最近暗的距离才除以 2。
:::

#### 第 21 题 · 玻璃增透膜的最小厚度 {#e41-21}

<div class="hrk-question" lang="en">
<span>EXERCISE 41-21</span>
We wish to <mark>coat</mark> a flat slab of glass (n = 1.50) with a transparent material (n = 1.25) so that light of wavelength 620 nm (<mark>in vacuum</mark>) <mark>incident normally</mark> is <mark>not reflected</mark>. What <mark>minimum thickness</mark> could the coating have?
</div>

**选公式线索**　**coat** 提示薄膜干涉。**in vacuum** 给真空波长，**incident normally** 表示垂直入射，用光程差 $2nt$。**not reflected** 找反射相消，先数翻相次数。**minimum thickness** 取最小正厚度。

**p. 959 · 题目翻译**　要在折射率为 1.50 的平玻璃板上涂一层折射率为 1.25 的透明材料，使真空波长 620 nm 的光垂直入射时不被反射。涂层最薄应为多少？

::: details 展开解答 · 先数两束光各自翻相几次
**① 画出折射率顺序。** 空气 1.00 → 膜 1.25 → 玻璃 1.50。第一束在空气到膜处反射，第二束进膜后在膜到玻璃处反射。两处都是低到高，各多出 $\pi$ 的相位，比较两束光时这部分相减为零。

**② 用额外路程产生相消。** 第二束在膜里下去再上来，几何距离是 $2t$，光程是 $2nt$。要让波峰遇波谷，最小光程差是半个真空波长：

$$
2nt=\frac{\lambda_0}{2}
\quad\Rightarrow\quad
t=\frac{\lambda_0}{4n}
$$

**③ 直接用 nm。** 折射率没有单位，结果沿用波长的单位。

$$
t=\frac{620}{4\times1.25}\ \mathrm{nm}
=\boxed{124\ \mathrm{nm}}
$$

**验算与题意**　$2\times1.25\times124=310$ nm，刚好半波长。按教材的相消条件得到反射最小值。严格零反射还要求膜的折射率为 $\sqrt{1.00\times1.50}\approx1.225$，给定 1.25 时仍会有少量残余反射。
:::

#### 第 34 题 · 用牛顿环直径测折射率 {#e41-34}

<div class="hrk-question" lang="en">
<span>EXERCISE 41-34</span>
The <mark>diameter</mark> of the <mark>tenth bright ring</mark> in a <mark>Newton’s rings</mark> apparatus changes from 1.42 to 1.27 cm as a <mark>liquid is introduced</mark> between the lens and the plate. Find the index of refraction of the liquid.
</div>

**选公式线索**　**Newton’s rings** 是牛顿环。注液前后比较的都是 **tenth bright ring**（第十个亮环），同一级可用 $n_1D_1^2=n_2D_2^2$。**diameter** 给直径，取比时不用先除以 2。

**p. 960 · 题目翻译**　牛顿环装置中，第十个亮环的直径原为 1.42 cm。在透镜和玻璃板间注入液体后，直径变为 1.27 cm。求液体的折射率。

::: details 展开解答 · 没有给曲率半径和波长，试着让它们消掉
**① 认出不变量。** 同一装置、同一束光、同一级亮环，改变的是间隙中的介质。按反射牛顿环通常条件，间隙的两次反射中有一次翻相。第十亮环满足 $2nt=9.5\lambda_0$。

**② 把膜厚换成直径。** 设透镜曲率半径为 $R$，亮环半径为 $r$。球面几何给出 $r^2=2Rt-t^2\approx2Rt$。由于直径 $D=2r$，所以

$$
t\approx\frac{D^2}{8R},\qquad
\frac{nD^2}{4R}=9.5\lambda_0
$$

**③ 对比前后两次。** 同一级的 $nD^2$ 不变。空气折射率取 1，直径都用 cm 即可。

$$
n_{\rm 液}=\left(\frac{1.42}{1.27}\right)^2
\approx\boxed{1.25}
$$

**验算**　注液后直径变小，折射率应变大。直接用直径之比会漏掉平方，这个平方来自球面的几何关系。
:::


[返回选题表 ↑](#exercises)　[对照公式](#formulas)

<Test :n="41" />

## 42　衍射 {#c42}

Diffraction · pp. 963–980　｜　回书练习 pp. 977–979

### 单缝衍射 · 只有一条缝，为什么仍有暗纹？ {#slit}

把宽 a 的缝想成一排同步发光的小光源。若两端路程差是 λ，把缝分为上下两半，每个点都能在另一半找到相差 λ/2 的搭档，彼此抵消。正前方各点同相，中央最亮。

**单缝暗纹**　$a\sin\theta=m\lambda,\quad m=\pm1,\pm2,\ldots$　不能取 0。屏距 L 很大时，第一暗纹距中心约 Lλ/a，中央亮带跨过左右两边，全宽 $W\approx 2L\lambda/a$。

<Lab :n="42" />

**例 · 用中央亮带测缝宽**　λ = 500 nm，屏距 2 m，左右第一暗纹相距 10 mm。a = 2Lλ/W = 2 × 2 × 500 × 10⁻⁹ / 0.010 = **0.20 mm**。缝越窄，光散得越开。若题目给的是中心到第一暗纹的距离，分子就没有 2。

### 缺级 · 双缝有宽度，哪些亮纹会消失？ {#missing}

缝距 d 决定细条纹，缝宽 a 决定外面的宽轮廓（包络）。若双缝亮纹刚好撞上单缝暗纹，就会**缺级**。联立 d sin θ = mλ 和 a sin θ = kλ，得到 m = k d/a。

**例**　d/a = 4，第 ±4、±8……级缺失。中央包络内严格满足 |m| < 4，只有 −3 到 +3，共 **7 条**。若 d/a = 4.5，则有 9 条，第一个缺级是第 9 级。

::: details 单缝强度和圆孔的分辨极限 · §§42-3–5
令 α = πa sin θ/λ，单缝 I/I最大 = (sin α/α)²。α = 0 时取极限 1。双缝再乘 cos²(πd sin θ/λ)。中央峰的半高全角宽约 0.886λ/a，小于两侧第一暗纹之间的角宽。

圆孔直径 D，点光源像是亮斑和暗环。按瑞利判据，一个中心落到另一个第一暗环时刚好可分，$\theta_{\min}\approx 1.22\lambda/D$（弧度）。距离 L 的两点至少相隔约 Lθ最小。例如 D = 0.10 m，λ = 500 nm，在 1 km 外对应 6.1 mm。想看清更小的细节，需要更大口径或更短波长。
:::

### 教材课后题 · 衍射 {#ex42}

#### 第 3 题 · 用第二条暗纹反求缝宽 {#e42-3}

<div class="hrk-question" lang="en">
<span>EXERCISE 42-3</span>
Monochromatic light of wavelength 441 nm falls on a <mark>narrow slit</mark>. On a screen 2.16 m away, the distance between the <mark>second minimum</mark> and the <mark>central maximum</mark> is 1.62 cm. (a) Calculate the <mark>angle of diffraction</mark> θ of the second minimum. (b) Find the <mark>width of the slit</mark>.
</div>

**选公式线索**　**narrow slit** 只有一条窄缝。**second minimum** 是第二条暗纹，取 $m=2$。从 **central maximum**（中央亮纹中心）量出的距离直接作 $y$，先用 $\tan\theta=y/L$，再用 $a\sin\theta=2\lambda$。

**p. 977 · 题目翻译**　波长 441 nm 的单色光照到一条窄缝上。屏离狭缝 2.16 m，第二个极小与中央极大中心相距 1.62 cm。(a) 求第二个极小的衍射角。(b) 求狭缝宽度。

::: details 展开解答 · 同一道题为什么既用 tan 又用 sin？
**① 用屏上的三角形算角。** 屏距 $L=2.16\ \mathrm m$ 是邻边，偏移量 $y=0.0162\ \mathrm m$ 是对边。这个距离从中央量起，不用再除以 2。

$$
\tan\theta=\frac yL=\frac{0.0162}{2.16}=0.00750
$$

$$
\theta=\arctan(0.00750)\approx\boxed{0.430^\circ}
$$

**② 用缝内的路程差算宽度。** 缝两端沿观察方向的路程差为 $a\sin\theta$。题目说单缝的第二个极小，所以 $m=2$，直接写 $a\sin\theta=2\lambda$。

$$
a=\frac{2(441\times10^{-9})}{\sin\theta}
\approx1.18\times10^{-4}\ \mathrm m
$$

$$
a\approx\boxed{0.118\ \mathrm{mm}}
$$

**验算**　小角下第一暗纹位置约为第二暗纹的一半，即 0.81 cm。屏上几何给正切，波的路程差给正弦，只有小角时两者才近似相等。
:::

#### 第 15 题 · 多远还能分清两盏车灯？ {#e42-15}

<div class="hrk-question" lang="en">
<span>EXERCISE 42-15</span>
The two headlights of an approaching automobile are 1.42 m apart. At what (a) <mark>angular separation</mark> and (b) <mark>maximum distance</mark> will the eye <mark>resolve</mark> them? Assume a <mark>pupil diameter</mark> of 5.00 mm and a wavelength of 562 nm. Also assume that <mark>diffraction effects alone</mark> limit the resolution.
</div>

**选公式线索**　**resolve** 是分辨出两个点。**pupil diameter** 给圆形瞳孔直径，且只考虑衍射，用瑞利判据 $\theta_{\min}\approx1.22\lambda/D$。**maximum distance** 对应刚好能分开的最小张角。

**p. 977 · 题目翻译**　一辆迎面驶来的汽车，两盏前灯相距 1.42 m。人眼刚好能分辨两灯时，(a) 它们的角间距是多少？(b) 最大观察距离是多少？设瞳孔直径为 5.00 mm，波长为 562 nm，分辨率仅受衍射限制。

::: details 展开解答 · “刚好分辨”提示使用瑞利判据
**① 判断孔的形状。** 光经过近似圆形的瞳孔，两个点光源都形成衍射斑。一个斑的中心刚好落在另一个斑的第一暗环时，达到瑞利极限。这里的 $D$ 是瞳孔直径。

$$
\theta_{\min}\approx1.22\frac{\lambda}{D}
=1.22\frac{562\times10^{-9}}{5.00\times10^{-3}}
$$

$$
\theta_{\min}\approx\boxed{1.37\times10^{-4}\ \mathrm{rad}}
$$

**② 把角度换成观察距离。** 相距 $s$ 的两盏灯在远处张角约为 $s/L$。距离越远，角度越小。令它恰好等于最小分辨角：

$$
L_{\max}\approx\frac{s}{\theta_{\min}}
=\frac{1.42}{1.37128\times10^{-4}}\ \mathrm m
$$

$$
L_{\max}\approx\boxed{10.4\ \mathrm{km}}
$$

**验算**　这里需要弧度。如果先转成度再直接代 $s/L$，会差约 57 倍。10.4 km 是只考虑衍射的理想值，实际还会受天气和人眼像差影响。
:::

#### 第 26 题 · 怎样让第四条亮纹消失？ {#e42-26}

<div class="hrk-question" lang="en">
<span>EXERCISE 42-26</span>
(a) Design a <mark>double-slit system</mark> in which the <mark>fourth fringe</mark>, <mark>not counting the central maximum</mark>, is <mark>missing</mark>. (b) What other fringes, if any, are also missing?
</div>

**选公式线索**　**not counting** 表示不计中央亮纹，所以 **fourth fringe** 取 $m=4$。**missing** 指缺级，让双缝亮纹和单缝暗纹出现在同一方向，联立 $d\sin\theta=4\lambda$ 与 $a\sin\theta=k\lambda$。

**p. 978 · 题目翻译**　(a) 设计一个双缝系统，使第四条干涉亮纹缺失，计数时不包括中央亮纹。(b) 还有哪些条纹也会缺失？

::: details 展开解答 · 让一个位置同时满足两条条件
**① 把“缺失”拆开。** 缝距 $d$ 决定本来应该出现亮纹的位置，单缝宽度 $a$ 决定哪些方向没有光。中央不计数，所以第四亮纹是 $m=4$。

**② 让第四亮纹落在第一暗纹上。** 两者指向同一角度，才能相互对应。

$$
d\sin\theta=4\lambda,\qquad
a\sin\theta=\lambda
$$

两式相除得到 **$d=4a$**。例如选 $a=0.10\ \mathrm{mm}$，两缝中心距 $d=0.40\ \mathrm{mm}$，用可见光正入射。

**③ 找其他缺级。** 单缝第 $k$ 个暗纹有 $a\sin\theta=k\lambda$。乘以 4 得 $d\sin\theta=4k\lambda$，所以两侧可达到的 **第 4、8、12……级** 都缺失。

**验算**　中心两侧第 1、2、3 级还在，加中央一条，中央包络共有 7 条亮纹。$m=0$ 时单缝也最亮，不能把它算作缺级。
:::


[返回选题表 ↑](#exercises)　[对照公式](#formulas)

<Test :n="42" />

## 43　光栅与光谱 {#c43}

Gratings and Spectra · pp. 981–998　｜　回书练习 pp. 996–998

### 光栅方程 · 一排等间距的缝把颜色分开 {#grating}

正入射时，相邻缝的路程差若恰好是整波长，所有缝都同相，出现主极大 $d\sin\theta=m\lambda$。偏一点时，多条缝的贡献会互相抵消，所以照亮的缝数 N 越多，峰越尖。白光在零级重合，在同一非零级红光偏得比蓝光远。

<Lab :n="43" />

**例 · 每毫米 600 条刻线，500 nm 能到第几级？**

1. 取倒数得到 d = (1/600) mm ≈ 1667 nm。每毫米的线数不能直接代 d。
2. 一级 sin θ = 500/1667 ≈ 0.30，θ ≈ **17.5°**。
3. 因为 |sin θ| ≤ 1，|m| ≤ d/λ ≈ 3.33。最高 **3 级**，算上两侧和中央共 7 个方向。若刚好等于 90°，该级沿光栅面，前方平屏接不到。

### 分辨本领 · 两条谱线分得开吗？ {#resolution}

**角色散**问峰中心相隔多少。由光栅方程微分得 D = |m|/(d cos θ)，小波长差对应 Δθ ≈ DΔλ，结果为弧度。

**分辨本领**还考虑峰本身的宽度。理想光栅照亮的缝数 N = 照亮宽度/d，分辨本领为

$$
R=\frac{\lambda}{\Delta\lambda_{\min}}=|m|N
$$

要在二级分辨 600.0 与 600.2 nm，取平均波长 600.1 nm，N ≥ 600.1/(2 × 0.2) = 1500.25，至少 **1501 条**。所需条数向上取整，最高级次向下取整。

::: details 多缝、光谱重叠、X 射线与全息 · §§43-1、43-4–5
N 条等强窄缝在主峰处振幅为单缝的 N 倍，强度为 N² 倍。相邻主峰间有 N−1 个暗点和 N−2 个次峰。两种光满足 m₁λ₁ = m₂λ₂ 就会重叠，例如二级 600 nm 与三级 400 nm。

**布拉格定律**　$2d\sin\theta=m\lambda$。这里 d 是晶面间距，θ 是光与晶面夹角。下层反射比上层多走入、出两段，所以有 2。若题给入射束与衍射束夹角 40°，代入 θ = 20°。

全息记录物光和参考光的干涉条纹，相对相位信息也被编码。用合适的参考光照亮记录，衍射可重建物体波前，所以换观察位置能看到不同视角。
:::

### 教材课后题 · 光栅与光谱 {#ex43}

#### 第 1 题 · 找全所有主极大方向 {#e43-1}

<div class="hrk-question" lang="en">
<span>EXERCISE 43-1</span>
A diffraction grating 21.5 mm wide has <mark>6140 rulings</mark>. (a) Calculate the <mark>distance d between adjacent rulings</mark>. (b) At what angles will <mark>maximum-intensity beams</mark> occur if the incident radiation has a wavelength of 589 nm?
</div>

**选公式线索**　**rulings** 指刻线，这里给的是总条数 $N$。**adjacent** 指相邻，先用总宽度除以 $N$ 求间距。**maximum-intensity beams** 问主极大，按正入射用 $d\sin\theta=m\lambda$，注意列全两侧。

**p. 996 · 题目翻译**　一块宽 21.5 mm 的衍射光栅有 6140 条刻线。(a) 求相邻刻线的距离 $d$。(b) 若入射光波长为 589 nm，在哪些角度会出现强度极大的光束？

::: details 展开解答 · 先确定最高级，再逐级算角度
**① 把总宽度换成单个周期。** 按光栅刻线密度的定义，用总宽度除以刻线数。为了和波长相除，把 mm 换成 nm。

$$
d=\frac{21.5\times10^6}{6140}\ \mathrm{nm}
\approx3501.63\ \mathrm{nm}
$$

因此刻线间距约为 **3.50 μm**。下一步保留未舍入值。

**② 先找上限。** 按正入射，主极大满足 $d\sin\theta=m\lambda$。正弦绝对值最多为 1，所以

$$
|m|\leq \frac{3501.63}{589}\approx5.95
$$

最高只能取 **5 级**。若四舍五入取 6，所需的正弦就会大于 1。

**③ 把级数逐个代入。** 先算正侧，另一侧取相反角度。比如 $m=1$ 时，$\theta_1=\arcsin(589/3501.63)\approx9.68^\circ$。

| 级数绝对值 | 对法线的角度 |
|---|---|
| 0 | 0° |
| 1 | ±9.68° |
| 2 | ±19.66° |
| 3 | ±30.31° |
| 4 | ±42.29° |
| 5 | ±57.25° |

**验算**　左右各 5 束加中央 1 束，共 **11 束**。相邻级的正弦值等差，角度本身不等差。
:::

#### 第 16 题 · 最小波长差与最高级次 {#e43-16}

<div class="hrk-question" lang="en">
<span>EXERCISE 43-16</span>
A grating has <mark>620 rulings/mm</mark> and is 5.05 mm wide. (a) What is the <mark>smallest wavelength interval</mark> that can be <mark>resolved</mark> in the <mark>third order</mark> at λ = 481 nm? (b) How many <mark>higher orders</mark> can be seen?
</div>

**选公式线索**　**rulings/mm** 是每毫米刻线数。乘宽度得到总条数 $N$，取倒数得到间距 $d$。求最小波长差用 $\Delta\lambda_{\min}=\lambda/(3N)$。**higher orders** 只数超过第三级的级次，用 $m\le d/\lambda$ 判断。

**p. 996 · 题目翻译**　一块光栅每毫米有 620 条刻线，宽 5.05 mm。(a) 在波长 481 nm 附近观察第三级光谱时，能分辨的最小波长间隔是多少？(b) 还能看到多少个更高的级次？

::: details 展开解答 · 先分清总条数 N 和刻线间距 d
**① 求参与干涉的条数。** 按整块光栅都被照亮计算。每毫米 620 条，乘以总毫米数才是总条数：

$$
N=620\times5.05=3131
$$

**② 题目问两条谱线能靠多近。** 用分辨本领 $R=\lambda/\Delta\lambda_{\min}=|m|N$。第三级取 $m=3$。

$$
\Delta\lambda_{\min}=\frac{481}{3\times3131}\ \mathrm{nm}
\approx\boxed{0.0512\ \mathrm{nm}}
$$

**③ 换问题，换公式。** 能不能出现更高级，取决于有没有对应的方向。此时需要刻线间距：

$$
d=\frac{1}{620}\ \mathrm{mm}\approx1613\ \mathrm{nm}
$$

$$
|m|\leq\frac d\lambda\approx\frac{1613}{481}=3.35
$$

所以第三级已经最高，**更高级次为 0 个**。试代四级，$\sin\theta=4\times481/1613>1$，无解。
:::

#### 第 24 题 · X 射线测晶面间距 {#e43-24}

<div class="hrk-question" lang="en">
<span>EXERCISE 43-24</span>
X rays of wavelength 0.122 nm are found to reflect in the <mark>second order</mark> from the face of a lithium fluoride crystal at a <mark>Bragg angle</mark> of 28.1°. Calculate the <mark>spacing between adjacent crystal planes</mark>.
</div>

**选公式线索**　**Bragg angle** 是光与晶面的夹角，直接代入 $2d\sin\theta=m\lambda$。**second order** 取 $m=2$，**spacing** 问晶面间距 $d$。

**p. 997 · 题目翻译**　波长 0.122 nm 的 X 射线在氟化锂晶体的晶面上出现二级反射，布拉格角为 28.1°。求相邻晶面的间距。

::: details 展开解答 · 找出多走的两段路
**① 看装置。** 这里比较相邻两层晶面反射的光。下一层的光在入射、出射时各多走 $d\sin\theta$，所以总路程差有因子 2。题目直接给了布拉格角，它从晶面量起。

**② “二级”写在等号右侧。** 强反射时路程差为整数倍波长。代入 $m=2$：

$$
2d\sin28.1^\circ=2\times0.122\ \mathrm{nm}
$$

**③ 两边除以 $2\sin28.1^\circ$。**

$$
d=\frac{2(0.122)}{2\sin28.1^\circ}\ \mathrm{nm}
\approx\boxed{0.259\ \mathrm{nm}}
$$

**验算**　代回去得到约 0.244 nm，正好是两个波长。这次两个 2 恰好消掉，换成一级题时左边的 2 仍然要保留。
:::


[返回选题表 ↑](#exercises)　[对照公式](#formulas)

<Test :n="43" />

## 44　偏振 {#c44}

Polarization · pp. 999–1013　｜　回书练习 pp. 1012–1013

### 马吕斯定律 · 透过偏振片还剩多少光？ {#sheets}

偏振片只让沿透光轴的电场分量通过。迎着光看，电场在垂直传播方向的平面内振动。自然光的振动方向随机，线偏振光沿固定方向振动。电场投影得到 E cos θ，强度与电场振幅平方成正比，所以有 **马吕斯定律**　$I_{\rm out}=I_{\rm in}\cos^2\theta$。

- 自然光过第一片理想偏振片，各方向平均后剩 **I₀/2**。入射已经是线偏振时，第一片直接按夹角计算。
- 每过一片，透射光就沿这一片的轴振动。下一步量**相邻两片**的夹角。

<Lab :n="44" />

**例 · 两片正交，中间插一片反而变亮？** 自然光依次通过 0°、30°、90°。第一片剩 1/2，第二片乘 cos²30° = 3/4，第三片乘 cos²60° = 1/4，结果 **3I₀/32**。抽掉中间一片，直接乘 cos²90°，结果为 0。

### 布儒斯特角 · 怎样减弱水面反光？ {#brewster}

反射光线与折射光线互相垂直时，反射光完全线偏振，电场垂直于入射面。把 θ₂ = 90°−θB 代入折射定律，得 $\tan\theta_B=n_2/n_1$。空气射向玻璃 n = 1.50，θB ≈ 56.3°，从法线量。水平水面的眩光主要水平偏振，竖直透光轴能压低它。

::: details 双折射、波片、旋光与散射 · §§44-4–6
双折射晶体中，寻常光和非常光两种模式可有不同的传播速度。沿快慢轴分解电场，厚度 t 造成相位差 δ = 2π|Δn|t/λ₀。

**四分之一波片**最小厚度 λ₀/(4|Δn|)。线偏振光与轴成 45° 时，两分量等幅，相差 π/2 后合成圆偏振；不等幅且均非零时通常为椭圆偏振。沿轴入射的线偏振仍为线偏振。理想波片无吸收，改变相位而不损失总强度。半波片使两分量相差 π，线偏振方向关于主轴对称。

旋光物质能让线偏振的振动方向旋转。天空光来自散射，沿与太阳入射方向约成 90° 的方向观察，单次散射光偏振最明显。小粒子瑞利散射强度近似正比于 1/λ⁴，短波更容易被散射。
:::

### 教材课后题 · 偏振 {#ex44}

#### 第 4 题 · 已知透射比例，反求两片夹角 {#e44-4}

<div class="hrk-question" lang="en">
<span>EXERCISE 44-4</span>
<mark>Unpolarized light</mark> falls on <mark>two polarizing sheets</mark> placed one on top of the other. What must be the <mark>angle between the characteristic directions</mark> of the sheets if the intensity of the transmitted light is <mark>one-third the intensity of the incident beam</mark>? Assume that each polarizing sheet is ideal—that is, that it reduces the intensity of unpolarized light by exactly 50%.
</div>

**选公式线索**　**Unpolarized light** 是自然光，第一片后减半。**angle between** 问两片透光轴夹角。**one-third** 指原入射光强的三分之一，列式 $\tfrac12\cos^2\theta=\tfrac13$。

**p. 1012 · 题目翻译**　自然光照到叠放的两片偏振片上。要使透射光强为入射光强的三分之一，两片的透光轴应成多大夹角？假定两片都很理想，每片单独使用时都能让自然光强度恰好减半。

::: details 展开解答 · 先写出每一片后面的光强
**① 第一片。** 入射为自然光，所有方向的电场投影平方平均后，$I_1=I_0/2$。此时已经是线偏振光。

**② 第二片。** 设两片的轴夹角为 $\theta$，把第一片的输出当成第二片的输入。题目中的三分之一相对于最初的 $I_0$。

$$
I_2=I_1\cos^2\theta=\frac{I_0}{2}\cos^2\theta=\frac{I_0}{3}
$$

**③ 先开方再取反余弦。** 约去 $I_0$，得 $\cos^2\theta=2/3$。取两条轴的较小夹角：

$$
\theta=\arccos\sqrt{2/3}\approx\boxed{35.3^\circ}
$$

**验算**　第一片留一半，第二片再留其中的三分之二，相乘正好是三分之一。
:::

#### 第 8 题 · 入射光已经是线偏振光 {#e44-8}

<div class="hrk-question" lang="en">
<span>EXERCISE 44-8</span>
A beam of light is <mark>linearly polarized in the vertical direction</mark>. The beam falls at <mark>normal incidence</mark> on a polarizing sheet with its polarizing direction at <mark>58.8° to the vertical</mark>. The transmitted beam falls, also at normal incidence, on a second polarizing sheet with its polarizing direction <mark>horizontal</mark>. The intensity of the original beam is 43.3 W/m². Find the intensity of the beam transmitted by the second sheet.
</div>

**选公式线索**　**linearly polarized** 表示已是线偏振光，第一片直接乘 $\cos^2\theta$。**normal incidence** 只描述传播方向。第一片的角从竖直量，第二片 **horizontal**（水平），所以第二次用两轴的夹角 $90^\circ-58.8^\circ$。

**p. 1012 · 题目翻译**　一束竖直方向的线偏振光垂直射向第一片偏振片，其透光轴与竖直方向成 58.8°。透射光又垂直射向第二片，第二片的透光轴水平。原光强为 43.3 W/m²，求通过第二片后的光强。

::: details 展开解答 · 垂直入射与竖直偏振是两回事
**① 读清两个方向。** “垂直入射”描述光沿片面法线传播；“竖直偏振”描述电场的振动方向。马吕斯定律用电场和透光轴的夹角。入射已经线偏振，不需要先除以 2。

**② 第一片的输入方向为竖直。** 所以第一步用 $58.8^\circ$。

$$
I_1=43.3\cos^2(58.8^\circ)
\approx11.62\ \mathrm{W/m^2}
$$

**③ 通过第一片后，振动方向改变。** 电场现在沿第一片的透光轴，第二片水平，因此两轴夹角为 $90^\circ-58.8^\circ=31.2^\circ$。

$$
I_2=I_1\cos^2(31.2^\circ)
\approx\boxed{8.50\ \mathrm{W/m^2}}
$$

**验算**　$43.3>11.62>8.50$。如果算出零，你可能是拿最初的竖直方向和最后的水平方向直接比较，漏掉了中间那片。
:::

#### 第 10 题 · 从水射向玻璃的偏振角 {#e44-10}

<div class="hrk-question" lang="en">
<span>EXERCISE 44-10</span>
Light <mark>traveling in water</mark> of index of refraction 1.33 is <mark>incident on a plate of glass</mark> of index of refraction 1.53. At what <mark>angle of incidence</mark> is the <mark>reflected light completely linearly polarized</mark>?
</div>

**选公式线索**　**reflected light completely linearly polarized** 提示布儒斯特角。**traveling in water** 说明先在水中传播，**incident on** 后面接玻璃，故 $\tan\theta_B=n_{\rm glass}/n_{\rm water}$。

**p. 1012 · 题目翻译**　光在折射率为 1.33 的水中传播，射向折射率为 1.53 的玻璃板。入射角多大时，反射光完全线偏振？

::: details 展开解答 · 介质的先后顺序决定谁在分母
**① 找出关键词。** “反射光完全线偏振”对应布儒斯特角。此时反射光与折射光垂直，所以折射角为 $90^\circ-\theta_B$。

**② 用折射定律推回公式。** 光先在水里，入射介质是水；透过去后进入玻璃。把互余关系代入：

$$
1.33\sin\theta_B=1.53\cos\theta_B
$$

两边除以 $1.33\cos\theta_B$，得到 $\tan\theta_B=1.53/1.33$。

**③ 用反正切求角度。**

$$
\theta_B=\arctan(1.53/1.33)\approx\boxed{49.0^\circ}
$$

**验算**　折射角约为 $41.0^\circ$，比入射角小，符合进入较高折射率介质时向法线偏折的规律。若直接算 $\arctan(1.53)$，就相当于把入射介质换成了空气。
:::


[返回选题表 ↑](#exercises)　[对照公式](#formulas)

<Test :n="44" />

## 考前速查与错题重练 {#review}

::: details 原创综合题 · 如何从一张条纹图反推出两种尺寸？点击展开题目
波长 600 nm 的光照射双缝，屏距 1.5 m。相邻干涉亮纹相距 3 mm，中央衍射包络两端的第一暗纹相距 24 mm。求缝距、缝宽、中央包络内亮纹数。
:::

::: details 展开分步解答
先用细条纹间距求缝距，再用整个包络宽度求单缝宽度。把长度统一为米。

$$
d=\frac{\lambda L}{\Delta y}=\frac{6\times10^{-7}\times1.5}{0.003}=0.30\,\mathrm{mm}
$$

$$
a=\frac{2\lambda L}{W}=\frac{2\times9\times10^{-7}}{0.024}=0.075\,\mathrm{mm}
$$

检查单位，长度乘长度再除长度，结果仍是长度。$d/a=4$，第四级本应在 12 mm，正好落在第一暗纹上。剩下第 −3 级到第 +3 级，共 **7 条**。
:::

**读题先圈出装置和所求量。** 看到 sin θ 先确认角从哪里量，再看等式指向亮纹还是暗纹。

| 题目线索 | 第一步 | 容易丢的因子 |
|---|---|---|
| [介质、全反射](#c39) | n₁ sin θ₁ = n₂ sin θ₂ | θ 从法线量 |
| [镜、透镜](#c40) | i = fo/(o−f) | m = −i/o |
| [双缝亮纹](#c41) | d sin θ = mλ | 暗纹多半级 |
| [薄膜反射](#c41) | 先数翻相，再比 2nt | 一次翻相亮暗互换 |
| [单缝暗纹](#c42) | a sin θ = mλ | 中央全宽乘 2 |
| [圆孔分辨](#c42) | θ ≈ 1.22λ/D | D 是直径 |
| [光栅主峰](#c43) | d sin θ = mλ | R = \|m\|N |
| [晶面衍射](#c43) | 2d sin θ = mλ | θ 从晶面量 |
| [连续偏振片](#c44) | 逐片乘 cos² θ | 自然光先减半 |

<Test :n="0" />

[回到开头 ↑](#start)

<style scoped>
.formula-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  border-radius: 10px;
  cursor: pointer;
}
.formula-toggle input { width: 17px; height: 17px; accent-color: var(--vp-c-brand-1); }
.formula-map :deep(table) { display: table; table-layout: fixed; width: 100%; }
.formula-map :deep(th:first-child) { width: 36%; }
.formula-map :deep(td) { overflow-wrap: anywhere; vertical-align: top; line-height: 1.65; }
.formula-controls:has(input:checked) ~ .formula-map :deep(td:last-child) { visibility: hidden; }
@media (max-width: 640px) {
  .formula-map :deep(table), .formula-map :deep(tbody), .formula-map :deep(tr), .formula-map :deep(td) { display: block; }
  .formula-map :deep(thead) { display: none; }
  .formula-map :deep(td:first-child) { border-bottom: none; padding-bottom: 4px; }
  .formula-map :deep(td:last-child) { border-top: none; padding-top: 2px; }
  .formula-map :deep(tr) { margin-bottom: 10px; border: none; }
}

.hrk-question {
  font-size: 1.03rem;
  line-height: 1.85;
  padding: 14px 18px 17px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  margin: 16px 0;
}
.hrk-question span {
  display: block;
  color: var(--vp-c-brand-1);
  font-size: .76rem;
  font-weight: 700;
  letter-spacing: .09em;
  margin-bottom: 6px;
}
.hrk-question mark, .hrk-key {
  background: #ffecab;
  color: #553300;
  font-weight: 600;
  padding: 1px 2px;
  border-radius: 3px;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
.dark .hrk-question mark, .dark .hrk-key {
  background: #5b451d;
  color: #ffe39a;
}
</style>
