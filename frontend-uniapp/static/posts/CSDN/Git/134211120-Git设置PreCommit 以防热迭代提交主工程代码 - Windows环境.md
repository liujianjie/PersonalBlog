<p></p>

<div>
 <h4>文章目录</h4>

 <ul><li><a href="#_1" rel="noopener noreferrer">一、前言</a></li>
<li><a href="#PreCommit_15" rel="noopener noreferrer">二、设置一个项目的PreCommit</a></li>
<li><ul><li><a href="#_17" rel="noopener noreferrer">(一)、步骤</a></li>
<li><a href="#_83" rel="noopener noreferrer">(二)、测试效果</a></li>
</ul>

  </li>
<li><a href="#PreCommit_105" rel="noopener noreferrer">三、设置多个项目的PreCommit</a></li>
<li><a href="#FAQ_141" rel="noopener noreferrer">四、FAQ</a></li>
<li><ul><li><a href="#_143" rel="noopener noreferrer">(一)、如果非要提交热更分支的主工程代码&#xff0c;该如何正常提交</a></li>
<li><a href="#_160" rel="noopener noreferrer">(二)、如果误报&#xff0c;该如何解决</a></li>
</ul>

  </li>
<li><a href="#Hooks_174" rel="noopener noreferrer">五、相关讲解Hooks链接</a></li>
</ul>

</div>

<p></p>

<h2><a></a>一、前言</h2>

<ul><li> <p>缘由</p>
 <p>打工时&#xff0c;在项目的热更迭代分支&#xff0c;修改了主工程某个A类的代码并且热更工程也使用了最新的主工程A类代码。</p>
 <p>然后热更时&#xff0c;将最新的热更工程作为dll导入玩家手机上&#xff0c;而玩家手机上的主工程代码中<strong>并不存在</strong>修改的最新A类的代码。简单来说&#xff1a;最新的热更代码与玩家手机上的主工程代码不匹配&#xff0c;所以会热更失败出错。</p>
 <p>导致延迟开服时间&#xff0c;挨批。。。</p>
 </li>
<li> <p>此文档目的</p>
 <p>以防下次再犯&#xff0c;所以需要一个在非Master分支(热更分支)&#xff0c;提交主工程代码时候<strong>提醒</strong>我&#xff0c;待手动确认后再提交的功能</p>
 </li>
</ul>

<h2><a></a>二、设置一个项目的PreCommit</h2>

<h3><a></a>(一)、步骤</h3>

<ul><li> <p>进入.git/hooks目录</p>
 <p><img src="/static/images/csdn/134211120/262c2a215f3b0b3a.png" alt="请添加图片描述" loading="lazy"></p>
 </li>
<li> <p>新建pre-commit文件&#xff0c;注意没有后缀</p>
 <p><img src="/static/images/csdn/134211120/11dde82e048203c1.png" alt="image-20231102095710716" loading="lazy"></p>
 </li>
<li> <p>编辑pre-commit文件</p>
 <pre><code class="language-bash"><span>#!/bin/sh</span>

<span># 获取当前工作目录</span>
<span>repo_path</span><span>&#61;</span><span><span>$(</span><span>pwd</span><span>)</span></span>

<span># 获取当前分支名称</span>
<span>current_branch</span><span>&#61;</span><span><span>$(</span><span>git</span> branch --show-current<span>)</span></span>

<span># 如果当前分支不是master分支&#xff0c;执行检测逻辑</span>
<span>if</span> <span>[</span> <span>&#34;<span>$current_branch</span>&#34;</span> <span>!&#61;</span> <span>&#34;master&#34;</span> <span>]</span><span>;</span> <span>then</span>
    <span># 获取待提交的文件列表</span>
    <span>files_to_commit</span><span>&#61;</span><span><span>$(</span><span>git</span> <span>diff</span> <span>--cached</span> --name-only<span>)</span></span>

    <span># 初始化变量</span>
    <span>main_detected</span><span>&#61;</span><span>0</span>

    <span># 检查每个待提交文件的目录&#xff0c;查找名为Main的文件夹</span>
    <span>for</span> <span>file_path</span> <span>in</span> <span>$files_to_commit</span><span>;</span> <span>do</span>
        <span>if</span> <span>[</span><span>[</span> <span>$file_path</span> <span>&#61;&#61;</span> *<span>&#34;/Main/&#34;</span>* <span>]</span><span>]</span><span>;</span> <span>then</span>
            <span>echo</span> <span>&#34;<span>$file_path</span>, 包含Main主工程的修改. 请修改它再提交&#34;</span>
            <span>main_detected</span><span>&#61;</span><span>1</span>
        <span>fi</span>
    <span>done</span>

    <span># 如果检测到Main文件夹&#xff0c;阻止提交</span>
    <span>if</span> <span>[</span> <span>$main_detected</span> <span>-eq</span> <span>1</span> <span>]</span><span>;</span> <span>then</span>
        <span>exit</span> <span>1</span>
    <span>fi</span>
<span>fi</span>
<span># CodeBy liujianjie</span>
<span># 如果没有检测到Main文件夹&#xff0c;允许提交</span>
<span>exit</span> <span>0</span>

</code></pre>
 </li>
<li> <p>最<strong>重要</strong>的一步&#xff1a;让pre-commit文件生效</p>

  <ol><li> <p>在pre-commit文件的文件夹下&#xff0c;也就是.git/hooks下</p>
 <p><img src="/static/images/csdn/134211120/e843afdfd1871887.png" alt="image-20231102100121162" loading="lazy"></p>
 </li>
<li> <p>右键空白处&#xff0c;点击git base here</p>
 <p><img src="/static/images/csdn/134211120/2b8a86569e98aa13.png" alt="image-20231102101339292" loading="lazy"></p>
 </li>
<li> <p>输入&#xff1a;chmod &#43;x pre-commit&#xff0c;并回车</p>
 <p><img src="/static/images/csdn/134211120/d24c2acb8035eb48.png" alt="请添加图片描述" loading="lazy"></p>
 </li>
</ol>
 </li>
</ul>

<h3><a></a>(二)、测试效果</h3>

<ul><li> <p>测试用例</p>
 <p>要提交的代码路径中存在Main文件夹</p>
 <p><img src="/static/images/csdn/134211120/89406e129fdcc7b5.png" alt="image-20231102100002343" loading="lazy"></p>
 </li>
<li> <p>进入有.git文件夹的当前文件夹</p>
 <p><img src="/static/images/csdn/134211120/1456ba359f3f139d.png" alt="请添加图片描述" loading="lazy"></p>
 </li>
<li> <p>进行正常添加和commit&#xff0c;就可以看到效果了</p>
 <p><img src="/static/images/csdn/134211120/88e4cc1bea707f8e.png" alt="请添加图片描述" loading="lazy"></p>
 </li>
</ul>

<h2><a></a>三、设置多个项目的PreCommit</h2>

<ul><li> <p>说明</p>
 <p>一个项目需要在项目的.git/hooks设置precommit</p>
 <p>但是如果存在多个项目的话&#xff0c;需要在每个项目的hooks文件夹都设置precommit&#xff0c;会很麻烦&#xff0c;所以需要设置统一的precommit</p>
 </li>
<li> <p>步骤</p>

  <ol><li> <p>在某个地方新建文件夹&#xff0c;并且拷贝已经设置了的precommit的hooks文件夹</p>
 <p><img src="/static/images/csdn/134211120/65bd60a016ac4910.png" alt="image-20231102101945685" loading="lazy"></p>
 </li>
<li> <p>并按照之前的设置pre-commit生效的步骤操作</p>
 <p><img src="/static/images/csdn/134211120/c0ab59fc0850468d.png" alt="image-20231102101423955" loading="lazy"></p>
 </li>
<li> <p>打开cmd.exe&#xff0c;使这个全局文件夹作为所有git项目的hooks即可</p>
 <p><img src="/static/images/csdn/134211120/a1f3cf79831b19c3.png" alt="请添加图片描述" loading="lazy"></p>
 <pre><code class="language-bash"><span>git</span> config <span>--global</span> core.hooksPath G:<span>\</span>GitHook<span>\</span>hooks
</code></pre>
 </li>
</ol>
 </li>
<li> <p>测试sourceTree提交效果</p>
 <p><img src="/static/images/csdn/134211120/27c874104372c3ac.png" alt="image-20231102102345214" loading="lazy"></p>
 <p><img src="/static/images/csdn/134211120/09f67a60e5b8ca4a.png" alt="image-20231102102407478" loading="lazy"></p>
 </li>
</ul>

<h2><a></a>四、FAQ</h2>

<h3><a></a>(一)、如果非要提交热更分支的主工程代码&#xff0c;该如何正常提交</h3>

<ul><li> <p>说明情况</p>
 <p>设置好Precommit后&#xff0c;只要提交的路径包含Main都会阻止该次提交<br> 该如何让这次提交成功commit呢&#xff1f;</p>
 </li>
<li> <p>打开全局的hook或者当前项目的hook下的pre-commit文件</p>
 <p><img src="/static/images/csdn/134211120/cfcc7763e06ea22a.png" alt="image-20231103204806329" loading="lazy"></p>
 <p>需要手动将sys.exit(1)修改成sys.exit(0)</p>
 <p><img src="/static/images/csdn/134211120/9b6826392b2ec8d1.png" alt="image-20231103204831686" loading="lazy"></p>
 <p>即可让这次提交成功commit&#xff0c;记得commit成功后&#xff0c;修改回sys.exit(1)</p>
 </li>
</ul>

<h3><a></a>(二)、如果误报&#xff0c;该如何解决</h3>

<ul><li> <p>说明情况</p>
 <p>如果提交的文件路径存在Main文件夹&#xff0c;但是<strong>不是</strong>主工程代码的Main路径&#xff0c;而是 Resource/Main或者 MyFloder/Main文件夹下的文件被阻止提交该如何解决</p>
 </li>
<li> <p>打开全局的hook或者当前项目的hook下的pre-commit文件</p>
 <p><img src="/static/images/csdn/134211120/232da6d5b47adb58.png" alt="image-20231103204927239" loading="lazy"></p>
 <p>将‘/Main/&#39;修改成具体项目中的主工程的路径&#xff0c;如&#xff1a;‘Scripts/Main’</p>
 <p><img src="/static/images/csdn/134211120/42d8fcc2ee3b6daa.png" alt="image-20231103204948327" loading="lazy"></p>
 </li>
</ul>

<h2><a></a>五、相关讲解Hooks链接</h2>

<p>https://zhuanlan.zhihu.com/p/521707440</p>
