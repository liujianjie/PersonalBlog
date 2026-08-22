import { Post } from '../types';

export const posts: Post[] = [
  {
    id: '162',
    title: 'C++模板参数包、函数参数包与展开式',
    excerpt: '从 Unity 实体组件复制问题出发，逐步理解模板参数包推导与转发，以及使用 Lambda 和 C++17 折叠表达式展开参数包。',
    date: '2023-02-11',
    tags: ['C++', '模板', '参数包', '游戏引擎'],
    author: '博主',
    readTime: 10,
    category: 'tech',
    mdFile: '/static/posts/IT/0.杂项文章/CSDNBLOG/202302101.C++模板参数包 函数参数包 展开式.md'
  },
  {
    id: '161',
    title: 'Hazel游戏引擎（123）C#脚本属性在编辑器面板可见',
    excerpt: '为完成在编辑器面板上可以显示C#脚本类的属性，对属性的值修改，C#脚本会热更新（mono4.5api支持）',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 123,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（123）C#脚本属性在编辑器面板可见.md'
  },
  {
    id: '160',
    title: 'Hazel游戏引擎（122）C#分离游戏和核心库代码',
    excerpt: '将C#游戏代码作为新工作空间的项目，并引用C#核心库的项目',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 122,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（122）C#分离游戏和核心库代码.md'
  },
  {
    id: '159',
    title: 'Hazel游戏引擎（121）C#获取实体的组件',
    excerpt: '能在C#获取当前实体在cpp的Rigidbody2DComponent组件',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 121,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（121）C#获取实体的组件.md'
  },
  {
    id: '158',
    title: 'Hazel游戏引擎（120）将C#脚本融入ECS',
    excerpt: '为实现C#脚本WSAD能控制实体的位置变化',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 120,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（120）将C#脚本融入ECS.md'
  },
  {
    id: '157',
    title: 'Hazel游戏引擎（119）在C#调用C++内部函数',
    excerpt: '这一节要实现C#调用cpp内部函数，这样才可以算得上脚本',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 119,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（119）在C#调用C++内部函数.md'
  },
  {
    id: '156',
    title: 'Hazel游戏引擎（118）C#脚本',
    excerpt: 'hazel实现能cpp能调用C#的函数（C#语言嵌入cpp中），需要安装mono.Net库，并克隆git上的mono项目自己构建导出mono库。',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 118,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（118）C#脚本.md'
  },
  {
    id: '155',
    title: 'Hazel游戏引擎（117）维护项目',
    excerpt: '维护项目要完善和修理的地方',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 117,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（117）维护项目.md'
  },
  {
    id: '154',
    title: 'Hazel游戏引擎（116）处理GitHub上的ISSUE',
    excerpt: '如标题，处理GitHub上的pull请求，以防项目有什么问题',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 116,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（116）处理GitHub上的ISSUE.md'
  },
  {
    id: '153',
    title: 'Hazel游戏引擎（115）维护项目和合并',
    excerpt: '为了进入下一个新功能，需要先维护好项目',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 115,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（115）维护项目和合并.md'
  },
  {
    id: '152',
    title: 'Hazel游戏引擎（114）物理模拟模式',
    excerpt: '来运行给物体添加的物理效果，摄像机使用编辑模式下的摄像机。',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 114,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（114）物理模拟模式.md'
  },
  {
    id: '151',
    title: 'Hazel游戏引擎（113）回到游戏引擎系列',
    excerpt: '这节没有新功能，只是说了一些教学视频的改变和引擎的规划',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 113,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（113）回到游戏引擎系列.md'
  },
  {
    id: '150',
    title: 'Hazel游戏引擎（112）可视化包围盒',
    excerpt: '实现一个复选框点击后，场景可以渲染出图形相应的包围盒',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 112,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（112）可视化包围盒.md'
  },
  {
    id: '149',
    title: 'Hazel游戏引擎（111）添加圆形包围盒',
    excerpt: '为了承上启下，在编辑场景显示实体物理组件的包围盒，更好调整包围盒的参数实现想要的结果。',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 111,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（111）添加圆形包围盒.md'
  },
  {
    id: '148',
    title: 'Hazel游戏引擎（110）渲染Line和Rect ',
    excerpt: '要给当前引擎添加能渲染线条、方框功能。',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 110,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（110）渲染Line和Rect .md'
  },
  {
    id: '147',
    title: 'Hazel游戏引擎（109）添加2D渲染Circle',
    excerpt: '给引擎添加渲染Circle图形',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 109,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（109）添加2D渲染Circle.md'
  },
  {
    id: '146',
    title: 'Hazel游戏引擎（108）开始和结束场景-复制场景',
    excerpt: '最重要的如何复制场景，复制场景需要复制当前场景的所有实体及其包含的组件，但是当前的entt库不包含复制组件的API，所以我们需要手动写复制实体。',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 108,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（108）开始和结束场景-复制场景.md'
  },
  {
    id: '145',
    title: 'Hazel游戏引擎（107）UUID唯一标识',
    excerpt: '可以理解为全球唯一标识',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 107,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（107）UUID唯一标识.md'
  },
  {
    id: '144',
    title: 'Hazel游戏引擎（106）Box2D',
    excerpt: '实现2D物理效果',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 106,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（106）Box2D.md'
  },
  {
    id: '143',
    title: 'Hazel游戏引擎（105）PlayStop按钮',
    excerpt: '为了物理效果能可以运行，这节需要完成工具栏的UI，点击播放运行和停止物理效果（后几节做）。',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 105,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（105）PlayStop按钮.md'
  },
  {
    id: '142',
    title: 'Hazel游戏引擎（104）目前不做3D+2D要做的',
    excerpt: '重要原因：3D难复杂，不好教，想完成好Hazel2D的功能',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 104,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（104）目前不做3D+2D要做的.md'
  },
  {
    id: '141',
    title: 'Hazel游戏引擎（103）实体的材质',
    excerpt: '由于开发引擎，渲染是一部分，所以前期跳过了给实体附加材质功能，从而开发其它比较重要的部分，其它基础功能写好后，再回到渲染部分写好渲染代码是正确的选择。',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 103,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（103）实体的材质.md'
  },
  {
    id: '140',
    title: 'Hazel游戏引擎（102）内容面板和ImGui拖放+Icon',
    excerpt: '为完成101所说的，拖动材质赋予实体，需先完成拖动这个功能，因为项目已经有打开场景函数，所以此节完成拖动场景是否能打开场景。',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 102,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（102）内容面板和ImGui拖放+Icon.md'
  },
  {
    id: '139',
    title: 'Hazel游戏引擎（101）内容面板显示资源文件和文件夹',
    excerpt: 'Cherno改变视频方式，就是用直播方式来做接下来的视频，而不是先在直播前想好写好，再录制另一个视频用来Copy和解释直播写的代码。',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 101,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（101）内容面板显示资源文件和文件夹.md'
  },
  {
    id: '138',
    title: 'Hazel游戏引擎（100）SPIR-V和新shader系统',
    excerpt: '当前项目以后Cherno打算支持vulkan，由于vulkan着色器代码也支持glsl语言，但是和Opengl的glsl标准不一。',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 100,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（100）SPIR-V和新shader系统.md'
  },
  {
    id: '137',
    title: 'Hazel游戏引擎（099）点击选择实体',
    excerpt: '由上节已经可以读取当前鼠标位置所在实体围成的像素在缓冲区的实体ID值',
    date: '2023-08-12',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 99,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（099）点击选择实体.md'
  },
  {
    id: '136',
    title: 'Hazel游戏引擎（098）获取当前鼠标所在的实体的ID',
    excerpt: '由097节已经可以读取鼠标位置的颜色缓冲区的值，但是quad的范围读取的值是一个固定的50数字',
    date: '2023-08-13',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 98,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（098）获取当前鼠标所在的实体的ID.md'
  },
  {
    id: '135',
    title: 'Hazel游戏引擎（097）用固定值填充帧缓冲的附加缓冲区',
    excerpt: '读取不是quad的范围的值返回特定的-1值',
    date: '2023-08-12',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 97,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（097）用固定值填充帧缓冲的附加缓冲区.md'
  },
  {
    id: '134',
    title: 'Hazel游戏引擎（096）为鼠标拾取帧缓冲的数据做准备',
    excerpt: '利用上一节已经封装好了的OpenGlframebuffer，只需简单的设置为GL_RED_INTEGER',
    date: '2023-08-06',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 96,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（096）为鼠标拾取帧缓冲的数据做准备.md'
  },
  {
    id: '133',
    title: 'Hazel游戏引擎（095）多个渲染目标和帧缓冲类修改',
    excerpt: '完善093节的Gizmos，点击场景的物体，即会显示gizmos，而不用点击hierarchy的实体才会显示。',
    date: '2023-08-06',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 95,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（095）多个渲染目标和帧缓冲类修改.md'
  },
  {
    id: '132',
    title: 'Hazel游戏引擎（094）编辑时的摄像机',
    excerpt: '实现像Unity编辑时有一个编辑摄像机呈现画面给开发人员，运行时有一个主摄像机呈现游戏画面给玩家。',
    date: '2023-08-12',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 94,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（094）编辑时的摄像机.md'
  },
  {
    id: '131',
    title: 'Hazel游戏引擎（093）变化Gizmos',
    excerpt: '为实现像大多3D软件那种，点击物体，会有那种拖动、缩放、旋转的辅助小程序。',
    date: '2023-08-12',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 93,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（093）变化Gizmos.md'
  },
  {
    id: '130',
    title: 'Hazel游戏引擎（092）保存和打开对话框',
    excerpt: '多次加载场景，不会清空当前场景，会将新场景的实体和当前场景的实体一起呈现',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 92,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（092）保存和打开对话框.md'
  },
  {
    id: '129',
    title: 'Hazel游戏引擎（091）保存和加载场景',
    excerpt: '如此节标题，为了实现像unity那样保存场景到本地和从本地加载场景的功能',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 91,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（091）保存和加载场景.md'
  },
  {
    id: '128',
    title: 'Hazel游戏引擎（090）让界面变得好看',
    excerpt: '如此节标题，让编辑器更好看，主要有：',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 90,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（090）让界面变得好看.md'
  },
  {
    id: '127',
    title: 'Hazel游戏引擎（089）添加删除实体和组件',
    excerpt: '此节需要完成像Unity那样',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 89,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（089）添加删除实体和组件.md'
  },
  {
    id: '126',
    title: 'Hazel游戏引擎（088）Tranform组件UI',
    excerpt: '点击实体，在属性面板显示实体的Transform组件的位置、缩放、旋转属性。',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 88,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（088）Tranform组件UI.md'
  },
  {
    id: '125',
    title: 'Hazel游戏引擎（087）Drawing组件UI',
    excerpt: '点击实体，在属性面板里显示这个实体的spriterenderer组件的属性，应包括颜色、texture、shader什么的（纹理)，但目前先只显示颜色',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 87,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（087）Drawing组件UI.md'
  },
  {
    id: '124',
    title: 'Hazel游戏引擎（086）Camera组件UI',
    excerpt: '实现点击摄像机实体，属性面板显示摄像机实体的摄像机组件参数。',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 86,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（086）Camera组件UI.md'
  },
  {
    id: '123',
    title: 'Hazel游戏引擎（085）属性面板',
    excerpt: '写出像Unity点击Cube，会显示一个Inspector面板，上面显示Cube的所有组件：transform、Mesh等。',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 85,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（085）属性面板.md'
  },
  {
    id: '122',
    title: 'Hazel游戏引擎（084）场景Hierarchy面板',
    excerpt: '给引擎添加hierarchy界面面板，显示当前场景存活的实体',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 84,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（084）场景Hierarchy面板.md'
  },
  {
    id: '121',
    title: 'Hazel游戏引擎（083）优化原生C++脚本(虚函数和函数指针)',
    excerpt: '此节和082节内容差不多',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 83,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（083）优化原生C++脚本(虚函数和函数指针).md'
  },
  {
    id: '120',
    title: 'Hazel游戏引擎（082）原生C++脚本',
    excerpt: '需要给实体添加脚本组件，需先实现用cpp语言来编写脚本',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 82,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（082）原生C++脚本.md'
  },
  {
    id: '119',
    title: 'Hazel游戏引擎（081）Scene Camera',
    excerpt: '当ImGui视口大小发生改变时，场景中所有实体所拥有的摄像机都能正确的设置宽高比，使图像不会变形。',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 81,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（081）Scene Camera.md'
  },
  {
    id: '118',
    title: 'Hazel游戏引擎（080）Camera系统',
    excerpt: '将Entity的m_EntityHandle初始化为null, 而不是0',
    date: '2023-08-06',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 80,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（080）Camera系统.md'
  },
  {
    id: '117',
    title: 'Hazel游戏引擎（079）Entity类',
    excerpt: '由于Entt提供操作组件的API太长，所以需',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 79,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（079）Entity类.md'
  },
  {
    id: '116',
    title: 'Hazel游戏引擎（078）使用ECS',
    excerpt: '将Entt提供的ECS模式应用在目前的引擎渲染过程中。',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 78,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（078）使用ECS.md'
  },
  {
    id: '115',
    title: 'Hazel游戏引擎（077）介绍EnTT',
    excerpt: '使用测试Entt库提供ECS模式的API',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 77,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（077）介绍EnTT.md'
  },
  {
    id: '114',
    title: 'Hazel游戏引擎（076）介绍实体组件系统',
    excerpt: '介绍实体组件系统(ECS)的好处以及为什么要实体组件系统',
    date: '2023-08-06',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 76,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（076）介绍实体组件系统.md'
  },
  {
    id: '113',
    title: 'Hazel游戏引擎（075）代码维护和下一步去哪',
    excerpt: '当窗口最小化，imgui的viewportsize会是负值传入给帧缓冲重新设置大小',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 75,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（075）代码维护和下一步去哪.md'
  },
  {
    id: '112',
    title: 'Hazel游戏引擎（074）代码维护和imgui事件',
    excerpt: '因为是shared_ptr是指针，而指针的类型是父类',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 74,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（074）代码维护和imgui事件.md'
  },
  {
    id: '111',
    title: 'Hazel游戏引擎（073）场景的视口',
    excerpt: '实现像unity的scene一样，可以独立出来的编辑场景的ImGui视口，也可以嵌在窗口中。',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 73,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（073）场景的视口.md'
  },
  {
    id: '110',
    title: 'Hazel游戏引擎（072）创建一个新项目(游戏编辑器)',
    excerpt: '需要一个新项目, 用来做可视化界面，构建游戏',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 72,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（072）创建一个新项目(游戏编辑器).md'
  },
  {
    id: '109',
    title: 'Hazel游戏引擎（071）帧缓冲',
    excerpt: '是用来存储颜色纹理、模板还是深度缓冲',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 71,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（071）帧缓冲.md'
  },
  {
    id: '108',
    title: 'Hazel游戏引擎（070）计划+dockspace',
    excerpt: 'imgui提供的可以停靠在窗口上，能够实现重新布局窗口的功能。',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 70,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（070）计划+dockspace.md'
  },
  {
    id: '107',
    title: 'Hazel游戏引擎（069）创建一个由子纹理组成的小地图',
    excerpt: 'Cherno这节想用由068节搞得子纹理来创建一个2D平面地图',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 69,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（069）创建一个由子纹理组成的小地图.md'
  },
  {
    id: '106',
    title: 'Hazel游戏引擎（068）创建一个纹理SheetAPI',
    excerpt: '由067节写的代码，写死在cpp文件中，为此需要抽象纹理SheetAPI。',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 68,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（068）创建一个纹理SheetAPI.md'
  },
  {
    id: '105',
    title: 'Hazel游戏引擎（067）Texture Sheet初探',
    excerpt: '由于OpenGL一次渲染只有32个纹理槽',
    date: '2023-07-30',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 67,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（067）Texture Sheet初探.md'
  },
  {
    id: '104',
    title: 'Hazel游戏引擎（066）用Hazel创造一些东西-2D粒子',
    excerpt: '在065节，Cherno看到别人用Hazel创建了一个2D小游戏',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 66,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（066）用Hazel创造一些东西-2D粒子.md'
  },
  {
    id: '103',
    title: 'Hazel游戏引擎（064-065）渲染状态和提升渲染API',
    excerpt: '作为图形引擎，应该先呈现巨大的绘画能力，而不是先搞性能。',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 64,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（064-065）渲染状态和提升渲染API.md'
  },
  {
    id: '102',
    title: 'Hazel游戏引擎（063）优化批处理和绘画旋转的Quad',
    excerpt: '与060之前不同，之前将顶点从局部空间转换到世界空间是在GPU(GLSL代码）上运行的。',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 63,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（063）优化批处理和绘画旋转的Quad.md'
  },
  {
    id: '101',
    title: 'Hazel游戏引擎（062）批渲染加上纹理',
    excerpt: 'OpenGL限制了一次drawcall能使用多少个纹理槽，通常是32个',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 62,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（062）批渲染加上纹理.md'
  },
  {
    id: '100',
    title: 'Hazel游戏引擎（061）开始2D批渲染',
    excerpt: '实现OpenGL的批处理渲染，减少OpenGL绘制命令的调用，用一次OpenGL绘制命令，绘制多个图形',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 61,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（061）开始2D批渲染.md'
  },
  {
    id: '99',
    title: 'Hazel游戏引擎（059-060）在1小时完成一个小游戏',
    excerpt: 'Cherno用目前hazel引擎完成了一个小游戏，在此节中对这个小游戏进行相关讲解',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 59,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（059-060）在1小时完成一个小游戏.md'
  },
  {
    id: '98',
    title: 'Hazel游戏引擎（058）提升2D渲染API',
    excerpt: 'Cherno在使用目前的hazel做2D小游戏的时候发现有些功能实现起来比较复杂，就是旋转这部分',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 58,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（058）提升2D渲染API.md'
  },
  {
    id: '97',
    title: 'Hazel游戏引擎（055-057）Profiling分析',
    excerpt: '一个Timer类，在程序段中Timer t；声明代表构造，程序段结束调用析构函数，从而知道析构和构造这一段所耗时间。',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 55,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（055-057）Profiling分析.md'
  },
  {
    id: '96',
    title: 'Hazel游戏引擎（054）使用一个着色器',
    excerpt: '创建一个带有纹理采样的shader，使在图形表面上可以显示纹理',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 54,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（054）使用一个着色器.md'
  },
  {
    id: '95',
    title: 'Hazel游戏引擎（053）2D渲染材质',
    excerpt: '扩展Renderer2D渲染类，重载DrawQuad函数，使其能够在图形表面上显示纹理',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 53,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（053）2D渲染材质.md'
  },
  {
    id: '94',
    title: 'Hazel游戏引擎（052）2DTransform',
    excerpt: '给这个父类添加子类才有的函数，并为纯虚函数，让子类去实现，这样调用子类函数时候，就不需要动态指针强转成子类指针了',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 52,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（052）2DTransform.md'
  },
  {
    id: '93',
    title: 'Hazel游戏引擎（051）开始2D渲染类',
    excerpt: '接上046所说的。',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 51,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（051）开始2D渲染类.md'
  },
  {
    id: '92',
    title: 'Hazel游戏引擎（049-050）维护-预备在SandBox封装2D渲染',
    excerpt: '软件工程就是一个不断迭代更新的过程，所以这次需要',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 49,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（049-050）维护-预备在SandBox封装2D渲染.md'
  },
  {
    id: '91',
    title: 'Hazel游戏引擎（048）窗口resize',
    excerpt: '由于47节，虽然设置了CameraController的窗口resize事件，但是OpenGL并没有改变渲染的位置，依旧是原先的大小和位置，所以需要调整Open...',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 48,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（048）窗口resize.md'
  },
  {
    id: '90',
    title: 'Hazel游戏引擎（047）Camera控制类',
    excerpt: '在SandboxApp里面有camera移动旋转的方法，希望能将Camera抽象成一个类',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 47,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（047）Camera控制类.md'
  },
  {
    id: '89',
    title: 'Hazel游戏引擎（045-046）Shader库-2D渲染器规划',
    excerpt: 'shaderSources.size()是2，则glShaderIDs是一个两个大小的vector，并且vector的两个元素初始化为0。',
    date: '2023-07-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 45,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（045-046）Shader库-2D渲染器规划.md'
  },
  {
    id: '88',
    title: 'Hazel游戏引擎（044）加载Shader文件并编译',
    excerpt: '由于之前的着色器代码是写在Sandbox中的，属于硬编码，并且不好扩展和编写和美观等。',
    date: '2023-07-02',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 44,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（044）加载Shader文件并编译.md'
  },
  {
    id: '87',
    title: 'Hazel游戏引擎（043）混合',
    excerpt: '为了添加混合效果',
    date: '2023-07-02',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 43,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（043）混合.md'
  },
  {
    id: '86',
    title: 'Hazel游戏引擎（042）纹理Texture',
    excerpt: '为了给图形表面赋予纹理Texture',
    date: '2023-07-02',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 42,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（042）纹理Texture.md'
  },
  {
    id: '85',
    title: 'Hazel游戏引擎（041）Refs&Scope智能指针',
    excerpt: '只是将shared_ptr与unique_ptr给与别名',
    date: '2023-07-02',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 41,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（041）Refs&Scope智能指针.md'
  },
  {
    id: '84',
    title: 'Hazel游戏引擎（040）Shader抽象',
    excerpt: '完成Shader的抽象，因为目前只有Shader类，应该像顶点数组、顶点缓冲一样完善Shader的抽象',
    date: '2023-07-02',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 40,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（040）Shader抽象.md'
  },
  {
    id: '83',
    title: 'Hazel游戏引擎（039）颜色与材质系统浅谈',
    excerpt: '为了给之前绘制的图形赋予颜色，',
    date: '2023-07-02',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 39,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（039）颜色与材质系统浅谈.md'
  },
  {
    id: '82',
    title: 'Hazel游戏引擎（038）Transforms变换',
    excerpt: '使用Model矩阵，在这里被叫做transform矩阵',
    date: '2023-07-02',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 38,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（038）Transforms变换.md'
  },
  {
    id: '81',
    title: 'Hazel游戏引擎（037）Timestep和deltatime',
    excerpt: '为了修复36节在OnUpdate中每帧移动旋转摄像机，由于不同电脑的刷新率不同，从而使得在不同配置下的机器显示的不一致。',
    date: '2023-07-02',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 37,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（037）Timestep和deltatime.md'
  },
  {
    id: '80',
    title: 'Hazel游戏引擎（034-035）摄像机与正交摄像机实现',
    excerpt: '摄像机实现原理BLOG：https://blog.csdn.net/qq_34060370/article/details/129391683',
    date: '2023-07-01',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 34,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（034-035）摄像机与正交摄像机实现.md'
  },
  {
    id: '79',
    title: 'Hazel游戏引擎（033）渲染器架构抽象',
    excerpt: 'Application绘制层存在OpenGL->gl开头的原始函数代码，想删掉它，并用封装的渲染架构来调用drawcall命令(glDrawElements)。',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 33,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（033）渲染器架构抽象.md'
  },
  {
    id: '78',
    title: 'Hazel游戏引擎（032）顶点数组抽象',
    excerpt: '得先理解它，然后才能更好的封装抽象',
    date: '2023-06-29',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 32,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（032）顶点数组抽象.md'
  },
  {
    id: '77',
    title: 'Hazel游戏引擎（031）顶点缓冲区布局抽象',
    excerpt: '抽象顶点缓冲布局类：给出对应顶点着色器输入一样的格式，使能够自动计算每个属性的偏移量、分量大小，总大小，而不用手动计算',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 31,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（031）顶点缓冲区布局抽象.md'
  },
  {
    id: '76',
    title: 'Hazel游戏引擎（030）顶点与索引缓冲的抽象',
    excerpt: '对于OpenGL的生成顶点缓冲、索引缓冲这种原始代码抽象成类。',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 30,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（030）顶点与索引缓冲的抽象.md'
  },
  {
    id: '75',
    title: 'Hazel游戏引擎（029）OpenGL着色器',
    excerpt: '使用shader，让渲染的三角形有颜色，并且光于shader的代码抽象到Shader类中（目前只是初步的抽象类）',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 29,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（029）OpenGL着色器.md'
  },
  {
    id: '74',
    title: 'Hazel游戏引擎（028）第一个三角形',
    excerpt: '为了在屏幕上用OpenGL的函数显示一个三角形，以及显示显卡信息。',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 28,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（028）第一个三角形.md'
  },
  {
    id: '73',
    title: 'Hazel游戏引擎（027）渲染上下文',
    excerpt: '用抽象类封装渲染图形API的上下文，应该可以根据不同渲染API，设置不同渲染的上下文。',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 27,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（027）渲染上下文.md'
  },
  {
    id: '72',
    title: 'Hazel游戏引擎（023-025）渲染器前准备',
    excerpt: '保真性，模拟现实世界',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 23,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（023-025）渲染器前准备.md'
  },
  {
    id: '71',
    title: 'Hazel游戏引擎（022）ImGui的Docking和Viewports',
    excerpt: '为了使用imgui的新特性：停靠和多个子UI窗口，需要改变之前015016所做的（自己写关键ImGui的代码具有停靠特性要复杂很多），所以需要使用ImGui已经...',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 22,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（022）ImGui的Docking和Viewports.md'
  },
  {
    id: '70',
    title: 'Hazel游戏引擎（021）数学库glm',
    excerpt: '为了渲染需要数学运算，自己写数学运算功能可以，但写好写得运算快难。',
    date: '2023-06-27',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 21,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（021）数学库glm.md'
  },
  {
    id: '69',
    title: 'Hazel游戏引擎（020）按键和鼠标值',
    excerpt: '由019可以在程序任何地方检测有一个键是否按下、鼠标是否点击、鼠标位置等。',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 20,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（020）按键和鼠标值.md'
  },
  {
    id: '68',
    title: 'Hazel游戏引擎（019）输入轮询',
    excerpt: '在引擎程序中任何位置都能询问本应用是否有输入事件（按键是否按下、鼠标是否点击、鼠标位置等）。',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 19,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（019）输入轮询.md'
  },
  {
    id: '67',
    title: 'Hazel游戏引擎（016-018）给ImGui添加事件',
    excerpt: '此节所作的是针对旧版的ImGui库写的ImGui事件，但在022节使用新版的ImGui有提供自动处理GLFW事件，此节所作的会被022节替代',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 16,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（016-018）给ImGui添加事件.md'
  },
  {
    id: '66',
    title: 'Hazel游戏引擎（015）ImGui层',
    excerpt: '给窗口添加编辑UI，使用Imgui库来实现编辑UI',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 15,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（015）ImGui层.md'
  },
  {
    id: '65',
    title: 'Hazel游戏引擎（014）现代OpenGL和GLAD',
    excerpt: '为了使用OpenGL，而OpenGL的函数定义在显卡中，大多数函数的定义位置都无法在编译时确定下来，所以需要在运行时查询，需要使用GLAD库在运行时获取Open...',
    date: '2023-06-18',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 14,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（014）现代OpenGL和GLAD.md'
  },
  {
    id: '64',
    title: 'Hazel游戏引擎（013）Layers层',
    excerpt: '想象同Ps中一张图有多个层级，可以在层级上绘制图画',
    date: '2023-06-17',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 13,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（013）Layers层.md'
  },
  {
    id: '63',
    title: 'Hazel游戏引擎（012）GLFW窗口事件',
    excerpt: '为了完成008计划窗口事件的接收glfw窗口事件以及回调部分',
    date: '2023-06-17',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 12,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（012）GLFW窗口事件.md'
  },
  {
    id: '62',
    title: 'Hazel游戏引擎（011）窗口抽象和GLFW创建窗口',
    excerpt: '为了有窗口效果，但不想使用原生的window32写起，所以用glfw窗口库。',
    date: '2023-06-17',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 11,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（011）窗口抽象和GLFW创建窗口.md'
  },
  {
    id: '61',
    title: 'Hazel游戏引擎（010）预编译头',
    excerpt: '由于项目中的头文件或者cpp文件都包含着c++的头文件，有些重复，可以将它们包含的c++头文件放在一个头文件内，这样不仅使代码简洁，而且预编译头可以加快编译速度...',
    date: '2023-06-17',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 10,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（010）预编译头.md'
  },
  {
    id: '60',
    title: 'Hazel游戏引擎（007）Premake',
    excerpt: '由于之前配置VS项目各项属性需要根据不同平台手动一个一个设置，很麻烦，缺乏灵活性。',
    date: '2023-06-17',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 7,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（007）Premake.md'
  },
  {
    id: '59',
    title: 'Hazel游戏引擎（006）日志',
    excerpt: '我写的项目地址：https://github.com/liujianjie/GameEngineLightWeight（中文的注释适合中国人的你）',
    date: '2023-02-16',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 6,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（006）日志.md'
  },

  {
    id: '58',
    title: 'Hazel游戏引擎（036）渲染代码移到Sandbox',
    excerpt: '将渲染代码迁移到 Sandbox 应用层，让引擎库职责更清晰。',
    date: '2023-07-02',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 36,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（036）渲染代码移到Sandbox.md'
  },
  {
    id: '57',
    title: 'Hazel游戏引擎（026）静态库和零警告',
    excerpt: '将 Hazel 改为静态库形式并消除编译警告。',
    date: '2023-06-26',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 26,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（026）静态库和零警告.md'
  },
  {
    id: '56',
    title: 'Hazel游戏引擎（008-009）事件系统',
    excerpt: 'Hazel 引擎事件系统的设计与实现。',
    date: '2023-06-17',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 8,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（008-009）事件系统.md'
  },
  {
    id: '55',
    title: 'Hazel游戏引擎（004）项目设置',
    excerpt: 'Hazel 引擎项目结构与编译配置初始化。',
    date: '2023-02-16',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 4,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（004）项目设置.md'
  },
  {
    id: '54',
    title: 'Hazel游戏引擎（001-003）引言',
    excerpt: 'Hazel 引擎学习笔记开篇：游戏引擎核心概念与系列规划。',
    date: '2024-10-11',
    tags: ['Hazel', '游戏引擎', 'C++'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Hazel',
    seriesOrder: 1,
    mdFile: '/static/posts/GameEngine/Hazel/CSDNBLOG/Hazel游戏引擎（001-003）引言.md'
  },
  {
    id: '12',
    title: 'Addressable（15）构建布局报告、常见问题总结（分组压缩策略）',
    excerpt: '分析构建布局报告，总结 Addressable 使用中的常见问题和分组压缩策略。',
    date: '2024-02-19',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 15,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（15）构建布局报告、常见问题总结（分组压缩策略）.md'
  },
  {
    id: '11',
    title: 'Addressable（14）事件查看窗口、分析窗口',
    excerpt: '使用事件查看窗口和分析窗口来调试和优化 Addressable 资源。',
    date: '2024-10-11',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 14,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（14）事件查看窗口、分析窗口.md'
  },
  {
    id: '10',
    title: 'Addressable（13）自定义更新目录和下载AB包、引用计数规则',
    excerpt: '深入讲解自定义更新目录、AB包下载和引用计数规则。',
    date: '2024-02-19',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 9,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 13,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（13）自定义更新目录和下载AB包、引用计数规则.md'
  },
  {
    id: '9',
    title: 'Addressable（12）根据资源定位信息加载资源、几种加载Addressable方式、Async Operation Handle',
    excerpt: '详解根据资源定位信息加载资源的多种方式和 Async Operation Handle 的使用。',
    date: '2024-02-18',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 10,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 12,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（12）根据资源定位信息加载资源、几种加载Addressable方式、Async Operation Handle.md'
  },
  {
    id: '8',
    title: 'Addressable（11）资源更新',
    excerpt: '学习如何使用 Addressable 进行资源的更新和热更新。',
    date: '2024-02-18',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 12,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 11,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（11）资源更新.md'
  },
  {
    id: '7',
    title: 'Addressable（10）资源打包加载（远端）',
    excerpt: '介绍 Addressable 远端资源的打包和加载方法。',
    date: '2023-12-11',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 10,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（10）资源打包加载（远端）.md'
  },
  {
    id: '20',
    title: 'Addressable（9）资源打包理论与本地应用',
    excerpt: '详细讲解 Addressable 资源打包的理论知识和本地应用实践。',
    date: '2023-12-11',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 9,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（9）资源打包理论与本地应用.md'
  },
  {
    id: '19',
    title: 'Addressable（8）Addressable Hosting可寻址托管窗口配置',
    excerpt: '介绍 Addressable Hosting 可寻址托管窗口的配置和使用方法。',
    date: '2023-11-27',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 8,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（8）Addressable Hosting可寻址托管窗口配置.md'
  },
  {
    id: '18',
    title: 'Addressable（7）Packed Assets打包资源数据配置',
    excerpt: '深入讲解 Packed Assets 打包资源数据的配置方法和注意事项。',
    date: '2023-11-27',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 7,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（7）Packed Assets打包资源数据配置.md'
  },
  {
    id: '17',
    title: 'Addressable（6）AddressableAssetSettings数据设置_参数相关',
    excerpt: 'AddressableAssetSettings 数据设置和相关参数的详细说明。',
    date: '2023-11-27',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 6,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（6）AddressableAssetSettings数据设置_参数相关.md'
  },
  {
    id: '16',
    title: 'Addressable（5）Profile概述窗口配置',
    excerpt: 'Profile 概述窗口的配置方法和使用技巧。',
    date: '2023-11-22',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 5,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（5）Profile概述窗口配置.md'
  },
  {
    id: '15',
    title: 'Addressable（4）动态加载单个、多个资源',
    excerpt: '学习如何使用 Addressable 动态加载单个和多个资源。',
    date: '2023-11-21',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 4,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（4）动态加载单个、多个资源.md'
  },
  {
    id: '14',
    title: 'Addressable（3）指定资源加载、标签',
    excerpt: '介绍如何指定资源加载和使用标签进行资源管理。',
    date: '2023-11-21',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 3,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（3）指定资源加载、标签.md'
  },
  {
    id: '13',
    title: 'Addressable（2）寻址资源设置',
    excerpt: '详细讲解 Addressable 寻址资源的设置方法和配置技巧。',
    date: '2023-11-20',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 2,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（2）寻址资源设置.md'
  },
  {
    id: '6',
    title: 'Addressable（1）导入 Addressable',
    excerpt: '详细介绍如何在 Unity 项目中导入和配置 Addressable 系统，包括安装步骤和配置文件创建。',
    date: '2023-11-20',
    tags: ['Unity', 'Addressable', '游戏开发'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'Addressable',
    seriesOrder: 1,
    mdFile: '/static/posts/游戏开发/Unity/Addressbale/Taikr/CSDN博客Addressable/Addressable（1）导入Addressable.md'
  },
  {
    id: '1',
    title: '欢迎来到我的博客',
    excerpt: '这是我的第一篇博客文章，在这里我将分享关于编程、技术和生活的点点滴滴。',
    date: '2024-03-15',
    tags: ['博客', '随笔'],
    author: '博主',
    readTime: 3,
    category: 'tech',
    content: `# 欢迎来到我的博客

大家好！欢迎来到我的个人博客。

## 关于这个博客

这是一个使用 React + TypeScript + Tailwind CSS 构建的现代化博客网站。在这里，我将分享：

- 💻 **技术文章**：编程经验、技术总结
- 📚 **学习笔记**：学习过程中的心得体会
- 🌟 **生活感悟**：工作和生活的思考

## 技术栈

本博客使用的技术栈：

\`\`\`javascript
const techStack = {
  frontend: ['React', 'TypeScript', 'Tailwind CSS'],
  build: 'Vite',
  markdown: 'react-markdown'
};
\`\`\`

## 开始探索

你可以通过以下方式浏览内容：

1. 在首页查看最新文章
2. 使用搜索功能查找感兴趣的内容
3. 通过标签分类浏览相关文章
4. 访问关于页面了解更多信息

> 感谢你的访问，希望你能在这里找到有价值的内容！

---

*Stay curious, keep learning!*
`
  },
  {
    id: '2',
    title: 'React Hooks 最佳实践',
    excerpt: '深入探讨 React Hooks 的使用技巧和最佳实践，帮助你写出更优雅的 React 代码。',
    date: '2024-03-18',
    tags: ['React', 'JavaScript', '前端开发'],
    author: '博主',
    readTime: 8,
    category: 'tech',
    content: `# React Hooks 最佳实践

React Hooks 自 16.8 版本引入以来，已经成为 React 开发的标准方式。本文将分享一些使用 Hooks 的最佳实践。

## useState 使用技巧

### 1. 函数式更新

当新状态依赖于旧状态时，使用函数式更新：

\`\`\`javascript
// ❌ 不推荐
setCount(count + 1);

// ✅ 推荐
setCount(prevCount => prevCount + 1);
\`\`\`

### 2. 合理拆分状态

不要把所有状态都放在一个对象里：

\`\`\`javascript
// ❌ 不推荐
const [state, setState] = useState({ name: '', age: 0, email: '' });

// ✅ 推荐
const [name, setName] = useState('');
const [age, setAge] = useState(0);
const [email, setEmail] = useState('');
\`\`\`

## useEffect 最佳实践

### 1. 明确依赖项

\`\`\`javascript
useEffect(() => {
  fetchData(userId);
}, [userId]); // 明确声明依赖
\`\`\`

### 2. 清理副作用

\`\`\`javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log('tick');
  }, 1000);

  return () => clearInterval(timer); // 清理
}, []);
\`\`\`

## 自定义 Hook

封装可复用的逻辑：

\`\`\`javascript
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
\`\`\`

## 总结

- 使用函数式更新避免闭包陷阱
- 合理拆分状态提高代码可维护性
- 明确声明 useEffect 依赖项
- 及时清理副作用
- 封装自定义 Hook 提高代码复用性

Happy coding! 🚀
`
  },
  {
    id: '3',
    title: 'TypeScript 类型体操实战',
    excerpt: '通过实际案例学习 TypeScript 的高级类型技巧，提升类型编程能力。',
    date: '2024-03-20',
    tags: ['TypeScript', '前端开发', '进阶'],
    author: '博主',
    readTime: 10,
    category: 'tech',
    content: `# TypeScript 类型体操实战

TypeScript 的类型系统非常强大，本文将通过实际案例展示一些高级类型技巧。

## 实用工具类型

### 1. DeepPartial

将对象的所有属性递归转为可选：

\`\`\`typescript
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object
    ? DeepPartial<T[P]>
    : T[P];
};

interface User {
  name: string;
  address: {
    city: string;
    street: string;
  };
}

type PartialUser = DeepPartial<User>;
// 所有属性都是可选的，包括嵌套对象
\`\`\`

### 2. RequiredKeys

提取对象中的必需属性：

\`\`\`typescript
type RequiredKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? never : K;
}[keyof T];

interface Example {
  a: string;
  b?: number;
  c: boolean;
}

type Required = RequiredKeys<Example>; // 'a' | 'c'
\`\`\`

## 条件类型妙用

### 函数参数提取

\`\`\`typescript
type Parameters<T extends (...args: any) => any> =
  T extends (...args: infer P) => any ? P : never;

function greet(name: string, age: number) {
  return \`Hello \${name}, \${age}\`;
}

type GreetParams = Parameters<typeof greet>; // [string, number]
\`\`\`

## 模板字面量类型

### 构建事件名称

\`\`\`typescript
type EventName<T extends string> = \`on\${Capitalize<T>}\`;

type Events = 'click' | 'focus' | 'blur';
type EventHandlers = EventName<Events>;
// 'onClick' | 'onFocus' | 'onBlur'
\`\`\`

## 类型守卫

### 自定义类型守卫

\`\`\`typescript
interface Cat {
  meow(): void;
}

interface Dog {
  bark(): void;
}

function isCat(animal: Cat | Dog): animal is Cat {
  return 'meow' in animal;
}

function handleAnimal(animal: Cat | Dog) {
  if (isCat(animal)) {
    animal.meow(); // TypeScript 知道这是 Cat
  } else {
    animal.bark(); // TypeScript 知道这是 Dog
  }
}
\`\`\`

## 总结

TypeScript 的类型系统功能强大，掌握这些技巧可以：

- 提高代码类型安全性
- 减少运行时错误
- 提升开发体验
- 让编译器帮你发现潜在问题

继续探索，享受类型编程的乐趣！💪
`
  },
  {
    id: '4',
    title: '前端性能优化指南',
    excerpt: '从多个维度分析前端性能优化策略，包括加载优化、渲染优化和运行时优化。',
    date: '2024-03-22',
    tags: ['性能优化', '前端开发', 'Web'],
    author: '博主',
    readTime: 12,
    category: 'tech',
    content: `# 前端性能优化指南

性能是用户体验的重要组成部分。本文将介绍前端性能优化的各种策略。

## 加载性能优化

### 1. 代码分割

使用动态 import 实现按需加载：

\`\`\`javascript
// 路由级别代码分割
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Suspense>
  );
}
\`\`\`

### 2. 资源压缩

- 使用 gzip/brotli 压缩
- 压缩图片（WebP 格式）
- 压缩和混淆 JavaScript

### 3. 使用 CDN

将静态资源部署到 CDN，加快全球访问速度。

## 渲染性能优化

### 1. 虚拟滚动

对于长列表使用虚拟滚动：

\`\`\`javascript
import { FixedSizeList } from 'react-window';

function VirtualList({ items }) {
  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={50}
    >
      {({ index, style }) => (
        <div style={style}>{items[index]}</div>
      )}
    </FixedSizeList>
  );
}
\`\`\`

### 2. 防抖和节流

\`\`\`javascript
// 防抖
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// 节流
function throttle(fn, delay) {
  let last = 0;
  return function(...args) {
    const now = Date.now();
    if (now - last >= delay) {
      fn.apply(this, args);
      last = now;
    }
  };
}
\`\`\`

### 3. React 性能优化

\`\`\`javascript
// 使用 memo 避免不必要的重渲染
const MemoizedComponent = memo(function Component({ data }) {
  return <div>{data}</div>;
});

// 使用 useMemo 缓存计算结果
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);

// 使用 useCallback 缓存函数
const handleClick = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
\`\`\`

## 网络优化

### 1. HTTP/2

使用 HTTP/2 的多路复用特性。

### 2. 预加载和预连接

\`\`\`html
<link rel="preconnect" href="https://api.example.com">
<link rel="prefetch" href="/next-page.js">
\`\`\`

### 3. 请求合并

- 合并小文件
- 使用 CSS Sprites
- 批量 API 请求

## 监控和测量

### 使用性能 API

\`\`\`javascript
// 测量组件渲染时间
const startTime = performance.now();
// ... 渲染组件
const endTime = performance.now();
console.log(\`渲染耗时: \${endTime - startTime}ms\`);

// 监听页面加载性能
window.addEventListener('load', () => {
  const perfData = performance.getEntriesByType('navigation')[0];
  console.log('页面加载时间:', perfData.loadEventEnd - perfData.fetchStart);
});
\`\`\`

## 工具推荐

- **Lighthouse**：综合性能审计
- **WebPageTest**：详细的性能分析
- **Chrome DevTools**：性能分析和调试
- **Bundle Analyzer**：分析打包体积

## 总结

性能优化是一个持续的过程：

1. 先测量，找出瓶颈
2. 针对性优化
3. 验证优化效果
4. 持续监控

记住：**过早优化是万恶之源**，但性能意识应该贯穿开发全程！
`
  },
  {
    id: '5',
    title: 'Git 工作流最佳实践',
    excerpt: '掌握 Git 的高效工作流程，提升团队协作效率。',
    date: '2024-03-25',
    tags: ['Git', '工具', '团队协作'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    content: `# Git 工作流最佳实践

Git 是现代软件开发不可或缺的工具。本文分享一些实用的 Git 工作流程和技巧。

## 分支策略

### Git Flow

经典的分支模型：

\`\`\`bash
# 主要分支
main        # 生产环境代码
develop     # 开发分支

# 辅助分支
feature/*   # 新功能开发
release/*   # 发布准备
hotfix/*    # 紧急修复
\`\`\`

### GitHub Flow

更简单的工作流：

\`\`\`bash
main           # 主分支，始终可部署
feature-xxx    # 功能分支
\`\`\`

## 提交规范

### Conventional Commits

\`\`\`bash
# 格式
<type>(<scope>): <subject>

# 示例
feat(auth): 添加用户登录功能
fix(api): 修复数据获取错误
docs(readme): 更新安装说明
style(header): 调整导航栏样式
refactor(utils): 重构工具函数
test(user): 添加用户模块测试
chore(deps): 升级依赖包版本
\`\`\`

### 提交信息最佳实践

\`\`\`bash
# ✅ 好的提交信息
git commit -m "fix: 修复登录页面验证码不显示的问题

- 添加验证码组件错误处理
- 更新 API 请求超时时间
- 修复验证码刷新逻辑

Closes #123"

# ❌ 不好的提交信息
git commit -m "修复bug"
git commit -m "更新代码"
\`\`\`

## 常用技巧

### 1. 交互式暂存

\`\`\`bash
# 选择性暂存文件的部分内容
git add -p
\`\`\`

### 2. 储藏工作区

\`\`\`bash
# 保存当前工作区
git stash save "工作描述"

# 查看储藏列表
git stash list

# 恢复并删除储藏
git stash pop

# 恢复但不删除储藏
git stash apply
\`\`\`

### 3. 修改提交历史

\`\`\`bash
# 修改最后一次提交
git commit --amend

# 交互式变基（整理提交历史）
git rebase -i HEAD~3

# 变基选项：
# pick   - 保留提交
# reword - 修改提交信息
# edit   - 修改提交内容
# squash - 合并到前一个提交
# drop   - 删除提交
\`\`\`

### 4. 撤销操作

\`\`\`bash
# 撤销工作区修改
git checkout -- <file>

# 撤销暂存区
git reset HEAD <file>

# 撤销提交（保留修改）
git reset --soft HEAD^

# 撤销提交（丢弃修改）
git reset --hard HEAD^

# 撤销远程提交（创建新提交）
git revert <commit>
\`\`\`

## 协作技巧

### Pull Request 流程

1. Fork 项目或创建功能分支
2. 开发并提交代码
3. 推送到远程仓库
4. 创建 Pull Request
5. Code Review
6. 合并到主分支

### Code Review 要点

- 代码逻辑是否正确
- 是否符合编码规范
- 是否有安全隐患
- 测试是否充分
- 文档是否更新

## 工具推荐

- **GitHub Desktop** - 图形化界面
- **GitKraken** - 强大的 Git 客户端
- **SourceTree** - 免费的 Git 可视化工具
- **lazygit** - 终端 Git UI

## 总结

好的 Git 工作流可以：

- 提高团队协作效率
- 保持代码历史清晰
- 便于问题追踪和回滚
- 降低冲突和错误

养成良好的 Git 使用习惯，让版本控制成为开发的助力！🚀
`
  },
  {
    id: '24',
    title: 'LearnOpenGL-1.4.三角形',
    excerpt: '绘制第一个三角形，理解顶点缓冲对象和顶点数组对象。',
    date: '2023-03-20',
    tags: ['OpenGL', '计算机图形学', '渲染'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 1,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-1.4.三角形.md'
  },
  {
    id: '25',
    title: 'LearnOpenGL-1.5.着色器',
    excerpt: '深入理解 GLSL 着色器，顶点着色器和片段着色器的工作原理。',
    date: '2023-02-26',
    tags: ['OpenGL', 'GLSL', '着色器'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 2,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-1.5.着色器.md'
  },
  {
    id: '26',
    title: 'LearnOpenGL-1.6纹理',
    excerpt: '纹理映射基础，纹理坐标和纹理采样。',
    date: '2023-02-26',
    tags: ['OpenGL', '纹理', '计算机图形学'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 3,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-1.6纹理.md'
  },
  {
    id: '27',
    title: 'LearnOpenGL-1.7变换',
    excerpt: '图形变换基础：平移、旋转、缩放和矩阵运算。',
    date: '2023-02-28',
    tags: ['OpenGL', '计算机图形学', '数学'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 4,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-1.7变换.md'
  },
  {
    id: '28',
    title: 'LearnOpenGL-1.8坐标系统',
    excerpt: '理解 OpenGL 的坐标系统：局部空间、世界空间、观察空间、裁剪空间。',
    date: '2023-02-28',
    tags: ['OpenGL', '计算机图形学', '坐标系统'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 5,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-1.8坐标系统.md'
  },
  {
    id: '29',
    title: 'LearnOpenGL-1.9摄像机',
    excerpt: '实现 3D 摄像机系统，控制视角的移动和旋转。',
    date: '2023-03-08',
    tags: ['OpenGL', '计算机图形学', '摄像机'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 6,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-1.9摄像机.md'
  },
  {
    id: '30',
    title: 'LearnOpenGL-2.1颜色',
    excerpt: '光照基础：理解颜色在计算机图形学中的表示。',
    date: '2023-03-08',
    tags: ['OpenGL', '计算机图形学', '光照'],
    author: '博主',
    readTime: 4,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 7,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-2.1颜色.md'
  },
  {
    id: '31',
    title: 'LearnOpenGL-2.2基础光照',
    excerpt: 'Phong 光照模型：环境光、漫反射和镜面反射。',
    date: '2023-03-08',
    tags: ['OpenGL', '光照', 'Phong'],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 8,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-2.2基础光照.md'
  },
  {
    id: '32',
    title: 'LearnOpenGL-2.3材质',
    excerpt: '材质系统：定义物体表面的光学特性。',
    date: '2023-03-08',
    tags: ['OpenGL', '材质', '光照'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 9,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-2.3材质.md'
  },
  {
    id: '33',
    title: 'LearnOpenGL-2.4光照贴图',
    excerpt: '使用漫反射贴图和镜面反射贴图增强光照效果。',
    date: '2023-03-09',
    tags: ['OpenGL', '光照', '纹理'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 10,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-2.4光照贴图.md'
  },
  {
    id: '34',
    title: 'LearnOpenGL-2.5投光物',
    excerpt: '实现平行光、点光源和聚光灯等不同类型的光源。',
    date: '2023-03-10',
    tags: ['OpenGL', '光照', '光源'],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 11,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-2.5投光物.md'
  },
  {
    id: '35',
    title: 'LearnOpenGL-2.6多光源',
    excerpt: '场景中使用多个光源的实现和优化。',
    date: '2023-03-11',
    tags: ['OpenGL', '光照', '多光源'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 12,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-2.6多光源.md'
  },
  {
    id: '37',
    title: 'LearnOpenGL-3.1Assimp',
    excerpt: '使用 Assimp 库加载和解析 3D 模型文件。',
    date: '2023-03-11',
    tags: ['OpenGL', 'Assimp', '模型加载'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 13,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-3.1Assimp.md'
  },
  {
    id: '38',
    title: 'LearnOpenGL-3.2Mesh',
    excerpt: '网格类的设计和实现，封装顶点数据和材质。',
    date: '2023-03-11',
    tags: ['OpenGL', 'Mesh', '模型'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 14,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-3.2Mesh.md'
  },
  {
    id: '39',
    title: 'LearnOpenGL-3.3模型加载',
    excerpt: '完整的模型加载系统实现，支持多种 3D 模型格式。',
    date: '2023-03-11',
    tags: ['OpenGL', '模型加载', 'Assimp'],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 15,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-3.3模型加载.md'
  },
  {
    id: '42',
    title: 'LearnOpenGL-4.1深度测试',
    excerpt: '深度缓冲和深度测试的原理，实现正确的遮挡关系。',
    date: '2023-03-12',
    tags: ['OpenGL', '深度测试', '计算机图形学'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 16,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.1深度测试.md'
  },
  {
    id: '43',
    title: 'LearnOpenGL-4.2模板测试',
    excerpt: '模板缓冲的使用，实现物体描边等效果。',
    date: '2023-03-12',
    tags: ['OpenGL', '模板测试', '特效'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 17,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.2模板测试.md'
  },
  {
    id: '44',
    title: 'LearnOpenGL-4.3混合',
    excerpt: 'Alpha 混合和透明效果的实现。',
    date: '2023-03-13',
    tags: ['OpenGL', '混合', '透明'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 18,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.3混合.md'
  },
  {
    id: '45',
    title: 'LearnOpenGL-4.4面剔除',
    excerpt: '面剔除优化：移除不可见的背面三角形。',
    date: '2023-03-13',
    tags: ['OpenGL', '面剔除', '性能优化'],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 19,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.4面剔除.md'
  },
  {
    id: '46',
    title: 'LearnOpenGL-4.5帧缓冲',
    excerpt: '离屏渲染和帧缓冲对象的使用，实现后处理效果。',
    date: '2023-03-13',
    tags: ['OpenGL', '帧缓冲', '后处理'],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 20,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.5帧缓冲.md'
  },
  {
    id: '47',
    title: 'LearnOpenGL-4.6天空盒',
    excerpt: '立方体贴图和天空盒的实现，创建无限远的背景。',
    date: '2023-03-16',
    tags: ['OpenGL', '天空盒', '立方体贴图'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 21,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.6天空盒.md'
  },
  {
    id: '48',
    title: 'LearnOpenGL-4.7高级数据',
    excerpt: 'OpenGL 缓冲对象的高级使用技巧。',
    date: '2023-06-03',
    tags: ['OpenGL', '缓冲对象', '高级技术'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 22,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.7高级数据.md'
  },
  {
    id: '49',
    title: 'LearnOpenGL-4.8高级GLSL',
    excerpt: 'GLSL 着色器语言的高级特性和内置变量。',
    date: '2023-06-03',
    tags: ['OpenGL', 'GLSL', '着色器'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 23,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.8高级GLSL.md'
  },
  {
    id: '50',
    title: 'LearnOpenGL-4.9几何着色器',
    excerpt: '几何着色器的原理和应用，在 GPU 上生成几何体。',
    date: '2023-06-03',
    tags: ['OpenGL', '几何着色器', 'GLSL'],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 24,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.9几何着色器.md'
  },
  {
    id: '40',
    title: 'LearnOpenGL-4.10实例化',
    excerpt: '实例化渲染技术，高效绘制大量相似物体。',
    date: '2023-06-03',
    tags: ['OpenGL', '实例化', '性能优化'],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 25,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.10实例化.md'
  },
  {
    id: '41',
    title: 'LearnOpenGL-4.11抗锯齿',
    excerpt: '多重采样抗锯齿（MSAA）原理和实现。',
    date: '2023-06-17',
    tags: ['OpenGL', '抗锯齿', 'MSAA'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 26,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-4.11抗锯齿.md'
  },
  {
    id: '51',
    title: 'LearnOpenGL-5.1Blinn-Phong',
    excerpt: 'Blinn-Phong 光照模型，改进的镜面反射计算。',
    date: '2023-06-17',
    tags: ['OpenGL', '光照', 'Blinn-Phong'],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: 'LearnOpenGL',
    seriesOrder: 27,
    mdFile: '/static/posts/计算机图形学/LearnOpenGL/LearnOpenGL-5.1Blinn-Phong.md'
  },
  {
    id: '53',
    title: 'Unity-ProtoBuf自定义生成规则及编译dll与Exe',
    excerpt: '深入讲解 ProtoBuf 的自定义代码生成规则，编译生成 Google.Protobuf.dll 和 protoc.exe 工具。',
    date: '2023-11-08',
    tags: ['Unity', 'ProtoBuf', '序列化', '工具链'],
    author: '博主',
    readTime: 12,
    category: 'tech',
    mdFile: '/static/posts/temp_import/0.编写文档/Unity/Unity-ProtoBuf自定义生成规则及编译dll与Exe.md'
  }
];

export const authorInfo = {
  name: 'Unity游戏开发者',
  bio: '游戏客户端开发工程师，深耕引擎底层与图形学理论。完整学习游戏引擎开发（259篇笔记）与计算机图形学（99篇笔记），理解从OpenGL渲染到ECS架构的完整技术栈。Unity项目实战涵盖Flux架构、Addressable、URP、热更新等核心技术。',
  social: {
    github: 'https://github.com/liujianjie',
    email: 'contact@example.com',
    website: 'https://liujianjie.github.io/PersonalBlog/'
  }
};
