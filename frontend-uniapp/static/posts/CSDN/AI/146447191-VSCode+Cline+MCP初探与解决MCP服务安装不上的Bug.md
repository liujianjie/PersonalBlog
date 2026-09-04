<p></p>

<div>
 <h4>文章目录</h4>

 <ul>
  <li><a href="#_8" rel="noopener noreferrer">一、基本配置</a></li>

  <li><a href="#Cline_97" rel="noopener noreferrer">二、让Cline爬取博客并输出到本地</a></li>

  <li><a href="#MCPBug_117" rel="noopener noreferrer">三、遇到MCP服务安装不上的Bug</a></li>

 </ul>

</div>

<p></p>

<blockquote>
 <p>由于AI火热趋势，不得不学习下AI。</p>

 <p>这篇小文是记录初探Cline的过程图，有一些步骤、自己的简单见解、遇到的bug</p>

 <p>很久没写文档，行文不太通顺流畅，以及有些地方解释说明可能有错</p>

</blockquote>

<h2><a></a>一、基本配置</h2>

<ul>
 <li> <p>NodeJs</p>

  <ul>
   <li> <p>在Node网站下载安装包并安装</p>
 <p>https://nodejs.org/zh-cn</p>
 <p><img src="/static/images/csdn/146447191/6042778dcd94176f.png" alt="请添加图片描述" loading="lazy"></p>
 <p>安装完成后，输入node -v验证是否安装成功</p>
 <p><img src="/static/images/csdn/146447191/0699d8ba34f4e316.png" alt="请添加图片描述" loading="lazy"></p>
 </li>

   <li> <p>为什么要Node</p>
 <p>个人见解（有误）：</p>

    <ol>
     <li>让Cline去读取一个网页的内容</li>

     <li>Cline需要通过MCP服务才能读取网页内容</li>

     <li>而读取网页内容的这个MCP服务靠Node开发的程序才可以读取并返回给Cline</li>

    </ol>
 <pre><code>用户&lt;-——&gt;Cline&lt;-——&gt; MCP
                    |
                    |
           Node程序1、Node程序2、Node程序3
</code></pre>
 </li>

  </ul>
 </li>

 <li> <p>Cline</p>

  <ul>
   <li> <p>Vscode安装插件</p>
 <p><img src="/static/images/csdn/146447191/9ba58734a81e3dbf.png" alt="请添加图片描述" loading="lazy"></p>
 </li>

  </ul>
</li>

</ul>
