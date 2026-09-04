<p></p>

<div>
 <h4>文章目录</h4>

 <ul>
  <li><a href="#1_2" rel="noopener noreferrer">1.反编译报错</a></li>

  <li><a href="#2_7" rel="noopener noreferrer">2.分析已反编译出来的文件</a></li>

  <li><a href="#3_24" rel="noopener noreferrer">3.错误原因</a></li>

  <li><a href="#4_27" rel="noopener noreferrer">4.没有完美解决的方法</a></li>

  <li><a href="#5_43" rel="noopener noreferrer">5.小笔记</a></li>

  <li><a href="#6_72" rel="noopener noreferrer">6.相关链接</a></li>

 </ul>

</div>

<p></p>

<h2><a></a>1.反编译报错</h2>

<p>最近在搞小程序，参考Csdn博客的微信小程序反编译Blog，一步一步操作，获取到了.wxapkg，在wxappUnpacker目录下执行cmd命令：node wuWxapkg.js (小程序appid).wxapkg，却报了如下的错<br> <img src="/static/images/csdn/124597739/ab90766218a8f08b.png" alt="在这里插入图片描述" loading="lazy"><br> 报Unexpeced token '}'错误，但是能反编译一部分文件，用微信开发者工具打开反编译的部分<br> <img src="/static/images/csdn/124597739/a028c25bfdb4e0d6.png" alt="在这里插入图片描述" loading="lazy"></p>

<h2><a></a>2.分析已反编译出来的文件</h2>

<ol>
 <li>控制台报app.json未找到的错误</li>

 <li>没有反编译出page的js、wxss、wxml、json文件</li>

 <li>反编译出来的是html不是微信小程序的wxml页面文件</li>

 <li>不知道appservice.js文件是什么</li>

 <li>不知道page-frame.html文件是什么</li>

 <li>不知道app-config.json文件是什么<br> index.html文件打开如下<br> <img src="/static/images/csdn/124597739/ef1786b4958c0e53.png" alt="在这里插入图片描述" loading="lazy"><br> appservice.js文件打开如下<br> <img src="/static/images/csdn/124597739/f0ddb0c36cd8fc3e.png" alt="在这里插入图片描述" loading="lazy"><br> page-frame.html文件打开如下<br> </li>

</ol>
