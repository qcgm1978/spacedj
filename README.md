# Space DJ 网页总结



![](https://p3-flow-imagex-sign.byteimg.com/ocean-cloud-tos/image_skill/f3c4ef8c-57f9-49ae-a8a6-bc04d04335d2_1766047094423330024_origin~tplv-a9rns2rl98-image-qvalue.image?rcl=20251218163814AE4CD33CCAE6B87DC001\&rk3s=8e244e95\&rrcfp=026f1a63\&x-expires=1797669495\&x-signature=jpQBNdObhu0lBxBzeL3AJn8gub8%3D)

## 一、核心定位

Space DJ 是一款基于音乐流派的**交互式探索工具**，核心技术架构如下：



* 依托 **\[Lyria Realtime]** 构建潜在空间

* 通过开源的 **\[Magenta RT]** 模型实现音乐流派嵌入

* 借助 **\[UMAP]** 技术完成 3D 可视化呈现

* 结合 **\[Gemini Live Music]** 生成实时音乐

## 二、核心功能模块

### 1. 导航控制



* 移动操作：使用 `WASD` 键 + `←↑↓→` 键在 3D 空间中飞行

* 音乐过渡：根据选中的提示词切换音乐，点击可锚定提示词及相邻元素

* 快捷操作：按 `Spacebar` 可快速启停音乐生成

### 2. 核心功能按钮



| 功能名称       | 具体作用                                 |
| ---------- | ------------------------------------ |
| Autopilot  | 自动导航潜在空间，生成连续的音乐混音效果                 |
| Settings   | 调整 UMAP 可视化参数（如维度、聚类效果等），并重新渲染 3D 空间 |
| Vocals     | 切换开关，控制音乐生成中 “人声” 的开启 / 关闭           |
| Play/Pause | 手动启停音乐生成，与 `Spacebar` 快捷操作功能一致       |
| Reset      | 保留当前选中的提示词，重新启动音频流（解决临时音频卡顿问题）       |

### 3. 故障提示

当页面显示 **“Connection error, please restart audio”**（连接错误，请重启音频）时，需通过 `Reset` 按钮或刷新页面重新初始化音频连接。

## 三、涵盖的音乐流派（分类整理）

### 1. 电子音乐类

tech house、electro house、melodic techno、post-dubstep、liquid funk、dubstyle、idm (intelligent dance music)、tribal house、french house、chicago house、progressive house、future bass、brostep、drumstep、drumfunk、breakbeat hardcore、eurodance、new beat、nu-disco、funky house、italo dance、handzup、dark ambient、dark wave、dark cabaret、aggrotech

### 2. 摇滚音乐类

experimental rock、pop rock、psychedelic rock、neo-psychedelia、country rock、classic rock、garage rock、glam rock、folk rock、chinese rock、emo pop、easycore、riot grrrl、art rock、desert rock、anatolian rock、zamrock、paisley underground、freak folk、psychobilly、death-doom、black metal、atmospheric black metal、blackgaze、viking metal、symphonic metal、metalcore、crossover thrash、bay area thrash metal、grindcore、nu-metal、alternative metal、funk metal、avant-garde metal、hardcore punk

### 3. 爵士与蓝调类

chicago blues、west coast blues、new orleans blues、acoustic blues、electric blues、soul blues、jazz rap、chamber jazz、nu jazz、latin jazz、mushroom jazz、choro、third-wave ska、seggae、reggae

### 4. 古典与传统音乐类

thai classical、tibetan、spanish classical、classical、classical crossover、early music、neoclassical、concerto、suite、oratorio、mass、hymn、spirituals、carnatic music、hindustani classical music、maqam、khayal、merengue、salsa、punta、punta rock、tamborito、zamba、joropo、ranchera、milonga、waltz、polonaise、hambo、squaredance、virginia reel、reel、shalako、shape-note、appalachian folk、irish folk、celtic fusion、celtic metal

### 5. 说唱与嘻哈类

cloud rap、gangsta rap、pop rap、southern hip hop、christian hip hop、comedy hip hop、instrumental hip hop、afrobeat、afrobeats、afro-house、afro-tech、afrofuturism、hyphy、crunkcore、aqua-crunk

### 6. 特色与小众流派

visual kei、kagamitan、slav、kashubian、microtonal、cadence-lypso、art pop、maskanda、yoruba、igbe、sufi、samí、sephardic、malhun、kacapi suling、aikin music、arenbi、6al、villancico、carol、lo-fi、slushwave、bardcore、filk、dub poetry、min'yō、warabe uta、sato kagura、kasmalan、balakadri、tari、luk krung、noh、chakacha、maracatu、steelband、djembe、gravikord、string band、tropicalia、rara tech、funk carioca、brazilian bass、swamp pop、jump blues、boogie、zapateado、pachanga、son cubano、son-batá、songo、tape music、sound collage、cinematica、beach music、score、experimental、freestyle、voluntary、improvisational、minimal synth、mbube、shomyo、fusion、double-time

> （注：文档部分内容可能由 AI 生成）