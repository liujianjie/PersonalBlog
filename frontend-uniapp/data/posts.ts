import { Post } from '../types';

export const posts: Post[] = [
  {
    id: "csdn-124383517",
    title: "Android studio2020.3.1如何运行as2.几版本项目或module",
    excerpt: "文章浏览阅读3.5k次。本文详细记录了如何在Android Studio 2020.3.1中运行一个基于旧版本AS构建的图书馆选座系统课程设计项目。关键步骤包括：新建Empty Activity项目，保持项目名称和包名一致，选择minSDK为4.1，启用legacy support libraries，同步Gradle，调整编码为GBK，拷贝java和xml文件。通过这些步骤，成功运行和编译旧项目。",
    date: "2022-04-24",
    tags: ["Android"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "Android 开发",
    mdFile: "/static/posts/CSDN/Android/124383517-Android studio2020.3.1如何运行as2.几版本项目或module.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/124383517"
  },
  {
    id: "csdn-123073868",
    title: "游戏设计-《游戏改变世界》-思维导图",
    excerpt: "文章浏览阅读7.6k次，点赞2次，收藏4次。看《游戏改变世界》这本书，得知一些比较浅显的游戏设计方面的小知识，做了一个简单的思维导图，以防忘记，感兴趣的可以看看哦。_游戏设计思维导图",
    date: "2022-02-22",
    tags: ["游戏设计", "读书笔记"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    mdFile: "/static/posts/CSDN/游戏设计/123073868-游戏设计-《游戏改变世界》-思维导图.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/123073868"
  },
  {
    id: "csdn-122145363",
    title: "《C++ Primer 第5版》-11.2关联容器概述-康奈尔笔记",
    excerpt: "文章浏览阅读741次。本文介绍了C++关联容器（如map和multiset）的基础概念，包括它们的特点（不支持顺序操作但支持自定义比较）、初始化方法（多元素同名和值范围初始化），以及关键字类型的要求（严格弱序和自定义比较函数）。此外，还详细讲解了pair类型及其创建方式。",
    date: "2021-12-25",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 4,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1102,
    mdFile: "/static/posts/CSDN/C++ Primer/122145363-《C++ Primer 第5版》-11.2关联容器概述-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122145363"
  },
  {
    id: "csdn-122141201",
    title: "《C++ Primer 第5版》-11.1使用关联容器-康奈尔笔记",
    excerpt: "文章浏览阅读811次。本文介绍了如何在C++中使用map和set关联容器，包括它们的模板特性、区别（如键值对与关键字集合）、以及如何通过`find`操作查找元素。涉及了`<map>`、`<set>`、`<multimap>`和`<multiset>`等头文件，以及unordered_map和unordered_set的使用实例。",
    date: "2021-12-25",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1101,
    mdFile: "/static/posts/CSDN/C++ Primer/122141201-《C++ Primer 第5版》-11.1使用关联容器-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122141201"
  },
  {
    id: "csdn-52876028",
    title: "Android的application使用",
    excerpt: "文章浏览阅读544次。本文介绍如何在Android应用中创建并配置全局状态管理组件Application，通过继承Application类并在AndroidManifest.xml中进行配置，实现跨Activity的数据共享。此外，还提供了一个具体的示例说明如何在不同组件间共享数据。",
    date: "2016-10-20",
    tags: ["Android"],
    author: '博主',
    readTime: 4,
    category: 'tech',
    series: "Android 开发",
    mdFile: "/static/posts/CSDN/Android/52876028-Android的application使用.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/52876028"
  },
  {
    id: "csdn-52857578",
    title: "Android的Json字符串用GSON解析注意的问题",
    excerpt: "文章浏览阅读626次。本文档记录了使用GSON进行JSON解析时常见的两个问题及其解决方案：一是解析后值为null的情况及其原因；二是解析时出现错误而不抛异常的问题，并提供了解决方案。",
    date: "2016-10-19",
    tags: ["Android"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "Android 开发",
    mdFile: "/static/posts/CSDN/Android/52857578-Android的Json字符串用GSON解析注意的问题.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/52857578"
  },
  {
    id: "csdn-146447191",
    title: "VSCode+Cline+MCP初探与解决MCP服务安装不上的Bug",
    excerpt: "文章浏览阅读6.1k次，点赞17次，收藏23次。由于AI火热趋势，不得不学习下AI。这篇小文是记录初探Cline的过程图，有一些步骤、自己的简单见解、遇到的bug很久没写文档，行文不太通顺流畅，以及有些地方解释说明可能有错。_vscode安装mcp",
    date: "2025-03-22",
    tags: ["AI", "MCP", "Cline", "VS Code"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    mdFile: "/static/posts/CSDN/AI/146447191-VSCode+Cline+MCP初探与解决MCP服务安装不上的Bug.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/146447191"
  },
  {
    id: "csdn-134211120",
    title: "Git设置PreCommit 以防热迭代提交主工程代码 - Windows环境",
    excerpt: "文章浏览阅读884次。本文介绍了如何在非Master分支设置PreCommit脚本，检测主工程代码更改并防止误提交，以及处理特殊情况的方法。",
    date: "2023-11-03",
    tags: ["Git", "工具"],
    author: '博主',
    readTime: 4,
    category: 'tech',
    mdFile: "/static/posts/CSDN/Git/134211120-Git设置PreCommit 以防热迭代提交主工程代码 - Windows环境.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/134211120"
  },
  {
    id: "csdn-128875403",
    title: "Shader绘制2D圆-SmoothStep函数-学习Cherno教程笔记-(OpenGL/Vulkan/DirectX/Metal)-新手向",
    excerpt: "文章浏览阅读3k次，点赞4次，收藏12次。该文详细记录了使用GLSL着色器语言来实现圆和圆环的绘制过程，包括初步的圆绘制，通过step和smoothstep函数进行边缘平滑处理，以及解决特定情况下的小bug。文章深入探讨了step和smoothstep函数的用法，并提供了代码示例和效果对比。",
    date: "2023-02-03",
    tags: ["Shader", "OpenGL", "图形学"],
    author: '博主',
    readTime: 5,
    category: 'tech',
    mdFile: "/static/posts/CSDN/Shader/128875403-Shader绘制2D圆-SmoothStep函数-学习Cherno教程笔记-(OpenGLVulkanDirectXMetal)-新手向.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/128875403"
  },
  {
    id: "csdn-126174714",
    title: "软件工程-大学体育馆管理系统交互图",
    excerpt: "文章浏览阅读3k次。本文详细介绍了大学体育馆管理系统用例图、类图、状态图和活动图的建模过程。实验内容涵盖了用户、场地、器材、订单等多个类的状态变迁，以及相关业务流程。通过Visio绘制的图表清晰地展示了系统的动态行为和工作流程，加深了对软件工程状态图和活动图的理解。",
    date: "2022-08-05",
    tags: ["课程设计"],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/课程设计/126174714-软件工程-大学体育馆管理系统交互图.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/126174714"
  },
  {
    id: "csdn-126174597",
    title: "软件工程-大学体育馆管理系统类图",
    excerpt: "文章浏览阅读4.1k次，点赞3次，收藏64次。本文详细介绍了一支3人团队在2022年针对大学体育馆管理系统进行的类图建模过程，涉及用例分析、名词分析找类、类间关系确定，以及Visio绘制类模型。关键用例包括用户注册、登录、修改信息、结账、订单续约等，并展示了如何通过类和关系来组织系统组件。",
    date: "2022-08-05",
    tags: ["课程设计"],
    author: '博主',
    readTime: 9,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/课程设计/126174597-软件工程-大学体育馆管理系统类图.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/126174597"
  },
  {
    id: "csdn-126174289",
    title: "软件工程-大学体育馆管理系统用例图",
    excerpt: "文章浏览阅读5.4k次，点赞6次，收藏68次。本文档详述了一个大学体育馆管理系统的设计，涵盖了从参与者确定、用例建模到系统功能的详细描述，包括场地管理、用户预约、权限控制、财务管理以及运维操作。系统旨在促进体育馆资源的有效分配和管理，涉及用户注册、故障上报、场地开单、订单查询、器材管理等多个功能模块。",
    date: "2022-08-05",
    tags: ["课程设计"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/课程设计/126174289-软件工程-大学体育馆管理系统用例图.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/126174289"
  },
  {
    id: "csdn-126172749",
    title: "Vue3待办列表-日记与便签-LOL英雄资料-课程大作业",
    excerpt: "文章浏览阅读1k次。这是一个使用Vue3开发的项目，包含用户注册登录、待办事项管理、日记便签功能及LOL英雄资料展示。用户可进行注册、登录、找回密码操作，待办事项支持增删改查和排序。此外，还有日记与便签的添加、编辑和删除。LOL英雄资料页面提供英雄列表、详情、装备和召唤师技能等信息。",
    date: "2022-08-05",
    tags: ["课程设计"],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/课程设计/126172749-Vue3待办列表-日记与便签-LOL英雄资料-课程大作业.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/126172749"
  },
  {
    id: "csdn-126171383",
    title: "Python平板电脑数据分析-课程大作业-部分源码",
    excerpt: "文章浏览阅读6.7k次，点赞16次，收藏195次。平板电脑也叫便携式电脑是一种小型、方便携带的个人电脑，以触摸屏作为基本的输入设备，它最大特点是，触摸屏和手写识别输入功能，以及强大的笔输入识别、语音识别、手势识别能力，且具有移动性。随着科技的进步，信息化的提高，平板电脑在我们日常生活中越来越常见，其功能与作用越来越接近电脑与手机，能提高我们的生产力和工作效率，本文的目的是对于我们能快速对平板电脑的发展与其各种参数有个宏观了解，了解平板电",
    date: "2022-08-05",
    tags: ["课程设计"],
    author: '博主',
    readTime: 11,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/课程设计/126171383-Python平板电脑数据分析-课程大作业-部分源码.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/126171383"
  },
  {
    id: "csdn-124802063",
    title: "微信小程序云开发开启云函数本地调试，报错Error: EPERM: operation not permitted",
    excerpt: "文章浏览阅读3.7k次。文章目录1.引入2.错误产生3.错误分析4.解决方法5. 后记1.引入本人初识小程序云开发与nodejs不久，文中可能存在错误说法和术语，欢迎指正2.错误产生初识微信小程序云开发后，想在本地运行云函数调试提示要安装模块点击确定后却发现终端窗口报错![在这里插入图片描述](https://img-blog.csdnimg.cn/0ac7de142b734e24b3ef4453bfac7fd3.png3.错误分析先说",
    date: "2022-05-16",
    tags: ["微信小程序", "Node.js"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "微信小程序开发",
    mdFile: "/static/posts/CSDN/微信小程序/124802063-微信小程序云开发开启云函数本地调试，报错Error EPERM operation not permitted.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/124802063"
  },
  {
    id: "csdn-124800750",
    title: "微信小程序云函数NodeJs如何等待两次异步操作后返回数据给前端",
    excerpt: "文章浏览阅读2.5k次，点赞3次，收藏14次。本文讲述了作者在微信小程序云开发中遇到的查询数据库异步问题，通过深入理解async/await，分享了错误分析和两种解决方法，包括封装async函数和在then中使用async。",
    date: "2022-05-16",
    tags: ["微信小程序", "Node.js"],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: "微信小程序开发",
    mdFile: "/static/posts/CSDN/微信小程序/124800750-微信小程序云函数NodeJs如何等待两次异步操作后返回数据给前端.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/124800750"
  },
  {
    id: "csdn-124804256",
    title: "NodeJs request爬虫数据乱码解决方法",
    excerpt: "文章浏览阅读1.7k次。本文记录了一位初学者在使用Node.js进行微信小程序云函数开发时遇到的爬虫乱码问题。作者通过对比Python爬虫代码，发现Node.js中设置'Accept-Encoding'为gzip会导致乱码。解决方案是将该字段留空，让Node.js使用默认编码。文章适合Node.js爬虫初学者参考。",
    date: "2022-05-16",
    tags: ["Node.js", "爬虫"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    mdFile: "/static/posts/CSDN/NodeJs/124804256-NodeJs request爬虫数据乱码解决方法.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/124804256"
  },
  {
    id: "csdn-124790581",
    title: "Python用多线程并发访问网站服务器，测试网站并发处理效果",
    excerpt: "文章浏览阅读2.4k次。本文介绍了使用Python的multiprocessing.dummy模块实现多线程并发访问服务器，以测试小程序的抗并发能力。通过递归调用来保持线程持续运行，模拟高并发场景，最终导致小程序运行卡顿。代码中设置了请求重试和关闭多余连接以避免错误。此技术路线接近于多线程爬虫的实现。",
    date: "2022-05-15",
    tags: ["Python"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "Python 学习笔记",
    mdFile: "/static/posts/CSDN/Python/124790581-Python用多线程并发访问网站服务器，测试网站并发处理效果.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/124790581"
  },
  {
    id: "csdn-124626832",
    title: "微信小程序Canvas卡顿优化解决方法",
    excerpt: "文章浏览阅读7.6k次，点赞3次，收藏5次。本文探讨了微信小程序中地图编辑功能因两个canvas导致的性能瓶颈问题，作者通过控制canvas显示与销毁，解决了地图绘制卡顿问题，分享了解决思路和实践案例。",
    date: "2022-05-07",
    tags: ["微信小程序", "Node.js"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "微信小程序开发",
    mdFile: "/static/posts/CSDN/微信小程序/124626832-微信小程序Canvas卡顿优化解决方法.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/124626832"
  },
  {
    id: "csdn-124619231",
    title: "Mysql表数据如何导入到微信云开发数据库中",
    excerpt: "文章浏览阅读3.6k次。本文介绍了两种方法将MySQL表数据导入微信小程序云开发平台。方法1使用NavicatPremium15导出JSON，但会将所有字段转为字符串类型；方法2通过自定义SQL语句保持字段类型，但编写较为复杂。总结了两种方法的优缺点，帮助开发者选择合适的数据迁移策略。",
    date: "2022-05-06",
    tags: ["微信小程序", "Node.js"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "微信小程序开发",
    mdFile: "/static/posts/CSDN/微信小程序/124619231-Mysql表数据如何导入到微信云开发数据库中.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/124619231"
  },
  {
    id: "csdn-124597739",
    title: "微信小程序反编译报SyntaxError: Unexpected token ‘}‘ 不完美的解决方法",
    excerpt: "文章浏览阅读2.4w次，点赞9次，收藏29次。引入最近在搞小程序，参考Csdn博客的微信小程序反编译Blog，一步一步操作，获取到了.wxapkg，在wxappUnpacker目录下执行cmd命令：node wuWxapkg.js (小程序appid).wxapkg，却报了如下的错报Unexpeced token '}'错误，但是能反编译一部分文件，微信小程序打开反编译的部分控制台报app.json未找到的错误反编译出来的是html不是",
    date: "2022-05-05",
    tags: ["微信小程序", "Node.js"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "微信小程序开发",
    mdFile: "/static/posts/CSDN/微信小程序/124597739-微信小程序反编译报SyntaxError Unexpected token ‘}‘ 不完美的解决方法.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/124597739"
  },
  {
    id: "csdn-124243699",
    title: "Unity物体往下掉 如何站在地面上",
    excerpt: "文章浏览阅读3.5w次，点赞37次，收藏108次。本文指导如何在Unity中为人物角色添加collider解决下落问题，包括添加collider组件、调整包围盒大小、理解IsTrigger选择，以及为何它影响碰撞检测。",
    date: "2022-04-18",
    tags: ["Unity", "C#"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "Unity 与 C# 笔记",
    mdFile: "/static/posts/CSDN/Unity/124243699-Unity物体往下掉 如何站在地面上.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/124243699"
  },
  {
    id: "csdn-123621784",
    title: "C语言 迷宫求解 严蔚敏 数据结构 可视化界面-课程作业",
    excerpt: "文章浏览阅读2.8k次，点赞9次，收藏79次。本文介绍了一种使用递归深度优先搜索解决迷宫问题的方法，并提供了详细的代码实现，包括黑窗口和可视化界面两种显示方式。",
    date: "2022-03-29",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 18,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/123621784-C语言 迷宫求解 严蔚敏 数据结构 可视化界面-课程作业.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/123621784"
  },
  {
    id: "csdn-123601020",
    title: "Unity输入控制物体旋转和延迟缩放-课程作业",
    excerpt: "文章浏览阅读4.3k次，点赞2次，收藏16次。本文介绍了一个Unity程序，该程序允许玩家通过键盘输入控制立方体的旋转和平滑缩放效果。立方体可以沿世界坐标轴进行快速旋转，并能平滑地放大或缩小。",
    date: "2022-03-26",
    tags: ["Unity", "C#"],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: "Unity 与 C# 笔记",
    mdFile: "/static/posts/CSDN/Unity/123601020-Unity输入控制物体旋转和延迟缩放-课程作业.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/123601020"
  },
  {
    id: "csdn-123579883",
    title: "《王道》数据结构代码实现与笔记",
    excerpt: "文章浏览阅读7.9k次，点赞43次，收藏225次。博客深入浅出地介绍了数据结构的基础知识，包括线性表的顺序与链式表示、栈和队列的应用、二叉树的遍历与构造，以及中缀表达式的转换与计算，辅以动态内存管理和队列改进技巧。",
    date: "2022-03-21",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 30,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/123579883-《王道》数据结构代码实现与笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/123579883"
  },
  {
    id: "csdn-123449927",
    title: "JavaWeb-网上书城SSM-课程设计-源码+论文",
    excerpt: "文章浏览阅读1.1w次，点赞18次，收藏155次。简介项目框架：SpringMvc+Spring+Mybatis 论文文档：格式是参考传智播客的一篇论文写的。 源码链接：摘 要自从淘宝的创立伊始，网上购物越来越受大众欢迎并且流行，网上购物充分利用了互联网方便了人们。随着科技与社会的进步，人们对图书的需要日益增长，人们想轻松购买到图书，能买到好书，能方便快捷，这无疑是一个巨大的市场，于是可以借助互联网开发一套网上图书系统，满足人们的需求。",
    date: "2022-03-12",
    tags: ["课程设计", "Web", "Android"],
    author: '博主',
    readTime: 22,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/Web和安卓课程设计/123449927-JavaWeb-网上书城SSM-课程设计-源码+论文.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/123449927"
  },
  {
    id: "csdn-123307873",
    title: "C#-入门笔记-思维导图",
    excerpt: "文章浏览阅读800次，点赞2次，收藏14次。这篇博客记录了作者在菜鸟教程上学习C#的过程，发现笔记整理得较为混乱，建议直接访问C#的官方网站进行学习，以获取更清晰、权威的学习资料。",
    date: "2022-03-06",
    tags: ["Unity", "C#"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "Unity 与 C# 笔记",
    mdFile: "/static/posts/CSDN/Unity/123307873-C#-入门笔记-思维导图.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/123307873"
  },
  {
    id: "csdn-123289125",
    title: "《C++ Primer 第5版》-14.3~14.7算术和关系、赋值、下标、递增和递减、成员访问运算符-康奈尔笔记",
    excerpt: "文章浏览阅读349次。本文详细探讨了C++中的相等运算符（==和!=）、关系运算符(<)以及赋值和复合赋值运算符，包括它们的定义、设计原则和在类中的应用，特别强调了如何正确地比较对象和遵循一致性。还介绍了下标、递增/递减、成员访问运算符的重载及其在类设计中的角色。",
    date: "2022-03-05",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1403,
    mdFile: "/static/posts/CSDN/C++ Primer/123289125-《C++ Primer 第5版》-14.3~14.7算术和关系、赋值、下标、递增和递减、成员访问运算符-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/123289125"
  },
  {
    id: "csdn-123286604",
    title: "线性表多项式求和-顺序存储",
    excerpt: "文章浏览阅读2.1k次，点赞15次，收藏40次。本文介绍了如何使用顺序存储的线性表实现多项式相加，通过C++代码展示了创建、插入、排序及相加的过程。核心算法是通过比较指数大小将两个多项式合并。同时，文中提到了链式存储的实现虽然复杂，但思路清晰。",
    date: "2022-03-04",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/123286604-线性表多项式求和-顺序存储.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/123286604"
  },
  {
    id: "csdn-123098577",
    title: "安卓-QQ-课程设计",
    excerpt: "文章浏览阅读6.4k次，点赞6次，收藏67次。​1. 前言：2017年学了一个月Android后写的小项目，文档近日才完成，项目与文档均为原创，发布出来以此怀念一下几年前。由于2017年写的项目，代码与技术均落后，但能提供下编写类似项目一点思路以及课程设计文档的编写。2.项目链接：Android-QQ-课程设计（源码+论文）-Android文档类资源-CSDN下载3. 项目视频：Android-QQ 仿QQApp_哔哩哔哩_bilibi",
    date: "2022-02-23",
    tags: ["课程设计", "Web", "Android"],
    author: '博主',
    readTime: 10,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/Web和安卓课程设计/123098577-安卓-QQ-课程设计.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/123098577"
  },
  {
    id: "csdn-122865716",
    title: "Python OpenCV 保存视频中有人脸的图片",
    excerpt: "文章浏览阅读993次，点赞2次，收藏5次。该博客介绍了如何利用OpenCV和GitHub上的现有项目检测视频中的人脸，并在人脸检测成功后进一步检测眼睛，只保存有人脸和眼睛的清晰图片。通过双层检测，确保保存的图片质量。代码包括视频读取、人脸和眼睛检测、图片保存等步骤。",
    date: "2022-02-10",
    tags: ["Python"],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: "Python 学习笔记",
    mdFile: "/static/posts/CSDN/Python/122865716-Python OpenCV 保存视频中有人脸的图片.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122865716"
  },
  {
    id: "csdn-122815526",
    title: "Web前端-课程设计-网易严选",
    excerpt: "文章浏览阅读8.5k次，点赞24次，收藏143次。本文档记录了一个大三学生的小组Web基础课程设计，以网易严选为主题，展示了商品详情页、首页交互、技术路线和设计步骤，强调了模仿官网风格与技术实践的重要性。",
    date: "2022-02-07",
    tags: ["课程设计", "Web", "Android"],
    author: '博主',
    readTime: 10,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/Web和安卓课程设计/122815526-Web前端-课程设计-网易严选.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122815526"
  },
  {
    id: "csdn-122796822",
    title: "python pymysql multiprocessing.dummy多线程 读写数据库报错",
    excerpt: "文章浏览阅读2k次，点赞2次，收藏8次。本文探讨了使用Python的multiprocessing.dummy模块下载视频时遇到的数据库连接问题，包括并发下数据库一致性问题和解决方案。作者提供了三种改进方法：加锁、每个线程独立的数据库连接和数据库链接池，以确保并发下载时数据的正确性和性能优化。",
    date: "2022-02-06",
    tags: ["Python"],
    author: '博主',
    readTime: 12,
    category: 'tech',
    series: "Python 学习笔记",
    mdFile: "/static/posts/CSDN/Python/122796822-python pymysql multiprocessing.dummy多线程 读写数据库报错.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122796822"
  },
  {
    id: "csdn-122672194",
    title: "Python-爬虫入门-笔记-Requests-Beautiful Soup-Re-Scrapy",
    excerpt: "文章浏览阅读752次。本文为作者在寒假期间自学Python爬虫技术的总结笔记。内容来源于中国大学MOOC上北京理工大学提供的课程及Bilibili上路飞学城IT用户的2020年Python爬虫全套课程。适合希望入门Python网络爬虫的新手阅读。",
    date: "2022-01-24",
    tags: ["Python"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "Python 学习笔记",
    mdFile: "/static/posts/CSDN/Python/122672194-Python-爬虫入门-笔记-Requests-Beautiful Soup-Re-Scrapy.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122672194"
  },
  {
    id: "csdn-122671126",
    title: "Python-入门笔记-思维导图",
    excerpt: "文章浏览阅读789次。本文记录了作者寒假期间自学Python的过程及心得，旨在防止日后遗忘基础知识。参考书籍为《Python快乐编程基础入门》，内容涵盖Python的基础知识。",
    date: "2022-01-24",
    tags: ["Python"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "Python 学习笔记",
    mdFile: "/static/posts/CSDN/Python/122671126-Python-入门笔记-思维导图.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122671126"
  },
  {
    id: "csdn-122568862",
    title: "《C++ Primer 第5版》-14.2输入和输出运算符-康奈尔笔记",
    excerpt: "文章浏览阅读383次。本文介绍了如何为自定义类重载输入输出运算符，包括重载运算符的语法、参数选择及其注意事项。同时探讨了输入输出运算符的正确使用方式，以及如何处理输入过程中的错误。",
    date: "2022-01-18",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1402,
    mdFile: "/static/posts/CSDN/C++ Primer/122568862-《C++ Primer 第5版》-14.2输入和输出运算符-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122568862"
  },
  {
    id: "csdn-122566100",
    title: "《C++ Primer 第5版》-14.1重载运算基本概念-康奈尔笔记",
    excerpt: "文章浏览阅读483次。基本概念 直接调用一个重载的运算符函数 某些运算符不应该被重载 使用与内置类型一致的含义 赋值和复合赋值运算符 选择为成员或者非成员 Cout<<item1+item2 Data1+data2; operator+(data1,data2);//非成员函数 data1.operator(data2);//成员函数 string t=s+”!”;s需定义运算符+,第一个参数是string ..._对于重载运算符,要求",
    date: "2022-01-18",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1401,
    mdFile: "/static/posts/CSDN/C++ Primer/122566100-《C++ Primer 第5版》-14.1重载运算基本概念-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122566100"
  },
  {
    id: "csdn-122479521",
    title: "PHP-课程设计-LOL英雄资料网站",
    excerpt: "文章浏览阅读1.7k次，点赞7次，收藏11次。本项目为基于HTML+PHP+Jquery的英雄联盟英雄资料网站，包含英雄列表、英雄详情等模块，通过Ajax和Jquery实现动态效果。",
    date: "2022-01-13",
    tags: ["课程设计", "Web", "Android"],
    author: '博主',
    readTime: 10,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/Web和安卓课程设计/122479521-PHP-课程设计-LOL英雄资料网站.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122479521"
  },
  {
    id: "csdn-122377671",
    title: "《C++ Primer 第5版》-13.6对象移动-康奈尔笔记",
    excerpt: "文章浏览阅读2.5k次。本文探讨了右值引用在对象移动中的关键作用，如何区分左值和右值，标准库move函数的应用，移动构造函数和移动赋值运算符的原理，以及它们在类和标准库中的实践。重点介绍了移动操作如何避免资源复制，提升性能，并处理异常和移动安全问题。",
    date: "2022-01-08",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 12,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1306,
    mdFile: "/static/posts/CSDN/C++ Primer/122377671-《C++ Primer 第5版》-13.6对象移动-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122377671"
  },
  {
    id: "csdn-122318333",
    title: "《C++ Primer 第5版》-13.3交换操作-康奈尔笔记",
    excerpt: "文章浏览阅读1k次。本文探讨了在类中定义交换函数swap的重要性，特别是在管理资源的类中，自定义swap可以避免不必要的资源复制，提高效率。同时，讲解了如何编写友元swap函数，以及为何在赋值运算符中使用swap来实现高效且异常安全的拷贝赋值。此外，还介绍了通过拷贝并交换策略来确保赋值运算的安全性和效率。",
    date: "2022-01-05",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 4,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1303,
    mdFile: "/static/posts/CSDN/C++ Primer/122318333-《C++ Primer 第5版》-13.3交换操作-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122318333"
  },
  {
    id: "csdn-122300081",
    title: "《C++ Primer 第5版》-13.2拷贝控制和资源管理-康奈尔笔记",
    excerpt: "文章浏览阅读412次。本文探讨了C++中类的拷贝控制，包括行为像值的类和行为像指针的类的实现。行为像值的类需要在拷贝构造函数和赋值运算符中确保对象拥有独立的状态，而行为像指针的类则通过引用计数来管理共享资源，确保正确拷贝和释放。拷贝赋值运算符需要特别注意自赋值的情况，以防止错误地删除资源。",
    date: "2022-01-04",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 5,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1302,
    mdFile: "/static/posts/CSDN/C++ Primer/122300081-《C++ Primer 第5版》-13.2拷贝控制和资源管理-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122300081"
  },
  {
    id: "csdn-122258811",
    title: "《C++ Primer 第5版》-13.1拷贝、赋值与销毁-康奈尔笔记",
    excerpt: "文章浏览阅读714次。本文详细探讨了C++中的拷贝构造函数、拷贝赋值运算符和析构函数的作用及实现。拷贝构造函数用于对象初始化时的复制，合成拷贝构造函数会逐个复制成员。拷贝赋值运算符处理对象的赋值，而析构函数则负责清理对象资源。此外，还讨论了阻止拷贝的方法，如使用`delete`关键字。三/五法则指出，需要析构函数的类通常也需要拷贝构造和赋值运算符。",
    date: "2021-12-31",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 9,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1301,
    mdFile: "/static/posts/CSDN/C++ Primer/122258811-《C++ Primer 第5版》-13.1拷贝、赋值与销毁-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122258811"
  },
  {
    id: "csdn-122245502",
    title: "《C++ Primer 第5版》-12.2动态数组-康奈尔笔记",
    excerpt: "文章浏览阅读605次。本文探讨了动态数组的使用、new操作与数组的关系，包括内存分配、初始化、释放、以及allocator类的作用，如分配未构造内存和填充操作。重点介绍了如何避免内存浪费和正确管理内存生命周期。",
    date: "2021-12-31",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1202,
    mdFile: "/static/posts/CSDN/C++ Primer/122245502-《C++ Primer 第5版》-12.2动态数组-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122245502"
  },
  {
    id: "csdn-122240874",
    title: "《C++ Primer 第5版》-12.1动态内存与智能指针-康奈尔笔记",
    excerpt: "文章浏览阅读588次。本文详细探讨了shared_ptr、unique_ptr和weak_ptr在动态内存管理、构造、拷贝、析构以及异常处理中的应用，包括Make_shared、释放内存策略和伴随指针的概念。同时，介绍了如何正确使用这些智能指针与new操作结合，以及它们在异常处理中的角色和注意事项。",
    date: "2021-12-30",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 18,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1201,
    mdFile: "/static/posts/CSDN/C++ Primer/122240874-《C++ Primer 第5版》-12.1动态内存与智能指针-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122240874"
  },
  {
    id: "csdn-122240724",
    title: "《C++ Primer 第5版》-11.4无序容器-康奈尔笔记",
    excerpt: "文章浏览阅读288次。本文介绍了C++中的无序关联容器，如无序_set和无序_map，它们利用哈希函数而非比较运算符来组织元素。无序容器对于关键字类型有特定要求，例如内置类型通常已有哈希函数，但自定义类型需要提供哈希值计算和相等比较函数。此外，文章讨论了桶的概念，桶是保存元素的结构，容器通过哈希函数确定元素所在的桶，从而快速访问。无序容器的性能取决于哈希函数质量和桶的管理。文章还展示了如何自定义哈希和相等操作函数以便将自定义类型用作关键",
    date: "2021-12-30",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1104,
    mdFile: "/static/posts/CSDN/C++ Primer/122240724-《C++ Primer 第5版》-11.4无序容器-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122240724"
  },
  {
    id: "csdn-122168201",
    title: "Unity打包WebGL报Unable to parse Build/*.framework.js.gz This can happen if build compression was.......",
    excerpt: "文章浏览阅读2.4w次，点赞19次，收藏16次。当使用Unity 2020.3(LTS)版本进行WebGL构建时，可能会遇到无法解析.gz文件的问题，这通常是由于服务器未正确设置HTTP响应头导致的。为解决此问题，只需在Unity的WebGL Player Settings的Publishing settings中启用DecompressionFallback选项。该选项作为备用解压缩方式，可以确保内容正常加载。官方文档中也对此进行了详",
    date: "2021-12-27",
    tags: ["Unity", "C#"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "Unity 与 C# 笔记",
    mdFile: "/static/posts/CSDN/Unity/122168201-Unity打包WebGL报Unable to parse Build.framework.js.gz This can happen if build compression was.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122168201"
  },
  {
    id: "csdn-122164513",
    title: "《C++ Primer 第5版》-11.3关联容器操作-康奈尔笔记",
    excerpt: "文章浏览阅读497次。引入：2018年10月看《C++ Primer 第5版》而写的简单笔记11.3.1关联容器迭代器 关联容器操作 关联容器迭代器 Set的迭代器是const的 遍历关联容器 关联容器和算法 Set:key_type value_type Map: key_type value_type mapped_type set<string>::key_type v1; set<string>::.._c++ primer 1",
    date: "2021-12-27",
    tags: ["C++", "C++ Primer", "读书笔记"],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: "C++ Primer 第5版",
    seriesOrder: 1103,
    mdFile: "/static/posts/CSDN/C++ Primer/122164513-《C++ Primer 第5版》-11.3关联容器操作-康奈尔笔记.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/122164513"
  },
  {
    id: "csdn-115682618",
    title: "Java-小游戏-炸弹人-课程设计-搜索算法",
    excerpt: "文章浏览阅读3.5k次，点赞6次，收藏37次。这是一个2019年的Java课程设计项目，开发者使用BFS算法实现了一款炸弹人小游戏的电脑AI。游戏包含换关卡、操作玩家、AI电脑等功能，并具有背景音乐和数值提升。AI通过BFS寻找最近的箱子进行放置炸弹。项目使用JavaSwing界面，Eclipse作为开发工具，展现了BFS算法在游戏寻路中的应用。",
    date: "2021-10-17",
    tags: ["课程设计", "Web", "Android"],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/Web和安卓课程设计/115682618-Java-小游戏-炸弹人-课程设计-搜索算法.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/115682618"
  },
  {
    id: "csdn-115683199",
    title: "Java-课程设计-贪吃蛇（BFS算法AI | 编辑地图）",
    excerpt: "文章浏览阅读2.9k次，点赞11次，收藏53次。本文档分享了作者大二上学期的Java课程设计成果，重点介绍了BFS算法在AI蛇智能寻路中的应用，涵盖地图编辑、关卡管理、AI电脑蛇行为、排行榜功能等内容，适合学习Java和游戏开发的学生参考。",
    date: "2021-10-17",
    tags: ["课程设计", "Web", "Android"],
    author: '博主',
    readTime: 15,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/Web和安卓课程设计/115683199-Java-课程设计-贪吃蛇（BFS算法AI 编辑地图）.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/115683199"
  },
  {
    id: "csdn-117668719",
    title: "Android图书馆选座系统课程设计",
    excerpt: "文章浏览阅读6.4k次，点赞16次，收藏124次。项目时间：2020年6月大专二年级的安卓课程设计项目亮点：2D可视化的编辑地图项目简要：管理员编辑图书馆楼层的2D地图，学生在图书馆2D地图上选座。用户管理:登录、注册、修改个人信息、更改头像 。楼层管理:添加、修改、编辑、删除楼层地图、保存为模板 。模板管理:修改、删除、生成为楼层地图 。选座管理:查询座位、我的座位、修改座位 。知识点:application+sqlite+canva",
    date: "2021-10-17",
    tags: ["课程设计", "Web", "Android"],
    author: '博主',
    readTime: 30,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/Web和安卓课程设计/117668719-Android图书馆选座系统课程设计.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/117668719"
  },
  {
    id: "csdn-117931445",
    title: "JavaWeb网上购物系统项目源码+论文",
    excerpt: "文章浏览阅读3.6w次，点赞61次，收藏564次。本文回顾作者2016年的Web项目，从Servlet+JDBC到SpringMvc+Mybatis的转型，重点介绍了O2O购物系统设计，包括用户注册、登录、商品管理、订单流程和后台管理，以及关键技术如MVC和MySQL的使用。系统分析了国内外O2O研究现状，详述了系统的需求分析、设计和测试过程。",
    date: "2021-10-17",
    tags: ["课程设计", "Web", "Android"],
    author: '博主',
    readTime: 24,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/Web和安卓课程设计/117931445-JavaWeb网上购物系统项目源码+论文.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/117931445"
  },
  {
    id: "csdn-117930556",
    title: "Java射击小游戏",
    excerpt: "文章浏览阅读773次。这是以前帮别人代写的一个小项目游戏流程：玩家控制小绿方块移动，射击蓝色方块，积累分数，当小绿方块碰到蓝色方块时死亡采用java swing界面，paint2D绘图，知识面挺基础的_用java创建一个二维的射击游戏",
    date: "2021-06-15",
    tags: ["课程设计", "Web", "Android"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "课程设计作品",
    mdFile: "/static/posts/CSDN/Web和安卓课程设计/117930556-Java射击小游戏.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/117930556"
  },
  {
    id: "csdn-109338039",
    title: "Java堆排序超简代码",
    excerpt: "文章浏览阅读282次。引入堆排序写起来是相对比较简单的排序排序方法有两种第一种：每次删除顶部的值存入数组中缺点：会造成额外的存储空间第二种：每次交换顶部与尾部元素，再对顶部进行下滤即可这里实现的是第二种方法代码public class WriteHeap { // 对一个数组建堆 public void buildMaxHeap(int arr[], int n){ // 只需要一半的数值（树形结构的倒数第二层）下滤即可 for(int",
    date: "2020-10-28",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 4,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/109338039-Java堆排序超简代码.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/109338039"
  },
  {
    id: "csdn-109164626",
    title: "Java实现Kruskal最小生成树算法",
    excerpt: "文章浏览阅读520次，点赞3次，收藏9次。本文详细介绍了使用Kruskal算法求解最小生成树的过程。包括初始化父亲节点、按权重排序边集、查找并合并连通分量等步骤，并提供了一个完整的Java实现案例。",
    date: "2020-10-19",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 4,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/109164626-Java实现Kruskal最小生成树算法.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/109164626"
  },
  {
    id: "csdn-109163398",
    title: "Java实现Prim最小生成树算法",
    excerpt: "文章浏览阅读1.1k次，点赞4次，收藏10次。本文详细介绍了Prim算法的工作原理及其实现过程。通过邻接矩阵的方式，Prim算法能够有效地找到加权图中的最小生成树。文章提供了Java实现代码，并通过实例演示了如何通过Prim算法构建最小生成树。",
    date: "2020-10-19",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 6,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/109163398-Java实现Prim最小生成树算法.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/109163398"
  },
  {
    id: "csdn-109015328",
    title: "Java用Dijkstra计算有权图单源点最短路径",
    excerpt: "文章浏览阅读277次。本文深入讲解了Dijkstra算法的工作原理及实现方式，包括通过邻接矩阵和邻接表两种图的表示方法来寻找最短路径的过程。同时提供了完整的Java代码示例。",
    date: "2020-10-11",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 11,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/109015328-Java用Dijkstra计算有权图单源点最短路径.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/109015328"
  },
  {
    id: "csdn-109015138",
    title: "Java有向无权图的单源点最短路径-邻接矩阵和邻接表",
    excerpt: "文章浏览阅读723次。本文介绍如何使用广度优先搜索(BFS)算法来寻找无权图中的单源点最短路径，并提供了两种图表示方法：邻接矩阵与邻接表。通过具体实例展示了算法的具体实现过程。",
    date: "2020-10-11",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/109015138-Java有向无权图的单源点最短路径-邻接矩阵和邻接表.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/109015138"
  },
  {
    id: "csdn-108987735",
    title: "Java实现AVL树详细注释解释代码",
    excerpt: "文章浏览阅读363次。本文深入探讨了AVL树的原理与实现细节，包括如何通过左旋、右旋、左右旋及右左旋等操作维持树的平衡，确保搜索效率。通过具体的Java代码示例，读者可以了解到AVL树在不同情况下如何进行节点的插入与旋转。",
    date: "2020-10-09",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 11,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/108987735-Java实现AVL树详细注释解释代码.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/108987735"
  },
  {
    id: "csdn-108957499",
    title: "Java实现二叉搜索树（增删功能）",
    excerpt: "文章浏览阅读255次。这篇博客介绍了如何使用Java实现二叉搜索树的插入和删除功能。作者通过递归方法详细解释了插入节点的过程，并展示了如何在二叉搜索树中查找并删除指定值的节点，包括处理不同情况的删除策略。博客还提供了中序遍历的辅助方法以验证操作的正确性，并给出了完整的代码示例。",
    date: "2020-10-07",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 8,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/108957499-Java实现二叉搜索树（增删功能）.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/108957499"
  },
  {
    id: "csdn-108949003",
    title: "Java二叉树递推遍历",
    excerpt: "文章浏览阅读288次。说些废话学习二叉树离不开访问遍历它，最简单的方法是递归遍历来实现，递归实现简单，但递推偏复杂些。以下的递推代码是从MOOC上浙江大学的数据结构学习的，可以点开链接系统学习https://www.icourse163.org/course/ZJU-93001?tid=1459700443不过它是用C++写的，我这用Java简单实现下并加上些注释希望能帮助到一些人更容易理解。Java代码DisPlayBinaryTre",
    date: "2020-10-07",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 9,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/108949003-Java二叉树递推遍历.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/108949003"
  },
  {
    id: "csdn-108928332",
    title: "Java简洁代码实现归并排序算法",
    excerpt: "文章浏览阅读393次。起初在LeetCode看到的很简洁的归并排序算法，感觉很厉害，保存起来日后翻阅。代码/*2020年9月29日LeetCode上看到的比较简单的归并排序1.组件一个新数组，用空间换时间2.两个指针，线性扫描这个数组，来对比，放入新数组中排好序。3.再将新数组中的值放回数组注意指针的细节问题就可以只需一个数组。补充归并排序的思想一个数组，定义中间点，一分为二，直至小于两个数新一个小数组，也有两个部分，这两个部分两个指针",
    date: "2020-10-05",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 3,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/108928332-Java简洁代码实现归并排序算法.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/108928332"
  },
  {
    id: "csdn-108910980",
    title: "Java用数组简单实现堆",
    excerpt: "文章浏览阅读1k次。随手笔记，写的不好见谅个人理解堆当前节点的值都小于（大于）它的左右节点堆可以实现优先队列，因为根节点的值，取根节点即可堆若是数组实现，具有完全二叉树的性质.当前节点的左节点为下标为i2+1,右节点下标为i2+2.当前节点（不管左右节点）的父节点的下标为(i - 1)/2图Java实现堆public class MinHeap { int[] heapArray; int CurrentSize;// 当前大小，指的是",
    date: "2020-10-03",
    tags: ["数据结构", "算法"],
    author: '博主',
    readTime: 7,
    category: 'tech',
    series: "数据结构与算法",
    mdFile: "/static/posts/CSDN/数据结构与算法/108910980-Java用数组简单实现堆.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/108910980"
  },
  {
    id: "csdn-129024692",
    title: "Hazel游戏引擎（005）入口点",
    excerpt: "文章浏览阅读1.3k次，点赞3次，收藏3次。文章讲述了如何在C++中通过预处理器定义和宏来优化DLL的导入导出，特别是在游戏引擎开发的上下文中。作者创建了一个名为Hazel的项目，并展示了如何在不同的配置下（如HZ_BUILD_DLL）定义HAZEL_API以控制代码的导出和导入。同时，文章提到了Sandbox项目如何引用和继承Hazel项目中的Application类，并解释了代码流程和运行机制。",
    date: "2023-02-14",
    tags: ["Hazel", "游戏引擎", "C++"],
    author: '博主',
    readTime: 11,
    category: 'tech',
    series: "Hazel",
    seriesOrder: 5,
    mdFile: "/static/posts/CSDN/Hazel游戏引擎/129024692-Hazel游戏引擎（005）入口点.md",
    sourceUrl: "https://blog.csdn.net/qq_34060370/article/details/129024692"
  },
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
