<p></p>

<div>
 <h4>文章目录</h4>

 <ul><li><a href="#1_2" rel="noopener noreferrer">1.引入</a></li>
<li><a href="#2_4" rel="noopener noreferrer">2.错误产生</a></li>
<li><a href="#3_12" rel="noopener noreferrer">3.错误分析</a></li>
<li><a href="#4_17" rel="noopener noreferrer">4.解决方法</a></li>
<li><a href="#5__32" rel="noopener noreferrer">5. 后记</a></li>
</ul>

</div>

<p></p>

<hr>
<h2><a></a>1.引入</h2>

<p>本人初识小程序云开发与nodejs不久&#xff0c;文中可能存在错误说法和术语&#xff0c;欢迎指正</p>

<h2><a></a>2.错误产生</h2>

<p>初识微信小程序云开发后&#xff0c;想在本地运行云函数调试<br> <img src="/static/images/csdn/124802063/2e0d4427148ee262.png" alt="在这里插入图片描述" loading="lazy"><br> 提示要安装模块<br> <img src="/static/images/csdn/124802063/2883f60959fe304a.png" alt="在这里插入图片描述" loading="lazy"><br> 点击确定后却发现终端窗口报错</p>

<p><img src="/static/images/csdn/124802063/1ffc3c123e742f21.png" alt="在这里插入图片描述" loading="lazy"></p>

<h2><a></a>3.错误分析</h2>

<p>先说结论&#xff1a;npm没有权限安装wx-server-sdk这个模块。<br> 这是属于Nodejs方面的知识点了&#xff0c;打开云函数列表下的package.json配置文件&#xff0c;里面有一个dependencies项&#xff0c;写着&#34;wx-server-sdk&#34;: “latest”&#xff0c;如下<br> <img src="/static/images/csdn/124802063/f909fa7f12c71786.png" alt="在这里插入图片描述" loading="lazy"><br> 这表明&#xff0c;需要wx-server-sdk模块&#xff0c;而当前文件夹下没有这个模块&#xff0c;所以会运行终端命令&#xff0c;npm去安装这个模块&#xff0c;通过上面的报错信息&#xff0c;可以发现是nodejs的npm没有权限安装。</p>

<h2><a></a>4.解决方法</h2>

<p>网上搜索相关资料后&#xff0c;因为nodejs的更新导致的&#xff0c;本来旧的nodejs版本可以直接安装的&#xff0c;但是更新后的nodejs的却因为权限无法在windows下直接安装了。<br> windows系统下可以以管理员身份运行终端窗口能成功执行npm install 命令<br> 方法&#xff1a;手动安装wx-server-sdk模块<br> 前置要求&#xff1a;电脑安装了nodejs并配置了npm为环境变量&#xff0c;终端窗口运行npm -v可以成功<br> <img src="/static/images/csdn/124802063/8cc910e8eb1ae974.png" alt="在这里插入图片描述" loading="lazy"></p>

<ol><li>右键以管理员身份运行终端窗口<br> <img src="/static/images/csdn/124802063/e86ba08cf09c7277.png" alt="在这里插入图片描述" loading="lazy"></li>
<li>进入项目的package.json目录下执行 npm install wx-server-sdk命令<br> <img src="/static/images/csdn/124802063/b39e89b1fbf98fce.png" alt="在这里插入图片描述" loading="lazy"></li>
<li>运行完可以看到当前目录多了一个node_modules&#xff0c;这里面存储的就是wx-server-sdk模块<br> <img src="/static/images/csdn/124802063/7a41894dfac86675.png" alt="在这里插入图片描述" loading="lazy"></li>
<li>再开启云函数本地调试并测试&#xff0c;成功<br> <img src="/static/images/csdn/124802063/f7b283c0723768c1.png" alt="在这里插入图片描述" loading="lazy"><br> <img src="/static/images/csdn/124802063/d0c25bd1c04b87f1.png" alt="在这里插入图片描述" loading="lazy"></li>
</ol>

<h2><a></a>5. 后记</h2>

<p>这个方法有点复杂&#xff0c;每次依赖新的模块都得以管理员身份运行窗口&#xff0c;然后手动安装所需的模块&#xff0c;我在网上也搜索好久有没有可以允许npm安装的权限&#xff0c;暂时没找到有这种解决方法的帖子&#xff0c;如果有大佬看到&#xff0c;望希望能提供下配置方法&#xff0c;谢谢。</p>
