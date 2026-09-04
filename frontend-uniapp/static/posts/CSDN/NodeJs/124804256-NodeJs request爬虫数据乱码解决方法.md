<p></p>

<div>
 <h4>文章目录</h4>

 <ul><li><a href="#1_2" rel="noopener noreferrer">1.引入</a></li>
<li><a href="#2_5" rel="noopener noreferrer">2.爬虫举例流程</a></li>
<li><a href="#3NodeJs_15" rel="noopener noreferrer">3.NodeJs乱码错误分析</a></li>
<li><a href="#4_21" rel="noopener noreferrer">4.解决方法</a></li>
</ul>

</div>

<p></p>

<hr>
<h2><a></a>1.引入</h2>

<p>本人初识小程序云开发与nodejs不久&#xff0c;文中可能存在错误说法和术语&#xff0c;欢迎指正。<br> 最近写微信小程序云函数&#xff0c;需要用nodejs爬取一个网站的信息&#xff0c;但是结果是一个挺意外的乱码&#xff0c;在自己花费挺多时间下解决了&#xff0c;在此记录下来。</p>

<h2><a></a>2.爬虫举例流程</h2>

<ol><li>用fiddler抓取想要爬取的请求&#xff0c;得到原生的请求header和参数<br> <img src="/static/images/csdn/124804256/cb7ae040b10b9d29.png" alt="在这里插入图片描述" loading="lazy"></li>
<li>用nodejs的request模块写模拟请求的代码&#xff0c;把fiddler得到的header写入其中&#xff08;用百度网址测试&#xff09;<br> <img src="/static/images/csdn/124804256/540e5572b967542f.png" alt="在这里插入图片描述" loading="lazy"></li>
<li>运行后&#xff0c;返回的body却是乱码的<br> <img src="/static/images/csdn/124804256/2b2c9ed163737420.png" alt="在这里插入图片描述" loading="lazy"><br> 用python代码爬取测试<br> <img src="/static/images/csdn/124804256/0805e7fade1fc6d7.png" alt="在这里插入图片描述" loading="lazy"><br> 发现相同的代码&#xff0c;python却不会乱码</li>
</ol>

<h2><a></a>3.NodeJs乱码错误分析</h2>

<p>在经过很多时间测试后&#xff0c;发现了nodejs乱码问题所在。是因为header中设置了<br> <img src="/static/images/csdn/124804256/ebca9cd2f5cad727.png" alt="在这里插入图片描述" loading="lazy"><br> 百度给出的解释<br> <img src="/static/images/csdn/124804256/932a4f1c0b2bf7d0.png" alt="在这里插入图片描述" loading="lazy"><br> 于是知道这个是所属浏览器的设置&#xff0c;而nodejs的request如果在header中设置gzip编码类型&#xff0c;就会出现乱码情况&#xff0c;也许是不支持吧。</p>

<h2><a></a>4.解决方法</h2>

<p>在nodejs代码中把Accept-Encoding置为空使用默认所支持的编码&#xff0c;就正常显示了<br> <img src="/static/images/csdn/124804256/9c00092c854b7525.png" alt="在这里插入图片描述" loading="lazy"></p>

<pre><code class="language-javascript"><span>var</span> request <span>&#61;</span> <span>require</span><span>(</span><span>&#39;request&#39;</span><span>)</span><span>;</span>
<span>var</span> header <span>&#61;</span> <span>{</span>
     <span>&#39;Connection&#39;</span><span>:</span> <span>&#39;keep-alive&#39;</span><span>,</span>
     <span>&#39;content-type&#39;</span><span>:</span> <span>&#39;application/json&#39;</span><span>,</span>
     <span>&#39;Accept&#39;</span><span>:</span> <span>&#39;*/*&#39;</span><span>,</span>
     <span>&#39;Sec-Fetch-Site&#39;</span><span>:</span> <span>&#39;cross-site&#39;</span><span>,</span>
     <span>&#39;Sec-Fetch-Mode&#39;</span><span>:</span> <span>&#39;cors&#39;</span><span>,</span>
     <span>&#39;Sec-Fetch-Dest&#39;</span><span>:</span> <span>&#39;empty&#39;</span><span>,</span>
    <span>&#39;User-Agent&#39;</span><span>:</span> <span>&#39;Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1 wechatdevtools/1.05.2204250 MicroMessenger/8.0.5 Language/zh_CN webview/&#39;</span><span>,</span>
<span>}</span>
<span>request</span><span>(</span><span>{</span>
    <span>url</span><span>:</span> <span>&#39;https://www.baidu.com/&#39;</span><span>,</span>
    <span>method</span><span>:</span> <span>&#39;get&#39;</span><span>,</span>
    <span>headers</span><span>:</span> header
<span>}</span><span>,</span> <span>function</span><span>(</span><span>error<span>,</span> response<span>,</span> body</span><span>)</span> <span>{</span>
    console<span>.</span><span>log</span><span>(</span>body<span>)</span>
<span>}</span><span>)</span><span>;</span>

</code></pre>
